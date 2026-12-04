const assert = require('node:assert/strict');
const childProcess = require('node:child_process');
const dns = require('node:dns');
const { EventEmitter } = require('node:events');
const fs = require('node:fs');
const http = require('node:http');
const https = require('node:https');
const os = require('node:os');
const path = require('node:path');
const { PassThrough } = require('node:stream');
const test = require('node:test');

const { Result, Schema, writeFileAtomicSync } = require('../scripts/effect-runtime');
const {
  EnabledRssSourceSchema,
  PublicFeedUrlSchema,
  validateSourceConfig,
} = require('../scripts/source-config-contract');
const { NewsArticleSchema } = require('../scripts/news-data-contract');
const {
  ArchiveManifestSchema,
  FeedInfoSchema,
} = require('../scripts/generated-artifact-contracts');
const { CurrentInsightFindingsSchema } = require('../scripts/current-insight-findings');
const { InsightSyncContextSchema } = require('../scripts/insight-sync-context');
const {
  fetchFeedXml,
  fetchNewsSnapshot,
  fetchRSSFeed,
} = require('../scripts/fetch-news');
const { syncCurrentInsightFindings } = require('../scripts/sync-insight-findings');
const { buildStaticArtifact, classifyTrackedPath } = require('../scripts/build-static-artifact');

const XML = '<rss version="2.0"><channel><title>Example</title><item><title>Patch alert</title><link>https://example.com/patch</link><pubDate>Mon, 23 Nov 2026 12:00:00 GMT</pubDate><description>Details.</description></item></channel></rss>';

function mockHttpSequence(t, responses, addresses = [{ address: '93.184.215.14', family: 4 }]) {
  const requests = [];
  t.mock.method(dns, 'lookup', (_hostname, _options, callback) => {
    queueMicrotask(() => callback(null, addresses));
  });
  const request = (url, options, callback) => {
    const req = new EventEmitter();
    req.destroyed = false;
    req.destroy = () => {
      req.destroyed = true;
    };
    const record = { url: new URL(url), options, req };
    requests.push(record);
    req.end = () => {
      options.lookup(record.url.hostname.replace(/^\[|\]$/g, ''), { all: true }, (error, resolved) => {
        if (error) {
          req.emit('error', error);
          return;
        }
        if (req.destroyed) return;
        const spec = responses[requests.indexOf(record)] || {};
        const socket = new EventEmitter();
        socket.remoteAddress = spec.remoteAddress || resolved[0].address;
        req.emit('socket', socket);
        socket.emit('connect');
        if (req.destroyed) return;
        if (spec.wait) return;
        if (spec.networkError) {
          queueMicrotask(() => req.emit('error', new Error(spec.networkError)));
          return;
        }
        const response = new PassThrough();
        response.statusCode = spec.status || 200;
        response.headers = spec.headers || {};
        record.response = response;
        callback(response);
        if (!response.destroyed) {
          response.write(spec.body ?? XML);
          response.end();
        }
      });
    };
    return req;
  };
  t.mock.method(http, 'request', request);
  t.mock.method(https, 'request', request);
  return requests;
}

test('Effect Schema contracts decode valid payloads and reject invalid shapes', () => {
  assert.ok(Result.isSuccess(Schema.decodeUnknownResult(PublicFeedUrlSchema)('https://feeds.example.com/rss.xml')));
  assert.ok(Result.isFailure(Schema.decodeUnknownResult(PublicFeedUrlSchema)('http://127.0.0.1/rss.xml')));
  assert.ok(Result.isFailure(Schema.decodeUnknownResult(PublicFeedUrlSchema)('https://user:pass@example.com/rss.xml')));

  assert.ok(
    Result.isSuccess(
      Schema.decodeUnknownResult(EnabledRssSourceSchema)({
        name: 'Example Feed',
        url: 'https://feeds.example.com/rss.xml',
        type: 'rss',
        enabled: true,
        lastContributedAt: null,
      }),
    ),
  );
  assert.ok(
    Result.isFailure(
      Schema.decodeUnknownResult(EnabledRssSourceSchema)({
        name: '   ',
        url: 'https://feeds.example.com/rss.xml',
        type: 'rss',
        enabled: true,
      }),
    ),
  );

  assert.ok(
    Result.isSuccess(
      Schema.decodeUnknownResult(NewsArticleSchema)({
        title: 'Security Advisory',
        link: 'https://example.com/advisory',
        date: '2026-11-23T12:00:00.000Z',
        source: 'Example Feed',
        summary: 'Summary text.',
      }),
    ),
  );
  assert.ok(
    Result.isFailure(
      Schema.decodeUnknownResult(NewsArticleSchema)({
        title: '',
        link: 'ftp://example.com/advisory',
        date: 'not-a-date',
        source: 'Example Feed',
      }),
    ),
  );

  assert.ok(
    Result.isFailure(
      Schema.decodeUnknownResult(CurrentInsightFindingsSchema)({
        schema_version: 1,
        report_date: '2026-11-23',
        generated_at: '2026-11-23T12:00:00Z',
        report_url: 'https://evil.example/',
        finding_count: 1,
        complete_cve_count: 1,
        cve_ids: ['CVE-2026-0001'],
      }),
    ),
  );

  assert.ok(
    Result.isFailure(
      Schema.decodeUnknownResult(InsightSyncContextSchema)({
        schema_version: 2,
        mode: 'unavailable',
        checked_at: '2026-11-23T12:00:00.000Z',
        report_date: '2026-11-23',
        manifest_generated_at: null,
        report_url: null,
      }),
    ),
  );

  assert.ok(
    Result.isFailure(
      Schema.decodeUnknownResult(FeedInfoSchema)({
        title: 'Wrong Title',
        url: 'https://example.com/feed.xml',
        itemCount: -1,
        sources: [],
        sourceHealth: [],
        lastUpdated: 'invalid',
      }),
    ),
  );

  assert.ok(
    Result.isFailure(
      Schema.decodeUnknownResult(ArchiveManifestSchema)({
        schema_version: 99,
        issue_date: 'not-a-date',
        generated_at: '2026-11-23T12:00:00Z',
        articles: [],
      }),
    ),
  );

  const { failures } = validateSourceConfig({
    sources: [{ name: 'Bad', url: 'http://localhost/feed', type: 'rss', enabled: true }],
  });
  assert.ok(failures.length > 0);
});

test('fetchRSSFeed retries transient 5xx failures with bounded backoff and succeeds', async (t) => {
  const requests = mockHttpSequence(t, [
    { status: 503 },
    { status: 502 },
    { status: 200, body: XML },
  ]);

  const articles = await fetchRSSFeed(
    { name: 'Example Feed', url: 'https://feeds.example.com/feed.xml' },
    { retries: 2, retryBaseDelayMs: 5, retryMaxDelayMs: 20 },
  );

  assert.equal(requests.length, 3);
  assert.equal(articles.length, 1);
  assert.equal(articles[0].title, 'Patch alert');
});

test('fetchRSSFeed never retries SSRF policy rejections or 404 client errors', async (t) => {
  const nonPublicRequests = mockHttpSequence(
    t,
    [{ status: 200 }],
    [{ address: '10.0.0.5', family: 4 }],
  );
  await assert.rejects(
    fetchRSSFeed(
      { name: 'Private Feed', url: 'https://private.example.com/feed.xml' },
      { retries: 3, retryBaseDelayMs: 5, retryMaxDelayMs: 20 },
    ),
    /public/i,
  );
  assert.equal(nonPublicRequests.length, 1);

  const notFoundRequests = mockHttpSequence(t, [{ status: 404 }, { status: 200 }]);
  await assert.rejects(
    fetchRSSFeed(
      { name: 'Missing Feed', url: 'https://feeds.example.com/missing.xml' },
      { retries: 3, retryBaseDelayMs: 5, retryMaxDelayMs: 20 },
    ),
    /404/,
  );
  assert.equal(notFoundRequests.length, 1);
});

test('fetchFeedXml enforces configurable per-request timeout and supports explicit retries', async (t) => {
  const requests = mockHttpSequence(t, [
    { wait: true },
    { status: 200, body: XML },
  ]);

  const xml = await fetchFeedXml('https://feeds.example.com/feed.xml', {
    timeoutMs: 25,
    retries: 1,
    retryBaseDelayMs: 5,
    retryMaxDelayMs: 20,
  });

  assert.equal(requests.length, 2);
  assert.equal(requests[0].req.destroyed, true);
  assert.equal(xml, XML);
});

test('fetchNewsSnapshot bounds concurrent feed execution via Effect concurrency', async () => {
  let active = 0;
  let peak = 0;
  const sources = Array.from({ length: 8 }, (_, index) => ({
    name: `Source ${index + 1}`,
    url: `https://feeds.example.com/s${index + 1}.xml`,
    type: 'rss',
    enabled: true,
  }));

  const snapshot = await fetchNewsSnapshot({
    sourceConfig: { enabledRssSources: sources, maxNewsItems: 30 },
    concurrency: 2,
    logger: { error() {} },
    fetchFeed: async (source) => {
      active += 1;
      peak = Math.max(peak, active);
      await new Promise((resolve) => setTimeout(resolve, 15));
      active -= 1;
      return [{
        title: `Story from ${source.name}`,
        link: `https://example.com/${encodeURIComponent(source.name)}`,
        date: new Date('2026-11-23T12:00:00.000Z'),
        source: source.name,
        summary: 'Summary.',
      }];
    },
  });

  assert.equal(snapshot.newsItems.length, 8);
  assert.ok(peak <= 2, `expected peak concurrency <= 2, observed ${peak}`);
});

test('syncCurrentInsightFindings retries transient 5xx and succeeds without retrying 404', async (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'sentrydigest-sync-retry-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const manifest = {
    schema_version: 1,
    report_date: '2026-08-13',
    generated_at: '2026-08-13T21:54:18Z',
    report_url: 'https://sentryinsight.ricomanifesto.com/',
    finding_count: 5,
    complete_cve_count: 1,
    cve_ids: ['CVE-2026-59310'],
  };

  let transientAttempts = 0;
  const okResult = await syncCurrentInsightFindings({
    outputPath: path.join(root, 'findings-ok.json'),
    contextPath: path.join(root, 'context-ok.json'),
    now: new Date('2026-08-13T23:00:00Z'),
    retries: 2,
    retryBaseDelayMs: 5,
    retryMaxDelayMs: 20,
    logger: { log() {}, warn() {} },
    fetchImpl: async () => {
      transientAttempts += 1;
      if (transientAttempts === 1) {
        return { ok: false, status: 503, json: async () => ({}) };
      }
      return { ok: true, status: 200, json: async () => manifest };
    },
  });
  assert.equal(transientAttempts, 2);
  assert.equal(okResult.changed, true);

  let clientErrorAttempts = 0;
  const failResult = await syncCurrentInsightFindings({
    outputPath: path.join(root, 'findings-404.json'),
    contextPath: path.join(root, 'context-404.json'),
    now: new Date('2026-08-13T23:00:00Z'),
    retries: 2,
    retryBaseDelayMs: 5,
    retryMaxDelayMs: 20,
    logger: { log() {}, warn() {} },
    fetchImpl: async () => {
      clientErrorAttempts += 1;
      return { ok: false, status: 404, json: async () => ({}) };
    },
  });
  assert.equal(clientErrorAttempts, 1);
  assert.equal(failResult.context.mode, 'unavailable');
});

test('scoped atomic file writer commits cleanly without leaving temp files', (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sentrydigest-atomic-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const target = path.join(dir, 'artifact.json');

  writeFileAtomicSync(target, '{"ok":true}\n');
  assert.equal(fs.readFileSync(target, 'utf8'), '{"ok":true}\n');
  assert.deepEqual(fs.readdirSync(dir), ['artifact.json']);
});

test('build-ts.mjs --check detects drift between src/*.ts and scripts/*.js', async (t) => {
  const { buildAll } = await import('../scripts/build-ts.mjs');
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sentrydigest-build-drift-'));
  t.after(() => fs.rmSync(tmpDir, { recursive: true, force: true }));
  const srcDir = path.join(tmpDir, 'src');
  const scriptsDir = path.join(tmpDir, 'scripts');
  fs.mkdirSync(srcDir, { recursive: true });
  fs.writeFileSync(path.join(srcDir, 'sample.ts'), 'export const value: number = 42;\n');

  const built = await buildAll({ srcDir, scriptsDir });
  assert.deepEqual(built.built, ['scripts/sample.js']);
  assert.deepEqual((await buildAll({ check: true, srcDir, scriptsDir })).drifted, []);

  fs.appendFileSync(path.join(scriptsDir, 'sample.js'), '// manual drift\n');
  const drifted = await buildAll({ check: true, srcDir, scriptsDir });
  assert.deepEqual(drifted.drifted, ['scripts/sample.js']);
});

test('static artifact path classifier excludes TypeScript source and config', () => {
  assert.equal(classifyTrackedPath('tsconfig.json'), 'exclude');
  assert.equal(classifyTrackedPath('src/fetch-news.ts'), 'exclude');
  assert.equal(classifyTrackedPath('src/vendor.d.ts'), 'exclude');
  assert.equal(classifyTrackedPath('scripts/build-ts.mjs'), 'exclude');
  assert.equal(classifyTrackedPath('scripts/effect-runtime.js'), 'exclude');
});

test('pinned-blob validatorClosure accepts the compiled Effect-TS scripts/validate-artifacts.js', (t) => {
  const repoRoot = path.resolve(__dirname, '..');
  const workspace = fs.mkdtempSync(path.join(os.tmpdir(), 'sentrydigest-pinned-effect-'));
  t.after(() => fs.rmSync(workspace, { recursive: true, force: true }));

  const source = path.join(workspace, 'source');
  const output = path.join(workspace, 'store');
  const receipts = path.join(workspace, 'receipts');
  const gitEnv = {
    ...process.env,
    GIT_CONFIG_GLOBAL: os.devNull,
    GIT_CONFIG_NOSYSTEM: '1',
    GIT_AUTHOR_NAME: 'Fixture',
    GIT_AUTHOR_EMAIL: 'fixture@example.invalid',
    GIT_COMMITTER_NAME: 'Fixture',
    GIT_COMMITTER_EMAIL: 'fixture@example.invalid',
  };
  const git = (cwd, ...args) =>
    childProcess.execFileSync('git', args, { cwd, env: gitEnv, encoding: 'utf8' }).trim();

  git(repoRoot, 'clone', '--quiet', '--shared', '--no-checkout', repoRoot, source);
  git(source, 'checkout', '--quiet', 'HEAD', '--', '.');

  for (const rel of ['scripts', 'src']) {
    fs.cpSync(path.join(repoRoot, rel), path.join(source, rel), { recursive: true });
  }
  for (const rel of ['tsconfig.json', 'package.json', 'package-lock.json']) {
    fs.copyFileSync(path.join(repoRoot, rel), path.join(source, rel));
  }

  git(source, 'add', '--all');
  git(source, 'commit', '--quiet', '--allow-empty', '--no-gpg-sign', '-m', 'compiled effect-ts backend');
  const revision = git(source, 'rev-parse', 'HEAD');

  const built = buildStaticArtifact({ source, revision, output, receipts });
  assert.match(built.inventoryDigest, /^[0-9a-f]{64}$/);
  assert.ok(built.excludedPaths.includes('tsconfig.json'));
  assert.ok(built.excludedPaths.includes('src/validate-artifacts.ts'));
  assert.ok(built.excludedPaths.includes('scripts/effect-runtime.js'));
  assert.ok(built.excludedPaths.includes('scripts/build-ts.mjs'));
});
