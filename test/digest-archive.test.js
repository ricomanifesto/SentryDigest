const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');

const {
  RENDERER_DIGEST_FILES,
  articleFragment,
  refreshArchivePresentation,
  writeDigestArchive,
} = require('../scripts/digest-archive');

const FIRST_ARTICLE = {
  title: 'Critical vendor flaw exploited',
  link: 'https://example.com/security/advisory',
  date: '2026-08-13T20:00:00.000Z',
  source: 'Example Security',
  summary: 'Attackers are exploiting the issue.',
  firstSeen: '2026-08-13T20:30:00.000Z',
};

const CURRENT_INSIGHT_CONTEXT = {
  schema_version: 2,
  mode: 'current',
  checked_at: '2026-08-13T21:00:00.000Z',
  report_date: '2026-08-13',
  manifest_generated_at: '2026-08-13T20:54:18Z',
  report_url: 'https://ricomanifesto.github.io/SentryInsight/',
};

const STALE_INSIGHT_CONTEXT = {
  ...CURRENT_INSIGHT_CONTEXT,
  mode: 'stale',
};

test('dated digest archives accumulate a UTC day and render stable no-JS evidence', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'sentrydigest-archive-'));
  const first = writeDigestArchive({
    newsItems: [FIRST_ARTICLE],
    outputRoot: root,
    generatedAt: new Date('2026-08-13T21:00:00.000Z'),
    insightContext: CURRENT_INSIGHT_CONTEXT,
  });

  const secondArticle = {
    ...FIRST_ARTICLE,
    title: 'Follow-up analysis of vendor flaw',
    link: 'https://research.example.net/follow-up',
    source: 'Research Team',
    date: '2026-08-13T21:30:00.000Z',
  };
  const second = writeDigestArchive({
    newsItems: [secondArticle],
    outputRoot: root,
    generatedAt: new Date('2026-08-13T22:00:00.000Z'),
    insightContext: CURRENT_INSIGHT_CONTEXT,
  });

  assert.equal(first.issueDate, '2026-08-13');
  assert.equal(second.issueDate, '2026-08-13');
  const issueRoot = path.join(root, 'archive', '2026-08-13');
  const manifest = JSON.parse(fs.readFileSync(path.join(issueRoot, 'index.json')));
  const html = fs.readFileSync(path.join(issueRoot, 'index.html'), 'utf8');
  const archiveIndex = fs.readFileSync(path.join(root, 'archive', 'index.html'), 'utf8');

  assert.equal(manifest.schema_version, 2);
  assert.equal(manifest.issue_date, '2026-08-13');
  assert.deepEqual(manifest.insight_context, CURRENT_INSIGHT_CONTEXT);
  assert.equal(manifest.articles.length, 2);
  assert.match(html, /Digest for August 13, 2026/);
  assert.match(html, new RegExp(`id="${articleFragment(FIRST_ARTICLE.link)}"`));
  assert.match(html, /href="https:\/\/example\.com\/security\/advisory"/);
  assert.match(html, /rel="noopener noreferrer"/);
  assert.doesNotMatch(html, /class="insight-context"/);
  assert.doesNotMatch(html, /fetch\(/);
  assert.match(archiveIndex, /Previous issues/);
  assert.match(archiveIndex, /href="\.\/2026-08-13\/"/);
  assert.match(archiveIndex, /<ol class="archive-issues" id="archiveIssues">[\s\S]*href="\.\/2026-08-13\/"/);
  assert.doesNotMatch(archiveIndex, /fetch\(/);
});

test('dated digest archive output is byte-identical for the same inputs', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'sentrydigest-archive-stable-'));
  const options = {
    newsItems: [FIRST_ARTICLE],
    outputRoot: root,
    generatedAt: new Date('2026-08-13T21:00:00.000Z'),
    insightContext: CURRENT_INSIGHT_CONTEXT,
  };

  writeDigestArchive(options);
  const issueRoot = path.join(root, 'archive', '2026-08-13');
  const firstJson = fs.readFileSync(path.join(issueRoot, 'index.json'));
  const firstHtml = fs.readFileSync(path.join(issueRoot, 'index.html'));
  writeDigestArchive(options);

  assert.deepEqual(fs.readFileSync(path.join(issueRoot, 'index.json')), firstJson);
  assert.deepEqual(fs.readFileSync(path.join(issueRoot, 'index.html')), firstHtml);
});

test('dated digest archives reject unsafe original URLs', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'sentrydigest-archive-url-'));

  assert.throws(
    () => writeDigestArchive({
      newsItems: [{ ...FIRST_ARTICLE, link: 'javascript:alert(1)' }],
      outputRoot: root,
      generatedAt: new Date('2026-08-13T21:00:00.000Z'),
      insightContext: CURRENT_INSIGHT_CONTEXT,
    }),
    /http or https URL/,
  );
});

test('new issues stamp actionable context without rewriting historical schema-one issues', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'sentrydigest-archive-context-'));
  const historicalRoot = path.join(root, 'archive', '2026-08-12');
  fs.mkdirSync(historicalRoot, { recursive: true });
  const historicalManifest = `${JSON.stringify({
    schema_version: 1,
    issue_date: '2026-08-12',
    generated_at: '2026-08-12T21:00:00.000Z',
    articles: [],
  }, null, 2)}\n`;
  fs.writeFileSync(path.join(historicalRoot, 'index.json'), historicalManifest);
  fs.writeFileSync(path.join(historicalRoot, 'index.html'), '<!doctype html><title>Historical issue</title>\n');

  writeDigestArchive({
    newsItems: [FIRST_ARTICLE],
    outputRoot: root,
    generatedAt: new Date('2026-08-13T21:00:00.000Z'),
    insightContext: STALE_INSIGHT_CONTEXT,
  });

  const currentRoot = path.join(root, 'archive', '2026-08-13');
  const manifest = JSON.parse(fs.readFileSync(path.join(currentRoot, 'index.json'), 'utf8'));
  const html = fs.readFileSync(path.join(currentRoot, 'index.html'), 'utf8');
  assert.equal(fs.readFileSync(path.join(historicalRoot, 'index.json'), 'utf8'), historicalManifest);
  assert.equal(manifest.schema_version, 2);
  assert.deepEqual(manifest.insight_context, STALE_INSIGHT_CONTEXT);
  assert.match(
    html,
    /<a class="insight-context-link" href="https:\/\/sentryinsight\.ricomanifesto\.com\/" target="_blank" rel="noopener noreferrer">SentryInsight context<\/a>/,
  );
  assert.match(html, /data-context-mode="stale"/);
});

test('incremental archive presentation skips unchanged writes, reacts to mutations, and isolates cache outside outputRoot', (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'sentrydigest-incremental-'));
  const cacheDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sentrydigest-cache-'));
  const previousCacheDir = process.env.SENTRYDIGEST_CACHE_DIR;
  process.env.SENTRYDIGEST_CACHE_DIR = cacheDir;
  t.after(() => {
    if (previousCacheDir === undefined) delete process.env.SENTRYDIGEST_CACHE_DIR;
    else process.env.SENTRYDIGEST_CACHE_DIR = previousCacheDir;
    fs.rmSync(root, { recursive: true, force: true });
    fs.rmSync(cacheDir, { recursive: true, force: true });
  });

  const makeIssueArticle = (date, slug, title) => ({
    ...FIRST_ARTICLE,
    title,
    link: `https://example.com/security/${slug}`,
    date: `${date}T12:00:00.000Z`,
    firstSeen: `${date}T12:05:00.000Z`,
  });

  const dates = ['2026-08-11', '2026-08-12', '2026-08-13'];
  for (const date of dates) {
    writeDigestArchive({
      newsItems: [makeIssueArticle(date, date, `Advisory for ${date}`)],
      outputRoot: root,
      generatedAt: new Date(`${date}T21:00:00.000Z`),
      insightContext: { ...CURRENT_INSIGHT_CONTEXT, checked_at: `${date}T21:00:00.000Z`, report_date: date },
    });
  }

  assert.equal(fs.existsSync(path.join(root, '.cache')), false, 'must not create .cache inside outputRoot');
  assert.equal(fs.existsSync(path.join(cacheDir, 'digest-archive-v1.json')), true, 'must persist render cache in configured cache dir');

  const trackedPaths = [
    ...dates.map((date) => path.join(root, 'archive', date, 'index.html')),
    path.join(root, 'archive', 'index.html'),
    path.join(root, 'sitemap.xml'),
  ];
  const backdated = new Date('2026-01-01T00:00:00.000Z');
  const beforeBytes = new Map();
  const beforeStats = new Map();
  for (const filePath of trackedPaths) {
    fs.utimesSync(filePath, backdated, backdated);
    beforeBytes.set(filePath, fs.readFileSync(filePath));
    const stat = fs.statSync(filePath);
    beforeStats.set(filePath, { ino: stat.ino, mtimeMs: stat.mtimeMs });
  }

  // Warm repeat refresh must produce identical bytes and skip rewriting untouched files.
  refreshArchivePresentation(root);
  for (const filePath of trackedPaths) {
    assert.deepEqual(fs.readFileSync(filePath), beforeBytes.get(filePath));
    const stat = fs.statSync(filePath);
    assert.equal(stat.ino, beforeStats.get(filePath).ino, `inode changed unexpectedly for ${filePath}`);
    assert.equal(stat.mtimeMs, beforeStats.get(filePath).mtimeMs, `mtime changed unexpectedly for ${filePath}`);
  }

  // Mutating one issue manifest updates only that issue's HTML and leaves neighbors untouched.
  const midManifestPath = path.join(root, 'archive', '2026-08-12', 'index.json');
  const midManifest = JSON.parse(fs.readFileSync(midManifestPath, 'utf8'));
  midManifest.articles[0].title = 'Updated advisory title for 2026-08-12';
  fs.writeFileSync(midManifestPath, `${JSON.stringify(midManifest, null, 2)}\n`);

  refreshArchivePresentation(root);
  assert.match(
    fs.readFileSync(path.join(root, 'archive', '2026-08-12', 'index.html'), 'utf8'),
    /Updated advisory title for 2026-08-12/,
  );
  for (const untouchedDate of ['2026-08-11', '2026-08-13']) {
    const htmlPath = path.join(root, 'archive', untouchedDate, 'index.html');
    const stat = fs.statSync(htmlPath);
    assert.equal(stat.ino, beforeStats.get(htmlPath).ino, `untouched issue ${untouchedDate} was rewritten`);
    assert.equal(stat.mtimeMs, beforeStats.get(htmlPath).mtimeMs, `untouched issue ${untouchedDate} mtime changed`);
  }

  // Adding a new issue updates the new issue and its immediate predecessor's next link,
  // while leaving earlier issues untouched.
  const midHtmlPath = path.join(root, 'archive', '2026-08-12', 'index.html');
  fs.utimesSync(midHtmlPath, backdated, backdated);
  const midStatBefore = fs.statSync(midHtmlPath);

  writeDigestArchive({
    newsItems: [makeIssueArticle('2026-08-14', '2026-08-14', 'Advisory for 2026-08-14')],
    outputRoot: root,
    generatedAt: new Date('2026-08-14T21:00:00.000Z'),
    insightContext: { ...CURRENT_INSIGHT_CONTEXT, checked_at: '2026-08-14T21:00:00.000Z', report_date: '2026-08-14' },
  });

  assert.match(
    fs.readFileSync(path.join(root, 'archive', '2026-08-13', 'index.html'), 'utf8'),
    /rel="next" href="\.\.\/2026-08-14\/"/,
  );
  assert.match(
    fs.readFileSync(path.join(root, 'archive', '2026-08-14', 'index.html'), 'utf8'),
    /rel="prev" href="\.\.\/2026-08-13\/"/,
  );
  assert.equal(fs.statSync(path.join(root, 'archive', '2026-08-11', 'index.html')).ino, beforeStats.get(path.join(root, 'archive', '2026-08-11', 'index.html')).ino);
  assert.equal(fs.statSync(midHtmlPath).ino, midStatBefore.ino);
  assert.equal(fs.statSync(midHtmlPath).mtimeMs, midStatBefore.mtimeMs);

  // Repeating identical writeDigestArchive skips rewriting sitemap.xml and archive/index.html.
  const sitemapPath = path.join(root, 'sitemap.xml');
  const archiveIndexPath = path.join(root, 'archive', 'index.html');
  fs.utimesSync(sitemapPath, backdated, backdated);
  fs.utimesSync(archiveIndexPath, backdated, backdated);
  const sitemapStatBefore = fs.statSync(sitemapPath);
  const archiveIndexStatBefore = fs.statSync(archiveIndexPath);

  writeDigestArchive({
    newsItems: [makeIssueArticle('2026-08-14', '2026-08-14', 'Advisory for 2026-08-14')],
    outputRoot: root,
    generatedAt: new Date('2026-08-14T21:00:00.000Z'),
    insightContext: { ...CURRENT_INSIGHT_CONTEXT, checked_at: '2026-08-14T21:00:00.000Z', report_date: '2026-08-14' },
  });
  assert.equal(fs.statSync(sitemapPath).ino, sitemapStatBefore.ino);
  assert.equal(fs.statSync(sitemapPath).mtimeMs, sitemapStatBefore.mtimeMs);
  assert.equal(fs.statSync(archiveIndexPath).ino, archiveIndexStatBefore.ino);
  assert.equal(fs.statSync(archiveIndexPath).mtimeMs, archiveIndexStatBefore.mtimeMs);
  assert.equal(fs.existsSync(path.join(root, '.cache')), false);

  // Corrupt cache file degrades silently and still produces valid output.
  fs.writeFileSync(path.join(cacheDir, 'digest-archive-v1.json'), '{not-valid-json');
  assert.doesNotThrow(() => refreshArchivePresentation(root));
});

test('archive render cache key covers every local module behind a cached page', () => {
  const repoRoot = path.resolve(__dirname, '..');
  // digest-archive also writes other artifacts. These modules never reach a cached page or its summary.
  const unrelatedModules = [
    'scripts/cve-discovery-leads.js',
    'scripts/digest-bundle.js',
    'scripts/grc-sync-context.js',
  ];
  // A fresh process loads only digest-archive, so modules used elsewhere in this file do not count.
  const output = execFileSync(
    process.execPath,
    ['-e', "require('./scripts/digest-archive'); console.log(JSON.stringify(Object.keys(require.cache)))"],
    { cwd: repoRoot, encoding: 'utf8' },
  );
  const loaded = JSON.parse(output)
    .map((filePath) => path.relative(repoRoot, filePath).split(path.sep).join('/'))
    .filter((filePath) => !filePath.split('/').includes('node_modules'));

  assert.deepEqual(loaded.sort(), [...RENDERER_DIGEST_FILES, ...unrelatedModules].sort());
});

test('dated digest archive sitemap includes archive index once between homepage and sorted dated issues', (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'sentrydigest-archive-sitemap-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));

  const writeIssue = (date) => writeDigestArchive({
    newsItems: [{
      ...FIRST_ARTICLE,
      link: `https://example.com/security/${date}`,
      date: `${date}T20:00:00.000Z`,
      firstSeen: `${date}T20:30:00.000Z`,
    }],
    outputRoot: root,
    generatedAt: new Date(`${date}T21:00:00.000Z`),
    insightContext: {
      ...CURRENT_INSIGHT_CONTEXT,
      checked_at: `${date}T21:00:00.000Z`,
      report_date: date,
    },
  });

  writeIssue('2026-08-14');
  writeIssue('2026-08-13');

  const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  assert.deepEqual(locs, [
    'https://sentrydigest.ricomanifesto.com/',
    'https://sentrydigest.ricomanifesto.com/archive/',
    'https://sentrydigest.ricomanifesto.com/archive/2026-08-13/',
    'https://sentrydigest.ricomanifesto.com/archive/2026-08-14/',
  ]);
  assert.match(
    sitemap,
    /<url>\n    <loc>https:\/\/sentrydigest\.ricomanifesto\.com\/archive\/<\/loc>\n    <changefreq>daily<\/changefreq>\n  <\/url>/,
  );
});
