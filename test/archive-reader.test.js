const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const cheerio = require('cheerio');
const { renderArchivePage, renderArchiveIndex, refreshArchivePresentation, writeArchiveIndex, summarizeArchiveIssue } = require('../scripts/digest-archive');
const { generateHTML, renderArticleCard } = require('../scripts/render-news-html');
const { articleFragment } = require('../scripts/reporting-identity');

const { emittedOrigin } = require('../scripts/public-site');

const article = {
  title: 'NetScaler CVE-2026-88779 actively exploited',
  summary: 'Incident response teams investigate stolen credentials.',
  link: 'https://example.com/netscaler', source: 'Example', date: '2026-10-04T12:00:00.000Z',
};
const manifest = {
  schema_version: 1, issue_date: '2026-10-04', generated_at: '2026-10-04T15:00:00.000Z',
  articles: [{ ...article, id: articleFragment(article.link) }],
};

test('retained issues share reader controls and preserve dated evidence identity', () => {
  const $ = cheerio.load(renderArchivePage(manifest, ['2026-10-03', '2026-10-04', '2026-10-05']));
  for (const selector of ['#search', '#sourceFilter', '#themeToggle', '#resetFilters', '#emptyResetFilters']) {
    assert.equal($(selector).length, 1, selector);
  }
  assert.equal($('link[rel="canonical"]').attr('href'), `${emittedOrigin('SentryDigest')}archive/2026-10-04/`);
  assert.equal($('article.news-item').attr('id'), manifest.articles[0].id);
  assert.equal($('.news-title a').attr('href'), article.link);
  assert.equal($('.news-title a').text(), article.title);
  assert.equal($('.news-summary').text().trim(), article.summary);
  assert.equal($('.item-permalink').attr('href'), `#${manifest.articles[0].id}`);
  assert.equal($('a[rel="prev"]').attr('href'), '../2026-10-03/');
  assert.equal($('a[rel="next"]').attr('href'), '../2026-10-05/');
  assert.equal($('.brand img').attr('src'), '../../assets/icon.svg');
  assert.equal($('.issue-trail-cadence').length, 0);
  assert.match($('.issue-strip').text(), /Retained issue/);
  assert.match($('.handoff-cue').first().text(), /CVE reference/);
});

test('only verified issue and CVE pairs link cards and lanes to the dated report', () => {
  const origin = emittedOrigin('SentryInsight');
  const issue = {
    ...manifest,
    issue_date: '2026-08-13',
    generated_at: '2026-08-13T15:00:00.000Z',
    articles: [{ ...article, title: 'VMware CVE-2026-59310 actively exploited' }],
  };
  function checkLinks(html, cve, report, pin = true) {
    const $ = cheerio.load(html);
    const card = $('.handoff-cue[data-handoff-cue="SentryInsight: incident watch"]');
    const lane = $('[data-lane-cue="SentryInsight: incident watch"] [data-lane-destination]');
    for (const link of [card, lane]) {
      assert.equal(link.attr('href'), pin ? `${report}#${cve.toLowerCase()}` : report);
      assert.ok(link.text().endsWith(`· CVE reference: ${cve}`));
    }
    assert.equal($('.handoff-cue[data-handoff-cue="SentryInsight: vuln triage"]').attr('href'), origin);
  }

  const html = renderArchivePage(issue);
  checkLinks(html, 'CVE-2026-59310', `${origin}reports/2026-08-13.html`);
  assert.equal(renderArchivePage(issue), html);
  checkLinks(renderArchivePage({ ...issue, articles: [article] }), 'CVE-2026-88779', origin);
  checkLinks(generateHTML(issue.articles, { generatedAt: issue.generated_at }), 'CVE-2026-59310', origin, false);

  // Both CVEs appear on August 17. Only the SAP link is verified for August 18.
  const followUp = {
    ...issue,
    issue_date: '2026-08-18',
    generated_at: '2026-08-18T15:00:00.000Z',
    articles: [{ ...article, title: 'SAP CVE-2026-58231 actively exploited' }],
  };
  checkLinks(renderArchivePage({ ...issue, issue_date: '2026-08-18' }), 'CVE-2026-59310', origin);
  checkLinks(renderArchivePage(followUp), 'CVE-2026-58231', `${origin}reports/2026-08-17.html`);
  checkLinks(renderArchivePage({ ...followUp, issue_date: '2026-08-19' }), 'CVE-2026-58231', origin);
  checkLinks(generateHTML(followUp.articles, { generatedAt: followUp.generated_at }), 'CVE-2026-58231', origin, false);

  const repeated = {
    ...manifest,
    issue_date: '2026-12-16',
    generated_at: '2026-12-16T15:00:00.000Z',
    articles: [{ ...article, title: 'CVE-2026-131524 actively exploited' }],
  };
  checkLinks(renderArchivePage(repeated), 'CVE-2026-131524', `${origin}reports/2026-12-16.html`);
  checkLinks(renderArchivePage({ ...repeated, issue_date: '2026-12-17' }), 'CVE-2026-131524', origin);

  const $ = cheerio.load(renderArticleCard(issue.articles[0], 0, issue.generated_at, {
    retained: false, issueDate: '2026-08-13',
  }));
  assert.equal($('.handoff-cue[data-handoff-cue="SentryInsight: incident watch"]').attr('href'), origin);
});

test('archive index shares brand and theme with static issue links', () => {
  const $ = cheerio.load(renderArchiveIndex([{ issue_date: '2026-10-04', article_count: 1 }]));
  assert.equal($('#themeToggle').length, 1);
  assert.equal($('.brand img').attr('src'), '../assets/icon.svg');
  assert.equal($('h1').text(), 'Previous issues');
  assert.equal($('main ol a').attr('href'), './2026-10-04/');
  assert.equal($('#search').length, 0);
});

test('presentation refresh leaves all historical JSON bytes unchanged and updates adjacent navigation', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'reader-refresh-'));
  const before = new Map();
  for (const date of ['2026-10-03', '2026-10-04', '2026-10-05']) {
    const dir = path.join(root, 'archive', date);
    fs.mkdirSync(dir, { recursive: true });
    const file = path.join(dir, 'index.json');
    const data = JSON.stringify({ ...manifest, issue_date: date, generated_at: `${date}T15:00:00.000Z` });
    fs.writeFileSync(file, data);
    before.set(file, data);
  }
  refreshArchivePresentation(root);
  for (const [file, bytes] of before) assert.equal(fs.readFileSync(file, 'utf8'), bytes);
  const first = cheerio.load(fs.readFileSync(path.join(root, 'archive/2026-10-03/index.html'), 'utf8'));
  assert.equal(first('a[rel="prev"]').length, 0);
  assert.equal(first('a[rel="next"]').attr('href'), '../2026-10-04/');
  const last = cheerio.load(fs.readFileSync(path.join(root, 'archive/2026-10-05/index.html'), 'utf8'));
  assert.equal(last('a[rel="next"]').length, 0);
});

test('handoff labels distinguish general reports, verified CVEs, and unverified references', () => {
  const governance = { ...article, title: 'tenfold Identity Governance adds features', summary: 'Governance tooling update.' };
  for (const [cves, expected] of [[null, 'CVE reference'], [[], 'general report'], [['CVE-2026-88779'], 'CVE analysis']]) {
    const $ = cheerio.load(generateHTML([article, governance], {
      generatedAt: new Date(manifest.generated_at), currentInsightCves: cves,
      insightContext: { mode: 'current', manifest_generated_at: '2026-10-04T12:00:00Z', edition_verified: true },
    }));
    const incident = $('.handoff-cue').filter((_, el) => $(el).text().includes('incident watch')).first();
    assert.match(incident.text(), new RegExp(expected));
    if (cves?.length) assert.match(incident.attr('href'), /#cve-2026-88779$/);
    const grc = $(`.handoff-cue[href="${emittedOrigin('GRCInsight')}"]`);
    assert.match(grc.text(), /general report/);
    assert.match($('[data-lane="Governance watch"] [data-lane-destination]').text(), /general report/);
  }
});

test('historical context links use the emitted origin without rewriting snapshot provenance', () => {
  const historical = {
    ...manifest,
    schema_version: 2,
    insight_context: {
      schema_version: 2,
      mode: 'retained',
      checked_at: '2026-10-04T15:00:00.000Z',
      report_date: '2026-10-03',
      manifest_generated_at: '2026-10-03T12:00:00.000Z',
      report_url: 'https://ricomanifesto.github.io/SentryInsight/',
    },
  };
  const before = JSON.stringify(historical);
  const $ = cheerio.load(renderArchivePage(historical));
  assert.equal($('.insight-context-link').attr('href'), emittedOrigin('SentryInsight'));
  assert.equal($('.insight-context time').attr('datetime'), historical.insight_context.manifest_generated_at);
  assert.equal(JSON.stringify(historical), before);
});

test('renderArchiveIndex renders local search controls, enriched metadata, and backward-compatible summaries', () => {
  const minimal = cheerio.load(renderArchiveIndex([{ issue_date: '2026-10-04', article_count: 1 }]));
  assert.equal(minimal('section.archive-controls[aria-label="Filter retained issues"]').length, 1);
  assert.equal(minimal('#archiveSearch').attr('type'), 'search');
  assert.equal(minimal('#archiveSourceFilter option').length, 1);
  assert.equal(minimal('#archiveResetFilters').attr('type'), 'button');
  assert.equal(minimal('#archiveFilterStatus').text().trim(), 'Showing 1 of 1 retained issue.');
  assert.equal(minimal('#archiveEmptyFiltered[hidden]').length, 1);
  assert.equal(minimal('ol.archive-issues#archiveIssues li.archive-issue-item').length, 1);
  assert.equal(minimal('li.archive-issue-item').attr('data-issue-date'), '2026-10-04');
  assert.equal(minimal('li.archive-issue-item').attr('data-sources'), '');
  assert.equal(minimal('li.archive-issue-item').attr('data-cves'), '');
  assert.equal(minimal('li.archive-issue-item').attr('data-search'), '2026-10-04 october 4, 2026');
  assert.equal(minimal('.archive-issue-headline').length, 0);
  assert.equal(minimal('.archive-issue-meta').length, 0);

  const enrichedHtml = renderArchiveIndex([
    {
      issue_date: '2026-10-03',
      article_count: 2,
      sources: ['Unit 42', 'Bleeping Computer'],
      cves: ['cve-2026-22222', 'CVE-2026-11111'],
      headlines: ['Zero-day patch issued for gateway', 'Ransomware update'],
    },
    {
      issue_date: '2026-10-04',
      article_count: 6,
      sources: ['Wiz Research', 'Unit 42', 'Rapid7', 'Dark Reading', 'Cloudflare Security', 'Bleeping Computer'],
      cves: ['CVE-2026-88779', 'CVE-2026-88780', 'CVE-2026-88781', 'CVE-2026-88782', 'CVE-2026-88783'],
      headlines: ['NetScaler CVE-2026-88779 actively exploited', 'Second headline'],
    },
  ]);
  assert.doesNotMatch(enrichedHtml, /\bfetch\s*\(/);
  const $ = cheerio.load(enrichedHtml);
  const sourceOptions = $('#archiveSourceFilter option').map((_, el) => $(el).attr('value')).get();
  assert.deepEqual(sourceOptions, [
    '',
    'Bleeping Computer',
    'Cloudflare Security',
    'Dark Reading',
    'Rapid7',
    'Unit 42',
    'Wiz Research',
  ]);
  assert.equal($('#archiveFilterStatus').text().trim(), 'Showing 2 of 2 retained issues.');

  const items = $('#archiveIssues > li.archive-issue-item');
  assert.equal(items.length, 2);
  const newest = items.eq(0);
  assert.equal(newest.attr('data-issue-date'), '2026-10-04');
  assert.equal(
    newest.attr('data-sources'),
    'Bleeping Computer|Cloudflare Security|Dark Reading|Rapid7|Unit 42|Wiz Research',
  );
  assert.equal(
    newest.attr('data-cves'),
    'CVE-2026-88779,CVE-2026-88780,CVE-2026-88781,CVE-2026-88782,CVE-2026-88783',
  );
  assert.match(newest.attr('data-search'), /netscaler cve-2026-88779 actively exploited/);
  assert.match(newest.attr('data-search'), /second headline/);
  assert.match(newest.attr('data-search'), /wiz research/);
  assert.equal(newest.find('.archive-issue-headline').text().trim(), 'NetScaler CVE-2026-88779 actively exploited');
  assert.match(newest.find('.archive-issue-sources').text(), /\+1 more/);
  assert.equal(newest.find('.archive-cve-badge').length, 4);
  assert.equal(newest.find('.archive-cve-more').text().trim(), '+1 more CVE');
});

test('summarizeArchiveIssue and cached refreshArchivePresentation preserve enriched index metadata', (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'archive-index-enrich-'));
  const cacheDir = fs.mkdtempSync(path.join(os.tmpdir(), 'archive-index-cache-'));
  const previousCacheDir = process.env.SENTRYDIGEST_CACHE_DIR;
  process.env.SENTRYDIGEST_CACHE_DIR = cacheDir;
  t.after(() => {
    if (previousCacheDir === undefined) delete process.env.SENTRYDIGEST_CACHE_DIR;
    else process.env.SENTRYDIGEST_CACHE_DIR = previousCacheDir;
    fs.rmSync(root, { recursive: true, force: true });
    fs.rmSync(cacheDir, { recursive: true, force: true });
  });

  const summary = summarizeArchiveIssue('2026-10-04', [
    {
      title: '  NetScaler cve-2026-88779 actively exploited  ',
      summary: 'Follow-up mentions CVE-2026-10001 and CVE-2026-88779.',
      source: '  Unit 42 ',
    },
    {
      title: 'Cloud identity briefing',
      summary: 'No CVE mentioned here.',
      source: 'Bleeping Computer',
    },
  ]);
  assert.deepEqual(summary, {
    issue_date: '2026-10-04',
    article_count: 2,
    sources: ['Bleeping Computer', 'Unit 42'],
    cves: ['CVE-2026-10001', 'CVE-2026-88779'],
    headlines: ['NetScaler cve-2026-88779 actively exploited', 'Cloud identity briefing'],
  });

  const dir = path.join(root, 'archive', '2026-10-04');
  fs.mkdirSync(dir, { recursive: true });
  const manifestPath = path.join(dir, 'index.json');
  const rawManifest = JSON.stringify({
    schema_version: 1,
    issue_date: '2026-10-04',
    generated_at: '2026-10-04T15:00:00.000Z',
    articles: [
      { ...article, id: articleFragment(article.link), summary: 'Details on cve-2026-99001 and CVE-2026-88779.' },
    ],
  }, null, 2);
  fs.writeFileSync(manifestPath, rawManifest);

  // Cold refresh populates archive/index.html and render cache.
  refreshArchivePresentation(root);
  const coldHtml = fs.readFileSync(path.join(root, 'archive', 'index.html'), 'utf8');
  const $cold = cheerio.load(coldHtml);
  assert.equal($cold('li.archive-issue-item').attr('data-sources'), 'Example');
  assert.equal($cold('li.archive-issue-item').attr('data-cves'), 'CVE-2026-88779,CVE-2026-99001');
  assert.match($cold('li.archive-issue-item').attr('data-search'), /netscaler cve-2026-88779 actively exploited/);

  // Warm cached refresh must preserve identical enriched archive/index.html and leave index.json untouched.
  refreshArchivePresentation(root);
  assert.equal(fs.readFileSync(path.join(root, 'archive', 'index.html'), 'utf8'), coldHtml);
  assert.equal(fs.readFileSync(manifestPath, 'utf8'), rawManifest);

  // Direct writeArchiveIndex without precomputed summaries also produces identical enriched HTML.
  fs.unlinkSync(path.join(root, 'archive', 'index.html'));
  writeArchiveIndex(root);
  assert.equal(fs.readFileSync(path.join(root, 'archive', 'index.html'), 'utf8'), coldHtml);
});
