const assert = require('node:assert/strict');
const { execFileSync, spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const { parse } = require('yaml');

const ROOT = path.resolve(__dirname, '..');

function gitTrackedFiles(pattern) {
  const args = pattern ? ['ls-files', pattern] : ['ls-files'];
  return execFileSync('git', args, { cwd: ROOT, encoding: 'utf8' })
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .sort();
}

function readPackageJson() {
  return JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
}

function readValidateWorkflow() {
  return parse(fs.readFileSync(path.join(ROOT, '.github/workflows/validate.yml'), 'utf8'));
}

function extractShardGlob(scriptCommand) {
  const match = scriptCommand.match(/node --test '([^']+)'/);
  assert.ok(match, `Expected quoted glob in shard command: ${scriptCommand}`);
  return match[1];
}

function expandShardGlobs(filenames, shardGlobs) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'digest-reachability-'));
  try {
    fs.mkdirSync(path.join(dir, 'test'), { recursive: true });
    for (const file of filenames) {
      fs.writeFileSync(path.join(dir, file), '');
    }
    const matchesByShard = {};
    for (const [shardName, globExpr] of Object.entries(shardGlobs)) {
      const result = spawnSync(
        'bash',
        ['-O', 'extglob', '-O', 'nullglob', '-c', `for f in ${globExpr}; do printf '%s\\n' "$f"; done`],
        { cwd: dir, encoding: 'utf8' },
      );
      assert.equal(result.status, 0, `${shardName}: ${result.stderr}`);
      matchesByShard[shardName] = result.stdout
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean)
        .sort();
    }
    return matchesByShard;
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

function auditPartition(filenames, matchesByShard) {
  const counts = new Map(filenames.map((file) => [file, []]));
  for (const [shardName, matched] of Object.entries(matchesByShard)) {
    for (const file of matched) {
      if (!counts.has(file)) {
        counts.set(file, []);
      }
      counts.get(file).push(shardName);
    }
  }
  const missing = [];
  const duplicates = [];
  for (const [file, shards] of counts.entries()) {
    if (shards.length === 0) {
      missing.push(file);
    } else if (shards.length > 1) {
      duplicates.push({ file, shards });
    }
  }
  return { missing: missing.sort(), duplicates };
}

test('every tracked test/*.test.js file belongs to exactly one disjoint coverage shard', () => {
  const pkg = readPackageJson();
  const validate = readValidateWorkflow();
  const shardNames = ['publication', 'artifacts', 'other'];
  assert.deepEqual(validate.jobs.unit.strategy.matrix.part, shardNames);

  const shardGlobs = Object.fromEntries(
    shardNames.map((name) => [name, extractShardGlob(pkg.scripts[`test:unit:${name}`])]),
  );
  const trackedUnitTests = gitTrackedFiles('test/*.test.js');
  assert.ok(trackedUnitTests.length > 0, 'Expected tracked unit tests under test/');

  const matchesByShard = expandShardGlobs(trackedUnitTests, shardGlobs);
  const audit = auditPartition(trackedUnitTests, matchesByShard);
  assert.deepEqual(audit.missing, [], `Unreached unit tests: ${audit.missing.join(', ')}`);
  assert.deepEqual(audit.duplicates, [], `Overlapping shard matches: ${JSON.stringify(audit.duplicates)}`);
  for (const name of shardNames) {
    assert.ok(matchesByShard[name].length > 0, `Shard ${name} must match at least one test`);
  }
});

test('partition audit detects both missing and overlapping shard assignments', () => {
  const files = ['test/alpha.test.js', 'test/beta.test.js', 'test/gamma.test.js'];
  const broken = auditPartition(files, {
    shardA: ['test/alpha.test.js', 'test/beta.test.js'],
    shardB: ['test/beta.test.js'],
  });
  assert.deepEqual(broken.missing, ['test/gamma.test.js']);
  assert.deepEqual(broken.duplicates, [{ file: 'test/beta.test.js', shards: ['shardA', 'shardB'] }]);
});

test('every tracked publication, Python, and Playwright spec test is reached by CI', () => {
  const pkg = readPackageJson();
  const validate = readValidateWorkflow();

  const publicationSteps = validate.jobs.publication.steps.map((step) => step.run).filter(Boolean);
  assert.ok(
    publicationSteps.includes('node --test --test-concurrency=1 publication/test/*.test.js'),
    'validate.yml publication job must run publication/test/*.test.js',
  );
  const trackedPubTests = gitTrackedFiles('publication/test/*.test.js');
  assert.ok(trackedPubTests.length > 0);
  for (const file of trackedPubTests) {
    assert.match(file, /^publication\/test\/[^/]+\.test\.js$/);
  }

  const sourceSteps = validate.jobs.source.steps.map((step) => step.run).filter(Boolean);
  assert.ok(sourceSteps.includes('npm run check:source'));
  assert.match(pkg.scripts['check:source'], /\.venv\/bin\/coverage run -m unittest discover -s test\b/);
  const trackedPyTests = gitTrackedFiles('test/test_*.py');
  assert.ok(trackedPyTests.length > 0);
  for (const file of trackedPyTests) {
    assert.match(file, /^test\/test_[^/]+\.py$/);
  }

  const siteSteps = validate.jobs.site.steps.map((step) => step.run).filter(Boolean);
  assert.ok(siteSteps.includes('npm run test:site'));
  assert.match(pkg.scripts['test:site'], /\bnpm run test:browser\b/);
  assert.equal(pkg.scripts['test:browser'], 'playwright test');

  const browserConfig = require(path.join(ROOT, 'playwright.config.js'));
  const artifactConfigPath = path.join(ROOT, 'playwright.artifact.config.js');
  const prevStore = process.env.STATIC_ARTIFACT_STORE;
  process.env.STATIC_ARTIFACT_STORE = path.join(ROOT, '.cache/reachability-probe');
  delete require.cache[require.resolve(artifactConfigPath)];
  let artifactConfig;
  try {
    artifactConfig = require(artifactConfigPath);
  } finally {
    delete require.cache[require.resolve(artifactConfigPath)];
    if (prevStore === undefined) {
      delete process.env.STATIC_ARTIFACT_STORE;
    } else {
      process.env.STATIC_ARTIFACT_STORE = prevStore;
    }
  }
  const configuredDirs = [browserConfig.testDir, artifactConfig.testDir].map((dir) =>
    path.normalize(dir).replace(/^\.\//, ''),
  );
  const trackedSpecs = gitTrackedFiles('*.spec.js');
  assert.ok(trackedSpecs.length > 0);
  for (const spec of trackedSpecs) {
    assert.ok(
      configuredDirs.some((dir) => spec.startsWith(`${dir}/`)),
      `Playwright spec ${spec} is outside configured testDirs: ${configuredDirs.join(', ')}`,
    );
  }
});
