const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');

const {
  assertCurrentInsightFindings,
  getCurrentInsightCves,
  readPublishedInsightFindings,
} = require('../scripts/current-insight-findings');
const edition = require('./insight-edition-fixture');
const { syncCurrentInsightFindings } = require('../scripts/sync-insight-findings');
const {
  assertInsightSyncContext,
  loadInsightSyncContext,
} = require('../scripts/insight-sync-context');

const MANIFEST = {
  schema_version: 1,
  report_date: '2026-08-13',
  generated_at: '2026-08-13T21:54:18Z',
  report_url: 'https://ricomanifesto.github.io/SentryInsight/',
  finding_count: 14,
  complete_cve_count: 2,
  cve_ids: ['CVE-2026-59310', 'CVE-2026-71362'],
};

test('current Insight findings expose a fresh complete CVE membership set', () => {
  assert.equal(assertCurrentInsightFindings(MANIFEST), MANIFEST);
  assert.deepEqual(
    [...getCurrentInsightCves(MANIFEST, new Date('2026-08-13T23:00:00Z'))],
    MANIFEST.cve_ids,
  );
});

test('current Insight findings reject malformed or duplicate CVE membership', () => {
  assert.throws(
    () => assertCurrentInsightFindings({
      ...MANIFEST,
      cve_ids: ['CVE-2026-59310', 'CVE-2026-59310'],
    }),
    /unique complete CVE IDs/,
  );
  assert.throws(
    () => assertCurrentInsightFindings({ ...MANIFEST, report_url: 'https://example.com/' }),
    /canonical report/,
  );
});

test('current Insight findings become unavailable rather than authoritative when stale', () => {
  assert.equal(
    getCurrentInsightCves(MANIFEST, new Date('2026-08-16T00:00:00Z')),
    null,
  );
});

test('current Insight findings become unavailable when their timestamp is in the future', () => {
  assert.equal(
    getCurrentInsightCves(
      { ...MANIFEST, generated_at: '2026-08-13T23:30:00Z' },
      new Date('2026-08-13T23:00:00Z'),
    ),
    null,
  );
});

test('sync retains a last-known-good snapshot when the public manifest is unavailable', async () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'sentrydigest-insight-findings-'));
  const outputPath = path.join(root, 'sentryinsight-findings.json');
  fs.writeFileSync(outputPath, `${JSON.stringify(MANIFEST, null, 2)}\n`);
  const warnings = [];

  const result = await syncCurrentInsightFindings({
    outputPath,
    now: new Date('2026-08-13T23:00:00Z'),
    fetchImpl: async () => { throw new Error('offline'); },
    logger: { log() {}, warn(message) { warnings.push(message); } },
  });

  assert.equal(result.retained, true);
  assert.deepEqual(JSON.parse(fs.readFileSync(outputPath, 'utf8')), MANIFEST);
  assert.deepEqual(
    loadInsightSyncContext(path.join(root, 'sentryinsight-context.json')),
    {
      schema_version: 2,
      mode: 'retained',
      checked_at: '2026-08-13T23:00:00.000Z',
      report_date: MANIFEST.report_date,
      manifest_generated_at: MANIFEST.generated_at,
      report_url: MANIFEST.report_url,
    },
  );
  assert.match(warnings.join('\n'), /retaining last-known-good snapshot/);
});

test('sync atomically replaces a valid current snapshot', async () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'sentrydigest-insight-refresh-'));
  const outputPath = path.join(root, 'sentryinsight-findings.json');

  const result = await syncCurrentInsightFindings({
    outputPath,
    now: new Date('2026-08-13T23:00:00Z'),
    fetchImpl: async url => url.endsWith('.html')
      ? new Response(edition(MANIFEST))
      : new Response(new ReadableStream({
          start(controller) {
            for (const byte of Buffer.from(JSON.stringify(MANIFEST))) controller.enqueue(Uint8Array.of(byte));
            controller.close();
          },
        })),
    logger: { log() {}, warn() {} },
  });

  assert.equal(result.changed, true);
  assert.deepEqual(JSON.parse(fs.readFileSync(outputPath, 'utf8')), MANIFEST);
  assert.equal(fs.existsSync(`${outputPath}.tmp`), false);
  assert.equal(loadInsightSyncContext(path.join(root, 'sentryinsight-context.json')).mode, 'current');
});

test('sync ignores fields the publisher adds and still refuses a missing one', async t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'sentrydigest-insight-added-field-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const outputPath = path.join(root, 'sentryinsight-findings.json');
  const sync = published => syncCurrentInsightFindings({
    outputPath,
    now: new Date('2026-08-13T23:00:00Z'),
    retries: 0,
    fetchImpl: async url => url.endsWith('.html')
      ? new Response(edition(MANIFEST))
      : Response.json(published),
    logger: { log() {}, warn() {} },
  });
  const { finding_count: _omitted, ...incomplete } = MANIFEST;

  assert.throws(
    () => readPublishedInsightFindings({ ...incomplete, markdown_sha256: 'a'.repeat(64) }),
    /unexpected shape/,
  );
  assert.equal((await sync({ ...incomplete, markdown_sha256: 'a'.repeat(64) })).manifest, null);
  assert.equal(fs.existsSync(outputPath), false);

  assert.equal((await sync({ ...MANIFEST, markdown_sha256: 'a'.repeat(64) })).context.mode, 'current');
  assert.equal(fs.readFileSync(outputPath, 'utf8'), `${JSON.stringify(MANIFEST, null, 2)}\n`);
});

test('sync never replaces a newer current-finding snapshot with older state', async () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'sentrydigest-insight-monotonic-'));
  const outputPath = path.join(root, 'sentryinsight-findings.json');
  const newer = {
    ...MANIFEST,
    generated_at: '2026-08-13T22:54:18Z',
  };
  fs.writeFileSync(outputPath, `${JSON.stringify(newer, null, 2)}\n`);

  const result = await syncCurrentInsightFindings({
    outputPath,
    now: new Date('2026-08-13T23:00:00Z'),
    fetchImpl: async url => url.endsWith('.html')
      ? new Response(edition(MANIFEST))
      : Response.json(MANIFEST),
    logger: { log() {}, warn() {} },
  });

  assert.equal(result.changed, false);
  assert.equal(result.retained, true);
  assert.deepEqual(JSON.parse(fs.readFileSync(outputPath, 'utf8')), newer);
  assert.equal(loadInsightSyncContext(path.join(root, 'sentryinsight-context.json')).mode, 'retained');
});

test('sync names stale retained context separately from an unavailable snapshot', async () => {
  const staleRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'sentrydigest-insight-stale-'));
  const staleOutput = path.join(staleRoot, 'sentryinsight-findings.json');
  fs.writeFileSync(staleOutput, `${JSON.stringify(MANIFEST, null, 2)}\n`);

  await syncCurrentInsightFindings({
    outputPath: staleOutput,
    now: new Date('2026-08-16T00:00:00Z'),
    fetchImpl: async () => { throw new Error('offline'); },
    logger: { log() {}, warn() {} },
  });
  assert.equal(
    loadInsightSyncContext(path.join(staleRoot, 'sentryinsight-context.json')).mode,
    'stale',
  );

  const emptyRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'sentrydigest-insight-empty-'));
  await syncCurrentInsightFindings({
    outputPath: path.join(emptyRoot, 'sentryinsight-findings.json'),
    now: new Date('2026-08-16T00:00:00Z'),
    fetchImpl: async () => { throw new Error('offline'); },
    logger: { log() {}, warn() {} },
  });
  const unavailable = loadInsightSyncContext(
    path.join(emptyRoot, 'sentryinsight-context.json'),
  );
  assert.equal(unavailable.mode, 'unavailable');
  assert.equal(unavailable.manifest_generated_at, null);
  assert.equal(unavailable.report_url, null);
});

test('sync context requires the attested report URL only when a snapshot exists', () => {
  const retained = {
    schema_version: 2,
    mode: 'retained',
    checked_at: '2026-08-14T02:20:21.072Z',
    report_date: MANIFEST.report_date,
    manifest_generated_at: MANIFEST.generated_at,
    report_url: MANIFEST.report_url,
  };

  assert.equal(assertInsightSyncContext(retained), retained);
  assert.throws(
    () => assertInsightSyncContext({ ...retained, report_url: 'https://example.com/report' }),
    /canonical SentryInsight report/,
  );
  assert.throws(
    () => assertInsightSyncContext({ ...retained, report_url: null }),
    /snapshot provenance/,
  );
  assert.throws(
    () => assertInsightSyncContext({
      ...retained,
      mode: 'unavailable',
      report_date: null,
      manifest_generated_at: null,
    }),
    /cannot claim snapshot provenance/,
  );
});

test('oversized Insight responses are cancelled and preserve the last good snapshot', async t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'digest-sync-bounds-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const outputPath = path.join(root, 'findings.json');
  const saved = JSON.stringify(MANIFEST);
  fs.writeFileSync(outputPath, saved);
  for (const oversizedEdition of [false, true]) {
    let cancelled = false;
    const result = await syncCurrentInsightFindings({
      outputPath, now: new Date('2026-08-13T23:00:00Z'), retries: 0,
      logger: { log() {}, warn() {} },
      fetchImpl: async (url, init) => {
        assert.equal(init.redirect, 'error');
        if (oversizedEdition && !url.endsWith('.html')) return Response.json(MANIFEST);
        let count = 0;
        return new Response(new ReadableStream({
          pull(controller) {
            if (++count > 10) return controller.close();
            controller.enqueue(new Uint8Array(1024 * 1024));
          },
          cancel() { cancelled = true; },
        }));
      },
    });
    assert.equal(cancelled, true);
    assert.equal(result.retained, true);
    assert.equal(fs.readFileSync(outputPath, 'utf8'), saved);
  }
});
