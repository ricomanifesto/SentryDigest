const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const { RENDERER_DIGEST_FILES } = require('../scripts/digest-archive');
const { VALIDATOR_DIGEST_FILES } = require('../scripts/validate-digest-archives');

const repoRoot = path.resolve(__dirname, '..');

// A fresh process loads only the given script, so modules used by other tests do not count.
function loadedLocalModules(script) {
  const output = execFileSync(
    process.execPath,
    ['-e', `require('./${script}'); console.log(JSON.stringify(Object.keys(require.cache)))`],
    { cwd: repoRoot, encoding: 'utf8' },
  );
  return JSON.parse(output)
    .map((filePath) => path.relative(repoRoot, filePath).split(path.sep).join('/'))
    .filter((filePath) => !filePath.split('/').includes('node_modules'));
}

test('archive render cache key covers every local module behind a cached page', () => {
  // digest-archive also writes other artifacts. These modules never reach a cached page or its summary.
  const unrelatedModules = [
    'scripts/cve-discovery-leads.js',
    'scripts/digest-bundle.js',
    'scripts/grc-sync-context.js',
  ];
  assert.deepEqual(
    loadedLocalModules('scripts/digest-archive.js').sort(),
    [...RENDERER_DIGEST_FILES, ...unrelatedModules].sort(),
  );
});

test('archive validation cache key covers every local module behind a cached pass', () => {
  // The validator does not load these, but a change to its callers or its HTML parser must also re-check.
  const extraInputs = [
    'package-lock.json',
    'scripts/install-selector-compat.mjs',
    'scripts/validate-artifacts.js',
    'scripts/validate-dashboard.js',
  ];
  assert.deepEqual(
    [...loadedLocalModules('scripts/validate-digest-archives.js'), ...extraInputs].sort(),
    [...VALIDATOR_DIGEST_FILES].sort(),
  );
  for (const filePath of extraInputs) {
    assert.ok(fs.existsSync(path.join(repoRoot, filePath)), `${filePath} is missing`);
  }
});
