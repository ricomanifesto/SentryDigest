const assert = require('node:assert/strict');
const { spawn, spawnSync } = require('node:child_process');
const crypto = require('node:crypto');
const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const cheerio = require('cheerio');

const { assertPublicPath, classifyTrackedPath } = require('../scripts/build-static-artifact');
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
const CONTRACT_V2 = JSON.parse(fs.readFileSync(CONTRACT_V2_PATH, 'utf8'));

const CONTRACT_V3_PATH = path.join(REPO_ROOT, 'contracts', 'portfolio-primitives-v3.json');
const VERIFIER_V3_PATH = path.join(REPO_ROOT, 'contracts', 'portfolio-primitives-verifier-v3.py');

const CONTRACT_V4_PATH = path.join(REPO_ROOT, 'contracts', 'portfolio-primitives-v4.json');
const VERIFIER_V4_PATH = path.join(REPO_ROOT, 'contracts', 'portfolio-primitives-verifier-v4.py');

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

test('portfolio-primitives contract top-level metadata and static artifact classification', () => {
  assert.equal(CONTRACT.schema_version, 1);
  assert.equal(CONTRACT.contract, 'portfolio-primitives');
  assert.equal(CONTRACT.version, 1);
  assert.equal(CONTRACT.canonical_owner, 'ricomanifesto/SentryDigest');
  assert.equal(classifyTrackedPath('contracts/portfolio-primitives-v1.json'), 'include');
  assert.equal(classifyTrackedPath('contracts/portfolio-primitives-verifier-v1.py'), 'exclude');

  assert.equal(CONTRACT_V2.schema_version, 1);
  assert.equal(CONTRACT_V2.contract, 'portfolio-primitives');
  assert.equal(CONTRACT_V2.version, 2);
  assert.equal(CONTRACT_V2.canonical_owner, 'ricomanifesto/SentryDigest');
  assert.equal(classifyTrackedPath('contracts/portfolio-primitives-v2.json'), 'include');
  assert.equal(classifyTrackedPath('contracts/portfolio-primitives-verifier-v2.py'), 'exclude');
});

test('public artifact path boundary conforms to portfolio-primitives path_cases', () => {
  const boundary = CONTRACT.public_artifact_boundary;
  assert.ok(boundary.path_cases.length >= 14);
  const allowedDotFiles = new Set(boundary.allowed_dot_files_in_payload);
  assert.ok(allowedDotFiles.has('.nojekyll'));

  // Compile contract regexes to ensure valid syntax.
  const implRe = new RegExp(boundary.implementation_file_pattern, 'i');
  const evidenceRe = new RegExp(boundary.private_evidence_pattern, 'i');
  assert.equal(implRe.test('helper.py'), true);
  assert.equal(implRe.test('package.json'), true);
  assert.equal(evidenceRe.test('deploy-receipt.json'), true);
  assert.equal(evidenceRe.test('error.log'), true);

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

test('jev_decision_protocol and model_route_provenance vectors are well-formed', () => {
  const jev = CONTRACT.jev_decision_protocol;
  const modelRe = new RegExp(jev.model_pattern);
  assert.equal(modelRe.test(jev.model), true);
  assert.equal(modelRe.test('openai/gpt-4o'), false);
  assert.ok(jev.response_cases.length >= 7);
  for (const vector of jev.response_cases) {
    assert.doesNotThrow(() => JSON.parse(vector.raw_json), vector.id);
    if (!vector.expect_valid) {
      assert.ok(jev.error_codes.includes(vector.expected_error_code), vector.id);
    }
  }

  const route = CONTRACT.model_route_provenance;
  assert.equal(route.cases.length, 4);
  for (const vector of route.cases) {
    assert.deepEqual(vector.requested_models, ['anthropic/claude-sonnet-4'], vector.id);
    assert.equal(vector.attempts.length, vector.expected.attempts_count, vector.id);
    for (const attempt of vector.attempts) {
      assert.equal(attempt.requested_model, 'anthropic/claude-sonnet-4', vector.id);
      if (attempt.outcome === 'failed') {
        assert.equal(typeof attempt.error_code, 'string', vector.id);
        assert.ok(attempt.error_code.length > 0, vector.id);
        assert.equal(attempt.retryable, true, vector.id);
      } else {
        assert.equal(attempt.outcome, 'succeeded', vector.id);
        assert.equal(attempt.error_code, null, vector.id);
        assert.equal(attempt.retryable, false, vector.id);
      }
    }
    const succeeded = vector.attempts.filter((attempt) => attempt.outcome === 'succeeded');
    assert.equal(succeeded.length, vector.expected.request_count, vector.id);
    assert.equal(
      succeeded.some((attempt) => attempt.selected_model !== attempt.requested_model),
      vector.expected.used_fallback,
      vector.id,
    );
  }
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

  // verify-publication-kit on current repo via v4 verifier -> exit 0
  const verified = runVerifier(['verify-publication-kit', '--repo-root', '.'], VERIFIER_V4_PATH);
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
  fs.copyFileSync(CONTRACT_V4_PATH, path.join(copyRoot, 'contracts', 'portfolio-primitives-v4.json'));
  fs.writeFileSync(path.join(copyRoot, 'publication', 'site.json'), '{"site":"Consumer"}\n');
  const copyOk = runVerifier(['verify-publication-kit', '--repo-root', copyRoot], VERIFIER_V4_PATH);
  assert.equal(copyOk.status, 0, copyOk.stderr);

  // verify-publication-kit detects modified file -> exit 3
  fs.appendFileSync(path.join(copyRoot, 'publication', 'README.md'), '\n# drift\n');
  const copyMod = runVerifier(['verify-publication-kit', '--repo-root', copyRoot], VERIFIER_V4_PATH);
  assert.equal(copyMod.status, 3);
  assert.match(copyMod.stderr, /modified files.*publication\/README\.md/);

  // restore README and test unexpected extra file -> exit 3
  fs.copyFileSync(path.join(REPO_ROOT, 'publication', 'README.md'), path.join(copyRoot, 'publication', 'README.md'));
  fs.writeFileSync(path.join(copyRoot, 'publication', 'extra.js'), '// unexpected\n');
  const copyExtra = runVerifier(['verify-publication-kit', '--repo-root', copyRoot], VERIFIER_V4_PATH);
  assert.equal(copyExtra.status, 3);
  assert.match(copyExtra.stderr, /unexpected files.*publication\/extra\.js/);

  // remove extra and delete a tracked kit file -> exit 3
  fs.rmSync(path.join(copyRoot, 'publication', 'extra.js'));
  fs.rmSync(path.join(copyRoot, 'publication', 'kit', 'artifact.js'));
  const copyMissing = runVerifier(['verify-publication-kit', '--repo-root', copyRoot], VERIFIER_V4_PATH);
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

test('version 3 only changes the shared kit inventory and pins both canonical files', () => {
  const contract = JSON.parse(fs.readFileSync(CONTRACT_V3_PATH, 'utf8'));
  assert.deepEqual(contract, { ...CONTRACT_V2, version: 3, publication_kit_files: contract.publication_kit_files });
  assert.equal(classifyTrackedPath('contracts/portfolio-primitives-v3.json'), 'include');
  assert.equal(classifyTrackedPath('contracts/portfolio-primitives-verifier-v3.py'), 'exclude');
  assert.equal(crypto.createHash('sha256').update(fs.readFileSync(CONTRACT_V3_PATH)).digest('hex'),
    'd41487de26edf54712dddf1575e03cf65fb28c267b929c9c84c888ae35ed7947');
  assert.equal(crypto.createHash('sha256').update(fs.readFileSync(VERIFIER_V3_PATH)).digest('hex'),
    '79dd8205da683d40a519032fa943cac68fa3689a5f3c6e79c2e2f9b3fe7ba805');
});

test('contracts/README.md inventories the portfolio-primitives workflows by version', () => {
  const readme = fs.readFileSync(path.join(REPO_ROOT, 'contracts', 'README.md'), 'utf8');
  const v4Heading = '### Workflows That Enforce Portfolio Primitives Version 4';
  const v3Heading = '### Workflows That Enforce Portfolio Primitives Version 3';
  const v2Heading = '### Workflows That Enforce Portfolio Primitives Version 2';
  const v1Heading = '### Workflows That Enforce Portfolio Primitives Version 1';
  const v4Index = readme.indexOf(v4Heading);
  const v3Index = readme.indexOf(v3Heading);
  const v2Index = readme.indexOf(v2Heading);
  const v1Index = readme.indexOf(v1Heading);
  assert.ok(v4Index >= 0 && v3Index > v4Index);
  assert.ok(v3Index >= 0, `missing heading: ${v3Heading}`);
  assert.ok(v2Index > v3Index, `missing heading: ${v2Heading}`);
  assert.ok(v1Index > v2Index, `missing heading after v2: ${v1Heading}`);

  const v2Section = readme.slice(v2Index, v1Index);
  const expectedV2Bullets = [
    '- SentryDigest: `.github/workflows/validate.yml`',
    '- SentryDigest: `.github/workflows/publish-production.yml`',
    '- SentryInsight: `.github/workflows/validate.yml`',
    '- SentryInsight: `.github/workflows/generate-report.yml`',
    '- GRCInsight: `.github/workflows/ci.yml`',
    '- GRCInsight: `.github/workflows/generate-report.yml`',
  ];
  const v3Section = readme.slice(v3Index, v2Index);
  for (const bullet of expectedV2Bullets) {
    assert.ok(readme.slice(v4Index, v3Index).includes(bullet));
    assert.ok(v3Section.includes(bullet), `missing v3 workflow inventory bullet: ${bullet}`);
    assert.ok(v2Section.includes(bullet), `missing v2 workflow inventory bullet: ${bullet}`);
  }

  const nextSectionIndex = readme.indexOf('\n## ', v1Index);
  const v1Section = nextSectionIndex >= 0 ? readme.slice(v1Index, nextSectionIndex) : readme.slice(v1Index);
  const expectedV1Bullets = [
    '- SentrySearch: `.github/workflows/ci.yml`',
    '- rico: `.github/workflows/deploy.yml`',
  ];

  for (const bullet of expectedV1Bullets) {
    assert.ok(v1Section.includes(bullet), `missing v1 workflow inventory bullet: ${bullet}`);
  }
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
        'python3 contracts/portfolio-primitives-verifier-v4.py verify-publication-kit --repo-root .',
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

test('version 4 updates only the shared kit inventory and pins both canonical files', () => {
  const prior = JSON.parse(fs.readFileSync(CONTRACT_V3_PATH, 'utf8'));
  const contract = JSON.parse(fs.readFileSync(CONTRACT_V4_PATH, 'utf8'));
  assert.deepEqual(contract, { ...prior, version: 4, publication_kit_files: contract.publication_kit_files });
  assert.equal(classifyTrackedPath('contracts/portfolio-primitives-v4.json'), 'include');
  assert.equal(classifyTrackedPath('contracts/portfolio-primitives-verifier-v4.py'), 'exclude');
  assert.equal(crypto.createHash('sha256').update(fs.readFileSync(CONTRACT_V4_PATH)).digest('hex'),
    '1fa7033e7beb4f9df0df53764a5905a61f41ec6b61618254b64f93139e708ecd');
  assert.equal(crypto.createHash('sha256').update(fs.readFileSync(VERIFIER_V4_PATH)).digest('hex'),
    '04de2703ae13deabd7514ef48632da564c73c69c3cff087e6333b0ca10a113ff');
});
