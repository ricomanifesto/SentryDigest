const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const cheerio = require('cheerio');
const { runDigestArchive, refreshArchivePresentation, renderArchivePage } = require('../scripts/digest-archive');
const { INSIGHT_REPORT_URL, CURRENT_FINDINGS_URL } = require('../scripts/current-insight-findings');
const { syncCurrentInsightFindings } = require('../scripts/sync-insight-findings');

const first = {
  schema_version: 1,
  report_date: '2026-12-19',
  generated_at: '2026-12-19T09:21:20Z',
  report_url: INSIGHT_REPORT_URL,
  finding_count: 1,
  complete_cve_count: 1,
  cve_ids: ['CVE-2026-133146'],
};
const second = { ...first, generated_at: '2026-12-19T21:21:20Z', cve_ids: ['CVE-2026-151754'] };
const morning = INSIGHT_REPORT_URL + 'reports/2026-12-19T092120Z.html';
const evening = INSIGHT_REPORT_URL + 'reports/2026-12-19T212120Z.html';

const edition = require('./insight-edition-fixture');

function fixture(t) {
  const outputRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'digest-editions-'));
  t.after(() => fs.rmSync(outputRoot, { recursive: true, force: true }));
  const read = file => fs.readFileSync(path.join(outputRoot, file), 'utf8');
  const write = (file, value) => fs.writeFileSync(path.join(outputRoot, file), JSON.stringify(value));
  const requested = [];
  const sync = (manifest, html) => syncCurrentInsightFindings({
    outputPath: path.join(outputRoot, 'sentryinsight-findings.json'),
    now: '2026-12-19T22:00:00Z',
    retries: 0,
    logger: { log() {}, warn() {} },
    fetchImpl: async (url, init) => {
      requested.push(url);
      if (url === CURRENT_FINDINGS_URL) return Response.json(manifest);
      assert.equal(url, manifest === first ? morning : evening);
      assert.equal(init.redirect, 'error');
      return new Response(html, { status: html ? 200 : 404 });
    },
  });
  function render(manifest) {
    const [cve] = manifest.cve_ids;
    write('news-data.json', [{
      title: cve + ' actively exploited', summary: 'Incident response teams investigate stolen credentials.',
      source: 'Example', date: manifest.generated_at, link: 'https://example.com/' + cve,
    }]);
    write('feed-info.json', { lastUpdated: manifest.generated_at, sources: ['Example'] });
    runDigestArchive({ outputRoot });
  }
  return { outputRoot, read, write, sync, render, requested };
}

test('rotating a same-day report keeps the actual dashboard, Markdown, and retained issue links usable', async t => {
  const { outputRoot, read, render, sync } = fixture(t);
  const archive = 'archive/2026-12-19/index.html';
  for (const [manifest, page] of [[first, morning], [second, evening]]) {
    const cve = manifest.cve_ids[0];
    const href = page + '#' + cve.toLowerCase();
    assert.equal((await sync(manifest, edition(manifest))).changed, true);
    render(manifest);
    for (const [file, label] of [['index.html', 'analysis'], [archive, 'reference']]) {
      const $ = cheerio.load(read(file));
      for (const selector of ['[data-handoff-cue]', '[data-lane-destination]']) {
        const link = $(selector).filter((_, el) => $(el).text().includes('CVE ' + label + ': ' + cve));
        assert.equal(link.length, 1, file + ' ' + selector);
        assert.equal(link.attr('href'), href, file + ' ' + selector);
      }
    }
    assert.ok(read('index.md').includes('[SentryInsight (CVE analysis: ' + cve + ')](' + href + ')'));
  }
  fs.unlinkSync(path.join(outputRoot, archive));
  refreshArchivePresentation(outputRoot);
  const restored = read(archive);
  assert.ok(restored.includes(morning + '#cve-2026-133146'));
  assert.ok(restored.includes(evening + '#cve-2026-151754'));
});

test('missing, rotated or incomplete editions never replace an accepted snapshot', async t => {
  const { read, sync } = fixture(t);
  assert.equal((await sync(first, edition(first))).changed, true);
  const before = read('sentryinsight-findings.json');
  for (const html of [
    null,
    edition(first),
    '<script id="report-metadata" type="application/json">{</script>',
    edition(second).replace('id="cve-', 'id="missing-'),
    edition(second) + '<div id="cve-2026-151754"></div>',
  ]) {
    const result = await sync(second, html);
    assert.equal(result.context.mode, 'retained');
    assert.equal(result.context.edition_verified, true);
    assert.equal(read('sentryinsight-findings.json'), before);
  }
});

test('failed verification of a legacy snapshot never manufactures a pinned destination', async t => {
  const { render, write, sync, read } = fixture(t);
  write('sentryinsight-findings.json', first);
  const result = await sync(first, null);
  assert.equal(result.context.mode, 'retained');
  assert.equal(result.context.edition_verified, undefined);
  render(first);
  for (const file of ['index.html', 'archive/2026-12-19/index.html', 'index.md']) {
    assert.ok(!read(file).includes('#cve-2026-133146'), file);
  }
});

test('only canonical, non-future edition stamps may supply retained finding URLs', async t => {
  const { render, sync, read, requested } = fixture(t);
  for (const stamp of ['2026-12-19T09:21:20.000Z', '2026-12-19 09:21:20Z', '2026-12-19T09:21:20Z/../../other']) {
    const manifest = { ...first, generated_at: stamp };
    assert.equal((await sync(manifest, edition(manifest))).context.mode, 'unavailable');
  }
  assert.deepEqual(requested, Array(3).fill(CURRENT_FINDINGS_URL));
  await sync(first, edition(first));
  render(first);
  const issue = JSON.parse(read('archive/2026-12-19/index.json'));
  for (const stamp of ['https://example.com/', '2026-02-30T09:21:20Z', '2026-12-20T09:21:20Z']) {
    assert.throws(() => renderArchivePage({
      ...issue, insight_editions: { 'CVE-2026-133146': stamp },
    }), /Invalid SentryInsight edition/);
  }
});
