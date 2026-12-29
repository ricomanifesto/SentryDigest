// Shared by the static artifact builder tests and the committed content gate.
const childProcess = require('node:child_process');
const crypto = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const { classifyTrackedPath } = require('../scripts/build-static-artifact');

const BUILDER = path.join(__dirname, '..', 'scripts', 'build-static-artifact.js');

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

function build(fixture, overrides = {}) {
  return require(fixture.builder ?? BUILDER).buildStaticArtifact({
    source: fixture.source,
    revision: fixture.revision,
    output: fixture.output,
    receipts: fixture.receipts,
    ...overrides,
  });
}

module.exports = {
  BUILDER,
  GIT_ENV,
  build,
  commitAll,
  git,
  listFiles,
  makeTempDir,
  snapshot,
  stageWorkingTreeIntoTemplate,
  writeFile,
};
