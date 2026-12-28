const { emittedOrigin } = require('../scripts/public-site');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');

const {
  fetchAllNews,
  fetchNewsSnapshot,
  INVALID_FEED_DATE_FALLBACK,
  loadSourceConfig,
  normalizeArticleDate,
  normalizeFeedDate,
  normalizeSummary,
  updateConfigLastUpdated,
  writeGeneratedNewsArtifacts,
} = require('../scripts/fetch-news');
const { extractValidCvesFromItem } = require('../scripts/exploitation-signals');
const {
  collectFacetFilterOptions,
  collectOperatorLanes,
  collectSourceCoverage,
  deriveArticleFacets,
  deriveAgeBucket,
  deriveHandoffCues,
  generateHTML,
} = require('../scripts/render-news-html');
const {
  SOURCE_COVERAGE_CONTRACT,
} = require('../scripts/generated-artifact-contracts');

test('fetch-news helpers can be imported without loading source config', () => {
  const modulePath = require.resolve('../scripts/fetch-news');
  const cachedModule = require.cache[modulePath];
  const originalExistsSync = fs.existsSync;
  let existsSyncCalls = 0;

  delete require.cache[modulePath];
  fs.existsSync = (...args) => {
    existsSyncCalls += 1;
    return originalExistsSync(...args);
  };

  try {
    const fetchNews = require('../scripts/fetch-news');

    assert.equal(typeof fetchNews.normalizeFeedDate, 'function');
    assert.equal(existsSyncCalls, 0);
  } finally {
    fs.existsSync = originalExistsSync;
    delete require.cache[modulePath];
    if (cachedModule) {
      require.cache[modulePath] = cachedModule;
    }
  }
});

test('fetchAllNews keeps successful source results when another source fails', async () => {
  const sourceConfig = {
    enabledRssSources: [
      { name: 'Healthy Source' },
      { name: 'Unavailable Source' },
    ],
    maxNewsItems: 30,
  };
  const errors = [];

  const result = await fetchAllNews({
    sourceConfig,
    fetchFeed: async (source) => {
      if (source.name === 'Unavailable Source') {
        throw new Error('upstream unavailable');
      }
      return [{
        title: 'Current security item',
        link: 'https://example.com/current',
        date: new Date('2026-07-22T10:00:00.000Z'),
        source: source.name,
        summary: '',
      }];
    },
    logger: { error: (...args) => errors.push(args.join(' ')) },
  });

  assert.equal(result.length, 1);
  assert.equal(result[0].source, 'Healthy Source');
  assert.match(errors[0], /Unavailable Source.*upstream unavailable/);
});

test('fetchAllNews rejects a total source outage before artifact generation', async () => {
  const sourceConfig = {
    enabledRssSources: [
      { name: 'Source One' },
      { name: 'Source Two' },
    ],
    maxNewsItems: 30,
  };

  await assert.rejects(
    fetchAllNews({
      sourceConfig,
      fetchFeed: async () => {
        throw new Error('upstream unavailable');
      },
      logger: { error() {} },
    }),
    /Failed to fetch all 2 enabled RSS sources/,
  );
});

test('fetchNewsSnapshot records the newest contribution from every successful source before the rolling cap', async () => {
  const sourceConfig = {
    enabledRssSources: [
      { name: 'Busy Source' },
      { name: 'Quiet Source' },
    ],
    maxNewsItems: 1,
  };

  const snapshot = await fetchNewsSnapshot({
    sourceConfig,
    fetchFeed: async (source) => source.name === 'Busy Source'
      ? [{
        title: 'Newest item',
        link: 'https://example.com/newest',
        date: new Date('2026-08-13T18:00:00.000Z'),
        source: source.name,
        summary: 'Newest item.',
      }]
      : [{
        title: 'Older quiet-source item',
        link: 'https://example.com/older',
        date: new Date('2026-08-01T12:00:00.000Z'),
        source: source.name,
        summary: 'Older item.',
      }],
    logger: { error() {} },
  });

  assert.equal(snapshot.newsItems.length, 1);
  assert.deepEqual(snapshot.sourceContributions, [
    { name: 'Busy Source', lastContributedAt: '2026-08-13T18:00:00.000Z' },
    { name: 'Quiet Source', lastContributedAt: '2026-08-01T12:00:00.000Z' },
  ]);
});

test('fetchAllNews preserves summaries through 4,096 UTF-16 units and never splits a grapheme', async () => {
  const summaries = [
    'Routine advisory.',
    'a'.repeat(4096),
    'b'.repeat(4097),
    `${'c'.repeat(4094)}🔒end`,
    `${'d'.repeat(4094)}e\u0301nd`,
    `${'e'.repeat(4092)}👩‍💻end`,
  ];
  const articles = summaries.map((summary, index) => ({
    title: 'Patch advisory',
    link: `https://example.com/advisory/${index}`,
    date: new Date('2026-08-13T18:00:00.000Z'),
    source: 'Vendor',
    summary,
  }));
  const items = await fetchAllNews({
    sourceConfig: { enabledRssSources: [{ name: 'Vendor' }], maxNewsItems: 10 },
    fetchFeed: async () => articles,
  });

  assert.deepEqual(articles.map((article) => article.summary), summaries);
  assert.deepEqual(items.slice(0, 2), articles.slice(0, 2));
  assert.equal(items[2].summary, `${'b'.repeat(4095)}…`);
  assert.equal(items[3].summary, `${'c'.repeat(4094)}…`);
  assert.equal(items[4].summary, `${'d'.repeat(4094)}…`);
  assert.equal(items[5].summary, `${'e'.repeat(4092)}…`);
});

test('fetchAllNews never turns a cut-off CVE into a different signal', async () => {
  const cases = [
    ['CVE-2026-1234', '5 applies.', []],
    ['cve-2026-12345', '6 applies.', []],
    ['CVE-2026-1234', 'extra text.', []],
    ['CVE-2026-1234', '_suffix.', []],
    [`CVE-2026-${'9'.repeat(4000)}`, '99 applies.', []],
    ['CVE-2026-12345', ' applies.', ['CVE-2026-12345']],
    ['cve-2026-1234', ', also affected.', ['CVE-2026-1234']],
  ];
  const articles = cases.map(([before, after], index) => ({
    title: 'Patch advisory',
    link: `https://example.com/advisory/${index}`,
    date: new Date('2026-08-13T18:00:00.000Z'),
    source: 'Vendor',
    summary: `${'a'.repeat(4094 - before.length)} ${before}${after}`,
  }));
  const items = await fetchAllNews({
    sourceConfig: { enabledRssSources: [{ name: 'Vendor' }], maxNewsItems: 10 },
    fetchFeed: async () => articles,
  });

  assert.deepEqual(extractValidCvesFromItem(articles[0]), ['CVE-2026-12345']);
  assert.deepEqual(items.map(extractValidCvesFromItem), cases.map(([, , expected]) => expected));
});

test('fetchNewsSnapshot excludes promotions before bounding advisory text and keeps source links', async () => {
  const advisory = {
    title: 'Vendor advisory',
    link: 'https://example.com/advisory',
    date: new Date('2026-08-13T18:00:00.000Z'),
    source: 'Vendor',
    summary: 'Patch now. '.repeat(100000),
    firstSeen: '2026-08-13T19:00:00.000Z',
    outboundLinks: [{ url: 'https://example.com/releases', label: 'Release notes' }],
  };
  const promotion = {
    ...advisory,
    link: 'https://example.com/promotion',
    date: new Date('2026-08-14T18:00:00.000Z'),
    summary: `${'Introduction. '.repeat(400)}[Virtual Event]`,
  };
  const snapshot = await fetchNewsSnapshot({
    sourceConfig: { enabledRssSources: [{ name: 'Vendor' }], maxNewsItems: 1 },
    fetchFeed: async () => [promotion, advisory],
  });

  assert.deepEqual(snapshot.sourceContributions, [
    { name: 'Vendor', lastContributedAt: advisory.date.toISOString() },
  ]);
  assert.equal(snapshot.newsItems[0].summary.length, 4096);
  assert.deepEqual(snapshot.newsItems, [{ ...advisory, summary: `${advisory.summary.slice(0, 4095)}…` }]);
  assert.match(generateHTML(snapshot.newsItems), /class="summary-continuation" href="https:\/\/example\.com\/advisory"/);
});

test('normalizeFeedDate preserves valid feed dates', () => {
  const date = normalizeFeedDate(
    'Wed, 17 Jun 2026 18:00:00 GMT',
    new Date('2026-06-01T00:00:00.000Z'),
  );

  assert.equal(date.toISOString(), '2026-06-17T18:00:00.000Z');
});

test('normalizeFeedDate falls back for invalid or missing feed dates', () => {
  const fallback = new Date('2026-06-17T12:00:00.000Z');

  assert.equal(normalizeFeedDate('not a date', fallback).toISOString(), fallback.toISOString());
  assert.equal(normalizeFeedDate(undefined, fallback).toISOString(), fallback.toISOString());
});

test('normalizeFeedDate uses a stable old default for malformed feed dates', () => {
  assert.equal(normalizeFeedDate('not a date'), INVALID_FEED_DATE_FALLBACK);
  assert.equal(INVALID_FEED_DATE_FALLBACK.toISOString(), '1970-01-01T00:00:00.000Z');
});

test('normalizeArticleDate falls back from malformed pubDate to isoDate', () => {
  const date = normalizeArticleDate({
    pubDate: 'not a date',
    isoDate: '2026-06-18T15:30:00.000Z',
  });

  assert.equal(date.toISOString(), '2026-06-18T15:30:00.000Z');
});

test('normalizeArticleDate uses the stable old fallback for malformed feed dates', () => {
  const date = normalizeArticleDate({
    pubDate: 'not a date',
  });

  assert.equal(date, INVALID_FEED_DATE_FALLBACK);
});

test('normalizeArticleDate uses isoDate when pubDate is missing', () => {
  const date = normalizeArticleDate({
    isoDate: '2026-06-18T15:45:00.000Z',
  });

  assert.equal(date.toISOString(), '2026-06-18T15:45:00.000Z');
});

test('normalizeSummary drops embedded feed styling and executable content', () => {
  const summary = normalizeSummary(`
    <style>/* Container */ .td-wrap { display: grid; }</style>
    <p>Security teams are reviewing the incident.</p>
    <script>alert('not summary content')</script>
  `);

  assert.equal(summary, 'Security teams are reviewing the incident.');
});

test('normalizeArticleDate uses parser date before the stable old fallback', () => {
  const date = normalizeArticleDate({
    date: '2026-06-18T16:30:00.000Z',
  });

  assert.equal(date.toISOString(), '2026-06-18T16:30:00.000Z');
});

test('loadSourceConfig bootstraps missing config with canonical RSS source shape', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sentrydigest-source-bootstrap-'));
  const configPath = path.join(tmpDir, 'config/news-sources.json');

  const result = loadSourceConfig({
    configPath,
    logger: { log() {} },
    now: new Date('2026-06-25T18:00:00.000Z'),
  });

  assert.equal(fs.existsSync(configPath), true);
  assert.equal(result.maxNewsItems, 30);
  assert.equal(result.enabledRssSources.length, result.config.sources.length);
  assert.equal(result.config.settings.lastUpdated, '2026-06-25T18:00:00.000Z');

  result.enabledRssSources.forEach((source) => {
    assert.equal(typeof source.name, 'string');
    assert.match(source.url, /^https?:\/\//);
    assert.equal('type' in source, false);
    assert.equal(source.enabled, true);
  });
});

test('updateConfigLastUpdated initializes missing settings while preserving existing fields', () => {
  const configWithoutSettings = {
    sources: [],
  };
  const configWithSettings = {
    sources: [],
    settings: {
      maxNewsItems: 10,
    },
  };

  updateConfigLastUpdated(configWithoutSettings, new Date('2026-06-25T19:00:00.000Z'));
  updateConfigLastUpdated(configWithSettings, new Date('2026-06-25T20:00:00.000Z'));

  assert.deepEqual(configWithoutSettings.settings, {
    lastUpdated: '2026-06-25T19:00:00.000Z',
  });
  assert.deepEqual(configWithSettings.settings, {
    maxNewsItems: 10,
    lastUpdated: '2026-06-25T20:00:00.000Z',
  });
});

test('writeGeneratedNewsArtifacts rejects invalid news data before writing artifacts', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sentrydigest-fetch-write-contract-'));
  const indexHtmlPath = path.join(tmpDir, 'index.html');
  const newsDataPath = path.join(tmpDir, 'news-data.json');
  const configPath = path.join(tmpDir, 'config/news-sources.json');
  const sourceConfig = {
    config: {
      sources: [
        { name: 'Example Security', url: 'https://example.com/feed.xml', enabled: true },
      ],
      settings: { maxNewsItems: 5 },
    },
    enabledRssSources: [
      { name: 'Example Security', url: 'https://example.com/feed.xml', enabled: true },
    ],
    maxNewsItems: 5,
  };

  assert.throws(
    () => writeGeneratedNewsArtifacts({
      newsItems: [
        {
          title: 'Older duplicate item',
          link: 'https://example.com/duplicate',
          source: 'Example Security',
          date: new Date('2026-06-17T00:30:00.000Z'),
        },
        {
          title: 'Newer duplicate item',
          link: 'https://example.com/duplicate',
          source: 'Example Security',
          date: new Date('2026-06-18T00:30:00.000Z'),
        },
      ],
      sourceConfig,
      indexHtmlPath,
      newsDataPath,
      configPath,
      logger: { log() {} },
      now: new Date('2026-06-18T01:00:00.000Z'),
    }),
    /duplicates link.*newest-first/
  );
  assert.equal(fs.existsSync(indexHtmlPath), false);
  assert.equal(fs.existsSync(newsDataPath), false);
  assert.equal(fs.existsSync(configPath), false);
  assert.deepEqual(sourceConfig.config.settings, { maxNewsItems: 5 });
});

test('generateHTML escapes feed-controlled article fields', () => {
  const html = generateHTML([
    {
      title: '<img src=x onerror=alert(1)>',
      link: 'https://example.com/story?x="bad"',
      date: new Date('2026-06-17T18:00:00.000Z'),
      source: 'Example <Security>',
      summary: '<script>alert("bad")</script>',
    },
  ]);

  assert.doesNotMatch(html, /<script>alert/);
  assert.doesNotMatch(html, /<img src=x/);
  assert.match(html, /&lt;script&gt;alert\(&quot;bad&quot;\)&lt;\/script&gt;/);
  assert.match(html, /&lt;img src=x onerror=alert\(1\)&gt;/);
  assert.match(html, /Example &lt;Security&gt;/);
});

test('generateHTML publishes discoverable project identity metadata', () => {
  const html = generateHTML([], {
    generatedAt: new Date('2026-06-17T18:00:00.000Z'),
  });

  assert.match(html, /<link rel="canonical" href="https:\/\/sentrydigest\.ricomanifesto\.com\/">/);
  assert.match(html, /<meta property="og:url" content="https:\/\/sentrydigest\.ricomanifesto\.com\/">/);
  assert.match(html, /<meta property="og:image" content="https:\/\/sentrydigest\.ricomanifesto\.com\/assets\/social-preview\.png">/);
  assert.match(html, /<meta name="twitter:card" content="summary_large_image">/);
  assert.match(html, /<meta name="twitter:image" content="https:\/\/sentrydigest\.ricomanifesto\.com\/assets\/social-preview\.png">/);
  assert.match(html, /<script type="application\/ld\+json">[\s\S]*"@type":"WebSite"[\s\S]*"name":"Michael Rico"[\s\S]*<\/script>/);
  const jsonLdMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(jsonLdMatch, 'expected JSON-LD script block');
  const jsonLd = JSON.parse(jsonLdMatch[1]);
  assert.deepEqual(jsonLd.author, {
    '@type': 'Person',
    '@id': 'https://ricomanifesto.com/#michael-rico',
    name: 'Michael Rico',
    url: 'https://ricomanifesto.com/',
    sameAs: [
      'https://github.com/ricomanifesto',
      'https://www.linkedin.com/in/ricomanifesto',
      'https://x.com/ricomanifesto',
    ],
  });
  assert.match(html, /<a href="https:\/\/ricomanifesto\.com\/">Michael Rico<\/a>/);
  assert.doesNotMatch(html, /\/Users\//);
});

test('generateHTML renders unsafe article titles without a link control', () => {
  const html = generateHTML([
    {
      title: 'Unsafe link',
      link: 'javascript:alert(1)',
      date: new Date('2026-06-17T18:00:00.000Z'),
      source: 'Example Security',
      summary: 'Story',
    },
  ]);

  assert.doesNotMatch(html, /href="javascript:/);
  assert.match(html, /<h2 class="news-title"><span>Unsafe link<\/span><\/h2>/);
  assert.doesNotMatch(html, /href="#"/);
});

test('deriveArticleFacets identifies operator severity, tags, vendors, and source signal', () => {
  const facets = deriveArticleFacets({
    title: 'Microsoft Exchange zero-day exploited by ransomware crew',
    link: 'https://security.example.com/microsoft-exchange-zero-day',
    date: new Date('2026-06-17T18:00:00.000Z'),
    source: 'SecurityWeek',
    summary: 'CVE-2026-1234 is under active exploitation in data breach investigations.',
  });

  assert.equal(facets.severity, 'Critical');
  assert.deepEqual(facets.tags, ['Ransomware', 'Vulnerability', 'Exploitation', 'Data Breach']);
  assert.deepEqual(facets.vendors, ['Microsoft']);
  assert.equal(facets.sourceSignal, 'Industry media');
});

test('deriveArticleFacets classifies Threatpost as industry media', () => {
  const facets = deriveArticleFacets({
    title: 'Threat intelligence teams track phishing campaign',
    link: 'https://threatpost.com/example-story',
    date: new Date('2026-06-17T18:00:00.000Z'),
    source: 'Threatpost',
    summary: 'Researchers observed credential harvesting infrastructure.',
  });

  assert.equal(facets.sourceSignal, 'Industry media');
});

test('deriveArticleFacets recognizes vulnerability wording without CVE IDs', () => {
  const singular = deriveArticleFacets({
    title: 'Vendor fixes authentication vulnerability in edge appliance',
    link: 'https://example.com/authentication-vulnerability',
    date: new Date('2026-06-17T18:00:00.000Z'),
    source: 'Example Security',
    summary: 'The vulnerability can expose administrator sessions.',
  });
  const plural = deriveArticleFacets({
    title: 'Several vulnerabilities affect popular VPN products',
    link: 'https://example.com/vpn-vulnerabilities',
    date: new Date('2026-06-17T18:00:00.000Z'),
    source: 'Example Security',
    summary: 'Administrators should review the advisories.',
  });

  assert.equal(singular.severity, 'Elevated');
  assert.ok(singular.tags.includes('Vulnerability'));
  assert.equal(plural.severity, 'Elevated');
  assert.ok(plural.tags.includes('Vulnerability'));
});

test('deriveArticleFacets does not mark generic critical asset mentions as Critical', () => {
  const facets = deriveArticleFacets({
    title: 'AI agents connect to critical business systems',
    link: 'https://example.com/ai-agents-business-systems',
    date: new Date('2026-06-17T18:00:00.000Z'),
    source: 'Example Security',
    summary: 'Security teams are reviewing governance for critical business systems.',
  });

  assert.equal(facets.severity, 'Monitor');
  assert.deepEqual(facets.tags, ['AI Security']);
});

test('deriveArticleFacets elevates flaw and exploit stories tagged as operational risks', () => {
  const facets = deriveArticleFacets({
    title: 'FFmpeg flaw exploited in video processing stacks',
    link: 'https://example.com/ffmpeg-flaw-exploited',
    date: new Date('2026-06-17T18:00:00.000Z'),
    source: 'Example Security',
    summary: 'Attackers are exploiting the flaw before some teams have patched affected servers.',
  });

  assert.equal(facets.severity, 'Elevated');
  assert.deepEqual(facets.tags, ['Vulnerability', 'Exploitation']);
});

test('deriveArticleFacets elevates bare exploit stories through exploitation tags', () => {
  const facets = deriveArticleFacets({
    title: 'Researchers publish exploit for appliance flaw',
    link: 'https://example.com/appliance-exploit',
    date: new Date('2026-06-17T18:00:00.000Z'),
    source: 'Example Security',
    summary: 'Security teams should review exposure before broad scanning begins.',
  });

  assert.equal(facets.severity, 'Elevated');
  assert.deepEqual(facets.tags, ['Vulnerability', 'Exploitation']);
});

test('deriveArticleFacets does not tag generic exchange incidents as Microsoft', () => {
  const facets = deriveArticleFacets({
    title: 'Cryptocurrency exchange discloses credential theft',
    link: 'https://example.com/crypto-exchange-incident',
    date: new Date('2026-06-17T18:00:00.000Z'),
    source: 'Example Security',
    summary: 'The exchange reported a data breach and reset user passwords after an identity incident.',
  });

  assert.deepEqual(facets.vendors, []);
  assert.deepEqual(facets.tags, ['Data Breach', 'Identity']);
});

test('deriveArticleFacets recognizes plural credential-theft wording', () => {
  const facets = deriveArticleFacets({
    title: 'Firewall sniffer used to steal credentials',
    link: 'https://example.com/firewall-credentials',
    date: new Date('2026-06-17T18:00:00.000Z'),
    source: 'Example Security',
    summary: 'Attackers harvested authentication secrets from compromised firewalls.',
  });

  assert.equal(facets.severity, 'Critical');
  assert.deepEqual(facets.tags, ['Data Breach', 'Identity']);
});

test('deriveArticleFacets does not treat compromised devices as data breaches', () => {
  const facets = deriveArticleFacets({
    title: 'Router botnet compromised thousands of outdated devices',
    link: 'https://example.com/router-botnet',
    date: new Date('2026-06-17T18:00:00.000Z'),
    source: 'Example Security',
    summary: 'The malware turned routers into proxies for malicious traffic.',
  });

  assert.equal(facets.severity, 'Elevated');
  assert.deepEqual(facets.tags, ['Malware']);
  assert.ok(!facets.tags.includes('Data Breach'));
});

test('deriveArticleFacets does not tag ordinary software packages as supply chain risks', () => {
  const facets = deriveArticleFacets({
    title: 'Windows feature update uses a small enablement package',
    link: 'https://example.com/windows-enablement-package',
    date: new Date('2026-06-17T18:00:00.000Z'),
    source: 'Example Security',
    summary: 'Administrators can upgrade managed devices using the package.',
  });

  assert.equal(facets.severity, 'Monitor');
  assert.deepEqual(facets.tags, []);
  assert.deepEqual(facets.vendors, ['Microsoft']);
});

test('deriveArticleFacets does not tag ordinary dependency updates as supply chain risks', () => {
  const facets = deriveArticleFacets({
    title: 'Application dependency update improves startup time',
    link: 'https://example.com/dependency-update',
    date: new Date('2026-06-17T18:00:00.000Z'),
    source: 'Example Security',
    summary: 'The release notes describe a routine dependency upgrade.',
  });

  assert.equal(facets.severity, 'Monitor');
  assert.deepEqual(facets.tags, []);
});

test('deriveArticleFacets does not tag Cisco IOS XE advisories as Apple', () => {
  const facets = deriveArticleFacets({
    title: 'Cisco IOS XE advisory warns of exploit attempts',
    link: 'https://example.com/cisco-ios-xe-advisory',
    date: new Date('2026-06-17T18:00:00.000Z'),
    source: 'Example Security',
    summary: 'Administrators should patch affected Cisco routers.',
  });

  assert.deepEqual(facets.vendors, ['Cisco']);
  assert.ok(!facets.vendors.includes('Apple'));
});

test('generateHTML renders escaped operator facets on article cards', () => {
  const html = generateHTML([
    {
      title: 'Cisco VPN flaw exploited in the wild',
      link: 'https://example.com/cisco-vpn',
      date: new Date('2026-06-17T18:00:00.000Z'),
      source: 'Example Security',
      summary: 'Attackers are exploiting a critical vulnerability affecting Cisco appliances.',
    },
  ]);

  assert.match(html, /data-severity="Critical"/);
  assert.match(html, /data-tags="Vulnerability,Exploitation"/);
  assert.match(html, /data-vendors="Cisco"/);
  assert.match(html, /data-source-signal="General source"/);
  assert.match(html, /<span class="severity severity-critical">Critical<\/span>/);
  assert.match(html, /<span class="chip">Cisco<\/span>/);
  assert.match(html, /<span class="chip">Vulnerability<\/span>/);
});

test('generateHTML renders escaped downstream handoff cues on article cards', () => {
  const html = generateHTML([
    {
      title: 'Microsoft Exchange zero-day exploited in data breach response',
      link: 'https://security.example.com/microsoft-exchange-zero-day',
      date: new Date('2026-06-17T18:00:00.000Z'),
      source: 'SecurityWeek',
      summary: 'SEC filings mention incident response, active exploitation, and stolen credentials.',
    },
  ]);

  assert.match(html, /data-handoff-cues="SentryInsight: incident watch,SentryInsight: vuln triage,SentryInsight: vendor watch,GRCInsight: governance watch"/);
  assert.match(html, /<div class="handoff-row" aria-label="Downstream handoff cues">/);
  assert.match(html, /<a class="handoff-cue" href="https:\/\/sentryinsight\.ricomanifesto\.com\/"[^>]*>SentryInsight: incident watch · general report<\/a>/);
  assert.match(html, /<a class="handoff-cue" href="https:\/\/grcinsight\.ricomanifesto\.com\/"[^>]*>GRCInsight: governance watch · general report<\/a>/);
});

test('generateHTML renders a source signal legend for present classifications', () => {
  const html = generateHTML([
    {
      title: 'Microsoft Exchange patch advisory',
      link: 'https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-1234',
      date: new Date('2026-06-17T18:00:00.000Z'),
      source: 'Microsoft',
      summary: 'Vendor guidance for administrators.',
    },
    {
      title: 'Researchers publish intrusion analysis',
      link: 'https://unit42.paloaltonetworks.com/example-research/',
      date: new Date('2026-06-17T17:00:00.000Z'),
      source: 'Unit 42',
      summary: 'Research team analysis of intrusion activity.',
    },
    {
      title: 'Security news roundup',
      link: 'https://www.bleepingcomputer.com/news/security/example/',
      date: new Date('2026-06-17T16:00:00.000Z'),
      source: 'Bleeping Computer',
      summary: 'Industry reporting on security activity.',
    },
    {
      title: 'Community security notes',
      link: 'https://example.com/security-notes',
      date: new Date('2026-06-17T15:00:00.000Z'),
      source: 'Example <Security>',
      summary: 'General monitoring notes.',
    },
  ]);

  assert.match(html, /<div class="digest-legend-group source-signal-legend" aria-label="Source signal legend">/);
  assert.match(html, /<div class="digest-legend-heading">Source signals<\/div>/);
  assert.match(html, /<span class="source-signal-name">Vendor advisory<\/span><span class="source-signal-detail">Vendor or product-owner guidance<\/span>/);
  assert.match(html, /<span class="source-signal-name">Research team<\/span><span class="source-signal-detail">Threat research or lab analysis<\/span>/);
  assert.match(html, /<span class="source-signal-name">Industry media<\/span><span class="source-signal-detail">Security news reporting<\/span>/);
  assert.match(html, /<span class="source-signal-name">General source<\/span><span class="source-signal-detail">Monitor for added context<\/span>/);
  assert.doesNotMatch(html, /Example <Security>/);
});

test('collectFacetFilterOptions returns deterministic severity, tag, vendor, and handoff options', () => {
  const options = collectFacetFilterOptions([
    {
      title: 'Microsoft Exchange zero-day exploited by ransomware crew',
      link: 'https://security.example.com/microsoft-exchange-zero-day',
      date: new Date('2026-06-17T18:00:00.000Z'),
      source: 'SecurityWeek',
      summary: 'CVE-2026-1234 is under active exploitation in data breach investigations.',
    },
    {
      title: 'AI agents connect to critical business systems',
      link: 'https://example.com/ai-agents-business-systems',
      date: new Date('2026-06-17T18:00:00.000Z'),
      source: 'Example Security',
      summary: 'Security teams are reviewing governance for critical business systems.',
    },
    {
      title: 'Weekly security podcast roundup',
      link: 'https://example.com/security-podcast-roundup',
      date: new Date('2026-06-17T17:00:00.000Z'),
      source: 'Example Security',
      summary: 'Researchers discuss general awareness topics.',
    },
  ]);

  assert.deepEqual(options.severities, ['Critical', 'Monitor']);
  assert.deepEqual(options.tags, ['AI Security', 'Data Breach', 'Exploitation', 'Ransomware', 'Vulnerability']);
  assert.deepEqual(options.vendors, ['Microsoft']);
  assert.deepEqual(options.handoffCues, [
    'SentryInsight: incident watch',
    'SentryInsight: vuln triage',
    'SentryInsight: vendor watch',
    'GRCInsight: governance watch',
    'SentryInsight: monitor',
  ]);
});

test('collectSourceCoverage returns deterministic source counts', () => {
  const coverage = collectSourceCoverage([
    {
      title: 'First story',
      link: 'https://example.com/first',
      date: new Date('2026-06-17T18:00:00.000Z'),
      source: 'Example Security',
      summary: 'Story one.',
    },
    {
      title: 'Second story',
      link: 'https://example.com/second',
      date: new Date('2026-06-17T18:00:00.000Z'),
      source: 'Example Security',
      summary: 'Story two.',
    },
    {
      title: 'Third story',
      link: 'https://example.com/third',
      date: new Date('2026-06-17T18:00:00.000Z'),
      source: 'Another Source',
      summary: 'Story three.',
    },
  ]);

  assert.deepEqual(coverage, [
    { source: 'Example Security', count: 2 },
    { source: 'Another Source', count: 1 },
  ]);
});

test('collectSourceCoverage includes configured sources with zero articles', () => {
  const coverage = collectSourceCoverage([
    {
      title: 'First story',
      link: 'https://example.com/first',
      date: new Date('2026-06-17T18:00:00.000Z'),
      source: 'Example Security',
      summary: 'Story one.',
    },
  ], ['Quiet Feed', 'Example Security']);

  assert.deepEqual(coverage, [
    { source: 'Example Security', count: 1 },
    { source: 'Quiet Feed', count: 0 },
  ]);
});

test('collectSourceCoverage ignores malformed entries while counting valid sources', () => {
  const coverage = collectSourceCoverage([
    null,
    [],
    { source: 'Example Security' },
  ], ['Example Security', 'Quiet Source']);

  assert.deepEqual(coverage, [
    { source: 'Example Security', count: 1 },
    { source: 'Quiet Source', count: 0 },
  ]);
});

test('deriveHandoffCues identifies downstream incident and governance relevance', () => {
  const cues = deriveHandoffCues({
    title: 'Microsoft Exchange zero-day exploited in data breach response',
    link: 'https://security.example.com/microsoft-exchange-zero-day',
    date: new Date('2026-06-17T18:00:00.000Z'),
    source: 'SecurityWeek',
    summary: 'SEC filings mention incident response, active exploitation, and stolen credentials.',
  });

  assert.deepEqual(cues, [
    'SentryInsight: incident watch',
    'SentryInsight: vuln triage',
    'SentryInsight: vendor watch',
    'GRCInsight: governance watch',
  ]);
});

test('deriveHandoffCues returns a stable monitor cue for low-signal articles', () => {
  const cues = deriveHandoffCues({
    title: 'Weekly security podcast roundup',
    link: 'https://example.com/security-podcast-roundup',
    date: new Date('2026-06-17T18:00:00.000Z'),
    source: 'Example Security',
    summary: 'Researchers discuss general awareness topics.',
  });

  assert.deepEqual(cues, ['SentryInsight: monitor']);
});

test('collectOperatorLanes returns deterministic lane counts and latest articles', () => {
  const lanes = collectOperatorLanes([
    {
      title: 'Malformed date incident should not become latest',
      link: 'https://example.com/malformed-incident',
      date: new Date('invalid'),
      source: 'Example Security',
      summary: 'Incident response teams are investigating stolen credentials.',
    },
    {
      title: 'Ransomware crew steals credentials from exchange',
      link: 'https://example.com/incident',
      date: new Date('2026-06-17T18:00:00.000Z'),
      source: 'Example Security',
      summary: 'Incident response teams are investigating stolen credentials.',
    },
    {
      title: 'Cisco VPN vulnerability patched by vendor',
      link: 'https://example.com/vuln',
      date: new Date('2026-06-17T17:00:00.000Z'),
      source: 'Example Security',
      summary: 'CVE-2026-1234 affects exposed appliances.',
    },
    {
      title: 'Regulator opens privacy compliance audit',
      link: 'https://example.com/grc',
      date: new Date('2026-06-17T16:00:00.000Z'),
      source: 'Example Security',
      summary: 'Governance teams are reviewing regulatory filings.',
    },
  ]);

  assert.deepEqual(lanes, [
    {
      cue: 'SentryInsight: incident watch',
      label: 'Incident watch',
      count: 2,
      latestTitle: 'Ransomware crew steals credentials from exchange',
      latestLink: 'https://example.com/incident',
      destination: emittedOrigin('SentryInsight'),
      destinationLabel: 'general report',
    },
    {
      cue: 'SentryInsight: vuln triage',
      label: 'Vulnerability triage',
      count: 1,
      latestTitle: 'Cisco VPN vulnerability patched by vendor',
      latestLink: 'https://example.com/vuln',
      destination: emittedOrigin('SentryInsight'),
      destinationLabel: 'general report',
    },
    {
      cue: 'GRCInsight: governance watch',
      label: 'Governance watch',
      count: 1,
      latestTitle: 'Regulator opens privacy compliance audit',
      latestLink: 'https://example.com/grc',
      destination: emittedOrigin('GRCInsight'),
      destinationLabel: 'general report',
    },
  ]);
});

test('deriveAgeBucket returns deterministic operator age buckets', () => {
  const generatedAt = new Date('2026-06-17T18:00:00.000Z');

  assert.deepEqual(deriveAgeBucket(new Date('2026-06-17T17:30:00.000Z'), generatedAt), {
    label: 'Fresh',
    detail: '30m old',
  });
  assert.deepEqual(deriveAgeBucket(new Date('2026-06-16T18:00:00.000Z'), generatedAt), {
    label: 'Recent',
    detail: '1d old',
  });
  assert.deepEqual(deriveAgeBucket(new Date('2026-06-13T17:59:00.000Z'), generatedAt), {
    label: 'Older',
    detail: '4d old',
  });
  assert.deepEqual(deriveAgeBucket(new Date('invalid'), generatedAt), {
    label: 'Undated',
    detail: 'date unavailable',
  });
  assert.deepEqual(deriveAgeBucket(INVALID_FEED_DATE_FALLBACK, generatedAt), {
    label: 'Undated',
    detail: 'date unavailable',
  });
});

test('generateHTML renders active filter summary and reset wiring', () => {
  const html = generateHTML([
    {
      title: 'Microsoft Exchange zero-day exploited in data breach response',
      link: 'https://security.example.com/microsoft-exchange-zero-day',
      date: new Date('2026-06-17T18:00:00.000Z'),
      source: 'SecurityWeek',
      summary: 'SEC filings mention incident response, active exploitation, and stolen credentials.',
    },
  ], { generatedAt: new Date('2026-06-17T18:00:00.000Z') });

  assert.match(html, /<div id="activeFilters" class="active-filters" role="list" aria-label="Active filter chips" hidden><\/div>/);
  assert.match(html, /<div id="filterStatusAnnouncement" class="sr-only" role="status" aria-live="polite" aria-atomic="true">Showing 1 of 1 article\.<\/div>/);
  assert.match(html, /<button id="resetFilters" class="btn reset-filters" type="button" hidden>Reset filters<\/button>/);
  assert.match(html, /<button id="emptyResetFilters" class="btn empty-reset-filters" type="button">Reset filters<\/button>/);
  assert.match(html, /const activeFilters = q\('#activeFilters'\)/);
  assert.match(html, /const filterStatusAnnouncement = q\('#filterStatusAnnouncement'\)/);
  assert.match(html, /const resetFilters = q\('#resetFilters'\)/);
  assert.match(html, /const emptyResetFilters = q\('#emptyResetFilters'\)/);
  assert.match(html, /function renderActiveFilters\(\)/);
  assert.match(html, /chip\.className = 'active-filter-chip'/);
  assert.match(html, /chip\.setAttribute\('role', 'listitem'\)/);
  assert.match(html, /chipText\.textContent = filterLabels\[key\] \+ ': ' \+ label/);
  assert.match(html, /const clearButton = document\.createElement\('button'\)/);
  assert.match(html, /clearButton\.className = 'active-filter-clear'/);
  assert.match(html, /clearButton\.type = 'button'/);
  assert.match(html, /clearButton\.setAttribute\('data-filter-key', key\)/);
  assert.match(html, /clearButton\.setAttribute\('aria-label', 'Clear ' \+ filterLabels\[key\] \+ ': ' \+ label \+ ' filter'\)/);
  assert.match(html, /clearButton\.textContent = '×'/);
  assert.match(html, /activeFilters\.addEventListener\('click', function\(event\)/);
  assert.match(html, /const key = target\.getAttribute\('data-filter-key'\)/);
  assert.match(html, /if \(filterControls\[key\]\) filterControls\[key\]\.value = ''/);
  assert.match(html, /resetFilters\.hidden = activeFiltersList\.length === 0/);
  assert.match(html, /function clearFilters\(options\)/);
  assert.match(html, /control\.value = ''/);
  assert.match(html, /if \(resetFilters\) resetFilters\.addEventListener\('click', function\(\)\{ clearFilters\(\{ focusRecoveryTarget: true \}\); \}\)/);
  assert.match(html, /if \(emptyResetFilters\) emptyResetFilters\.addEventListener\('click', function\(\)\{ clearFilters\(\{ focusRecoveryTarget: true \}\); \}\)/);
  assert.match(html, /const totalArticleLabel = total === 1 \? 'article' : 'articles'/);
  assert.match(html, /function getFilterStatusText\(visible, total, actionLabel, emptyFilteredStatusText\)/);
  assert.match(html, /return actionLabel \? actionLabel \+ ' ' \+ resultText : resultText/);
  assert.match(html, /function update\(statusActionLabel\)/);
  assert.match(html, /const safeStatusActionLabel = typeof statusActionLabel === 'string' \? statusActionLabel : ''/);
  assert.match(html, /if \(filterStatusAnnouncement\) filterStatusAnnouncement\.textContent = getFilterStatusText\(visible, total, safeStatusActionLabel, emptyFilteredStatusText\)/);
  assert.match(html, /update\('Filters reset\.'\)/);
  assert.match(html, /const clearedLabel = filterLabels\[key\] \|\| 'Selected'/);
  assert.match(html, /const clearedValue = filterControls\[key\] \? getControlLabel\(filterControls\[key\]\) : ''/);
  assert.match(html, /const clearedStatus = clearedValue \? 'Cleared ' \+ clearedLabel \+ ': ' \+ clearedValue \+ ' filter\.' : 'Cleared ' \+ clearedLabel \+ ' filter\.'/);
  assert.match(html, /update\(clearedStatus\)/);
  assert.match(html, /renderActiveFilters\(\);\s+renderFilterInsights\(visibleCards, hasAnyFilter\);\s+updateOperatorLanes\(visibleCards\);\s+syncQueryState\(\);/);
});

test('generateHTML renders visible result context wiring', () => {
  const html = generateHTML([
    {
      title: 'Microsoft Exchange zero-day exploited in data breach response',
      link: 'https://security.example.com/microsoft-exchange-zero-day',
      date: new Date('2026-06-17T18:00:00.000Z'),
      source: 'SecurityWeek',
      summary: 'SEC filings mention incident response, active exploitation, and stolen credentials.',
    },
    {
      title: 'Cisco VPN vulnerability patched by vendor',
      link: 'https://security.example.com/cisco-vpn-vulnerability',
      date: new Date('2026-06-17T17:00:00.000Z'),
      source: 'SecurityWeek',
      summary: 'CVE-2026-1234 affects exposed appliances.',
    },
  ], { generatedAt: new Date('2026-06-17T18:00:00.000Z') });

  assert.match(html, /<div id="filterInsights" class="filter-insights" role="status" aria-live="polite" aria-atomic="true" hidden><\/div>/);
  assert.match(html, /const filterInsights = q\('#filterInsights'\)/);
  assert.match(html, /function incrementCount\(counts, value\)/);
  assert.match(html, /function collectListCounts\(counts, values\)/);
  assert.match(html, /function appendInsightGroup\(label, counts, limit\)/);
  assert.match(html, /function renderFilterInsights\(visibleCards, hasAnyFilter\)/);
  assert.match(html, /filterInsights\.hidden = visibleCards\.length === 0 \|\| !hasAnyFilter/);
  assert.match(html, /const visibleCards = \[\]/);
  assert.match(html, /if \(show\) \{\s+visible\+\+;\s+visibleCards\.push\(record\);/);
  assert.match(html, /collectListCounts\(topicCounts, record\.tagsList\)/);
  assert.match(html, /collectListCounts\(vendorCounts, record\.vendorsList\)/);
  assert.match(html, /collectListCounts\(handoffCounts, record\.handoffList\)/);
  assert.match(html, /renderFilterInsights\(visibleCards, hasAnyFilter\)/);
});

test('generateHTML renders escaped source coverage and RSS clarity', () => {
  const html = generateHTML([
    {
      title: 'First story',
      link: 'https://example.com/first',
      date: new Date('2026-06-17T18:00:00.000Z'),
      source: 'Example <Security>',
      summary: 'Story one.',
    },
    {
      title: 'Second story',
      link: 'https://example.com/second',
      date: new Date('2026-06-17T17:00:00.000Z'),
      source: 'Example <Security>',
      summary: 'Story two.',
    },
    {
      title: 'Third story',
      link: 'https://example.com/third',
      date: new Date('2026-06-17T16:00:00.000Z'),
      source: 'Another Source',
      summary: 'Story three.',
    },
  ], { generatedAt: new Date('2026-06-17T18:00:00.000Z') });

  assert.ok(html.includes(`<section class="${SOURCE_COVERAGE_CONTRACT.sectionClass}" aria-label="RSS source coverage">`));
  assert.ok(html.includes(`<button class="source-count" type="button" ${SOURCE_COVERAGE_CONTRACT.buttonDataAttribute}="Example &lt;Security&gt;" aria-label="Filter to Example &lt;Security&gt; source, 2 articles" aria-pressed="false">Example &lt;Security&gt; <strong>2</strong></button>`));
  assert.ok(html.includes(`<button class="source-count" type="button" ${SOURCE_COVERAGE_CONTRACT.buttonDataAttribute}="Another Source" aria-label="Filter to Another Source source, 1 article" aria-pressed="false">Another Source <strong>1</strong></button>`));
  assert.match(html, /<a class="feed-link" href="\.\/feed\.xml" aria-label="Open RSS feed with 3 latest articles">RSS feed <span class="feed-link-count">3 items<\/span><\/a>/);
  assert.doesNotMatch(html, /Example <Security>/);
});

test('generateHTML keeps non-contributing feeds visible as inert health metadata', () => {
  const html = generateHTML([
    {
      title: 'First story',
      link: 'https://example.com/first',
      date: new Date('2026-06-17T18:00:00.000Z'),
      source: 'Example <Security>',
      summary: 'Story one.',
    },
  ], {
    generatedAt: new Date('2026-06-17T18:00:00.000Z'),
    sourceNames: ['Quiet <Feed>', 'Example <Security>'],
  });

  assert.ok(html.includes(`<button class="source-count" type="button" ${SOURCE_COVERAGE_CONTRACT.buttonDataAttribute}="Example &lt;Security&gt;" aria-label="Filter to Example &lt;Security&gt; source, 1 article" aria-pressed="false">Example &lt;Security&gt; <strong>1</strong></button>`));
  assert.match(html, /data-health-status="unobserved" data-quiet-for-days="">Quiet &lt;Feed&gt; quiet · no contribution recorded; feed status unknown/);
  assert.ok(html.includes('<div class="source-health-summary" data-active-sources="1" data-quiet-sources="1">'));
  assert.ok(html.includes('<span><strong>1</strong> active feed</span>'));
  assert.ok(html.includes('<span><strong>1</strong> quiet feed</span>'));
  assert.doesNotMatch(html, /data-source-filter="Quiet &lt;Feed&gt;"/);
  assert.doesNotMatch(html, /Quiet <Feed>/);
});

test('generateHTML renders escaped operator scan lanes', () => {
  const html = generateHTML([
    {
      title: 'Ransomware crew steals credentials from exchange',
      link: 'https://example.com/incident',
      date: new Date('2026-06-17T18:00:00.000Z'),
      source: 'Example Security',
      summary: 'Incident response teams are investigating stolen credentials.',
    },
    {
      title: 'Cisco VPN vulnerability patched by vendor',
      link: 'https://example.com/vuln',
      date: new Date('2026-06-17T17:00:00.000Z'),
      source: 'Example Security',
      summary: 'CVE-2026-1234 affects exposed appliances.',
    },
    {
      title: 'Regulator opens <privacy> compliance audit',
      link: 'javascript:alert(1)',
      date: new Date('2026-06-17T16:00:00.000Z'),
      source: 'Example Security',
      summary: 'Governance teams are reviewing regulatory filings.',
    },
  ], { generatedAt: new Date('2026-06-17T18:00:00.000Z') });

  assert.match(html, /<section class="operator-lanes" aria-label="Operator scan lanes">/);
  assert.match(html, /<article class="operator-lane" data-lane="Incident watch" data-lane-cue="SentryInsight: incident watch">/);
  assert.match(html, /<article class="operator-lane" data-lane="Vulnerability triage" data-lane-cue="SentryInsight: vuln triage">/);
  assert.match(html, /<article class="operator-lane" data-lane="Governance watch" data-lane-cue="GRCInsight: governance watch">/);
  assert.match(html, /<span class="operator-lane-count" data-lane-count><strong>1<\/strong> item<\/span>/);
  assert.match(html, /<a href="https:\/\/example\.com\/incident" class="operator-lane-link" data-lane-link>Ransomware crew steals credentials from exchange<\/a>/);
  assert.match(html, /Ransomware crew steals credentials from exchange/);
  assert.match(html, /Cisco VPN vulnerability patched by vendor/);
  assert.match(html, /Regulator opens &lt;privacy&gt; compliance audit/);
  assert.doesNotMatch(html, /href="#"/);
  assert.doesNotMatch(html, /javascript:alert/);
});

test('generateHTML treats the malformed feed date fallback as undated', () => {
  const html = generateHTML([
    {
      title: 'Malformed date feed item',
      link: 'https://example.com/malformed-date',
      date: INVALID_FEED_DATE_FALLBACK,
      source: 'Example Security',
      summary: 'A feed item without a usable publication date.',
    },
  ], { generatedAt: new Date('2026-06-17T18:00:00.000Z') });

  assert.match(html, /data-age-bucket="Undated"/);
  assert.match(html, /<span class="chip age-chip"><span data-age-label>Undated<\/span> · <span data-age-detail>date unavailable<\/span><\/span>/);
  assert.match(html, /<option value="Undated">Undated<\/option>/);
});

test('generateHTML renders long summaries as accessible expandable content', () => {
  const longSummary = `${'Security teams should prioritize exposed VPN appliances. '.repeat(6)}<script>alert(1)</script> Review complete.`;
  const html = generateHTML([
    {
      title: 'VPN exploitation campaign expands',
      link: 'https://example.com/vpn-exploitation',
      date: new Date('2026-06-17T18:00:00.000Z'),
      source: 'Example Security',
      summary: longSummary,
    },
  ]);

  assert.match(html, /<details class="summary-disclosure">/);
  assert.match(html, /<summary class="summary-toggle" aria-controls="summary-full-0">/);
  assert.match(html, /<span class="summary-preview-text">Security teams should prioritize exposed VPN appliances/);
  assert.match(html, /<span class="summary-action">Show full summary<\/span>/);
  assert.match(html, /details\[open\] \.summary-action \{ display: none; \}/);
  assert.match(html, /<p class="news-summary summary-full" id="summary-full-0">/);
  assert.doesNotMatch(html, /<p class="news-summary summary-preview"/);
  assert.doesNotMatch(html, /data-summary-toggle/);
  assert.doesNotMatch(html, /<script>alert\(1\)<\/script>/);
  assert.match(html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
});

test('generateHTML splits expanded summary content without duplicating the preview', () => {
  const previewText = 'Security teams should prioritize exposed VPN appliances and patch externally managed edge devices before broad scanning starts';
  const summary = `${previewText} because attackers are chaining the flaw with stolen credentials across incident response cases.`;
  const html = generateHTML([
    {
      title: 'VPN exploitation campaign expands',
      link: 'https://example.com/vpn-exploitation',
      date: new Date('2026-06-17T18:00:00.000Z'),
      source: 'Example Security',
      summary,
    },
  ]);

  const previewMatch = html.match(/<span class="summary-preview-text">([^<]+)<\/span>/);
  const remainderMatch = html.match(/<p class="news-summary summary-full" id="summary-full-0">([^<]+)<\/p>/);

  assert.ok(previewMatch);
  assert.ok(remainderMatch);
  assert.ok(summary.startsWith(previewMatch[1]));
  assert.ok(summary.endsWith(remainderMatch[1]));
  assert.ok(!remainderMatch[1].startsWith(previewMatch[1]));
});

test('generateHTML expands production-shaped fetched summaries', () => {
  const fetchedSummary = `${'Security teams should prioritize exposed VPN appliances and review incident timelines. '.repeat(3).slice(0, 200)}...`;
  assert.equal(fetchedSummary.length, 203);

  const html = generateHTML([
    {
      title: 'Fetched summary advisory',
      link: 'https://example.com/fetched-summary-advisory',
      date: new Date('2026-06-17T18:00:00.000Z'),
      source: 'Example Security',
      summary: fetchedSummary,
    },
  ]);

  assert.match(html, /<details class="summary-disclosure">/);
  assert.match(html, /<summary class="summary-toggle" aria-controls="summary-full-0">/);
  assert.match(html, /<span class="summary-preview-text">Security teams should prioritize exposed VPN appliances/);
  assert.match(html, /<p class="news-summary summary-full" id="summary-full-0">/);
});

test('generateHTML leaves short summaries as plain escaped content', () => {
  const html = generateHTML([
    {
      title: 'Brief advisory',
      link: 'https://example.com/brief-advisory',
      date: new Date('2026-06-17T18:00:00.000Z'),
      source: 'Example Security',
      summary: 'Patch exposed systems <quickly>.',
    },
  ]);

  assert.match(html, /<p class="news-summary">Patch exposed systems &lt;quickly&gt;\.<\/p>/);
  assert.doesNotMatch(html, /<details class="summary-disclosure"/);
  assert.doesNotMatch(html, /<p class="news-summary summary-full"/);
});

test('fetchNewsSnapshot retains prior non-promotion articles for a single failed source and records observations', async () => {
  const sourceConfig = {
    enabledRssSources: [
      { name: 'Healthy Source' },
      { name: 'Flaky Source' },
    ],
    maxNewsItems: 10,
  };
  const previousNewsItems = [
    {
      title: 'Retained advisory from prior snapshot',
      link: 'https://example.com/flaky-retained',
      date: new Date('2026-08-12T10:00:00.000Z'),
      source: 'Flaky Source',
      summary: 'Prior security reporting.',
    },
    {
      title: '[Virtual Event] Register now',
      link: 'https://example.com/flaky-promo',
      date: new Date('2026-08-13T10:00:00.000Z'),
      source: 'Flaky Source',
      summary: 'Promotional webinar.',
    },
    {
      title: 'Old healthy item',
      link: 'https://example.com/old-healthy',
      date: new Date('2026-08-11T10:00:00.000Z'),
      source: 'Healthy Source',
      summary: 'Should not duplicate live fetch.',
    },
  ];

  const snapshot = await fetchNewsSnapshot({
    sourceConfig,
    previousNewsItems,
    fetchFeed: async (source) => {
      if (source.name === 'Flaky Source') {
        throw new Error('upstream timeout');
      }
      return [{
        title: 'Fresh healthy advisory',
        link: 'https://example.com/fresh-healthy',
        date: new Date('2026-08-13T12:00:00.000Z'),
        source: source.name,
        summary: 'Current item.',
      }];
    },
    logger: { error() {} },
  });

  assert.deepEqual(
    snapshot.newsItems.map((item) => item.link),
    ['https://example.com/fresh-healthy', 'https://example.com/flaky-retained'],
  );
  assert.deepEqual(snapshot.sourceObservations, [
    {
      name: 'Healthy Source',
      fetchSucceeded: true,
      error: null,
      fetchedEligibleCount: 1,
      retainedFallbackCount: 0,
      selectedItemCount: 1,
    },
    {
      name: 'Flaky Source',
      fetchSucceeded: false,
      error: 'upstream timeout',
      fetchedEligibleCount: 0,
      retainedFallbackCount: 1,
      selectedItemCount: 1,
    },
  ]);

  // A total live outage still fails closed even when previousNewsItems are present.
  await assert.rejects(
    fetchNewsSnapshot({
      sourceConfig,
      previousNewsItems,
      fetchFeed: async () => {
        throw new Error('all feeds down');
      },
      logger: { error() {} },
    }),
    /Failed to fetch all 2 enabled RSS sources/,
  );
});

test('generateHTML omits duplicated data-title and data-summary attributes on cards', () => {
  const longSummary = `${'Security teams are reviewing affected gateway appliances across production networks. '.repeat(250)}UniqueTailToken`;
  const html = generateHTML([
    {
      title: 'Gateway firmware security advisory',
      link: 'https://example.com/gateway-advisory',
      date: new Date('2026-06-17T18:00:00.000Z'),
      source: 'Example Security',
      summary: longSummary,
    },
  ], { generatedAt: new Date('2026-06-17T18:00:00.000Z') });

  assert.doesNotMatch(html, /\bdata-title=/);
  assert.doesNotMatch(html, /\bdata-summary=/);
  // Rendered card HTML must not serialize the summary twice (would exceed 2.0x summary length).
  const articleMatch = html.match(/<article\b[\s\S]*?<\/article>/);
  assert.ok(articleMatch);
  assert.ok(
    articleMatch[0].length < longSummary.length * 1.35,
    `expected compact article markup < ${Math.round(longSummary.length * 1.35)}B, got ${articleMatch[0].length}B`,
  );
  assert.ok(articleMatch[0].includes('UniqueTailToken'));
});

test('fetchNewsSnapshot is invariant to source arrival-order permutations under equal timestamps and canonical URL collisions', async () => {
  const createRng = (seed) => {
    let state = seed >>> 0;
    return () => {
      state = (state + 0x6D2B79F5) >>> 0;
      let t = Math.imul(state ^ (state >>> 15), 1 | state);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };
  const shuffle = (arr, rng) => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rng() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  const { normalizeArticleUrl } = require('../scripts/reporting-identity');
  const tiedDate = new Date('2026-08-13T12:00:00.000Z');
  const feedBySource = new Map([
    ['Alpha Feed', [
      { title: 'Shared advisory', link: 'https://example.com/advisory#alpha', date: tiedDate, source: 'Alpha Feed', summary: 'Alpha text.' },
      { title: 'Tie item B', link: 'https://example.com/tie-b', date: tiedDate, source: 'Alpha Feed', summary: 'Tie B.' },
    ]],
    ['Beta Feed', [
      { title: 'Shared advisory', link: 'https://EXAMPLE.COM:443/advisory#beta', date: tiedDate, source: 'Beta Feed', summary: 'Beta text.' },
      { title: 'Tie item A', link: 'https://example.com/tie-a', date: tiedDate, source: 'Beta Feed', summary: 'Tie A.' },
    ]],
    ['Gamma Feed', [
      { title: 'Tie item C', link: 'https://example.com/tie-c', date: tiedDate, source: 'Gamma Feed', summary: 'Tie C.' },
      { title: 'Newer lead', link: 'https://example.com/newest', date: new Date('2026-08-13T13:00:00.000Z'), source: 'Gamma Feed', summary: 'Newest.' },
    ]],
  ]);
  const baseSources = Array.from(feedBySource.keys()).map((name, idx) => ({
    name,
    url: `https://feeds.example.com/source-${idx}.xml`,
    enabled: true,
    lastContributedAt: null,
  }));

  const runForSources = async (sources) => {
    const snapshot = await fetchNewsSnapshot({
      sourceConfig: {
        config: { sources, settings: { maxNewsItems: 4 } },
        configPath: '/tmp/news-sources.json',
        enabledRssSources: sources,
        maxNewsItems: 4,
      },
      fetchFeed: async (source) => feedBySource.get(source.name),
      logger: { error() {} },
    });
    return snapshot.newsItems;
  };

  const baseline = await runForSources(baseSources);
  // Canonical URL collision deduplicated to 1 entry, total capped at maxNewsItems = 4.
  assert.equal(baseline.length, 4);
  const canonicalUrls = baseline.map((item) => normalizeArticleUrl(item.link));
  assert.equal(new Set(canonicalUrls).size, 4);

  const baselineJson = JSON.stringify(baseline);
  const rng = createRng(987654321);
  for (let trial = 0; trial < 24; trial += 1) {
    const permuted = await runForSources(shuffle(baseSources, rng));
    assert.equal(JSON.stringify(permuted), baselineJson, `permutation ${trial} produced different newsItems`);
  }
});
