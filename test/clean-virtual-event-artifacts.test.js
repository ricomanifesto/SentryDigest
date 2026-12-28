const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const test = require('node:test');
const cheerio = require('cheerio');
const { validateArtifacts } = require('../scripts/validate-artifacts');
const { isVirtualEventPromotion } = require('../scripts/feed-content-policy');
const { articleFragment } = require('../scripts/reporting-identity');
const { GRC_REPORT_URL } = require('../scripts/current-grc-findings');

const repoRoot = path.resolve(__dirname, '..');
const basePaths = ['news-data.json', 'index.html', 'index.md', 'llms.txt', 'robots.txt', 'digest-bundle.json', 'connections-30d.json', 'cve-signals.json', 'cve-discovery-leads.json', 'feed.xml', 'feed-info.json', 'config', 'archive',
  'sitemap.xml', 'sentryinsight-context.json', 'sentryinsight-findings.json', 'grcinsight-context.json'];
const optionalPaths = ['grcinsight-findings.json'];

function fixturePaths(root) {
  return [
    ...basePaths,
    ...optionalPaths.filter((relative) => fs.existsSync(path.join(root, relative))),
  ];
}

function snapshot(root) {
  const files = {};
  function visit(relative) {
    const absolute = path.join(root, relative);
    if (fs.statSync(absolute).isDirectory()) {
      fs.readdirSync(absolute).sort().forEach((name) => visit(path.join(relative, name)));
    } else files[relative] = fs.readFileSync(absolute);
  }
  fixturePaths(root).forEach(visit);
  return files;
}

function fixture(t, sourceRoot = repoRoot) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'digest-cleanup-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fixturePaths(sourceRoot).forEach((file) => fs.cpSync(path.join(sourceRoot, file), path.join(root, file), { recursive: true }));
  const read = (file) => JSON.parse(fs.readFileSync(path.join(root, file)));
  const write = (file, value) => fs.writeFileSync(path.join(root, file), JSON.stringify(value, null, 2));
  const cleanNews = read('news-data.json').filter((article) => !isVirtualEventPromotion(article));
  const promotion = {
    ...cleanNews[0], title: '\\[ Virtual\nEvent \\] Register for cloud security',
    link: 'https://www.darkreading.com/events/virtual-event-test-promotion', date: '2027-01-01T12:00:00.000Z',
  };
  write('news-data.json', [promotion, ...cleanNews]);
  const config = read('config/news-sources.json');
  config.sources.find((source) => source.name === promotion.source).lastContributedAt = promotion.date;
  write('config/news-sources.json', config);
  const date = read('feed-info.json').lastUpdated.slice(0, 10);
  const archivePath = `archive/${date}/index.json`;
  const manifest = read(archivePath);
  manifest.articles = [promotion, ...manifest.articles.filter((article) => !isVirtualEventPromotion(article))];
  write(archivePath, manifest);
  return { root, read, write, promotion, archivePath };
}

test('offline cleanup removes whole records, preserves evidence and refresh timestamps, and is idempotent', (t) => {
  const { cleanVirtualEventArtifacts } = require('../scripts/clean-virtual-event-artifacts');
  const { root, read } = fixture(t);
  const before = snapshot(root);
  const result = cleanVirtualEventArtifacts({ outputRoot: root });
  assert.equal(result.removedCurrent, 1);
  assert.equal(result.currentCount, read('news-data.json').length);
  assert.deepEqual(read('news-data.json'), JSON.parse(before['news-data.json']).filter((item) => !isVirtualEventPromotion(item)));
  assert.equal(read('feed-info.json').lastUpdated, JSON.parse(before['feed-info.json']).lastUpdated);
  const $ = cheerio.load(fs.readFileSync(path.join(root, 'index.html'), 'utf8'));
  assert.equal($('.issue-strip time').attr('datetime'), JSON.parse(before['feed-info.json']).lastUpdated);
  assert.equal($('.issue-trail-updated').attr('datetime'), JSON.parse(before['feed-info.json']).lastUpdated);
  assert.equal(read('config/news-sources.json').settings.lastUpdated, JSON.parse(before['config/news-sources.json']).settings.lastUpdated);
  for (const [file, contents] of Object.entries(before)) {
    if (/archive\/.*\/index.json$/.test(file)) {
      const previous = JSON.parse(contents);
      const actual = read(file);
      assert.deepEqual(actual, { ...previous, articles: previous.articles.filter((item) => !isVirtualEventPromotion(item)) });
    }
    if (/sentryinsight|grcinsight|sitemap/.test(file)) assert.deepEqual(fs.readFileSync(path.join(root, file)), contents);
  }
  const config = read('config/news-sources.json');
  assert.ok(config.sources.length > 0);
  assert.ok(config.sources.every((source) => source.lastContributedAt !== '2027-01-01T12:00:00.000Z'));
  assert.deepEqual(validateArtifacts(root).failures, []);
  const after = snapshot(root);
  assert.deepEqual(cleanVirtualEventArtifacts({ outputRoot: root }).changedFiles, []);
  assert.deepEqual(snapshot(root), after);
});

for (const target of ['rolling', 'archive']) {
  test(`all-excluded ${target} data aborts the entire cleanup before replacing any file`, (t) => {
    const { cleanVirtualEventArtifacts } = require('../scripts/clean-virtual-event-artifacts');
    const { root, read, write, promotion, archivePath } = fixture(t);
    if (target === 'rolling') write('news-data.json', [promotion]);
    else write(archivePath, { ...read(archivePath), articles: [promotion] });
    const before = snapshot(root);
    assert.throws(() => cleanVirtualEventArtifacts({ outputRoot: root }), /non-empty|no publishable/i);
    assert.deepEqual(snapshot(root), before);
  });
}

test('unrelated invalid retained data aborts cleanup with no partial writes', (t) => {
  const { cleanVirtualEventArtifacts } = require('../scripts/clean-virtual-event-artifacts');
  const { root, read, write } = fixture(t);
  const news = read('news-data.json');
  news[1].link = 'javascript:alert(1)';
  write('news-data.json', news);
  const before = snapshot(root);
  assert.throws(() => cleanVirtualEventArtifacts({ outputRoot: root }), /http\(s\) link/);
  assert.deepEqual(snapshot(root), before);
});

test('unrelated public validation failures abort staged cleanup without replacing artifacts', (t) => {
  const { cleanVirtualEventArtifacts } = require('../scripts/clean-virtual-event-artifacts');
  const { root } = fixture(t);
  fs.writeFileSync(path.join(root, 'sitemap.xml'), '<urlset/>');
  const before = snapshot(root);
  assert.throws(() => cleanVirtualEventArtifacts({ outputRoot: root }), /sitemap/);
  assert.deepEqual(snapshot(root), before);
});

test('offline cleanup and validation succeed when grcinsight-findings.json is present with current context', (t) => {
  const { cleanVirtualEventArtifacts } = require('../scripts/clean-virtual-event-artifacts');
  const seededSource = fs.mkdtempSync(path.join(os.tmpdir(), 'digest-grc-source-'));
  t.after(() => fs.rmSync(seededSource, { recursive: true, force: true }));
  fixturePaths(repoRoot).forEach((file) => fs.cpSync(path.join(repoRoot, file), path.join(seededSource, file), { recursive: true }));

  const feedInfo = JSON.parse(fs.readFileSync(path.join(seededSource, 'feed-info.json'), 'utf8'));
  const news = JSON.parse(fs.readFileSync(path.join(seededSource, 'news-data.json'), 'utf8'));
  const citedArticle = news.find((item) => !isVirtualEventPromotion(item));
  const reportTimestamp = new Date(feedInfo.lastUpdated).toISOString();
  const reportDate = reportTimestamp.slice(0, 10);
  const grcFindings = {
    schema_version: 1,
    report_date: reportDate,
    generated_at: reportTimestamp,
    report_url: GRC_REPORT_URL,
    finding_count: 1,
    cited_article_count: 1,
    controls: ['privacy_governance'],
    reporting_fragments: [articleFragment(citedArticle.link)],
  };
  const grcContext = {
    schema_version: 1,
    mode: 'current',
    checked_at: reportTimestamp,
    report_date: reportDate,
    manifest_generated_at: reportTimestamp,
    report_url: GRC_REPORT_URL,
  };
  fs.writeFileSync(path.join(seededSource, 'grcinsight-findings.json'), `${JSON.stringify(grcFindings, null, 2)}\n`);
  fs.writeFileSync(path.join(seededSource, 'grcinsight-context.json'), `${JSON.stringify(grcContext, null, 2)}\n`);

  const { root } = fixture(t, seededSource);
  assert.equal(fs.existsSync(path.join(root, 'grcinsight-findings.json')), true);
  const before = snapshot(root);

  const result = cleanVirtualEventArtifacts({ outputRoot: root });
  assert.equal(result.removedCurrent, 1);
  assert.deepEqual(fs.readFileSync(path.join(root, 'grcinsight-findings.json')), before['grcinsight-findings.json']);
  assert.deepEqual(fs.readFileSync(path.join(root, 'grcinsight-context.json')), before['grcinsight-context.json']);

  const validation = validateArtifacts(root);
  assert.equal(validation.valid, true, validation.failures.join('\n'));
  assert.match(fs.readFileSync(path.join(root, 'index.html'), 'utf8'), /cited in current report/);
  assert.match(fs.readFileSync(path.join(root, 'index.md'), 'utf8'), /cited in current report/);

  const after = snapshot(root);
  assert.deepEqual(cleanVirtualEventArtifacts({ outputRoot: root }).changedFiles, []);
  assert.deepEqual(snapshot(root), after);
});
