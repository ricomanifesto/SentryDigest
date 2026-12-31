const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const { pathToFileURL } = require('node:url');

const MODULE_URL = pathToFileURL(path.resolve(__dirname, '../scripts/check-file-growth.mjs')).href;

function git(repo, ...args) {
  execFileSync('git', args, {
    cwd: repo,
    stdio: 'pipe',
    env: {
      PATH: process.env.PATH,
      GIT_AUTHOR_NAME: 'Test',
      GIT_AUTHOR_EMAIL: 'test@example.invalid',
      GIT_COMMITTER_NAME: 'Test',
      GIT_COMMITTER_EMAIL: 'test@example.invalid',
      GIT_CONFIG_NOSYSTEM: '1',
      GIT_CONFIG_GLOBAL: os.devNull,
    },
  });
}

test('advisory large-file growth check warns only on net growth of non-exempt >2,000-LOC files', async (t) => {
  const { checkFileGrowth, isExemptPath, normalizeNumstatPath } = await import(MODULE_URL);
  const repo = fs.mkdtempSync(path.join(os.tmpdir(), 'digest-file-growth-'));
  t.after(() => fs.rmSync(repo, { recursive: true, force: true }));

  assert.equal(normalizeNumstatPath('src/{old.ts => new.ts}'), 'src/new.ts');
  assert.equal(isExemptPath('archive/2026-12-01/index.html'), true);
  assert.equal(isExemptPath('scripts/effect-runtime.js'), true);
  assert.equal(isExemptPath('news-data.json'), true);
  assert.equal(isExemptPath('src/render-news-html.ts'), false);

  git(repo, 'init', '--initial-branch=main');
  fs.mkdirSync(path.join(repo, 'src'), { recursive: true });
  fs.mkdirSync(path.join(repo, 'scripts'), { recursive: true });
  fs.mkdirSync(path.join(repo, 'archive/2026-12-01'), { recursive: true });

  const lines = (n, prefix) => `${Array.from({ length: n }, (_, i) => `const ${prefix}${i} = ${i};`).join('\n')}\n`;

  fs.writeFileSync(path.join(repo, 'src/growing.ts'), lines(2005, 'g'));
  fs.writeFileSync(path.join(repo, 'src/shrinking.ts'), lines(2020, 's'));
  fs.writeFileSync(path.join(repo, 'src/renamed-old.ts'), lines(2005, 'r'));
  fs.writeFileSync(path.join(repo, 'scripts/effect-runtime.js'), lines(2005, 'e'));
  fs.writeFileSync(path.join(repo, 'archive/2026-12-01/index.html'), lines(2005, 'a'));
  fs.writeFileSync(path.join(repo, 'news-data.json'), `${JSON.stringify({ items: Array(2010).fill(1) }, null, 2)}\n`);
  git(repo, 'add', '.');
  git(repo, 'commit', '-m', 'initial');

  fs.appendFileSync(path.join(repo, 'src/growing.ts'), 'const extra1 = 1;\nconst extra2 = 2;\n');
  fs.writeFileSync(path.join(repo, 'src/shrinking.ts'), lines(2010, 's'));
  git(repo, 'mv', 'src/renamed-old.ts', 'src/renamed-new.ts');
  fs.appendFileSync(path.join(repo, 'scripts/effect-runtime.js'), '// bundle update\n');
  fs.appendFileSync(path.join(repo, 'archive/2026-12-01/index.html'), '<!-- line -->\n');
  fs.appendFileSync(path.join(repo, 'news-data.json'), '\n');

  const warnings = checkFileGrowth({ repoRoot: repo, baseRef: 'HEAD' });
  assert.equal(warnings.length, 1);
  assert.match(warnings[0], /^::warning file=src\/growing\.ts::src\/growing\.ts grew by \+2 lines/);
});
