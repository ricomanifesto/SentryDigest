const assert = require('node:assert/strict');
const childProcess = require('node:child_process');
const crypto = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');

const BUILDER = path.join(__dirname, '..', 'scripts', 'build-static-artifact.js');
const {
  DEPLOY_CONFIG,
  assertWellFormedXml,
  classifyTrackedPath,
  readCurrentBuild,
} = require('../scripts/build-static-artifact');

const GIT_ENV = {
  ...process.env,
  GIT_CONFIG_GLOBAL: os.devNull,
  GIT_CONFIG_NOSYSTEM: '1',
  GIT_AUTHOR_NAME: 'Fixture',
  GIT_AUTHOR_EMAIL: 'fixture@example.invalid',
  GIT_COMMITTER_NAME: 'Fixture',
  GIT_COMMITTER_EMAIL: 'fixture@example.invalid',
  GIT_AUTHOR_DATE: '2026-01-02T00:00:00Z',
  GIT_COMMITTER_DATE: '2026-01-02T00:00:00Z',
};

const PUBLIC_FILES = {
  'index.html': '<!doctype html><title>SentryDigest</title><article id="reporting-0123456789ab"></article>\n',
  'index.md': '# SentryDigest\n',
  'llms.txt': '# SentryDigest\n',
  'digest-bundle.json': '{"schema_version":1,"items":[]}\n',
  'connections-30d.json': '{"schema_version":1,"contract":"reporting-connections","contract_version":1,"connections":[]}\n',
  'cve-discovery-leads.json': '{"schema_version":1,"contract":"cve-discovery-leads","cve_leads":[]}\n',
  'cve-signals.json': '{"schema_version":1,"contract":"exploitation-signals","contract_version":1,"signals":[]}\n',
  'archive/index.html': '<!doctype html><h1>Previous issues</h1>\n',
  'archive/2026-01-01/index.html': '<!doctype html><article id="reporting-aaaaaaaaaaaa"></article>\n',
  'archive/2026-01-01/index.json': '{"schema_version":1,"issue_date":"2026-01-01","articles":[]}\n',
  'archive/2026-01-02/index.html': '<!doctype html><article id="reporting-bbbbbbbbbbbb"></article>\n',
  'archive/2026-01-02/index.json': '{"schema_version":1,"issue_date":"2026-01-02","articles":[]}\n',
  'feed.xml': '<?xml version="1.0"?><rss version="2.0"><channel></channel></rss>\n',
  'feed-info.json': '{"schema_version":1,"lastUpdated":"2026-01-02T00:00:00Z"}\n',
  'grcinsight-context.json': '{"schema_version":1,"mode":"unavailable"}\n',
  'news-data.json': '[]\n',
  'robots.txt': 'User-agent: *\nAllow: /\n\nSitemap: https://sentrydigest.ricomanifesto.com/sitemap.xml\n',
  'sentryinsight-findings.json': '{"schema_version":1}\n',
  'sentryinsight-context.json': '{"schema_version":2}\n',
  'sitemap.xml': '<?xml version="1.0"?><urlset></urlset>\n',
  'site.webmanifest': '{"name":"SentryDigest"}\n',
  'assets/icon.svg': '<svg xmlns="http://www.w3.org/2000/svg"></svg>\n',
  'assets/favicon.ico': 'ico',
  'config/news-sources.json': '{"sources":[]}\n',
  'contracts/digest-bundle-v1.json': '{"schema_version":1,"contract":"digest-bundle","version":1}\n',
  'contracts/exploitation-signals-v1.json': '{"schema_version":1,"contract":"exploitation-signals","version":1}\n',
  'contracts/portfolio-primitives-v1.json': '{"schema_version":1,"contract":"portfolio-primitives","version":1}\n',
  'contracts/portfolio-primitives-v2.json': '{"schema_version":1,"contract":"portfolio-primitives","version":2}\n',
  'contracts/portfolio-primitives-v3.json': '{"schema_version":1,"contract":"portfolio-primitives","version":3}\n',
  'contracts/portfolio-primitives-v4.json': '{"schema_version":1,"contract":"portfolio-primitives","version":4}\n',
  'contracts/portfolio-primitives-v5.json': '{"schema_version":1,"contract":"portfolio-primitives","version":5}\n',
  'contracts/portfolio-primitives-v6.json': '{"schema_version":1,"contract":"portfolio-primitives","version":6}\n',
  'contracts/reporting-connections-v1.json': '{"schema_version":1,"contract":"reporting-connections","version":1}\n',
  'contracts/reporting-identity-v1.json': '{"version":1}\n',
  LICENSE: 'MIT License\n',
};

const PRIVATE_OR_SOURCE_FILES = {
  'README.md': '# SentryDigest\n',
  '.gitignore': 'node_modules/\n',
  '.github/workflows/update-news.yml': 'name: Update\n',
  'contracts/README.md': '# Contracts\n',
  'contracts/digest-bundle-verifier-v1.py': 'print("verify")\n',
  'contracts/exploitation-signals-verifier-v1.py': 'print("verify")\n',
  'contracts/portfolio-primitives-verifier-v1.py': 'print("verify")\n',
  'contracts/portfolio-primitives-verifier-v2.py': 'print("verify")\n',
  'contracts/portfolio-primitives-verifier-v3.py': 'print("verify")\n',
  'contracts/portfolio-primitives-verifier-v4.py': 'print("verify")\n',
  'contracts/portfolio-primitives-verifier-v5.py': 'print("verify")\n',
  'contracts/portfolio-primitives-verifier-v6.py': 'print("verify")\n',
  'contracts/reporting-connections-verifier-v1.py': 'print("verify")\n',
  'contracts/reporting-identity-verifier-v1.py': 'print("verify")\n',
  'package.json': '{"name":"fixture"}\n',
  'package-lock.json': '{}\n',
  'playwright.config.js': 'module.exports = {};\n',
  // Local fake of the repository validator; real content runs the real one below.
  'scripts/validate-artifacts.js': 'exports.validateArtifacts = () => ({ valid: true, failures: [] });\n',
  'test/example.test.js': '// test\n',
  'tests/browser/example.spec.js': '// spec\n',
};

function git(cwd, ...args) {
  return childProcess.execFileSync('git', args, { cwd, env: GIT_ENV, encoding: 'utf8' }).trim();
}

function gitRaw(cwd, ...args) {
  return childProcess.execFileSync('git', args, { cwd, env: GIT_ENV, encoding: 'utf8' });
}

function stageWorkingTreeIntoTemplate(sourceRoot, templateDir) {
  const diffTokens = gitRaw(sourceRoot, 'diff', '--name-status', '-z', 'HEAD').split('\0');
  let staged = false;
  for (let i = 0; i < diffTokens.length; ) {
    const status = diffTokens[i++];
    if (!status) break;
    if (status.startsWith('R') || status.startsWith('C')) {
      const oldPath = diffTokens[i++];
      const newPath = diffTokens[i++];
      if (status.startsWith('R') && oldPath) {
        fs.rmSync(path.join(templateDir, oldPath), { force: true });
        staged = true;
      }
      if (newPath) {
        const sourcePath = path.join(sourceRoot, newPath);
        if (fs.existsSync(sourcePath) && fs.lstatSync(sourcePath).isFile()) {
          writeFile(templateDir, newPath, fs.readFileSync(sourcePath));
          staged = true;
        }
      }
      continue;
    }
    const relativePath = diffTokens[i++];
    if (!relativePath) break;
    if (status === 'D') {
      fs.rmSync(path.join(templateDir, relativePath), { force: true });
      staged = true;
      continue;
    }
    const sourcePath = path.join(sourceRoot, relativePath);
    if (fs.existsSync(sourcePath) && fs.lstatSync(sourcePath).isFile()) {
      writeFile(templateDir, relativePath, fs.readFileSync(sourcePath));
      staged = true;
    }
  }

  const untrackedPaths = gitRaw(sourceRoot, 'ls-files', '--others', '--exclude-standard', '-z')
    .split('\0')
    .filter(Boolean);
  for (const relativePath of untrackedPaths) {
    if (classifyTrackedPath(relativePath) !== 'include') {
      continue;
    }
    const sourcePath = path.join(sourceRoot, relativePath);
    if (fs.existsSync(sourcePath) && fs.lstatSync(sourcePath).isFile()) {
      writeFile(templateDir, relativePath, fs.readFileSync(sourcePath));
      staged = true;
    }
  }

  if (staged && git(templateDir, 'status', '--porcelain')) {
    commitAll(templateDir, 'stage uncommitted working tree state for disposable content gate');
  }
}

function writeFile(root, relativePath, contents) {
  const filePath = path.join(root, relativePath);
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, contents);
}

function makeTempDir(t, prefix) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), prefix));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return dir;
}

function commitAll(source, message) {
  git(source, 'add', '--all');
  git(source, 'commit', '--quiet', '--no-gpg-sign', '-m', message);
  return git(source, 'rev-parse', 'HEAD');
}

// Install a separate, trusted copy of the production builder. Test fixtures
// supply known validator bytes directly, never by deriving trust from --source.
function installFixtureModule(fixture, relativePath, contents) {
  writeFile(fixture.toolRoot, relativePath, contents);
  writeFile(fixture.source, relativePath, contents);
}

function installParserDependencies(fixture) {
  const root = path.join(__dirname, '..');
  const lock = fs.readFileSync(path.join(root, 'package-lock.json'));
  writeFile(fixture.toolRoot, 'package-lock.json', lock);
  for (const [name, entry] of Object.entries(JSON.parse(lock).packages)) {
    if (!name || entry.dev || name.includes('/node_modules/')) continue;
    fs.cpSync(path.join(root, name), path.join(fixture.toolRoot, name), { recursive: true });
  }
}

function createSource(t) {
  const workspace = makeTempDir(t, 'digest-artifact-');
  const source = path.join(workspace, 'source');
  const toolRoot = path.join(workspace, 'tool');
  const builder = path.join(toolRoot, 'scripts', 'build-static-artifact.js');
  fs.mkdirSync(path.dirname(builder), { recursive: true });
  fs.copyFileSync(BUILDER, builder);
  fs.copyFileSync(path.join(path.dirname(BUILDER), 'effect-runtime.js'), path.join(toolRoot, 'scripts/effect-runtime.js'));
  writeFile(toolRoot, 'scripts/validate-artifacts.js', PRIVATE_OR_SOURCE_FILES['scripts/validate-artifacts.js']);
  fs.mkdirSync(source);
  git(source, 'init', '--quiet', '--initial-branch=main');
  for (const [relativePath, contents] of Object.entries({ ...PUBLIC_FILES, ...PRIVATE_OR_SOURCE_FILES })) {
    writeFile(source, relativePath, contents);
  }
  const revision = commitAll(source, 'fixture');
  return {
    workspace,
    toolRoot,
    builder,
    source,
    revision,
    output: path.join(workspace, 'store'),
    receipts: path.join(workspace, 'receipts'),
  };
}

function listFiles(root) {
  const files = [];
  const visit = (directory) => {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      const entryPath = path.join(directory, entry.name);
      if (entry.isDirectory()) visit(entryPath);
      else files.push(path.relative(root, entryPath).split(path.sep).join('/'));
    }
  };
  if (fs.existsSync(root)) visit(root);
  return files.sort();
}

function snapshot(root) {
  return Object.fromEntries(listFiles(root).map((relativePath) => [
    relativePath,
    crypto.createHash('sha256').update(fs.readFileSync(path.join(root, relativePath))).digest('hex'),
  ]));
}

// Independently confirmed to pass the earlier checker and the repository
// validator inside the real sitemap.
const CONFIRMED_MALFORMED_FRAGMENTS = [
  ['an undefined entity', '<extra>&bogus;</extra>'],
  ['a forbidden NUL character reference', '<extra>&#0;</extra>'],
  ['a double hyphen inside a comment', '<!-- a--b -->'],
  ['a CDATA terminator in character data', '<extra>abc]]>def</extra>'],
];

function build(fixture, overrides = {}) {
  return require(fixture.builder ?? BUILDER).buildStaticArtifact({
    source: fixture.source,
    revision: fixture.revision,
    output: fixture.output,
    receipts: fixture.receipts,
    ...overrides,
  });
}

test('publishes exactly the allowlisted files tracked at the pinned revision', (t) => {
  const fixture = createSource(t);
  writeFile(fixture.source, '.env', 'TOKEN=private\n');
  writeFile(fixture.source, 'AGENTS.md', 'private\n');
  writeFile(fixture.source, 'test-results/x.html', '<p>private</p>\n');
  writeFile(fixture.source, 'archive/2026-01-03/index.html', '<p>untracked issue</p>\n');
  writeFile(fixture.source, 'build-receipt.json', '{"inventory_digest":"0"}\n');

  const result = build(fixture);

  assert.deepEqual(listFiles(result.artifactDir), Object.keys(PUBLIC_FILES).sort());
  for (const [relativePath, contents] of Object.entries(PUBLIC_FILES)) {
    assert.equal(fs.readFileSync(path.join(result.artifactDir, relativePath), 'utf8'), contents);
  }
  assert.deepEqual(result.excludedPaths, Object.keys(PRIVATE_OR_SOURCE_FILES).sort());
  assert.equal(result.fileCount, Object.keys(PUBLIC_FILES).length);
  assert.equal(
    result.totalBytes,
    Object.values(PUBLIC_FILES).reduce((total, contents) => total + Buffer.byteLength(contents), 0),
  );
  assert.equal(readCurrentBuild(fixture.output).inventoryDigest, result.inventoryDigest);
  assert.equal(fs.existsSync(path.join(fixture.output, '.lock')), false);
});

test('rebuilds the same revision into another store with identical bytes and digest', (t) => {
  const fixture = createSource(t);
  const first = build(fixture);
  const second = build({ ...fixture, output: path.join(fixture.workspace, 'second-store') });

  assert.match(first.inventoryDigest, /^[0-9a-f]{64}$/);
  assert.equal(second.inventoryDigest, first.inventoryDigest);
  assert.deepEqual(snapshot(second.artifactDir), snapshot(first.artifactDir));
  assert.deepEqual(snapshot(second.deployDir), snapshot(first.deployDir));

  const repeat = build(fixture);
  assert.equal(repeat.inventoryDigest, first.inventoryDigest);
  assert.equal(repeat.reusedExistingBuild, true);
  assert.equal(repeat.buildDir, first.buildDir);
});

test('emits a prebuilt deploy layout whose static files equal the artifact', (t) => {
  const fixture = createSource(t);
  const result = build(fixture);

  assert.deepEqual(DEPLOY_CONFIG, { version: 3 });
  const deployFiles = listFiles(result.deployDir);
  assert.deepEqual(
    deployFiles,
    ['.vercel/output/config.json', ...Object.keys(PUBLIC_FILES).sort().map((file) => `.vercel/output/static/${file}`)].sort(),
  );
  assert.deepEqual(
    JSON.parse(fs.readFileSync(path.join(result.deployDir, '.vercel/output/config.json'), 'utf8')),
    { version: 3 },
  );
  assert.deepEqual(snapshot(path.join(result.deployDir, '.vercel/output/static')), snapshot(result.artifactDir));
});

test('writes a receipt outside the artifact that binds site, revision and inventory', (t) => {
  const fixture = createSource(t);
  const result = build(fixture);
  const receipt = JSON.parse(fs.readFileSync(result.receiptPath, 'utf8'));

  assert.equal(path.dirname(result.receiptPath), fs.realpathSync(fixture.receipts));
  assert.equal(receipt.site, 'SentryDigest');
  assert.equal(receipt.source_revision, fixture.revision);
  assert.equal(receipt.inventory_digest, result.inventoryDigest);
  assert.equal(receipt.file_count, result.fileCount);
  assert.equal(receipt.total_bytes, result.totalBytes);
  assert.deepEqual(receipt.inventory.map((entry) => entry.path), Object.keys(PUBLIC_FILES).sort());
  for (const entry of receipt.inventory) {
    assert.equal(
      entry.sha256,
      crypto.createHash('sha256').update(PUBLIC_FILES[entry.path]).digest('hex'),
    );
    assert.equal(entry.bytes, Buffer.byteLength(PUBLIC_FILES[entry.path]));
  }
  const expectedDigest = crypto.createHash('sha256')
    .update(receipt.inventory.map((entry) => `${entry.sha256} ${entry.bytes} ${entry.path}\n`).join(''))
    .digest('hex');
  assert.equal(receipt.inventory_digest, expectedDigest);
  assert.deepEqual(receipt.deploy_layout.config, { version: 3 });
  assert.equal(receipt.deploy_layout.static_inventory_digest, result.inventoryDigest);
  assert.ok(receipt.commands.length > 0);
  assert.ok(receipt.commands.every((command) => command.exit_status === 0));
  assert.equal(listFiles(result.artifactDir).some((file) => /receipt/i.test(file)), false);
});

test('fails on a public file that differs from the pinned revision and keeps the last good build', (t) => {
  const fixture = createSource(t);
  const accepted = build(fixture);
  const before = snapshot(fixture.output);
  writeFile(fixture.source, 'index.html', '<p>locally edited</p>\n');

  assert.throws(() => build(fixture), /index\.html.*differs from pinned revision/);
  assert.deepEqual(snapshot(fixture.output), before);
  assert.equal(readCurrentBuild(fixture.output).inventoryDigest, accepted.inventoryDigest);
});

test('fails on a staged public change even when the worktree matches the revision', (t) => {
  const fixture = createSource(t);
  writeFile(fixture.source, 'feed.xml', '<rss>staged</rss>\n');
  git(fixture.source, 'add', 'feed.xml');
  writeFile(fixture.source, 'feed.xml', PUBLIC_FILES['feed.xml']);

  assert.throws(() => build(fixture), /feed\.xml.*index differs from pinned revision/);
});

test('fails on a missing public file and keeps the last good build', (t) => {
  const fixture = createSource(t);
  build(fixture);
  const before = snapshot(fixture.output);
  fs.rmSync(path.join(fixture.source, 'feed.xml'));

  assert.throws(() => build(fixture), /feed\.xml.*missing/);
  assert.deepEqual(snapshot(fixture.output), before);
});

test('fails when the pinned revision lacks a required public file', (t) => {
  const fixture = createSource(t);
  git(fixture.source, 'rm', '--quiet', 'sentryinsight-context.json');
  const revision = commitAll(fixture.source, 'drop context');

  assert.throws(() => build({ ...fixture, revision }), /sentryinsight-context\.json.*required/);
});

test('includes grcinsight-findings.json when tracked and does not require it when absent', (t) => {
  const fixture = createSource(t);
  writeFile(fixture.source, 'grcinsight-findings.json', '{"schema_version":1}\n');
  const revision = commitAll(fixture.source, 'add optional grc findings');

  const result = build({ ...fixture, revision });

  assert.ok(listFiles(result.artifactDir).includes('grcinsight-findings.json'));
});

test('fails on a dated issue without its JSON companion', (t) => {
  const fixture = createSource(t);
  git(fixture.source, 'rm', '--quiet', 'archive/2026-01-02/index.json');
  const revision = commitAll(fixture.source, 'drop issue json');

  assert.throws(() => build({ ...fixture, revision }), /archive\/2026-01-02\/index\.json.*required/);
});

test('refuses a tracked symlink in the public set', (t) => {
  const fixture = createSource(t);
  fs.symlinkSync('icon.svg', path.join(fixture.source, 'assets', 'linked.svg'));
  const revision = commitAll(fixture.source, 'symlink');

  assert.throws(() => build({ ...fixture, revision }), /assets\/linked\.svg.*symlink/);
});

test('refuses unclassified tracked paths and private names', (t) => {
  for (const relativePath of ['.env', 'AGENTS.md', 'humans.txt', 'test-results/x.html', 'assets/.hidden.svg']) {
    const fixture = createSource(t);
    writeFile(fixture.source, relativePath, 'planted\n');
    git(fixture.source, 'add', '--force', relativePath);
    const revision = commitAll(fixture.source, `plant ${relativePath}`);
    const escaped = relativePath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    assert.throws(() => build({ ...fixture, revision }), new RegExp(escaped), relativePath);
    assert.equal(fs.existsSync(path.join(fixture.output, 'current.json')), false, relativePath);
  }
});

test('refuses receipt, log or screenshot files inside a public directory', (t) => {
  for (const relativePath of ['assets/build-receipt.json', 'assets/build.log', 'assets/screenshot-home.png']) {
    const fixture = createSource(t);
    writeFile(fixture.source, relativePath, '{}\n');
    const revision = commitAll(fixture.source, `plant ${relativePath}`);

    assert.throws(() => build({ ...fixture, revision }), /private evidence/, relativePath);
  }
});

test('fails explicitly when a file or the total exceeds the size ceiling', (t) => {
  const fixture = createSource(t);
  assert.throws(() => build(fixture, { limits: { maxFileBytes: 64, maxTotalBytes: 1 << 20 } }), /exceeds .*64/);
  assert.throws(() => build(fixture, { limits: { maxFileBytes: 1 << 20, maxTotalBytes: 128 } }), /total .*exceeds .*128/);
});

test('the size check measures what this builder publishes, even over its limits', (t) => {
  const fixture = createSource(t);
  const script = path.join(path.dirname(fixture.builder), 'check-size-headroom.js');
  fs.copyFileSync(path.join(path.dirname(BUILDER), 'check-size-headroom.js'), script);
  const compiled = fs.readFileSync(fixture.builder, 'utf8');
  const limited = compiled.replace(/(maxFileBytes|maxTotalBytes): \d+ \* 1024 \* 1024/g, '$1: 8');
  assert.notEqual(limited, compiled);
  fs.writeFileSync(fixture.builder, limited);
  const { DEFAULT_LIMITS } = require(fixture.builder);
  const { measure } = require(script);
  assert.deepEqual(DEFAULT_LIMITS, { maxFileBytes: 8, maxTotalBytes: 8 });
  assert.throws(() => build(fixture), /ceiling/);

  const measured = measure(fixture.source);

  const sizes = Object.values(PUBLIC_FILES).map((contents) => Buffer.byteLength(contents));
  assert.equal(measured.revision, fixture.revision);
  assert.equal(measured.limits, DEFAULT_LIMITS);
  assert.deepEqual(measured.used, {
    maxFileBytes: Math.max(...sizes),
    maxTotalBytes: sizes.reduce((total, size) => total + size, 0),
  });
  assert.equal(Buffer.byteLength(PUBLIC_FILES[measured.largestFile]), Math.max(...sizes));

  // A build that fails is not a measurement.
  fs.rmSync(path.join(fixture.source, 'index.html'));
  commitAll(fixture.source, 'incomplete site');
  assert.throws(() => measure(fixture.source), /index\.html/);
});

test('keeps the accepted build when promotion fails before or during the pointer swap', (t) => {
  for (const hook of ['beforePromote', 'beforePointerSwap']) {
    const fixture = createSource(t);
    const accepted = build(fixture);
    const before = snapshot(path.join(fixture.output, accepted.buildDir));
    writeFile(fixture.source, 'news-data.json', '[{"id":"next"}]\n');
    const revision = commitAll(fixture.source, 'next issue');

    assert.throws(
      () => build({ ...fixture, revision }, { hooks: { [hook]: () => { throw new Error(`injected ${hook}`); } } }),
      new RegExp(`injected ${hook}`),
    );
    assert.equal(readCurrentBuild(fixture.output).inventoryDigest, accepted.inventoryDigest, hook);
    assert.deepEqual(snapshot(path.join(fixture.output, accepted.buildDir)), before, hook);
    assert.deepEqual(
      fs.readdirSync(fixture.output).filter((name) => name.startsWith('.staging-') || name === '.lock'),
      [],
      hook,
    );
  }
});

function runChildBuild(fixture, revision, hookSource) {
  const script = `
    const { buildStaticArtifact } = require(${JSON.stringify(fixture.builder)});
    buildStaticArtifact({
      source: ${JSON.stringify(fixture.source)},
      revision: ${JSON.stringify(revision)},
      output: ${JSON.stringify(fixture.output)},
      receipts: ${JSON.stringify(fixture.receipts)},
      hooks: { ${hookSource} },
    });
  `;
  return childProcess.spawn(process.execPath, ['-e', script], { env: GIT_ENV, stdio: 'ignore' });
}

function waitForExit(child) {
  return new Promise((resolve) => child.on('exit', (code, signal) => resolve({ code, signal })));
}

async function waitForFile(filePath) {
  const deadline = Date.now() + 20000;
  while (!fs.existsSync(filePath)) {
    if (Date.now() > deadline) throw new Error(`timed out waiting for ${filePath}`);
    await new Promise((resolve) => setTimeout(resolve, 25));
  }
}

test('an interrupted promotion leaves the accepted build and blocks until the stale lock is cleared', async (t) => {
  const fixture = createSource(t);
  const accepted = build(fixture);
  const before = snapshot(path.join(fixture.output, accepted.buildDir));
  writeFile(fixture.source, 'news-data.json', '[{"id":"interrupted"}]\n');
  const revision = commitAll(fixture.source, 'interrupted issue');

  const exit = await waitForExit(runChildBuild(
    fixture,
    revision,
    "beforePointerSwap: () => process.kill(process.pid, 'SIGKILL')",
  ));

  assert.equal(exit.signal, 'SIGKILL');
  assert.equal(readCurrentBuild(fixture.output).inventoryDigest, accepted.inventoryDigest);
  assert.deepEqual(snapshot(path.join(fixture.output, accepted.buildDir)), before);
  assert.throws(() => build({ ...fixture, revision }), /locked by pid \d+.*not running/s);

  fs.rmSync(path.join(fixture.output, '.lock'));
  const recovered = build({ ...fixture, revision });
  assert.notEqual(recovered.inventoryDigest, accepted.inventoryDigest);
  assert.equal(readCurrentBuild(fixture.output).inventoryDigest, recovered.inventoryDigest);
  assert.deepEqual(fs.readdirSync(fixture.output).filter((name) => name.startsWith('.staging-')), []);
});

test('a second writer on the same store fails while the first holds the lock', async (t) => {
  const fixture = createSource(t);
  const paused = path.join(fixture.workspace, 'paused');
  const release = path.join(fixture.workspace, 'release');
  const child = runChildBuild(
    fixture,
    fixture.revision,
    `beforePromote: () => {
      require('node:fs').writeFileSync(${JSON.stringify(paused)}, '');
      while (!require('node:fs').existsSync(${JSON.stringify(release)})) {
        Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 25);
      }
    }`,
  );
  const exited = waitForExit(child);
  await waitForFile(paused);

  assert.throws(() => build(fixture), /locked by pid \d+/);
  fs.writeFileSync(release, '');
  assert.deepEqual(await exited, { code: 0, signal: null });
  assert.ok(readCurrentBuild(fixture.output).inventoryDigest);
});

test('refuses unsafe outputs and revisions that are not full commit ids', (t) => {
  const fixture = createSource(t);

  assert.throws(() => build(fixture, { output: path.join(fixture.source, 'public') }), /inside the source tree/);
  assert.throws(() => build(fixture, { receipts: path.join(fixture.output, 'receipts') }), /receipts .*output store/);
  assert.throws(() => build(fixture, { revision: 'HEAD' }), /full commit id/);
  assert.throws(() => build(fixture, { revision: '0'.repeat(40) }), /not a commit/);
});

test('classifies every tracked and candidate path of this repository', () => {
  const root = path.join(__dirname, '..');
  const listed = [
    ...git(root, 'ls-files', '-z').split('\0'),
    ...git(root, 'ls-files', '-z', '--others', '--exclude-standard').split('\0'),
  ].filter(Boolean);
  const unclassified = listed.filter((relativePath) => classifyTrackedPath(relativePath) === null);

  assert.deepEqual(unclassified, []);
  assert.equal(classifyTrackedPath('playwright.artifact.config.js'), 'exclude');
});

test('builds a revision that commits the static artifact tooling without publishing it', (t) => {
  const fixture = createSource(t);
  const tooling = {
    'ARCHITECTURE.md': '# Architecture\n',
    'DECISIONS.md': '# Decisions\n',
    'SECURITY.md': '# Security\n',
    'eslint.config.mjs': 'export default [];\n',
    'pyproject.toml': '[tool.ruff]\n',
    'playwright.artifact.config.js': 'module.exports = {};\n',
    'scripts/build-static-artifact.js': '// builder\n',
    'scripts/serve-static-artifact.js': '// server\n',
    'test/static-artifact-builder.test.js': '// test\n',
    'tests/artifact-browser/reader.spec.js': '// spec\n',
    'tests/static-artifact/acceptance.test.js': '// acceptance\n',
  };
  for (const [relativePath, contents] of Object.entries(tooling)) writeFile(fixture.source, relativePath, contents);
  const revision = commitAll(fixture.source, 'commit tooling');

  const result = build({ ...fixture, revision });

  assert.deepEqual(listFiles(result.artifactDir), Object.keys(PUBLIC_FILES).sort());
  for (const relativePath of Object.keys(tooling)) assert.ok(result.excludedPaths.includes(relativePath), relativePath);
});

test('pinned validation has read-only inputs and no access to publisher settings or process creation', (t) => {
  const fixture = createSource(t);
  installFixtureModule(fixture, 'scripts/validate-artifacts.js', `
    exports.validateArtifacts = (artifactDir) => {
      const failures = [];
      if (process.env.DIGEST_PUBLISHER_SENTINEL) failures.push('inherited publisher settings');
      const permission = process.permission;
      if (!permission?.has('fs.read', artifactDir)) failures.push('missing read access');
      if (permission?.has('fs.read', require('node:path').dirname(artifactDir))) failures.push('broad read access');
      if (permission?.has('fs.write', artifactDir)) failures.push('write access');
      if (permission?.has('child') || permission?.has('worker')) failures.push('process creation');
      return { valid: !failures.length, failures };
    };
  `);
  const revision = commitAll(fixture.source, 'check validator execution settings');
  const previous = process.env.DIGEST_PUBLISHER_SENTINEL;
  process.env.DIGEST_PUBLISHER_SENTINEL = 'synthetic';
  try {
    assert.ok(build({ ...fixture, revision }).inventoryDigest);
  } finally {
    if (previous === undefined) delete process.env.DIGEST_PUBLISHER_SENTINEL;
    else process.env.DIGEST_PUBLISHER_SENTINEL = previous;
  }
});

test('rejects a changed staged payload after validation and retains the previous pointer', (t) => {
  const fixture = createSource(t);
  const accepted = build(fixture);
  writeFile(fixture.source, 'news-data.json', '[{"id":"next"}]\n');
  const revision = commitAll(fixture.source, 'next issue');
  const hooks = {
    beforePromote() {
      const stage = fs.readdirSync(fixture.output).find(name => name.startsWith('.staging-'));
      writeFile(path.join(fixture.output, stage, 'artifact'), 'news-data.json', '[]\n');
    },
  };
  assert.throws(() => build({ ...fixture, revision }, { hooks }), /staged artifact.*digest/);
  assert.equal(readCurrentBuild(fixture.output).inventoryDigest, accepted.inventoryDigest);
  assert.deepEqual(fs.readdirSync(path.join(fixture.output, 'builds')), [accepted.inventoryDigest]);
});

test('the pinned validator refuses undeclared bare and absolute module dependencies', (t) => {
  for (const dependency of ['validator-helper', 'absolute']) {
    const fixture = createSource(t);
    const helper = path.join(fixture.workspace, 'helper.js');
    writeFile(fixture.workspace, 'helper.js', 'exports.valid = true;\n');
    writeFile(fixture.source, 'node_modules/validator-helper/index.js', 'exports.valid = true;\n');
    const request = dependency === 'absolute' ? helper : dependency;
    installFixtureModule(fixture, 'scripts/validate-artifacts.js', `const helper = require(${JSON.stringify(request)});\nexports.validateArtifacts = () => ({ valid: helper.valid, failures: [] });\n`);
    const revision = commitAll(fixture.source, 'validator dependency');

    assert.throws(() => build({ ...fixture, revision }), /validator.*dependency.*not permitted|not permitted.*validator/i);
    assert.equal(fs.existsSync(path.join(fixture.output, 'current.json')), false);
  }
});

test('the pinned validator uses the trusted parser instead of source or NODE_PATH modules', (t) => {
  for (const ambient of ['source', 'NODE_PATH']) {
    const fixture = createSource(t);
    installParserDependencies(fixture);
    writeFile(fixture.source, 'package-lock.json', fs.readFileSync(path.join(__dirname, '..', 'package-lock.json')));
    installFixtureModule(fixture, 'scripts/validate-artifacts.js', "const parser = require('cheerio');\nexports.validateArtifacts = () => ({ valid: typeof parser.load === 'function', failures: ['trusted parser expected'] });\n");
    const revision = commitAll(fixture.source, 'parser validator');
    const modules = ambient === 'source' ? path.join(fixture.source, 'node_modules') : path.join(fixture.workspace, 'ambient-modules');
    writeFile(modules, 'cheerio/package.json', '{"name":"cheerio","main":"index.js"}\n');
    writeFile(modules, 'cheerio/index.js', 'exports.fixture = true;\n');
    const priorNodePath = process.env.NODE_PATH;
    if (ambient === 'NODE_PATH') process.env.NODE_PATH = modules;
    try {
      const result = build({ ...fixture, revision });
      assert.ok(result.inventoryDigest, ambient);
      const receipt = JSON.parse(fs.readFileSync(result.receiptPath));
      assert.equal(receipt.validator.package_lock_blob, git(fixture.source, 'rev-parse', `${revision}:package-lock.json`));
      assert.ok(receipt.validator.dependencies.length > 1, 'bind transitive parser dependencies');
    } finally {
      if (priorNodePath === undefined) delete process.env.NODE_PATH;
      else process.env.NODE_PATH = priorNodePath;
    }
  }
});

test('the pinned validator refuses parser lockfiles incompatible with the trusted dependency tree', (t) => {
  const fixture = createSource(t);
  installParserDependencies(fixture);
  const lock = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'package-lock.json')));
  lock.packages['node_modules/cheerio'].integrity = 'fixture-incompatible-integrity';
  writeFile(fixture.source, 'package-lock.json', JSON.stringify(lock));
  installFixtureModule(fixture, 'scripts/validate-artifacts.js', "require('cheerio');\nexports.validateArtifacts = () => ({ valid: true, failures: [] });\n");
  const revision = commitAll(fixture.source, 'incompatible parser lock');

  assert.throws(() => build({ ...fixture, revision }), /package-lock\.json.*incompatible|dependency.*lock.*match/i);
});

test('relative validator modules are loaded from the pinned revision', (t) => {
  const fixture = createSource(t);
  installFixtureModule(fixture, 'scripts/validate-artifacts.js', "const helper = require('./validator-helper');\nexports.validateArtifacts = () => ({ valid: helper.valid, failures: [] });\n");
  installFixtureModule(fixture, 'scripts/validator-helper.js', 'exports.valid = true;\n');
  const revision = commitAll(fixture.source, 'relative validator helper');
  writeFile(fixture.source, 'scripts/validator-helper.js', 'exports.valid = false;\n');

  assert.ok(build({ ...fixture, revision }).inventoryDigest);
});

test('API and CLI reject a changed validator entry or helper without replacing a good build', (t) => {
  const fixture = createSource(t);
  const validator = 'scripts/validate-artifacts.js';
  const helper = 'scripts/validator-helper.js';
  installFixtureModule(fixture, validator, "const check = require('./validator-helper');\nexports.validateArtifacts = check;\n");
  installFixtureModule(fixture, helper, "module.exports = () => ({ valid: true, failures: [] });\n");
  fixture.revision = commitAll(fixture.source, 'trusted fixture modules');
  const accepted = build(fixture);
  const cli = revision => childProcess.spawnSync(process.execPath, [
    fixture.builder, '--source', fixture.source, '--revision', revision,
    '--output', fixture.output, '--receipts', fixture.receipts,
  ], { cwd: fixture.source, encoding: 'utf8', env: GIT_ENV });
  const good = cli(fixture.revision);
  assert.equal(good.status, 0, good.stderr);
  assert.equal(JSON.parse(good.stdout).inventory_digest, accepted.inventoryDigest);
  for (const name of [validator, helper]) {
    fs.appendFileSync(path.join(fixture.source, name), '// changed\n');
    const revision = commitAll(fixture.source, 'different validator bytes');
    const mismatch = /differs from the trusted builder/;
    assert.throws(() => build({ ...fixture, revision }), mismatch);
    const result = cli(revision);
    assert.equal(result.status, 1);
    assert.match(result.stderr, mismatch);
    assert.ok(result.stderr.includes(name));
    assert.equal(readCurrentBuild(fixture.output).sourceRevision, fixture.revision);
    git(fixture.source, 'restore', '--source', fixture.revision, '--staged', '--worktree', name);
  }
});

test('every validator dependency must be a regular file inside the trusted installation', (t) => {
  const fixture = createSource(t);
  const helper = 'scripts/lib/helper.js';
  installFixtureModule(fixture, 'scripts/validate-artifacts.js', "exports.validateArtifacts = require('./lib/helper');\n");
  const contents = 'module.exports = () => ({ valid: true, failures: [] });\n';
  writeFile(fixture.source, helper, contents);
  fixture.revision = commitAll(fixture.source, 'nested dependency');
  const trusted = path.join(fixture.toolRoot, helper);
  const refused = () => assert.throws(() => build(fixture), /trusted builder.*helper\.js/);
  refused();
  fs.mkdirSync(trusted, { recursive: true });
  refused();
  fs.rmdirSync(trusted);
  const other = path.join(fixture.workspace, 'outside');
  writeFile(other, 'helper.js', contents);
  fs.symlinkSync(path.join(other, 'helper.js'), trusted);
  refused();
  fs.rmSync(path.dirname(trusted), { recursive: true });
  fs.symlinkSync(other, path.dirname(trusted), 'dir');
  refused();
  assert.equal(fs.existsSync(path.join(fixture.output, 'current.json')), false);
});

// Real committed content and the real repository validator, from a disposable clone.
test('content gate on committed content keeps the accepted build', async (t) => {
  const root = path.join(__dirname, '..');
  const workspace = makeTempDir(t, 'digest-content-');
  const template = path.join(workspace, 'template');
  git(root, 'clone', '--quiet', '--shared', '--no-checkout', root, template);
  git(template, 'checkout', '--quiet', 'HEAD', '--', '.');
  stageWorkingTreeIntoTemplate(root, template);

  // Each case removes its own copy (about 40 MB) when it finishes.
  function acceptedFixture(subtest, name) {
    subtest.after(() => fs.rmSync(path.join(workspace, name), { recursive: true, force: true }));
    const source = path.join(workspace, name, 'source');
    fs.cpSync(template, source, { recursive: true, verbatimSymlinks: true });
    const fixture = {
      workspace: path.join(workspace, name),
      source,
      revision: git(source, 'rev-parse', 'HEAD'),
      output: path.join(workspace, name, 'store'),
      receipts: path.join(workspace, name, 'receipts'),
    };
    const accepted = build(fixture);
    return { fixture, accepted, before: snapshot(fixture.output) };
  }

  function commitChange(fixture, relativePath, change) {
    const filePath = path.join(fixture.source, relativePath);
    fs.writeFileSync(filePath, change(fs.readFileSync(filePath, 'utf8')));
    return commitAll(fixture.source, `change ${relativePath}`);
  }

  await t.test('the committed content passes the real validator before promotion', (subtest) => {
    const { fixture, accepted } = acceptedFixture(subtest, 'accepted');
    const receipt = JSON.parse(fs.readFileSync(accepted.receiptPath, 'utf8'));
    assert.ok(receipt.commands.some((command) => command.argv.join(' ').includes('validate-artifacts.js')));
    assert.equal(readCurrentBuild(fixture.output).inventoryDigest, accepted.inventoryDigest);
  });

  for (const [name, relativePath, change, expected] of [
    ['malformed news JSON', 'news-data.json', (text) => text.slice(0, -20), /news-data\.json is not valid JSON/],
    ['malformed feed XML', 'feed.xml', (text) => text.replace('</channel>', '</chanel>'), /feed\.xml is not well-formed XML/],
    [
      'current page that fails the repository validator',
      'index.html',
      (text) => text.replace('id="reporting-', 'id="broken-'),
      /failed scripts\/validate-artifacts\.js.*must expose stable id/s,
    ],
  ]) {
    await t.test(`${name} fails and keeps the accepted build`, (subtest) => {
      const { fixture, accepted, before } = acceptedFixture(subtest, name.replaceAll(' ', '-'));
      const revision = commitChange(fixture, relativePath, change);

      assert.throws(() => build({ ...fixture, revision }), expected);
      assert.deepEqual(snapshot(fixture.output), before);
      assert.equal(readCurrentBuild(fixture.output).inventoryDigest, accepted.inventoryDigest);
    });
  }
});

test('XML well-formedness rejects documents a conforming parser rejects', () => {
  const malformed = {
    ...Object.fromEntries(CONFIRMED_MALFORMED_FRAGMENTS.map(([name, fragment]) => [name, `<root>${fragment}</root>`])),
    'an undefined entity in an attribute': '<root a="&nbsp;"/>',
    'a surrogate character reference': '<root>&#xD800;</root>',
    'an out-of-range character reference': '<root>&#x110000;</root>',
    'a control character reference': '<root>&#x1;</root>',
    'a raw control character': '<root>\u0001</root>',
    'a raw U+FFFE': '<root>￾</root>',
    'a comment ending in a hyphen': '<root><!-- a ---></root>',
    'a comment that is not closed': '<root><!-- a </root>',
    'a CDATA terminator in an attribute-free text run': '<root><a/>]]></root>',
    'whitespace before an end-tag name': '<root></ root>',
    'a root element that is not closed': '<root><a></a>',
    'a reserved processing-instruction target': '<root><?xml-ish ok?><?XML no?></root>',
    'an XML declaration after the start': '\n<?xml version="1.0"?><root/>',
    'an empty reference': '<root>&;</root>',
    'an unterminated reference': '<root>&amp</root>',
    'a document type declaration': '<!DOCTYPE root><root/>',
    'two root elements': '<root/><root/>',
    'mismatched tags': '<root><a></b></root>',
    'an unquoted attribute': '<root a=b/>',
    'a duplicate attribute': '<root a="1" a="2"/>',
    'a lone surrogate character': '<root>\uD800</root>',
    ...Object.fromEntries([' ', ' ', '\u0085', ' ', '　', '﻿'].flatMap((space) => {
      const label = `U+${space.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')}`;
      return [
        [`${label} after the XML declaration`, `<?xml version="1.0"?>${space}<root/>`],
        [`${label} after the root element`, `<root/>${space}`],
        [`${label} before an attribute`, `<root${space}a="1"/>`],
        [`${label} around an attribute equals sign`, `<root a${space}="1"/>`],
        [`${label} before the end of a start tag`, `<root a="1"${space}></root>`],
        [`${label} inside an end tag`, `<root></root${space}>`],
        [`${label} after a processing-instruction target`, `<root><?pi${space}data?></root>`],
        [`${label} inside the XML declaration`, `<?xml${space}version="1.0"?><root/>`],
      ];
    })),
  };
  for (const [name, xml] of Object.entries(malformed)) {
    assert.throws(() => assertWellFormedXml(xml, 'probe.xml'), /probe\.xml is not well-formed XML/, name);
  }

  const wellFormed = {
    'predefined entities': '<root a="&quot;&apos;">&amp;&lt;&gt;</root>',
    'legal character references': '<root>&#9;&#xA;&#13;&#x20;&#xD7FF;&#xE000;&#xFFFD;&#x10000;&#x1F600;&#x10FFFF;</root>',
    'brackets and greater-than in text': '<root>a ]] b > c ]> d ]]</root>',
    'CDATA with markup characters': '<root><![CDATA[<b>&bogus; ]] ]>]]></root>',
    'comments with single hyphens': '<!-- lead --><root><!-- a-b - c --></root><!-- trail -->',
    'a declaration, BOM and processing instruction': '﻿<?xml version="1.0" encoding="UTF-8"?>\n<?xml-stylesheet href="s.xsl"?><root/>',
    'whitespace inside an end tag': '<root><a></a ></root >',
    'namespaced names and attributes': '<rss xmlns:atom="http://www.w3.org/2005/Atom"><atom:link rel="self" href="x?a=1&amp;b=2"/></rss>',
    'non-ASCII text': '<root>Café — 日本 😀</root>',
    'XML whitespace in every whitespace position':
      '<?xml version="1.0"\t encoding="UTF-8"\r\n?> \t\r\n<?pi \tdata?>\n<root\n\ta \r= "1"\t/>\r\n',
    'U+00A0 and other Unicode spaces in character data and attribute values':
      '<root a="   ">a b　c\u0085d</root>',
    'U+00A0 in comments, CDATA and processing-instruction data':
      '<root><!-- --><![CDATA[ ]]><?pi data more?></root>',
  };
  for (const [name, xml] of Object.entries(wellFormed)) {
    assert.doesNotThrow(() => assertWellFormedXml(xml, 'probe.xml'), name);
  }
  for (const relativePath of ['feed.xml', 'sitemap.xml']) {
    const committed = git(path.join(__dirname, '..'), 'show', `HEAD:${relativePath}`);
    assert.doesNotThrow(() => assertWellFormedXml(committed, relativePath), relativePath);
  }
});

test('excludes evals/ tooling and evaluation task packages from the static site artifact', (t) => {
  assert.equal(classifyTrackedPath('evals/task_harness.py'), 'exclude');
  assert.equal(classifyTrackedPath('evals/tasks/digest-triage-and-lead-epistemics/task.toml'), 'exclude');

  const fixture = createSource(t);
  writeFile(fixture.source, 'evals/task_harness.py', 'print("harness")\n');
  writeFile(fixture.source, 'evals/tasks/example/task.toml', 'schema_version = 1\n');
  const revision = commitAll(fixture.source, 'add evals tooling');

  const result = build({ ...fixture, revision });

  assert.equal(listFiles(result.artifactDir).some((file) => file.startsWith('evals/')), false);
  assert.ok(result.excludedPaths.includes('evals/task_harness.py'));
  assert.ok(result.excludedPaths.includes('evals/tasks/example/task.toml'));
});

test('inventory paths cannot span lines', () => {
  const { assertPublicPath } = require('../scripts/build-static-artifact');
  for (const value of ['archive/a\nb', 'assets/a\rb']) {
    assert.throws(() => assertPublicPath(value), /safe relative path/);
  }
});

test('working-tree staging mirrors uncommitted UTC midnight date rollover, tracked deletions, and ignores non-public untracked files', (t) => {
  const writeSignalFixture = require('./cve-signal-fixture');
  const { INSIGHT_REPORT_URL } = require('../scripts/current-insight-findings');
  const { runDigestArchive } = require('../scripts/digest-archive');
  const { generateRSSFeed } = require('../scripts/generate-rss');
  const { createInsightSyncContext } = require('../scripts/insight-sync-context');
  const { validateArtifacts } = require('../scripts/validate-artifacts');

  const workspace = makeTempDir(t, 'digest-rollover-');
  const sourceRepo = path.join(workspace, 'source');
  const templateDir = path.join(workspace, 'template');
  fs.mkdirSync(sourceRepo, { recursive: true });
  git(sourceRepo, 'init', '--quiet', '-b', 'main');

  // Day 1 committed baseline (2026-12-09) plus a tracked file that will be deleted on rollover
  writeSignalFixture(sourceRepo, 'CVE-2026-142748 actively exploited in the wild');
  writeFile(sourceRepo, 'obsolete-note.txt', 'remove me\n');
  commitAll(sourceRepo, 'day 1 baseline');

  // Simulate uncommitted UTC midnight rollover (2026-12-10): modifies tracked sitemap.xml and
  // archive/index.html while creating untracked archive/2026-12-10/index.{html,json}
  const day2Now = new Date('2026-12-10T00:15:00.000Z');
  const day2ArticleDate = '2026-12-10T00:05:00.000Z';
  const day2Manifest = {
    schema_version: 1,
    report_date: '2026-12-10',
    generated_at: day2ArticleDate,
    report_url: INSIGHT_REPORT_URL,
    finding_count: 1,
    complete_cve_count: 1,
    cve_ids: ['CVE-2026-142748'],
  };
  writeFile(sourceRepo, 'sentryinsight-findings.json', JSON.stringify(day2Manifest));
  writeFile(
    sourceRepo,
    'sentryinsight-context.json',
    JSON.stringify(createInsightSyncContext({ mode: 'current', checkedAt: day2Now, manifest: day2Manifest })),
  );
  writeFile(
    sourceRepo,
    'config/news-sources.json',
    JSON.stringify({
      sources: [
        {
          name: 'Huntress',
          url: 'https://www.huntress.com/blog/rss.xml',
          enabled: true,
          lastContributedAt: day2ArticleDate,
        },
      ],
      settings: { maxNewsItems: 45, lastUpdated: day2Now.toISOString() },
    }),
  );
  writeFile(
    sourceRepo,
    'news-data.json',
    JSON.stringify([
      {
        title: 'CVE-2026-142748 actively exploited in the wild (day 2)',
        date: day2ArticleDate,
        source: 'Huntress',
        link: 'https://www.huntress.com/blog/advisory-day-2',
        summary: 'Day 2 update is available for affected systems.',
      },
    ]),
  );
  generateRSSFeed({
    newsDataPath: path.join(sourceRepo, 'news-data.json'),
    configPath: path.join(sourceRepo, 'config/news-sources.json'),
    rssOutputPath: path.join(sourceRepo, 'feed.xml'),
    feedInfoPath: path.join(sourceRepo, 'feed-info.json'),
    now: day2Now,
    logger: { log() {} },
  });
  runDigestArchive({ outputRoot: sourceRepo });
  fs.rmSync(path.join(sourceRepo, 'obsolete-note.txt'));
  writeFile(sourceRepo, 'untracked-scratch.tmp', 'must not be staged\n');

  // Verify the source repo truly has untracked rollover archive files and modified sitemap/archive index
  const untracked = git(sourceRepo, 'ls-files', '--others', '--exclude-standard').split('\n');
  assert.ok(untracked.includes('archive/2026-12-10/index.html'));
  assert.ok(untracked.includes('archive/2026-12-10/index.json'));
  assert.ok(untracked.includes('untracked-scratch.tmp'));

  git(sourceRepo, 'clone', '--quiet', '--shared', '--no-checkout', sourceRepo, templateDir);
  git(templateDir, 'checkout', '--quiet', 'HEAD', '--', '.');
  stageWorkingTreeIntoTemplate(sourceRepo, templateDir);

  assert.equal(fs.existsSync(path.join(templateDir, 'archive/2026-12-10/index.html')), true);
  assert.equal(fs.existsSync(path.join(templateDir, 'archive/2026-12-10/index.json')), true);
  assert.equal(fs.existsSync(path.join(templateDir, 'obsolete-note.txt')), false);
  assert.equal(fs.existsSync(path.join(templateDir, 'untracked-scratch.tmp')), false);
  const validation = validateArtifacts(templateDir);
  assert.equal(validation.valid, true, validation.failures.join('\n'));
});
