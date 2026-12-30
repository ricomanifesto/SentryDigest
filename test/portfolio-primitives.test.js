const assert = require('node:assert/strict');
const { spawn, spawnSync } = require('node:child_process');
const crypto = require('node:crypto');
const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const cheerio = require('cheerio');

const { assertPublicPath } = require('../scripts/build-static-artifact');
const { isVirtualEventPromotion } = require('../scripts/feed-content-policy');
const { assertPublicFeedUrl, isPublicIpAddress } = require('../scripts/source-config-contract');
const { assertPublicArtifactPath } = require('../publication/kit/artifact');

const REPO_ROOT = path.join(__dirname, '..');
const CONTRACT_PATH = path.join(REPO_ROOT, 'contracts', 'portfolio-primitives-v1.json');
const VERIFIER_PATH = path.join(REPO_ROOT, 'contracts', 'portfolio-primitives-verifier-v1.py');
const CONTRACT_SHA256 = '1de2780b78f021633dc704646c1a806ff0fe71d8711e87bd589695c351fc017e';
const VERIFIER_SHA256 = '5eee8874f494d602a75dedbcd0036f5f16ecfed3e2b6acdc4e9a5fdc9f8dd3ae';
const CONTRACT = JSON.parse(fs.readFileSync(CONTRACT_PATH, 'utf8'));

const CONTRACT_V2_PATH = path.join(REPO_ROOT, 'contracts', 'portfolio-primitives-v2.json');
const VERIFIER_V2_PATH = path.join(REPO_ROOT, 'contracts', 'portfolio-primitives-verifier-v2.py');
const CONTRACT_V2_SHA256 = 'a9aaad549a341aacda9ef0ad29f15f93c628d056d1b25891f92a73928607d2ab';
const VERIFIER_V2_SHA256 = 'f88961a67584244e0a4bc8e9f2cc2ab330de2570222ff9a2c5a07b049ff5d6ac';

const CONTRACT_V3_PATH = path.join(REPO_ROOT, 'contracts', 'portfolio-primitives-v3.json');
const VERIFIER_V3_PATH = path.join(REPO_ROOT, 'contracts', 'portfolio-primitives-verifier-v3.py');

const CONTRACT_V4_PATH = path.join(REPO_ROOT, 'contracts', 'portfolio-primitives-v4.json');
const VERIFIER_V4_PATH = path.join(REPO_ROOT, 'contracts', 'portfolio-primitives-verifier-v4.py');

const CONTRACT_V5_PATH = path.join(REPO_ROOT, 'contracts', 'portfolio-primitives-v5.json');
const VERIFIER_V5_PATH = path.join(REPO_ROOT, 'contracts', 'portfolio-primitives-verifier-v5.py');

const CONTRACT_V6_PATH = path.join(REPO_ROOT, 'contracts', 'portfolio-primitives-v6.json');
const VERIFIER_V6_PATH = path.join(REPO_ROOT, 'contracts', 'portfolio-primitives-verifier-v6.py');

function runVerifier(args, verifierPath = VERIFIER_PATH) {
  return spawnSync('python3', [verifierPath, ...args], {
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

function makeTempDir(t, prefix) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), prefix));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return dir;
}

test('public artifact path boundary conforms to portfolio-primitives path_cases', () => {
  const boundary = CONTRACT.public_artifact_boundary;
  assert.ok(boundary.path_cases.length >= 14);
  const allowedDotFiles = new Set(boundary.allowed_dot_files_in_payload);
  assert.ok(allowedDotFiles.has('.nojekyll'));

  for (const vector of boundary.path_cases) {
    if (vector.allowed) {
      assert.doesNotThrow(() => assertPublicPath(vector.path), `assertPublicPath ${vector.path}`);
      assert.doesNotThrow(
        () => assertPublicArtifactPath(vector.path),
        `assertPublicArtifactPath ${vector.path}`,
      );
    } else {
      assert.throws(() => assertPublicPath(vector.path), `assertPublicPath ${vector.path}`);
      assert.throws(
        () => assertPublicArtifactPath(vector.path),
        `assertPublicArtifactPath ${vector.path}`,
      );
    }
  }

  // .nojekyll is permitted by default in publication artifact paths and when configured.
  assert.doesNotThrow(() => assertPublicArtifactPath('.nojekyll'));
  assert.doesNotThrow(() => assertPublicPath('.nojekyll', { allowedDotFiles }));
  assert.throws(() => assertPublicPath('.nojekyll'));
  assert.throws(() => assertPublicArtifactPath('.nojekyll', { allowedDotFiles: new Set() }));
});

test('feed content policy conforms to portfolio-primitives content_marker_cases', () => {
  const cases = CONTRACT.public_artifact_boundary.content_marker_cases;
  assert.ok(cases.length >= 6);
  for (const vector of cases) {
    const asTitle = isVirtualEventPromotion({
      title: vector.input,
      summary: 'Standard security summary.',
      link: 'https://example.com/news/item',
    });
    const asSummary = isVirtualEventPromotion({
      title: 'Security Advisory',
      summary: vector.input,
      link: 'https://example.com/news/item',
    });
    assert.equal(asTitle, vector.excluded, `title case ${vector.id}`);
    assert.equal(asSummary, vector.excluded, `summary case ${vector.id}`);
  }
});

test('public fetch policy conforms to portfolio-primitives ip_cases and url_cases', () => {
  const policy = CONTRACT.public_fetch_policy;
  assert.ok(policy.ip_cases.length >= 20);
  assert.ok(policy.url_cases.length >= 8);

  for (const vector of policy.ip_cases) {
    assert.equal(
      isPublicIpAddress(vector.ip),
      vector.public_unicast,
      `${vector.ip} (${vector.category})`,
    );
  }

  for (const vector of policy.url_cases) {
    if (vector.allowed_shape) {
      assert.doesNotThrow(() => assertPublicFeedUrl(vector.url), vector.url);
    } else {
      assert.throws(() => assertPublicFeedUrl(vector.url), vector.url);
    }
  }
});

test('rendered index.html conforms to epistemic_surface_contracts.SentryDigest', () => {
  assert.deepEqual(CONTRACT.epistemic_surface_contracts.SentryDigest, [
    'Digest.IssueBriefing.v1',
    'Digest.SourceCoverage.v1',
    'Digest.OperatorLanes.v1',
    'Digest.ReportingIdentity.v1',
  ]);

  const html = fs.readFileSync(path.join(REPO_ROOT, 'index.html'), 'utf8');
  const $ = cheerio.load(html);

  // Digest.IssueBriefing.v1
  assert.equal($('section.issue-strip').length, 1);
  assert.ok($('section.issue-strip time[datetime]').length >= 1);
  assert.ok($('nav.issue-trail').length === 1);

  // Digest.SourceCoverage.v1
  assert.equal($('section.source-coverage').length, 1);
  assert.ok($('section.source-coverage details').length >= 1);
  assert.ok($('section.source-coverage [data-source-filter]').length >= 1);
  assert.equal($('section.source-coverage .source-health-summary').length, 1);

  // Digest.OperatorLanes.v1
  assert.equal($('section.operator-lanes').length, 1);
  assert.ok($('section.operator-lanes .operator-lane[data-lane][data-lane-cue]').length >= 1);

  // Digest.ReportingIdentity.v1
  const items = $('article.news-item');
  assert.ok(items.length >= 1);
  items.each((_, element) => {
    const id = $(element).attr('id') || '';
    assert.match(id, /^reporting-[0-9a-f]{12}$/);
    const permalink = $(element).find(`a.item-permalink[href="#${id}"]`);
    assert.equal(permalink.length, 1, `missing permalink for ${id}`);
  });
});

test('portfolio-primitives verifier supports fetch, compare, and verify-publication-kit exit codes', async (t) => {
  const workDir = makeTempDir(t, 'portfolio-primitives-verifier-');
  const contractBytes = fs.readFileSync(CONTRACT_PATH);

  const server = http.createServer((req, res) => {
    if (req.url === '/contract') {
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(contractBytes);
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

  // fetch success -> exit 0
  const fetchedPath = path.join(workDir, 'canonical-contract.json');
  const fetched = await runVerifierAsync([
    'fetch',
    '--artifact', 'contract',
    '--canonical-url', `http://127.0.0.1:${port}/contract`,
    '--canonical-output', fetchedPath,
    '--attempts', '1',
    '--timeout-seconds', '5',
  ]);
  assert.equal(fetched.status, 0, fetched.stderr);
  assert.ok(fs.readFileSync(fetchedPath).equals(contractBytes));

  // fetch unavailable -> exit 2
  const unavailable = await runVerifierAsync([
    'fetch',
    '--artifact', 'contract',
    '--canonical-url', `http://127.0.0.1:${port}/missing`,
    '--canonical-output', path.join(workDir, 'missing.json'),
    '--attempts', '1',
    '--timeout-seconds', '5',
  ]);
  assert.equal(unavailable.status, 2);
  assert.match(unavailable.stderr, /unavailable/i);
  assert.doesNotMatch(unavailable.stderr, /drift/i);

  // fetch oversized -> exit 2
  const oversized = await runVerifierAsync([
    'fetch',
    '--artifact', 'contract',
    '--canonical-url', `http://127.0.0.1:${port}/oversized`,
    '--canonical-output', path.join(workDir, 'oversized.json'),
    '--attempts', '1',
    '--timeout-seconds', '5',
  ]);
  assert.equal(oversized.status, 2);

  // compare match -> exit 0
  const matched = runVerifier([
    'compare',
    '--artifact', 'contract',
    '--local-artifact', CONTRACT_PATH,
    '--canonical-artifact', fetchedPath,
  ]);
  assert.equal(matched.status, 0, matched.stderr);

  // compare drift -> exit 3
  const driftedLocal = path.join(workDir, 'drifted.json');
  fs.writeFileSync(driftedLocal, '{"drifted":true}\n');
  const drifted = runVerifier([
    'compare',
    '--artifact', 'contract',
    '--local-artifact', driftedLocal,
    '--canonical-artifact', fetchedPath,
  ]);
  assert.equal(drifted.status, 3);
  assert.match(drifted.stderr, /drift/i);

  // compare missing canonical -> exit 2
  const missingCanonical = runVerifier([
    'compare',
    '--artifact', 'contract',
    '--local-artifact', CONTRACT_PATH,
    '--canonical-artifact', path.join(workDir, 'does-not-exist.json'),
  ]);
  assert.equal(missingCanonical.status, 2);

  // verify-publication-kit on current repo via v6 verifier -> exit 0
  const verified = runVerifier(['verify-publication-kit', '--repo-root', '.'], VERIFIER_V6_PATH);
  assert.equal(verified.status, 0, verified.stderr);
  assert.match(verified.stdout, /Publication kit verified:/);

  // compare v2 contract self-match -> exit 0
  const matchedV2 = runVerifier([
    'compare',
    '--artifact', 'contract',
    '--local-artifact', CONTRACT_V2_PATH,
    '--canonical-artifact', CONTRACT_V2_PATH,
  ], VERIFIER_V2_PATH);
  assert.equal(matchedV2.status, 0, matchedV2.stderr);

  // verify-publication-kit on temp copy with modified site.json -> exit 0
  const copyRoot = path.join(workDir, 'repo-copy');
  fs.cpSync(path.join(REPO_ROOT, 'publication'), path.join(copyRoot, 'publication'), { recursive: true });
  fs.mkdirSync(path.join(copyRoot, 'contracts'), { recursive: true });
  fs.copyFileSync(CONTRACT_V6_PATH, path.join(copyRoot, 'contracts', 'portfolio-primitives-v6.json'));
  fs.writeFileSync(path.join(copyRoot, 'publication', 'site.json'), '{"site":"Consumer"}\n');
  const copyOk = runVerifier(['verify-publication-kit', '--repo-root', copyRoot], VERIFIER_V6_PATH);
  assert.equal(copyOk.status, 0, copyOk.stderr);

  // verify-publication-kit detects modified file -> exit 3
  fs.appendFileSync(path.join(copyRoot, 'publication', 'README.md'), '\n# drift\n');
  const copyMod = runVerifier(['verify-publication-kit', '--repo-root', copyRoot], VERIFIER_V6_PATH);
  assert.equal(copyMod.status, 3);
  assert.match(copyMod.stderr, /modified files.*publication\/README\.md/);

  // restore README and test unexpected extra file -> exit 3
  fs.copyFileSync(path.join(REPO_ROOT, 'publication', 'README.md'), path.join(copyRoot, 'publication', 'README.md'));
  fs.writeFileSync(path.join(copyRoot, 'publication', 'extra.js'), '// unexpected\n');
  const copyExtra = runVerifier(['verify-publication-kit', '--repo-root', copyRoot], VERIFIER_V6_PATH);
  assert.equal(copyExtra.status, 3);
  assert.match(copyExtra.stderr, /unexpected files.*publication\/extra\.js/);

  // remove extra and delete a tracked kit file -> exit 3
  fs.rmSync(path.join(copyRoot, 'publication', 'extra.js'));
  fs.rmSync(path.join(copyRoot, 'publication', 'kit', 'artifact.js'));
  const copyMissing = runVerifier(['verify-publication-kit', '--repo-root', copyRoot], VERIFIER_V6_PATH);
  assert.equal(copyMissing.status, 3);
  assert.match(copyMissing.stderr, /missing files.*publication\/kit\/artifact\.js/);
});

test('portfolio-primitives contract and verifier v1 bytes are immutable', () => {
  const contractDigest = crypto
    .createHash('sha256')
    .update(fs.readFileSync(CONTRACT_PATH))
    .digest('hex');
  const verifierDigest = crypto
    .createHash('sha256')
    .update(fs.readFileSync(VERIFIER_PATH))
    .digest('hex');

  assert.equal(contractDigest, CONTRACT_SHA256);
  assert.equal(verifierDigest, VERIFIER_SHA256);
});

test('portfolio-primitives contract and verifier v2 bytes are immutable', () => {
  const contractDigest = crypto
    .createHash('sha256')
    .update(fs.readFileSync(CONTRACT_V2_PATH))
    .digest('hex');
  const verifierDigest = crypto
    .createHash('sha256')
    .update(fs.readFileSync(VERIFIER_V2_PATH))
    .digest('hex');

  assert.equal(contractDigest, CONTRACT_V2_SHA256);
  assert.equal(verifierDigest, VERIFIER_V2_SHA256);
});

test('version 3 pins both canonical files', () => {
  assert.equal(crypto.createHash('sha256').update(fs.readFileSync(CONTRACT_V3_PATH)).digest('hex'),
    'd41487de26edf54712dddf1575e03cf65fb28c267b929c9c84c888ae35ed7947');
  assert.equal(crypto.createHash('sha256').update(fs.readFileSync(VERIFIER_V3_PATH)).digest('hex'),
    '79dd8205da683d40a519032fa943cac68fa3689a5f3c6e79c2e2f9b3fe7ba805');
});

test('owner workflows enforce publication kit parity and verification', () => {
  const validateWorkflow = fs.readFileSync(
    path.join(REPO_ROOT, '.github', 'workflows', 'validate.yml'),
    'utf8',
  );
  const publishWorkflow = fs.readFileSync(
    path.join(REPO_ROOT, '.github', 'workflows', 'publish-production.yml'),
    'utf8',
  );

  for (const [name, workflow] of [
    ['validate.yml', validateWorkflow],
    ['publish-production.yml', publishWorkflow],
  ]) {
    assert.ok(
      workflow.includes('node publication/build.mjs --check'),
      `${name} must run publication/build.mjs --check`,
    );
    assert.ok(
      workflow.includes(
        'python3 contracts/portfolio-primitives-verifier-v6.py verify-publication-kit --repo-root .',
      ),
      `${name} must run verify-publication-kit`,
    );
  }

  assert.ok(
    validateWorkflow.includes('node publication/build.mjs --typecheck'),
    'validate.yml must run publication/build.mjs --typecheck',
  );
  assert.ok(
    validateWorkflow.includes('publication/test/*.test.js'),
    'validate.yml must run publication/test/*.test.js',
  );
});

test('version 4 pins both canonical files', () => {
  assert.equal(crypto.createHash('sha256').update(fs.readFileSync(CONTRACT_V4_PATH)).digest('hex'),
    '3e6ceace5edbcc5c134c4f69fd85927dd3059dc49a7c7b42bbf4f7676b12dc90');
  assert.equal(crypto.createHash('sha256').update(fs.readFileSync(VERIFIER_V4_PATH)).digest('hex'),
    '04de2703ae13deabd7514ef48632da564c73c69c3cff087e6333b0ca10a113ff');
});

test('version 5 changes only the shared kit inventory and pins both canonical files', () => {
  const prior = JSON.parse(fs.readFileSync(CONTRACT_V4_PATH, 'utf8'));
  const contract = JSON.parse(fs.readFileSync(CONTRACT_V5_PATH, 'utf8'));
  assert.deepEqual(contract, { ...prior, version: 5, publication_kit_files: contract.publication_kit_files });
  assert.equal(crypto.createHash('sha256').update(fs.readFileSync(CONTRACT_V5_PATH)).digest('hex'),
    '859ba0c61b15b6af7b8f487b4a648b70568803073d1cf0bbf8437d62a6f3eb23');
  assert.equal(crypto.createHash('sha256').update(fs.readFileSync(VERIFIER_V5_PATH)).digest('hex'),
    'cecbf3aaf71101b7c6b24f1c39b9c84cfe13f3ba374199a2e0c98930205ad9ad');
});

test('version 6 changes only the shared kit inventory and pins both canonical files', () => {
  const prior = JSON.parse(fs.readFileSync(CONTRACT_V5_PATH, 'utf8'));
  const contract = JSON.parse(fs.readFileSync(CONTRACT_V6_PATH, 'utf8'));
  assert.deepEqual(contract, { ...prior, version: 6, publication_kit_files: contract.publication_kit_files });
  assert.equal(crypto.createHash('sha256').update(fs.readFileSync(CONTRACT_V6_PATH)).digest('hex'),
    'd12544e80ee71413cff52bba186e2de4f0c43b00a85b6941368ef12fefaef1ae');
  assert.equal(crypto.createHash('sha256').update(fs.readFileSync(VERIFIER_V6_PATH)).digest('hex'),
    '0a69d626c26b20d18127b1552222bc4e346aef809d01f6b909c28ad7f0540479');
});
