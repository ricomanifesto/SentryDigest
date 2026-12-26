const assert = require('node:assert/strict');
const { spawn, spawnSync } = require('node:child_process');
const crypto = require('node:crypto');
const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const cheerio = require('cheerio');

const { classifyTrackedPath } = require('../scripts/build-static-artifact');
const { generateHTML } = require('../scripts/render-news-html');
const { articleFragment, normalizeArticleUrl } = require('../scripts/reporting-identity');
const { validateArtifacts } = require('../scripts/validate-artifacts');

const REPO_ROOT = path.join(__dirname, '..');
const CONTRACT_PATH = path.join(REPO_ROOT, 'contracts', 'digest-bundle-v1.json');
const VERIFIER_PATH = path.join(REPO_ROOT, 'contracts', 'digest-bundle-verifier-v1.py');
const CONTRACTS_README_PATH = path.join(REPO_ROOT, 'contracts', 'README.md');

function makeTempDir(t, prefix) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), prefix));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return dir;
}

function runVerifier(args) {
  return spawnSync('python3', [VERIFIER_PATH, ...args], {
    cwd: REPO_ROOT,
    encoding: 'utf8',
  });
}

function runVerifierAsync(args) {
  return new Promise((resolve, reject) => {
    const child = spawn('python3', [VERIFIER_PATH, ...args], {
      cwd: REPO_ROOT,
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    const stdout = [];
    const stderr = [];
    child.stdout.on('data', (chunk) => stdout.push(chunk));
    child.stderr.on('data', (chunk) => stderr.push(chunk));
    child.on('error', reject);
    child.on('close', (status) => {
      resolve({
        status,
        stdout: Buffer.concat(stdout).toString('utf8'),
        stderr: Buffer.concat(stderr).toString('utf8'),
      });
    });
  });
}

function sha256Hex(value) {
  return crypto.createHash('sha256').update(value, 'utf8').digest('hex');
}

const SAMPLE_NEWS = [
  {
    title: 'Critical vendor flaw CVE-2026-99101 and cve-2026-10002 exploited in attacks',
    link: 'HTTPS://Example.COM:443/security/advisory#reader',
    date: '2026-12-05T20:33:30.000Z',
    source: 'Bleeping Computer',
    summary: 'Threat actors exploited CVE-2026-99101 \u2014 urgent patching required for Microsoft Azure.',
    firstSeen: '2026-12-05T21:08:46.267Z',
  },
  {
    title: 'Regulators publish privacy compliance guidance',
    link: 'https://www.darkreading.com/cyber-risk/privacy-compliance-guidance',
    date: '2026-12-05T18:00:00.000Z',
    source: 'Dark Reading',
    summary: 'New audit and GDPR privacy reporting timelines take effect next quarter.',
    firstSeen: '2026-12-05T19:00:00.000Z',
  },
];

const SAMPLE_CONFIG = {
  sources: [
    {
      name: 'Bleeping Computer',
      url: 'https://www.bleepingcomputer.com/feed/',
      enabled: true,
      lastContributedAt: '2026-12-05T20:33:30.000Z',
    },
    {
      name: 'Dark Reading',
      url: 'https://www.darkreading.com/rss.xml',
      enabled: true,
      lastContributedAt: '2026-12-05T18:00:00.000Z',
    },
    {
      name: 'Krebs on Security',
      url: 'https://krebsonsecurity.com/feed/',
      enabled: true,
      lastContributedAt: '2026-12-02T15:17:48.000Z',
    },
    {
      name: 'Disabled Source',
      url: 'https://disabled.example.com/feed.xml',
      enabled: false,
      lastContributedAt: null,
    },
  ],
  settings: {
    maxNewsItems: 30,
    lastUpdated: '2026-12-06T12:13:27.484Z',
  },
};

const SAMPLE_FEED_INFO = {
  schema_version: 1,
  title: 'SentryDigest RSS Feed',
  url: 'https://sentrydigest.ricomanifesto.com/feed.xml',
  itemCount: 2,
  sources: ['Bleeping Computer', 'Dark Reading'],
  sourceHealth: [
    {
      name: 'Bleeping Computer',
      itemCount: 1,
      lastContributedAt: '2026-12-05T20:33:30.000Z',
      status: 'active',
      quietForDays: 0,
    },
    {
      name: 'Dark Reading',
      itemCount: 1,
      lastContributedAt: '2026-12-05T18:00:00.000Z',
      status: 'active',
      quietForDays: 0,
    },
    {
      name: 'Krebs on Security',
      itemCount: 0,
      lastContributedAt: '2026-12-02T15:17:48.000Z',
      status: 'quiet',
      quietForDays: 3,
    },
  ],
  lastUpdated: '2026-12-06T12:13:28.368Z',
};

const SAMPLE_INSIGHT_CONTEXT = {
  schema_version: 2,
  mode: 'current',
  checked_at: '2026-12-06T12:13:26.387Z',
  report_date: '2026-12-06',
  manifest_generated_at: '2026-12-06T06:47:36Z',
  edition_verified: true,
  report_url: 'https://sentryinsight.ricomanifesto.com/',
};

const SAMPLE_GRC_CONTEXT = {
  schema_version: 1,
  mode: 'current',
  checked_at: '2026-12-06T12:13:26.995Z',
  report_date: '2026-12-06',
  manifest_generated_at: '2026-12-06T07:00:00Z',
  report_url: 'https://grcinsight.ricomanifesto.com/',
};

test('digest-bundle-v1 contract exists with required schema rules and deterministic test vectors', () => {
  const contract = JSON.parse(fs.readFileSync(CONTRACT_PATH, 'utf8'));
  const digestBundle = require('../scripts/digest-bundle');

  assert.equal(contract.schema_version, 1);
  assert.equal(contract.contract, 'digest-bundle');
  assert.equal(contract.version, 1);
  assert.equal(contract.canonical_owner, 'ricomanifesto/SentryDigest');
  assert.equal(contract.snapshot_path, 'digest-bundle.json');
  assert.equal(contract.public_site_url, 'https://sentrydigest.ricomanifesto.com/');

  assert.ok(Array.isArray(contract.test_vectors.accepted));
  assert.ok(contract.test_vectors.accepted.length >= 4);
  assert.ok(Array.isArray(contract.test_vectors.rejected));
  assert.ok(contract.test_vectors.rejected.length >= 2);

  for (const vector of contract.test_vectors.accepted) {
    const normalized = digestBundle.normalizeReportingUrl(vector.input_url);
    assert.equal(normalized, vector.url, vector.name);
    assert.equal(normalized, normalizeArticleUrl(vector.input_url), vector.name);
    assert.equal(digestBundle.canonicalUrlSha256(vector.input_url), vector.canonical_url_sha256, vector.name);
    assert.equal(digestBundle.canonicalUrlSha256(vector.input_url), sha256Hex(normalized), vector.name);
    assert.equal(digestBundle.reportingFragment(vector.input_url), vector.reporting_fragment, vector.name);
    assert.equal(digestBundle.reportingFragment(vector.input_url), `#${articleFragment(normalized)}`, vector.name);
    assert.equal(
      digestBundle.sentrydigestItemUrl(contract.public_site_url, vector.issue_date, vector.input_url),
      vector.digest_item_url,
      vector.name,
    );
    if (vector.title || vector.summary) {
      assert.deepEqual(
        digestBundle.extractCanonicalCves({
          title: vector.title || '',
          summary: vector.summary || '',
          link: vector.input_url,
        }),
        vector.cves,
        vector.name,
      );
    }
  }

  for (const vector of contract.test_vectors.rejected) {
    assert.throws(() => {
      const normalized = digestBundle.normalizeReportingUrl(vector.input_url);
      digestBundle.buildDigestBundle({
        newsItems: [
          {
            title: vector.title || 'Sample',
            summary: vector.summary || '',
            link: normalized,
            source: 'Example Security',
            date: '2026-12-06T00:00:00.000Z',
          },
        ],
        generatedAt: '2026-12-06T12:00:00.000Z',
      });
    }, vector.name);
  }
});

test('contracts/README.md preserves all existing H2 headings and documents Digest Bundle Contract', () => {
  const readme = fs.readFileSync(CONTRACTS_README_PATH, 'utf8');
  const h2Headings = readme
    .split('\n')
    .filter((line) => line.startsWith('## '))
    .map((line) => line.trim());

  assert.deepEqual(h2Headings, [
    '## Rules for Released Versions',
    '## Releasing a New Version',
    '## Retained Reports',
    '## Workflows That Enforce Version 1',
    '## Portfolio Primitives Contract',
    '## Digest Bundle Contract',
    '## Reporting Connections Contract',
    '## Exploitation Signals Contract',
  ]);
  assert.match(readme, /digest-bundle-v1\.json/);
  assert.match(readme, /digest-bundle-verifier-v1\.py/);
});

test('digest-bundle-verifier-v1.py enforces fetch and compare exit codes 0, 2, 3', async (t) => {
  const workDir = makeTempDir(t, 'digest-bundle-verifier-');
  const contractBytes = fs.readFileSync(CONTRACT_PATH);
  const verifierBytes = fs.readFileSync(VERIFIER_PATH);

  const server = http.createServer((req, res) => {
    if (req.url === '/contract') {
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(contractBytes);
      return;
    }
    if (req.url === '/verifier') {
      res.writeHead(200, { 'content-type': 'text/x-python' });
      res.end(verifierBytes);
      return;
    }
    if (req.url === '/oversized') {
      res.writeHead(200, { 'content-type': 'application/octet-stream' });
      res.end(Buffer.alloc(1_000_005, 0x61));
      return;
    }
    res.writeHead(404);
    res.end('not found');
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise((resolve) => server.close(resolve)));
  const port = server.address().port;

  // fetch contract success -> 0
  const fetchedContract = path.join(workDir, 'canonical-contract.json');
  const fetchOk = await runVerifierAsync([
    'fetch', '--artifact', 'contract',
    '--canonical-url', `http://127.0.0.1:${port}/contract`,
    '--canonical-output', fetchedContract,
    '--attempts', '1', '--timeout-seconds', '5',
  ]);
  assert.equal(fetchOk.status, 0, fetchOk.stderr);
  assert.ok(fs.readFileSync(fetchedContract).equals(contractBytes));

  // fetch verifier success -> 0
  const fetchedVerifier = path.join(workDir, 'canonical-verifier.py');
  const fetchVerifierOk = await runVerifierAsync([
    'fetch', '--artifact', 'verifier',
    '--canonical-url', `http://127.0.0.1:${port}/verifier`,
    '--canonical-output', fetchedVerifier,
    '--attempts', '1', '--timeout-seconds', '5',
  ]);
  assert.equal(fetchVerifierOk.status, 0, fetchVerifierOk.stderr);
  assert.ok(fs.readFileSync(fetchedVerifier).equals(verifierBytes));

  // fetch unavailable -> 2
  const unavailable = await runVerifierAsync([
    'fetch', '--artifact', 'contract',
    '--canonical-url', `http://127.0.0.1:${port}/missing`,
    '--canonical-output', path.join(workDir, 'missing.json'),
    '--attempts', '1', '--timeout-seconds', '5',
  ]);
  assert.equal(unavailable.status, 2);
  assert.match(unavailable.stderr, /unavailable/i);
  assert.doesNotMatch(unavailable.stderr, /drift/i);

  // fetch oversized -> 2
  const oversized = await runVerifierAsync([
    'fetch', '--artifact', 'contract',
    '--canonical-url', `http://127.0.0.1:${port}/oversized`,
    '--canonical-output', path.join(workDir, 'oversized.json'),
    '--attempts', '1', '--timeout-seconds', '5',
  ]);
  assert.equal(oversized.status, 2);

  // compare match -> 0
  const matched = runVerifier([
    'compare', '--artifact', 'contract',
    '--local-artifact', CONTRACT_PATH,
    '--canonical-artifact', fetchedContract,
  ]);
  assert.equal(matched.status, 0, matched.stderr);

  // compare drift -> 3
  const driftedLocal = path.join(workDir, 'drifted.json');
  fs.writeFileSync(driftedLocal, '{"drifted":true}\n');
  const drifted = runVerifier([
    'compare', '--artifact', 'contract',
    '--local-artifact', driftedLocal,
    '--canonical-artifact', fetchedContract,
  ]);
  assert.equal(drifted.status, 3);
  assert.match(drifted.stderr, /drift/i);

  // compare missing canonical -> 2
  const missingCanonical = runVerifier([
    'compare', '--artifact', 'contract',
    '--local-artifact', CONTRACT_PATH,
    '--canonical-artifact', path.join(workDir, 'nope.json'),
  ]);
  assert.equal(missingCanonical.status, 2);
});

test('buildDigestBundle and validateDigestBundle deterministically construct and check digest-bundle.json', () => {
  const {
    buildDigestBundle,
    validateDigestBundle,
    canonicalUrlSha256,
    reportingFragment,
    sentrydigestItemUrl,
  } = require('../scripts/digest-bundle');

  const bundle = buildDigestBundle({
    newsItems: SAMPLE_NEWS,
    config: SAMPLE_CONFIG,
    feedInfo: SAMPLE_FEED_INFO,
    insightContext: SAMPLE_INSIGHT_CONTEXT,
    grcSyncContext: SAMPLE_GRC_CONTEXT,
  });

  assert.equal(bundle.schema_version, 1);
  assert.equal(bundle.issue_date, '2026-12-06');
  assert.equal(bundle.issue_url, 'https://sentrydigest.ricomanifesto.com/archive/2026-12-06/');
  assert.equal(bundle.generated_at, '2026-12-06T12:13:28.368Z');
  assert.deepEqual(bundle.source_health_summary, {
    configured_sources: 4,
    enabled_sources: 3,
    contributing_sources: 2,
  });
  assert.equal(bundle.items.length, 2);

  const first = bundle.items[0];
  assert.equal(first.url, 'https://example.com/security/advisory');
  assert.equal(first.canonical_url_sha256, canonicalUrlSha256(first.url));
  assert.equal(first.reporting_fragment, reportingFragment(first.url));
  assert.equal(first.reporting_fragment, `#${articleFragment(first.url)}`);
  assert.equal(
    first.digest_item_url,
    sentrydigestItemUrl('https://sentrydigest.ricomanifesto.com/', '2026-12-06', first.url),
  );
  assert.equal(first.source_name, 'Bleeping Computer');
  assert.equal(first.published_at, '2026-12-05T20:33:30.000Z');
  assert.deepEqual(first.cves, ['CVE-2026-99101', 'CVE-2026-10002']);
  assert.ok(Array.isArray(first.categories) && first.categories.length > 0);
  assert.deepEqual(
    first.categories,
    [...first.categories].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0)),
  );

  // Determinism check: identical inputs produce identical JSON.
  const bundleRepeat = buildDigestBundle({
    newsItems: SAMPLE_NEWS,
    config: SAMPLE_CONFIG,
    feedInfo: SAMPLE_FEED_INFO,
    insightContext: SAMPLE_INSIGHT_CONTEXT,
    grcSyncContext: SAMPLE_GRC_CONTEXT,
  });
  assert.equal(JSON.stringify(bundle), JSON.stringify(bundleRepeat));

  // Validator accepts matching bundle.
  assert.deepEqual(
    validateDigestBundle(bundle, {
      newsData: SAMPLE_NEWS,
      config: SAMPLE_CONFIG,
      feedInfo: SAMPLE_FEED_INFO,
    }),
    [],
  );

  // Validator rejects SHA-256 drift, fragment drift, and virtual event promotion.
  const badSha = structuredClone(bundle);
  badSha.items[0].canonical_url_sha256 = '0'.repeat(64);
  assert.match(
    validateDigestBundle(badSha, { newsData: SAMPLE_NEWS, config: SAMPLE_CONFIG, feedInfo: SAMPLE_FEED_INFO }).join('\n'),
    /canonical_url_sha256/,
  );

  const badFragment = structuredClone(bundle);
  badFragment.items[0].reporting_fragment = '#reporting-000000000000';
  assert.match(
    validateDigestBundle(badFragment, { newsData: SAMPLE_NEWS, config: SAMPLE_CONFIG, feedInfo: SAMPLE_FEED_INFO }).join('\n'),
    /reporting_fragment/,
  );

  const promoBundle = structuredClone(bundle);
  promoBundle.items[0].title = '[Virtual Event] Register now';
  assert.match(
    validateDigestBundle(promoBundle).join('\n'),
    /virtual.event promotion/i,
  );
});

test('renderMarkdownTwin and renderLlmsTxt emit deterministic public artifacts with zero em-dashes or excluded markers', () => {
  const {
    buildDigestBundle,
    renderMarkdownTwin,
    renderLlmsTxt,
  } = require('../scripts/digest-bundle');

  const bundle = buildDigestBundle({
    newsItems: SAMPLE_NEWS,
    config: SAMPLE_CONFIG,
    feedInfo: SAMPLE_FEED_INFO,
    insightContext: SAMPLE_INSIGHT_CONTEXT,
    grcSyncContext: SAMPLE_GRC_CONTEXT,
  });

  const md = renderMarkdownTwin({
    bundle,
    newsItems: SAMPLE_NEWS,
    feedInfo: SAMPLE_FEED_INFO,
    insightContext: SAMPLE_INSIGHT_CONTEXT,
    grcSyncContext: SAMPLE_GRC_CONTEXT,
    currentInsightCves: new Set(['CVE-2026-99101']),
    currentGrcFragments: new Set([articleFragment(SAMPLE_NEWS[1].link)]),
  });

  assert.match(md, /^# SentryDigest/m);
  assert.ok(
    md.includes(
      '- Author: [Michael Rico](https://ricomanifesto.com/)\n' +
      '- Source Repository: https://github.com/ricomanifesto/SentryDigest\n' +
      '- Canonical URL: https://sentrydigest.ricomanifesto.com/',
    ),
    'index.md must declare author and source repository directly above Canonical URL',
  );
  assert.ok(md.includes('2026-12-06T12:13:28.368Z'));
  assert.ok(md.includes('## Situation & Signal Velocity'));
  assert.ok(md.includes('## Source Health Summary'));
  assert.ok(md.includes('## Cross-Report Context'));
  assert.ok(md.includes('## Briefing Items'));
  assert.ok(md.indexOf('## Situation & Signal Velocity') < md.indexOf('## Briefing Items'));
  assert.ok(md.includes('https://example.com/security/advisory'));
  assert.ok(md.includes(bundle.items[0].reporting_fragment));
  assert.ok(md.includes('https://sentryinsight.ricomanifesto.com/reports/2026-12-06T064736Z.html#cve-2026-99101'));
  assert.ok(md.includes('https://grcinsight.ricomanifesto.com/'));
  assert.ok(md.includes('https://sentrysearch.ricomanifesto.com/'));
  assert.ok(md.includes('https://newsletter.ricomanifesto.com/'));
  assert.equal(md.includes('\u2014'), false, 'index.md must contain zero em-dashes');

  const llms = renderLlmsTxt();
  assert.match(llms, /^# SentryDigest/m);
  for (const requiredUrl of [
    'https://sentrydigest.ricomanifesto.com/index.md',
    'https://sentrydigest.ricomanifesto.com/digest-bundle.json',
    'https://sentrydigest.ricomanifesto.com/news-data.json',
    'https://sentrydigest.ricomanifesto.com/feed.xml',
    'https://sentrydigest.ricomanifesto.com/feed-info.json',
    'https://sentrydigest.ricomanifesto.com/sentryinsight-context.json',
    'https://sentrydigest.ricomanifesto.com/grcinsight-context.json',
    'https://sentrydigest.ricomanifesto.com/contracts/reporting-identity-v1.json',
    'https://sentrydigest.ricomanifesto.com/contracts/portfolio-primitives-v1.json',
    'https://sentrydigest.ricomanifesto.com/contracts/digest-bundle-v1.json',
    'https://ricomanifesto.com/llms.txt',
    'https://sentryinsight.ricomanifesto.com/llms.txt',
    'https://sentryinsight.ricomanifesto.com/reports/trends.json',
    'https://grcinsight.ricomanifesto.com/llms.txt',
    'https://grcinsight.ricomanifesto.com/control-trends.json',
    'https://sentrysearch.ricomanifesto.com/llms.txt',
    'https://newsletter.ricomanifesto.com/',
    'https://newsletter.ricomanifesto.com/llms.txt',
  ]) {
    assert.ok(llms.includes(requiredUrl), `llms.txt missing ${requiredUrl}`);
  }
  assert.ok(
    llms.includes(
      '- [GRCInsight](https://grcinsight.ricomanifesto.com/llms.txt): Governance, risk, and compliance briefings.\n' +
      '- [GRCInsight Control-Area Trends (JSON)](https://grcinsight.ricomanifesto.com/control-trends.json): 30-day control-area source velocity, prior-window comparisons, and coverage boundaries from GRCInsight.',
    ),
    'llms.txt must place GRCInsight Control-Area Trends directly after GRCInsight under Sibling Portfolio Indexes',
  );
  assert.ok(
    llms.includes(
      '- [Security & GRC Notes](https://newsletter.ricomanifesto.com/): Email briefings combining active exploitation, governance shifts, and security radar.\n' +
      '- [Security & GRC Notes LLM Context Index](https://newsletter.ricomanifesto.com/llms.txt): Machine-readable context index for Security & GRC Notes.',
    ),
    'llms.txt must place Security & GRC Notes LLM Context Index directly after Security & GRC Notes under Sibling Portfolio Indexes',
  );
  assert.equal(llms.includes('\u2014'), false, 'llms.txt must contain zero em-dashes');
});

test('renderMarkdownTwin distinguishes unmeasured snapshots from measured-empty zero counts and surfaces unobserved feeds', () => {
  const { buildDigestBundle, renderMarkdownTwin } = require('../scripts/digest-bundle');
  const bundle = buildDigestBundle({
    newsItems: SAMPLE_NEWS,
    config: SAMPLE_CONFIG,
    feedInfo: SAMPLE_FEED_INFO,
  });

  // 1. Unmeasured (null/undefined) snapshots must NOT collapse to numeric 0
  const unmeasuredMd = renderMarkdownTwin({
    bundle,
    newsItems: SAMPLE_NEWS,
    feedInfo: null,
    connections: null,
    exploitationSignals: null,
  });
  assert.ok(unmeasuredMd.includes('- Exploitation signal tiers (14d): unmeasured (snapshot unavailable)'));
  assert.ok(unmeasuredMd.includes('- Developing threads (30d): unmeasured (snapshot unavailable)'));
  assert.ok(unmeasuredMd.includes('- Stale feeds (>=30d quiet): unmeasured (snapshot unavailable)'));
  assert.equal(unmeasuredMd.includes('going_wild: 0'), false);
  assert.equal(unmeasuredMd.includes('0 items linked to prior coverage'), false);

  // 2. Measured-empty snapshots emit explicit numeric 0 counts
  const measuredEmptyMd = renderMarkdownTwin({
    bundle,
    newsItems: SAMPLE_NEWS,
    feedInfo: { lastUpdated: bundle.generated_at, sourceHealth: [] },
    connections: {
      schema_version: 1,
      contract: 'reporting-connections',
      contract_version: 1,
      issue_date: bundle.issue_date,
      generated_at: bundle.generated_at,
      window_days: 30,
      archive_dates_scanned: [],
      prior_items_scanned: 0,
      epistemic_disclosure: 'Connections identify prior coverage within 30 days.',
      connections: [],
    },
    exploitationSignals: {
      schema_version: 1,
      contract: 'exploitation-signals',
      contract_version: 1,
      issue_date: bundle.issue_date,
      generated_at: bundle.generated_at,
      window_days: 14,
      epistemic_disclosure: 'Signals fuse deterministic public catalogs.',
      telemetry_providers: {
        cisa_kev: { status: 'offline', checked_at: null },
        enisa_euvd: { status: 'offline', checked_at: null },
        first_epss: { status: 'offline', checked_at: null },
      },
      signals: [],
    },
  });
  assert.ok(
    measuredEmptyMd.includes(
      '- Exploitation signal tiers (14d): going_wild: 0; confirmed_exploited: 0; weaponization_watch: 0',
    ),
  );
  assert.ok(measuredEmptyMd.includes('- Developing threads (30d): 0 items linked to prior coverage'));
  assert.ok(measuredEmptyMd.includes('- Stale feeds (>=30d quiet): 0 | Quiet feeds (<30d): 0'));
  assert.equal(measuredEmptyMd.includes('unmeasured'), false);
  assert.equal(measuredEmptyMd.includes('Unobserved feeds:'), false);

  // 3. Unobserved feeds are surfaced explicitly when present alongside stale/quiet counts
  const unobservedMd = renderMarkdownTwin({
    bundle,
    newsItems: SAMPLE_NEWS,
    feedInfo: {
      lastUpdated: bundle.generated_at,
      sourceHealth: [
        { name: 'Bleeping Computer', itemCount: 1, lastContributedAt: '2026-12-05T20:33:30.000Z', status: 'active', quietForDays: 0 },
        { name: 'watchTowr Labs', itemCount: 0, lastContributedAt: '2026-11-01T00:00:00.000Z', status: 'stale', quietForDays: 35 },
        { name: 'New Feed', itemCount: 0, lastContributedAt: null, status: 'unobserved', quietForDays: null },
      ],
    },
  });
  assert.ok(
    unobservedMd.includes(
      '- Stale feeds (>=30d quiet): 1 (watchTowr Labs: quiet for 35d) | Quiet feeds (<30d): 0 | Unobserved feeds: 1 (New Feed)',
    ),
  );
});

test('root index.html emits alternate markdown and llms.txt discovery links without altering retained archive pages', () => {
  const rootHtml = generateHTML(SAMPLE_NEWS, {
    generatedAt: new Date('2026-12-06T12:13:28.368Z'),
    sourceHealth: SAMPLE_FEED_INFO.sourceHealth,
  });
  const $root = cheerio.load(rootHtml);
  const mdLink = $root('head link[rel="alternate"][type="text/markdown"]');
  assert.equal(mdLink.length, 1);
  assert.equal(mdLink.attr('href'), '/index.md');
  assert.equal(mdLink.attr('title'), 'Markdown Twin');

  const llmsLink = $root('head link[rel="alternate"][type="text/plain"]');
  assert.equal(llmsLink.length, 1);
  assert.equal(llmsLink.attr('href'), '/llms.txt');
  assert.equal(llmsLink.attr('title'), 'LLM Context Index');

  const retainedHtml = generateHTML(SAMPLE_NEWS, {
    generatedAt: new Date('2026-12-05T12:00:00.000Z'),
    view: { kind: 'issue', issueDate: '2026-12-05' },
  });
  const $retained = cheerio.load(retainedHtml);
  assert.equal($retained('head link[rel="alternate"][type="text/markdown"]').length, 0);
  assert.equal($retained('head link[rel="alternate"][type="text/plain"]').length, 0);
});

test('static artifact classifier includes new public artifacts and excludes digest-bundle verifier', () => {
  assert.equal(classifyTrackedPath('contracts/digest-bundle-v1.json'), 'include');
  assert.equal(classifyTrackedPath('digest-bundle.json'), 'include');
  assert.equal(classifyTrackedPath('index.md'), 'include');
  assert.equal(classifyTrackedPath('llms.txt'), 'include');
  assert.equal(classifyTrackedPath('robots.txt'), 'include');
  assert.equal(classifyTrackedPath('contracts/digest-bundle-verifier-v1.py'), 'exclude');
});

function copyDigestValidationFixture(sourceRoot, copyRoot) {
  const filesToCopy = [
    'config/news-sources.json',
    'news-data.json',
    'digest-bundle.json',
    'connections-30d.json',
    'cve-signals.json',
    'cve-discovery-leads.json',
    'feed-info.json',
    'feed.xml',
    'index.html',
    'index.md',
    'llms.txt',
    'robots.txt',
    'sentryinsight-findings.json',
    'sentryinsight-context.json',
    'grcinsight-context.json',
    ...(fs.existsSync(path.join(sourceRoot, 'grcinsight-findings.json'))
      ? ['grcinsight-findings.json']
      : []),
    'sitemap.xml',
  ];
  for (const rel of filesToCopy) {
    const dest = path.join(copyRoot, rel);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(path.join(sourceRoot, rel), dest);
  }
  // Keep sitemap valid without copying the full archive directory.
  fs.writeFileSync(
    path.join(copyRoot, 'sitemap.xml'),
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>https://sentrydigest.ricomanifesto.com/</loc></url>\n  <url><loc>https://sentrydigest.ricomanifesto.com/archive/</loc></url>\n</urlset>\n',
  );
}

test('validateArtifacts rejects missing, drifted, em-dashed, or promotion-tainted digest-bundle, index.md, llms.txt, and alternate links', (t) => {
  const copyRoot = makeTempDir(t, 'digest-bundle-validate-');
  copyDigestValidationFixture(REPO_ROOT, copyRoot);
  // Remove previous-issue links from index.html since archive/ is not copied into this lightweight fixture.
  const baseHtml = fs.readFileSync(path.join(copyRoot, 'index.html'), 'utf8');
  const baseBundle = fs.readFileSync(path.join(copyRoot, 'digest-bundle.json'), 'utf8');
  const baseMd = fs.readFileSync(path.join(copyRoot, 'index.md'), 'utf8');
  const baseLlms = fs.readFileSync(path.join(copyRoot, 'llms.txt'), 'utf8');

  const initialValidation = validateArtifacts(copyRoot);
  assert.equal(initialValidation.valid, true, initialValidation.failures.join('\n'));

  // 1. Drift in digest-bundle.json canonical_url_sha256
  const driftedBundle = JSON.parse(baseBundle);
  driftedBundle.items[0].canonical_url_sha256 = 'f'.repeat(64);
  fs.writeFileSync(path.join(copyRoot, 'digest-bundle.json'), JSON.stringify(driftedBundle, null, 2));
  assert.match(validateArtifacts(copyRoot).failures.join('\n'), /canonical_url_sha256/);
  fs.writeFileSync(path.join(copyRoot, 'digest-bundle.json'), baseBundle);

  // 2. Em-dash in index.md
  fs.writeFileSync(path.join(copyRoot, 'index.md'), `${baseMd}\nEm-dash \u2014 forbidden\n`);
  assert.match(validateArtifacts(copyRoot).failures.join('\n'), /index\.md must not contain em-dash/);
  fs.writeFileSync(path.join(copyRoot, 'index.md'), baseMd);

  // 3. Virtual-event marker in index.md
  fs.writeFileSync(path.join(copyRoot, 'index.md'), `${baseMd}\n[Virtual Event] Register now\n`);
  assert.match(validateArtifacts(copyRoot).failures.join('\n'), /index\.md must exclude virtual event promotions/);
  fs.writeFileSync(path.join(copyRoot, 'index.md'), baseMd);

  // 4. Em-dash, missing contract link, and missing sibling/newsletter links in llms.txt
  fs.writeFileSync(
    path.join(copyRoot, 'llms.txt'),
    baseLlms
      .replace('digest-bundle-v1.json', 'other.json')
      .replace('reports/trends.json', 'reports/other.json')
      .replace('control-trends.json', 'other-control-trends.json')
      .replaceAll('https://newsletter.ricomanifesto.com/', 'https://example.invalid/') + '\nNote \u2014 bad\n',
  );
  const llmsFailures = validateArtifacts(copyRoot).failures.join('\n');
  assert.match(llmsFailures, /llms\.txt must not contain em-dash/);
  assert.match(llmsFailures, /llms\.txt must link to .*digest-bundle-v1\.json/);
  assert.match(llmsFailures, /llms\.txt must link to https:\/\/sentryinsight\.ricomanifesto\.com\/reports\/trends\.json/);
  assert.match(llmsFailures, /llms\.txt must link to https:\/\/grcinsight\.ricomanifesto\.com\/control-trends\.json/);
  assert.match(llmsFailures, /llms\.txt must link to https:\/\/newsletter\.ricomanifesto\.com\//);
  assert.match(llmsFailures, /llms\.txt must link to https:\/\/newsletter\.ricomanifesto\.com\/llms\.txt/);
  fs.writeFileSync(path.join(copyRoot, 'llms.txt'), baseLlms);

  // 4a. Missing newsletter llms.txt alone is rejected by validateArtifacts
  fs.writeFileSync(
    path.join(copyRoot, 'llms.txt'),
    baseLlms.replace(
      'https://newsletter.ricomanifesto.com/llms.txt',
      'https://newsletter.ricomanifesto.com/missing.txt',
    ),
  );
  assert.match(
    validateArtifacts(copyRoot).failures.join('\n'),
    /llms\.txt must link to https:\/\/newsletter\.ricomanifesto\.com\/llms\.txt/,
  );
  fs.writeFileSync(path.join(copyRoot, 'llms.txt'), baseLlms);

  // 4b. Missing Situation & Signal Velocity section in index.md
  fs.writeFileSync(
    path.join(copyRoot, 'index.md'),
    baseMd.replace('## Situation & Signal Velocity', '## Removed Velocity'),
  );
  assert.match(validateArtifacts(copyRoot).failures.join('\n'), /index\.md must include a Situation & Signal Velocity section/);
  fs.writeFileSync(path.join(copyRoot, 'index.md'), baseMd);

  // 4c. Missing or drifted Author and Source Repository attribution in index.md
  fs.writeFileSync(
    path.join(copyRoot, 'index.md'),
    baseMd
      .replace('- Author: [Michael Rico](https://ricomanifesto.com/)\n', '')
      .replace('- Source Repository: https://github.com/ricomanifesto/SentryDigest\n', ''),
  );
  const attributionFailures = validateArtifacts(copyRoot).failures.join('\n');
  assert.match(attributionFailures, /index\.md must declare - Author: \[Michael Rico\]\(https:\/\/ricomanifesto\.com\/\)/);
  assert.match(attributionFailures, /index\.md must declare - Source Repository: https:\/\/github\.com\/ricomanifesto\/SentryDigest/);
  fs.writeFileSync(path.join(copyRoot, 'index.md'), baseMd);

  // 5. Missing <link rel="alternate"> tags in index.html
  fs.writeFileSync(
    path.join(copyRoot, 'index.html'),
    baseHtml
      .replace('<link rel="alternate" type="text/markdown" href="/index.md" title="Markdown Twin">', '')
      .replace('<link rel="alternate" type="text/plain" href="/llms.txt" title="LLM Context Index">', ''),
  );
  const htmlFailures = validateArtifacts(copyRoot).failures.join('\n');
  assert.match(htmlFailures, /type="text\/markdown"/);
  assert.match(htmlFailures, /type="text\/plain"/);
  fs.writeFileSync(path.join(copyRoot, 'index.html'), baseHtml);
});

test('validateArtifacts copy fixture preserves optional grcinsight-findings.json when current GRC context is active', (t) => {
  const { writeDigestBundleArtifacts } = require('../scripts/digest-bundle');
  const { writeReportingConnectionsArtifact } = require('../scripts/reporting-connections');
  const { buildExploitationSignals, writeExploitationSignalsArtifact } = require('../scripts/exploitation-signals');
  const { buildCveDiscoveryLeads, writeCveDiscoveryLeadsArtifact } = require('../scripts/cve-discovery-leads');
  const { getCurrentInsightCves, loadCurrentInsightFindings } = require('../scripts/current-insight-findings');
  const { loadInsightSyncContext } = require('../scripts/insight-sync-context');
  const { GRC_REPORT_URL, getCurrentGrcFragments } = require('../scripts/current-grc-findings');

  const sourceRoot = makeTempDir(t, 'digest-bundle-grc-source-');
  copyDigestValidationFixture(REPO_ROOT, sourceRoot);

  const feedInfo = JSON.parse(fs.readFileSync(path.join(sourceRoot, 'feed-info.json'), 'utf8'));
  const newsItems = JSON.parse(fs.readFileSync(path.join(sourceRoot, 'news-data.json'), 'utf8'));
  const config = JSON.parse(fs.readFileSync(path.join(sourceRoot, 'config/news-sources.json'), 'utf8'));
  const generatedAt = new Date(feedInfo.lastUpdated);
  const reportTimestamp = generatedAt.toISOString();
  const reportDate = reportTimestamp.slice(0, 10);
  const grcFindings = {
    schema_version: 1,
    report_date: reportDate,
    generated_at: reportTimestamp,
    report_url: GRC_REPORT_URL,
    finding_count: 1,
    cited_article_count: 1,
    controls: ['privacy_governance'],
    reporting_fragments: [articleFragment(newsItems[0].link)],
  };
  const grcSyncContext = {
    schema_version: 1,
    mode: 'current',
    checked_at: reportTimestamp,
    report_date: reportDate,
    manifest_generated_at: reportTimestamp,
    report_url: GRC_REPORT_URL,
  };
  fs.writeFileSync(path.join(sourceRoot, 'grcinsight-findings.json'), `${JSON.stringify(grcFindings, null, 2)}\n`);
  fs.writeFileSync(path.join(sourceRoot, 'grcinsight-context.json'), `${JSON.stringify(grcSyncContext, null, 2)}\n`);

  const insightContext = loadInsightSyncContext(path.join(sourceRoot, 'sentryinsight-context.json'));
  const currentInsightCves = getCurrentInsightCves(
    loadCurrentInsightFindings(path.join(sourceRoot, 'sentryinsight-findings.json')),
    generatedAt,
  );
  const currentGrcFragments = getCurrentGrcFragments(grcFindings, generatedAt);
  const exploitationSignals = buildExploitationSignals({
    outputRoot: sourceRoot,
    newsItems,
    generatedAt,
  });
  const cveDiscoveryLeads = buildCveDiscoveryLeads({
    outputRoot: sourceRoot,
    newsItems,
    cveSignals: exploitationSignals,
    config,
    generatedAt,
  });
  fs.writeFileSync(
    path.join(sourceRoot, 'index.html'),
    generateHTML(newsItems, {
      generatedAt,
      currentInsightCves,
      currentGrcFragments,
      exploitationSignals,
      cveDiscoveryLeads,
      insightContext,
      grcSyncContext,
      sourceHealth: feedInfo.sourceHealth,
    }),
  );
  writeReportingConnectionsArtifact({
    outputRoot: sourceRoot,
    newsItems,
    generatedAt,
  });
  writeExploitationSignalsArtifact({
    outputRoot: sourceRoot,
    snapshot: exploitationSignals,
  });
  writeCveDiscoveryLeadsArtifact({
    outputRoot: sourceRoot,
    snapshot: cveDiscoveryLeads,
  });
  writeDigestBundleArtifacts({
    outputRoot: sourceRoot,
    newsItems,
    config,
    feedInfo,
    generatedAt,
    insightContext,
    grcSyncContext,
    currentInsightCves,
    currentGrcFragments,
    exploitationSignals,
    cveDiscoveryLeads,
  });

  const copyRoot = makeTempDir(t, 'digest-bundle-grc-copy-');
  copyDigestValidationFixture(sourceRoot, copyRoot);
  assert.equal(fs.existsSync(path.join(copyRoot, 'grcinsight-findings.json')), true);
  assert.equal(
    fs.readFileSync(path.join(sourceRoot, 'robots.txt'), 'utf8'),
    'User-agent: *\nAllow: /\n\nSitemap: https://sentrydigest.ricomanifesto.com/sitemap.xml\n',
  );

  const result = validateArtifacts(copyRoot);
  assert.equal(result.valid, true, result.failures.join('\n'));
});

test('repository working tree passes full validateArtifacts including digest-bundle.json, index.md, llms.txt, and robots.txt', () => {
  const { renderLlmsTxt, renderRobotsTxt } = require('../scripts/digest-bundle');
  const repoLlms = fs.readFileSync(path.join(REPO_ROOT, 'llms.txt'), 'utf8');
  assert.equal(repoLlms, renderLlmsTxt(), 'checked-in llms.txt must match renderLlmsTxt()');
  assert.ok(repoLlms.includes('https://sentryinsight.ricomanifesto.com/reports/trends.json'));
  assert.ok(repoLlms.includes('https://grcinsight.ricomanifesto.com/control-trends.json'));
  assert.ok(repoLlms.includes('https://newsletter.ricomanifesto.com/llms.txt'));

  const repoRobots = fs.readFileSync(path.join(REPO_ROOT, 'robots.txt'), 'utf8');
  assert.equal(
    repoRobots,
    'User-agent: *\nAllow: /\n\nSitemap: https://sentrydigest.ricomanifesto.com/sitemap.xml\n',
  );
  assert.equal(repoRobots, renderRobotsTxt(), 'checked-in robots.txt must match renderRobotsTxt()');

  const result = validateArtifacts(REPO_ROOT);
  assert.equal(result.valid, true, result.failures.join('\n'));
});
