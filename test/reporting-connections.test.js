const assert = require('node:assert/strict');
const { spawn, spawnSync } = require('node:child_process');
const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const cheerio = require('cheerio');

const { classifyTrackedPath } = require('../scripts/build-static-artifact');
const { buildDigestBundle, renderLlmsTxt, renderMarkdownTwin } = require('../scripts/digest-bundle');
const { generateHTML } = require('../scripts/render-news-html');
const { articleFragment, normalizeArticleUrl } = require('../scripts/reporting-identity');
const { validateArtifacts } = require('../scripts/validate-artifacts');

const REPO_ROOT = path.join(__dirname, '..');
const CONTRACT_PATH = path.join(REPO_ROOT, 'contracts', 'reporting-connections-v1.json');
const VERIFIER_PATH = path.join(REPO_ROOT, 'contracts', 'reporting-connections-verifier-v1.py');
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

test('reporting-connections-v1 contract satisfies all positive and negative test vectors', () => {
  const contract = JSON.parse(fs.readFileSync(CONTRACT_PATH, 'utf8'));
  const connections = require('../scripts/reporting-connections');

  assert.equal(contract.schema_version, 1);
  assert.equal(contract.contract, 'reporting-connections');
  assert.equal(contract.version, 1);
  assert.equal(contract.canonical_owner, 'ricomanifesto/SentryDigest');
  assert.equal(contract.snapshot_path, 'connections-30d.json');
  assert.equal(contract.parameters.window_days, 30);
  assert.deepEqual(contract.parameters.allowed_bases, [
    'same_cve',
    'cites_prior_source',
    'inferred_30d_thread',
  ]);

  assert.ok(Array.isArray(contract.test_vectors.connected));
  assert.ok(contract.test_vectors.connected.length >= 5);
  assert.ok(Array.isArray(contract.test_vectors.abstained));
  assert.ok(contract.test_vectors.abstained.length >= 6);

  for (const vector of contract.test_vectors.connected) {
    const result = connections.evaluateConnectionPair(
      vector.source,
      vector.target,
      vector.corpus_stats || null,
    );
    assert.equal(result.connected, true, `${vector.name}: expected connection, got ${JSON.stringify(result)}`);
    assert.equal(result.basis, vector.expected.basis, vector.name);
    assert.equal(result.days_apart, vector.expected.days_apart, vector.name);
    assert.deepEqual(result.shared_terms, vector.expected.shared_terms, vector.name);
    if (Array.isArray(vector.expected.required_corroborating_terms)) {
      for (const term of vector.expected.required_corroborating_terms) {
        assert.ok(
          result.corroborating_terms.includes(term),
          `${vector.name}: expected corroborating term "${term}" in ${JSON.stringify(result.corroborating_terms)}`,
        );
      }
    }
    assert.equal(
      result.epistemic_label,
      contract.parameters.epistemic_labels[result.basis],
      vector.name,
    );
  }

  for (const vector of contract.test_vectors.abstained) {
    const result = connections.evaluateConnectionPair(
      vector.source,
      vector.target,
      vector.corpus_stats || null,
    );
    assert.equal(result.connected, false, `${vector.name}: expected abstention, got ${JSON.stringify(result)}`);
    assert.equal(result.reason, vector.expected.reason, vector.name);
  }
});

test('contracts/README.md documents Reporting Connections Contract', () => {
  const readme = fs.readFileSync(CONTRACTS_README_PATH, 'utf8');
  assert.match(readme, /^## Reporting Connections Contract$/m);
  assert.match(readme, /reporting-connections-v1\.json/);
  assert.match(readme, /reporting-connections-verifier-v1\.py/);
  assert.match(readme, /connections-30d\.json/);
});

test('reporting-connections-verifier-v1.py enforces fetch and compare exit codes 0, 2, 3', async (t) => {
  const workDir = makeTempDir(t, 'reporting-connections-verifier-');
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

  const fetchedContract = path.join(workDir, 'canonical-contract.json');
  const fetchOk = await runVerifierAsync([
    'fetch', '--artifact', 'contract',
    '--canonical-url', `http://127.0.0.1:${port}/contract`,
    '--canonical-output', fetchedContract,
    '--attempts', '1', '--timeout-seconds', '5',
  ]);
  assert.equal(fetchOk.status, 0, fetchOk.stderr);
  assert.ok(fs.readFileSync(fetchedContract).equals(contractBytes));

  const fetchedVerifier = path.join(workDir, 'canonical-verifier.py');
  const fetchVerifierOk = await runVerifierAsync([
    'fetch', '--artifact', 'verifier',
    '--canonical-url', `http://127.0.0.1:${port}/verifier`,
    '--canonical-output', fetchedVerifier,
    '--attempts', '1', '--timeout-seconds', '5',
  ]);
  assert.equal(fetchVerifierOk.status, 0, fetchVerifierOk.stderr);
  assert.ok(fs.readFileSync(fetchedVerifier).equals(verifierBytes));

  const unavailable = await runVerifierAsync([
    'fetch', '--artifact', 'contract',
    '--canonical-url', `http://127.0.0.1:${port}/missing`,
    '--canonical-output', path.join(workDir, 'missing.json'),
    '--attempts', '1', '--timeout-seconds', '5',
  ]);
  assert.equal(unavailable.status, 2);
  assert.match(unavailable.stderr, /unavailable/i);
  assert.doesNotMatch(unavailable.stderr, /drift/i);

  const oversized = await runVerifierAsync([
    'fetch', '--artifact', 'contract',
    '--canonical-url', `http://127.0.0.1:${port}/oversized`,
    '--canonical-output', path.join(workDir, 'oversized.json'),
    '--attempts', '1', '--timeout-seconds', '5',
  ]);
  assert.equal(oversized.status, 2);

  const matched = runVerifier([
    'compare', '--artifact', 'contract',
    '--local-artifact', CONTRACT_PATH,
    '--canonical-artifact', fetchedContract,
  ]);
  assert.equal(matched.status, 0, matched.stderr);

  const driftedLocal = path.join(workDir, 'drifted.json');
  fs.writeFileSync(driftedLocal, '{"drifted":true}\n');
  const drifted = runVerifier([
    'compare', '--artifact', 'contract',
    '--local-artifact', driftedLocal,
    '--canonical-artifact', fetchedContract,
  ]);
  assert.equal(drifted.status, 3);
  assert.match(drifted.stderr, /drift/i);

  const missingCanonical = runVerifier([
    'compare', '--artifact', 'contract',
    '--local-artifact', CONTRACT_PATH,
    '--canonical-artifact', path.join(workDir, 'nope.json'),
  ]);
  assert.equal(missingCanonical.status, 2);
});

test('dotted brand tokenization preserves GL.iNet and G.SKILL while ignoring pure version numbers', () => {
  const { extractDistinctiveAnchors } = require('../scripts/reporting-connections');

  const glinet = extractDistinctiveAnchors(
    'GL.iNet admits using reverse shells on routers during breach response',
    "GL.iNet's GoodCloud service was targeted in November.",
  );
  assert.equal(glinet.get('glinet'), 'GL.iNet');
  assert.equal(glinet.get('goodcloud'), 'GoodCloud');

  const collapsed = extractDistinctiveAnchors(
    'GLiNet publishes router update',
    'GLiNet firmware update for customer routers.',
  );
  assert.equal(collapsed.get('glinet'), 'GLiNet');

  const gskill = extractDistinctiveAnchors(
    'G.SKILL website hacked to distribute malware in software downloads',
    'Accessory maker G.SKILL confirmed compromised downloads.',
  );
  assert.equal(gskill.get('gskill'), 'G.SKILL');

  const versionOnly = extractDistinctiveAnchors(
    'Wireshark 5.0.0 Released',
    'A new major Wireshark version 9.3.0.35057 fixes bugs.',
  );
  assert.equal(versionOnly.has('5.0.0'), false);
  assert.equal(versionOnly.has('9.3.0.35057'), false);
  assert.equal(versionOnly.get('wireshark'), 'Wireshark');
});

test('anchor display prefers mixed case over all capitals wherever the lowercase letters fall', () => {
  const { extractDistinctiveAnchors } = require('../scripts/reporting-connections');
  const display = (first, second, key) =>
    extractDistinctiveAnchors(`Researchers link ${first} and ${second} to earlier reports`, '').get(key);

  assert.equal(display('OKTA', 'Okta', 'okta'), 'Okta');
  assert.equal(display('Okta', 'OKTA', 'okta'), 'Okta');
  assert.equal(display('ACME-VPN', 'ACME-vpn', 'acme-vpn'), 'ACME-vpn');
  assert.equal(display('ACME-VPN9', 'ACMe-VPN9', 'acme-vpn9'), 'ACMe-VPN9');
  assert.equal(display('AB-12_34x', 'AB-12_34X', 'ab-12_34x'), 'AB-12_34x');
  assert.equal(display('acme-VPN9', 'ACME-VPN9', 'acme-vpn9'), 'acme-VPN9');
  assert.equal(display('acme-vpn9', 'Acme-vpn9', 'acme-vpn9'), 'Acme-vpn9');

  const capitals = 'AB'.repeat(200);
  assert.equal(display(capitals, `${capitals.slice(0, -1)}b`, capitals.toLowerCase()), `${capitals.slice(0, -1)}b`);
});

test('cited URLs match without their closing punctuation and keep punctuation inside them', () => {
  const { evaluateConnectionPair } = require('../scripts/reporting-connections');
  const evaluate = (cited, targetUrl) =>
    evaluateConnectionPair(
      { url: 'https://example.com/follow-up', title: `Earlier notes at ${cited} explained`, issue_date: '2026-12-20' },
      { url: targetUrl, title: 'Prior notes', issue_date: '2026-12-10' },
    );
  const target = 'https://example.org/prior/story';

  for (const ending of ['', '.', ',', ';', ':', '!', '?', '?!', '...', '.,;:!?', '.'.repeat(400)]) {
    assert.equal(evaluate(`${target}${ending}`, target).basis, 'cites_prior_source', JSON.stringify(ending));
  }

  const inner = 'https://example.org/prior/a..b,,c?d=1!!2';
  assert.equal(evaluate(`${inner}?!`, inner).basis, 'cites_prior_source');
  assert.equal(evaluate(`${target}...more`, target).connected, false);
  assert.equal(evaluate(`${target}...more`, `${target}...more`).basis, 'cites_prior_source');
});

test('buildReportingConnections scans strictly earlier 30d archives, deduplicates to earliest archive date, and caps per item', (t) => {
  const { buildReportingConnections, validateReportingConnections } = require('../scripts/reporting-connections');
  const root = makeTempDir(t, 'connections-archive-');

  const writeArchive = (issueDate, articles) => {
    const dir = path.join(root, 'archive', issueDate);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(
      path.join(dir, 'index.json'),
      JSON.stringify({
        schema_version: 1,
        issue_date: issueDate,
        generated_at: `${issueDate}T21:00:00.000Z`,
        articles: articles.map((article) => ({
          id: articleFragment(article.link),
          ...article,
        })),
      }, null, 2),
    );
  };

  const earlyGlinetUrl = 'https://example.com/security/glinet-nov-22';
  const secondGlinetUrl = 'https://news.example.org/2026/11/glinet-nov-23';
  const tooOldUrl = 'https://example.com/security/glinet-nov-04';

  // Outside 30d window relative to 2026-12-06 (32 days earlier)
  writeArchive('2026-11-04', [{
    title: 'Hackers exploit GL.iNet cloud flaw on routers',
    link: tooOldUrl,
    date: '2026-11-04T12:00:00.000Z',
    source: 'Example Security',
    summary: 'GL.iNet routers impacted.',
  }]);

  // Inside 30d window: first archived on 2026-11-22
  writeArchive('2026-11-22', [{
    title: 'Hackers exploit GL.iNet cloud flaw to infect routers, KVM devices',
    link: earlyGlinetUrl,
    date: '2026-11-22T18:45:37.000Z',
    source: 'Example Security',
    summary: 'GL.iNet confirmed hackers exploited a cloud flaw to install backdoors and reverse shells on customer routers.',
  }]);

  // Appears again on 2026-11-23 alongside second article: earliest archive date must stay 2026-11-22
  writeArchive('2026-11-23', [
    {
      title: 'Hackers exploit GL.iNet cloud flaw to infect routers, KVM devices',
      link: earlyGlinetUrl,
      date: '2026-11-22T18:45:37.000Z',
      source: 'Example Security',
      summary: 'GL.iNet confirmed hackers exploited a cloud flaw to install backdoors and reverse shells on customer routers.',
    },
    {
      title: 'Hackers Exploited GL.iNet Cloud Flaw to Install Malware on Routers and KVM Devices',
      link: secondGlinetUrl,
      date: '2026-11-23T09:04:08.000Z',
      source: 'Example News',
      summary: "Hackers exploited a vulnerability in GL.iNet's GoodCloud service on customer routers.",
    },
  ]);

  // Same active date must NOT be scanned as prior coverage
  writeArchive('2026-12-06', [{
    title: 'GL.iNet same-day entry',
    link: 'https://example.com/security/glinet-same-day',
    date: '2026-12-06T08:00:00.000Z',
    source: 'Example Security',
    summary: 'GL.iNet router note.',
  }]);

  const currentNews = [
    {
      title: 'GL.iNet admits using reverse shells on routers during breach response',
      link: 'https://example.com/security/glinet-dec-05',
      date: '2026-12-05T15:05:15.000Z',
      source: 'Example Security',
      summary: 'GL.iNet initiated reverse-shell connections to customer routers during November breach response.',
    },
    {
      title: 'Hackers exploit cloud flaw in generic routers',
      link: 'https://example.com/security/generic-dec-05',
      date: '2026-12-05T14:00:00.000Z',
      source: 'Example Security',
      summary: 'Security teams warn of critical vulnerabilities in devices.',
    },
  ];

  const snapshot = buildReportingConnections({
    outputRoot: root,
    newsItems: currentNews,
    generatedAt: '2026-12-06T23:45:39.570Z',
  });

  assert.equal(snapshot.schema_version, 1);
  assert.equal(snapshot.contract, 'reporting-connections');
  assert.equal(snapshot.contract_version, 1);
  assert.equal(snapshot.issue_date, '2026-12-06');
  assert.equal(snapshot.window_days, 30);
  assert.deepEqual(snapshot.archive_dates_scanned, ['2026-11-22', '2026-11-23']);
  assert.equal(snapshot.prior_items_scanned, 2);
  assert.equal(snapshot.connections.length, 2);

  assert.equal(snapshot.connections[0].target_url, earlyGlinetUrl);
  assert.equal(snapshot.connections[0].target_issue_date, '2026-11-22');
  assert.equal(snapshot.connections[0].days_apart, 13);
  assert.equal(snapshot.connections[0].basis, 'inferred_30d_thread');
  assert.deepEqual(snapshot.connections[0].shared_terms, ['GL.iNet']);
  assert.equal(
    snapshot.connections[0].target_digest_item_url,
    `https://sentrydigest.ricomanifesto.com/archive/2026-11-22/#${articleFragment(earlyGlinetUrl)}`,
  );

  assert.equal(snapshot.connections[1].target_url, secondGlinetUrl);
  assert.equal(snapshot.connections[1].target_issue_date, '2026-11-23');
  assert.equal(snapshot.connections[1].days_apart, 12);

  // Determinism check
  const repeat = buildReportingConnections({
    outputRoot: root,
    newsItems: currentNews,
    generatedAt: '2026-12-06T23:45:39.570Z',
  });
  assert.equal(JSON.stringify(snapshot), JSON.stringify(repeat));

  // Validator accepts valid snapshot
  assert.deepEqual(
    validateReportingConnections(snapshot, {
      newsData: currentNews,
      feedInfo: { lastUpdated: '2026-12-06T23:45:39.570Z' },
      repoRoot: root,
    }),
    [],
  );

  // Validator rejects invalid basis, out-of-window days_apart, and same_source
  const badDays = structuredClone(snapshot);
  badDays.connections[0].days_apart = 31;
  assert.match(validateReportingConnections(badDays).join('\n'), /days_apart/);

  const badBasis = structuredClone(snapshot);
  badBasis.connections[0].basis = 'guessed';
  assert.match(validateReportingConnections(badBasis).join('\n'), /basis/);

  const badSameSource = structuredClone(snapshot);
  badSameSource.connections[0].target_url = badSameSource.connections[0].source_url;
  assert.match(validateReportingConnections(badSameSource).join('\n'), /target_url/);
});

test('December 6 committed dataset connects GL.iNet breach response backward to Nov 22-23 coverage without spurious matches', () => {
  const { buildReportingConnections } = require('../scripts/reporting-connections');
  const dec6Archive = JSON.parse(
    fs.readFileSync(path.join(REPO_ROOT, 'archive/2026-12-06/index.json'), 'utf8'),
  );
  const newsItems = dec6Archive.articles;

  const snapshot = buildReportingConnections({
    outputRoot: REPO_ROOT,
    newsItems,
    generatedAt: dec6Archive.generated_at,
  });

  const glinetConnections = snapshot.connections.filter(
    (entry) => entry.source_reporting_fragment === '#reporting-2f1e07f4ee29',
  );
  assert.equal(glinetConnections.length, 2);
  assert.equal(glinetConnections[0].basis, 'inferred_30d_thread');
  assert.equal(glinetConnections[0].target_issue_date, '2026-11-22');
  assert.equal(glinetConnections[0].target_reporting_fragment, '#reporting-f7511684402b');
  assert.equal(glinetConnections[0].days_apart, 13);
  assert.deepEqual(glinetConnections[0].shared_terms, ['GL.iNet']);

  assert.equal(glinetConnections[1].basis, 'inferred_30d_thread');
  assert.equal(glinetConnections[1].target_issue_date, '2026-11-23');
  assert.equal(glinetConnections[1].target_reporting_fragment, '#reporting-8dee64bf666c');
  assert.equal(glinetConnections[1].days_apart, 12);
  assert.deepEqual(glinetConnections[1].shared_terms, ['GL.iNet']);

  // TeamCity same_cve connection
  const teamcityConnections = snapshot.connections.filter(
    (entry) => entry.source_reporting_fragment === '#reporting-759baee8b3a1',
  );
  assert.equal(teamcityConnections.length, 1);
  assert.equal(teamcityConnections[0].basis, 'same_cve');
  assert.deepEqual(teamcityConnections[0].shared_terms, ['CVE-2026-136858']);

  // Unrelated generic-term items must abstain
  for (const unconnectedFragment of [
    '#reporting-dbaedacd105c', // Wireshark 5.0.0
    '#reporting-af75c21e0ebf', // Liberty Mutual
    '#reporting-0b5574bdcccb', // Principal Financial Group
    '#reporting-e0730224fe35', // Monash IVF
  ]) {
    const spurious = snapshot.connections.filter(
      (entry) => entry.source_reporting_fragment === unconnectedFragment,
    );
    assert.deepEqual(spurious, [], `unexpected connection for ${unconnectedFragment}`);
  }
});

test('HTML and Markdown rendering include accessible Earlier related coverage (30d) links only on current view without altering retained issues or digest-bundle-v1', () => {
  const {
    buildReportingConnections,
    groupConnectionsBySourceFragment,
  } = require('../scripts/reporting-connections');

  const dec6Archive = JSON.parse(
    fs.readFileSync(path.join(REPO_ROOT, 'archive/2026-12-06/index.json'), 'utf8'),
  );
  const newsItems = dec6Archive.articles;
  const generatedAt = new Date(dec6Archive.generated_at);
  const feedInfo = {
    lastUpdated: dec6Archive.generated_at,
    sources: Array.from(new Set(newsItems.map((item) => item.source))),
  };

  const snapshot = buildReportingConnections({
    outputRoot: REPO_ROOT,
    newsItems,
    generatedAt,
  });
  const byFragment = groupConnectionsBySourceFragment(snapshot);

  const currentHtml = generateHTML(newsItems, {
    generatedAt,
    priorConnectionsByFragment: byFragment,
  });
  const $ = cheerio.load(currentHtml);
  const glinetCard = $('article#reporting-2f1e07f4ee29');
  assert.equal(glinetCard.length, 1);
  const priorSection = glinetCard.find('section.prior-coverage');
  assert.equal(priorSection.length, 1);
  assert.equal(priorSection.attr('aria-label'), 'Earlier related coverage (30d)');
  assert.match(priorSection.text(), /Earlier related coverage \(30d\)/);
  assert.match(priorSection.text(), /GL\.iNet/);
  assert.match(priorSection.text(), /13d earlier/);
  const priorLinks = priorSection.find('a.prior-coverage-link');
  assert.equal(priorLinks.length, 2);
  assert.equal(priorLinks.eq(0).attr('href'), './archive/2026-11-22/#reporting-f7511684402b');
  assert.equal(priorLinks.eq(1).attr('href'), './archive/2026-11-23/#reporting-8dee64bf666c');

  // Unrelated card renders no prior-coverage block
  assert.equal($('article#reporting-dbaedacd105c section.prior-coverage').length, 0);

  // Retained view must NOT render prior-coverage markup or inject extra CSS
  const retainedBaseline = generateHTML(newsItems.slice(0, 2), {
    generatedAt: new Date('2026-11-22T21:08:45.137Z'),
    view: { kind: 'issue', issueDate: '2026-11-22' },
  });
  assert.equal(retainedBaseline.includes('prior-coverage'), false);

  // Markdown twin renders Earlier related coverage (30d) and digest-bundle keeps exact v1 keys
  const bundle = buildDigestBundle({ newsItems, feedInfo, generatedAt });
  assert.deepEqual(
    Object.keys(bundle).sort(),
    ['generated_at', 'issue_date', 'issue_url', 'items', 'schema_version', 'source_health_summary'],
  );
  const md = renderMarkdownTwin({
    bundle,
    newsItems,
    feedInfo,
    connections: snapshot,
  });
  assert.ok(md.includes('https://sentrydigest.ricomanifesto.com/connections-30d.json'));
  assert.ok(md.includes('Earlier related coverage (30d):'));
  assert.ok(md.includes('https://sentrydigest.ricomanifesto.com/archive/2026-11-22/#reporting-f7511684402b'));
  assert.equal(md.includes('\u2014'), false);

  const llms = renderLlmsTxt();
  assert.ok(llms.includes('https://sentrydigest.ricomanifesto.com/connections-30d.json'));
  assert.ok(llms.includes('https://sentrydigest.ricomanifesto.com/contracts/reporting-connections-v1.json'));
});

test('static artifact classifier includes connections-30d.json and contract while excluding verifier', () => {
  assert.equal(classifyTrackedPath('connections-30d.json'), 'include');
  assert.equal(classifyTrackedPath('contracts/reporting-connections-v1.json'), 'include');
  assert.equal(classifyTrackedPath('contracts/reporting-connections-verifier-v1.py'), 'exclude');
});

test('validateArtifacts validates connections-30d.json and rejects drift on a copied repo fixture', (t) => {
  const { writeReportingConnectionsArtifact } = require('../scripts/reporting-connections');
  const workDir = makeTempDir(t, 'connections-validate-');
  const filesToCopy = [
    'config/news-sources.json',
    'news-data.json',
    'digest-bundle.json',
    'feed-info.json',
    'feed.xml',
    'index.html',
    'index.md',
    'llms.txt',
    'robots.txt',
    'sentryinsight-findings.json',
    'sentryinsight-context.json',
    'grcinsight-context.json',
    ...(fs.existsSync(path.join(REPO_ROOT, 'grcinsight-findings.json'))
      ? ['grcinsight-findings.json']
      : []),
    ...(fs.existsSync(path.join(REPO_ROOT, 'connections-30d.json'))
      ? ['connections-30d.json']
      : []),
    ...(fs.existsSync(path.join(REPO_ROOT, 'cve-signals.json'))
      ? ['cve-signals.json']
      : []),
    ...(fs.existsSync(path.join(REPO_ROOT, 'cve-discovery-leads.json'))
      ? ['cve-discovery-leads.json']
      : []),
    'sitemap.xml',
  ];
  for (const rel of filesToCopy) {
    const dest = path.join(workDir, rel);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(path.join(REPO_ROOT, rel), dest);
  }
  fs.writeFileSync(
    path.join(workDir, 'sitemap.xml'),
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>https://sentrydigest.ricomanifesto.com/</loc></url>\n  <url><loc>https://sentrydigest.ricomanifesto.com/archive/</loc></url>\n</urlset>\n',
  );

  // Missing connections-30d.json must fail validation
  const connPath = path.join(workDir, 'connections-30d.json');
  if (fs.existsSync(connPath)) {
    fs.unlinkSync(connPath);
  }
  const missingResult = validateArtifacts(workDir);
  assert.equal(missingResult.valid, false);
  assert.match(missingResult.failures.join('\n'), /connections-30d\.json/);

  // Re-generate an empty-archive valid connections-30d.json with drifted days_apart -> must fail
  const newsItems = JSON.parse(fs.readFileSync(path.join(workDir, 'news-data.json'), 'utf8'));
  const feedInfo = JSON.parse(fs.readFileSync(path.join(workDir, 'feed-info.json'), 'utf8'));
  const written = writeReportingConnectionsArtifact({
    outputRoot: workDir,
    newsItems,
    generatedAt: feedInfo.lastUpdated,
  });
  const corrupted = structuredClone(written);
  corrupted.window_days = 90;
  fs.writeFileSync(connPath, `${JSON.stringify(corrupted, null, 2)}\n`);
  const badWindow = validateArtifacts(workDir);
  assert.equal(badWindow.valid, false);
  assert.match(badWindow.failures.join('\n'), /window_days/);
});

function createMulberry32(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6D2B79F5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleWithRng(items, rng) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

test('buildReportingConnections prepares items linearly and evaluates indexed candidates with brute-force equivalence', () => {
  const {
    buildReportingConnections,
    evaluateConnectionPair,
    extractDistinctiveAnchors,
  } = require('../scripts/reporting-connections');

  const currentItems = [];
  for (let i = 0; i < 20; i += 1) {
    currentItems.push({
      title: `Current item ${i} covering UniqueCurrent${i} appliance telemetry`,
      link: `https://example.com/current/story-${i}`,
      date: '2026-12-20T12:00:00.000Z',
      source: 'Example Current',
      summary: `Routine summary for current item ${i} with no overlap.`,
    });
  }
  // 1. Exact CVE match
  currentItems[0] = {
    title: 'Follow-up patch guidance for CVE-2026-99101 in gateway appliances',
    link: 'https://example.com/current/cve-followup',
    date: '2026-12-20T12:00:00.000Z',
    source: 'Example Current',
    summary: 'Administrators are applying mitigations for CVE-2026-99101.',
  };
  // 2. Cited prior URL match
  currentItems[1] = {
    title: 'Additional telemetry confirms earlier router investigation',
    link: 'https://example.com/current/url-citation',
    date: '2026-12-20T12:00:00.000Z',
    source: 'Example Current',
    summary: 'Follows initial report at https://example.org/prior/cited-origin for affected devices.',
  };
  // 3. Bounded distinctive-anchor thread match
  currentItems[2] = {
    title: 'QuasarMesh releases emergency router firmware after breach response',
    link: 'https://example.com/current/anchor-thread',
    date: '2026-12-20T12:00:00.000Z',
    source: 'Example Current',
    summary: 'QuasarMesh confirmed firmware backdoors and reverse shells on edge routers.',
  };
  // 4. Over-frequency anchor item (must abstain via corpus frequency bound)
  currentItems[3] = {
    title: 'MegaCorp publishes monthly patch summary for enterprise routers',
    link: 'https://example.com/current/high-freq',
    date: '2026-12-20T12:00:00.000Z',
    source: 'Example Current',
    summary: 'MegaCorp routers and firmware received routine updates.',
  };

  const priorItems = [];
  for (let i = 0; i < 80; i += 1) {
    const url = `https://example.org/prior/story-${i}`;
    // Put MegaCorp into 25 prior items (> MAX_ANCHOR_DOC_COUNT and ratio)
    const highFreq = i >= 10 && i < 35;
    priorItems.push({
      url,
      reporting_fragment: `#${articleFragment(url)}`,
      issue_date: '2026-12-10',
      published_at: '2026-12-10T10:00:00.000Z',
      title: highFreq
        ? `MegaCorp enterprise router firmware bulletin ${i}`
        : `Prior bulletin ${i} for DistinctPrior${i} appliance`,
      summary: highFreq
        ? 'MegaCorp published enterprise router firmware patches.'
        : `Prior coverage summary ${i} with unrelated details.`,
      source_name: 'Example Prior',
      cves: [],
    });
  }
  priorItems[0] = {
    url: 'https://example.org/prior/cve-origin',
    reporting_fragment: `#${articleFragment('https://example.org/prior/cve-origin')}`,
    issue_date: '2026-12-11',
    published_at: '2026-12-11T10:00:00.000Z',
    title: 'Initial advisory for CVE-2026-99101 in gateway appliances',
    summary: 'Active exploitation observed for CVE-2026-99101.',
    source_name: 'Example Prior',
    cves: ['CVE-2026-99101'],
  };
  priorItems[1] = {
    url: 'https://example.org/prior/cited-origin',
    reporting_fragment: `#${articleFragment('https://example.org/prior/cited-origin')}`,
    issue_date: '2026-12-12',
    published_at: '2026-12-12T10:00:00.000Z',
    title: 'Early router investigation notes',
    summary: 'Unrelated headline terms only.',
    source_name: 'Example Prior',
    cves: [],
  };
  priorItems[2] = {
    url: 'https://example.org/prior/anchor-origin',
    reporting_fragment: `#${articleFragment('https://example.org/prior/anchor-origin')}`,
    issue_date: '2026-12-13',
    published_at: '2026-12-13T10:00:00.000Z',
    title: 'Hackers exploit QuasarMesh router firmware to deploy backdoors',
    summary: 'QuasarMesh routers targeted with reverse shells and firmware backdoors.',
    source_name: 'Example Prior',
    cves: [],
  };

  let anchorExtractCalls = 0;
  let pairEvalCalls = 0;
  const indexed = buildReportingConnections({
    newsItems: currentItems,
    priorItems,
    archiveDatesScanned: ['2026-12-10', '2026-12-11', '2026-12-12', '2026-12-13'],
    generatedAt: '2026-12-20T18:00:00.000Z',
    onExtractAnchors: () => { anchorExtractCalls += 1; },
    onEvaluatePair: () => { pairEvalCalls += 1; },
  });

  // Compute reference brute-force connections directly via evaluateConnectionPair.
  const counts = {};
  for (const prior of priorItems) {
    for (const key of extractDistinctiveAnchors(prior.title, prior.summary).keys()) {
      counts[key] = (counts[key] || 0) + 1;
    }
  }
  const corpusStats = { corpus_size: priorItems.length, anchor_doc_counts: counts };
  const bruteForce = [];
  for (const source of currentItems) {
    const sourceUrl = normalizeArticleUrl(source.link);
    const sourceFrag = `#${articleFragment(sourceUrl)}`;
    for (const prior of priorItems) {
      const ev = evaluateConnectionPair(
        { ...source, url: sourceUrl, issue_date: '2026-12-20', published_at: source.date },
        prior,
        corpusStats,
      );
      if (ev.connected) {
        bruteForce.push({
          source_url: sourceUrl,
          source_reporting_fragment: sourceFrag,
          target_url: prior.url,
          basis: ev.basis,
          days_apart: ev.days_apart,
          shared_terms: ev.shared_terms,
        });
      }
    }
  }
  bruteForce.sort((a, b) =>
    a.source_reporting_fragment < b.source_reporting_fragment ? -1
      : a.source_reporting_fragment > b.source_reporting_fragment ? 1 : 0,
  );

  assert.equal(indexed.connections.length, 3);
  assert.deepEqual(
    indexed.connections.map((c) => ({
      source_url: c.source_url,
      source_reporting_fragment: c.source_reporting_fragment,
      target_url: c.target_url,
      basis: c.basis,
      days_apart: c.days_apart,
      shared_terms: c.shared_terms,
    })),
    bruteForce,
  );
  // Strictly linear anchor extraction: N + M = 100 (not 2 * N * M = 3200).
  assert.ok(
    anchorExtractCalls <= currentItems.length + priorItems.length,
    `expected anchorExtractCalls <= ${currentItems.length + priorItems.length}, got ${anchorExtractCalls}`,
  );
  // Strictly indexed candidate evaluation (not N * M = 1600).
  assert.ok(pairEvalCalls <= 10, `expected pairEvalCalls <= 10, got ${pairEvalCalls}`);

  // Metamorphic permutation invariance across 24 seeded shuffles of newsItems and priorItems.
  const baselineJson = JSON.stringify(indexed);
  const rng = createMulberry32(20261227);
  for (let trial = 0; trial < 24; trial += 1) {
    const permuted = buildReportingConnections({
      newsItems: shuffleWithRng(currentItems, rng),
      priorItems: shuffleWithRng(priorItems, rng),
      archiveDatesScanned: ['2026-12-10', '2026-12-11', '2026-12-12', '2026-12-13'],
      generatedAt: '2026-12-20T18:00:00.000Z',
    });
    assert.equal(JSON.stringify(permuted), baselineJson, `permutation trial ${trial} drifted`);
  }
});
