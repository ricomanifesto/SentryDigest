const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const { parse } = require('yaml');
const { ISSUE_TRAIL_CONTRACT } = require('../scripts/generated-artifact-contracts');

const workflowPath = path.join(__dirname, '../.github/workflows/update-news.yml');

function readWorkflow() {
  return fs.readFileSync(workflowPath, 'utf8');
}

test('reader cadence matches the scheduled workflow interval', () => {
  const workflow = readWorkflow();

  assert.match(
    workflow,
    new RegExp(`cron: ['"]0 \\*\\/${ISSUE_TRAIL_CONTRACT.cadenceHours} \\* \\* \\*['"]`),
  );
});

test('update workflow dispatches the committed artifact SHA downstream', () => {
  const workflow = readWorkflow();

  assert.match(workflow, /echo "commit_sha=\$\(git rev-parse HEAD\)" >> "\$GITHUB_OUTPUT"/);
  assert.doesNotMatch(workflow, /"sha": "\$\{\{ github\.sha \}\}"/);
  assert.equal(
    (workflow.match(/"sha": "\$\{\{ steps\.commit\.outputs\.commit_sha \}\}"/g) || []).length,
    2
  );
});

test('update workflow only stages generated artifacts and config metadata', () => {
  const workflow = readWorkflow();
  const generatedFiles = [
    'index.html',
    'index.md',
    'llms.txt',
    'robots.txt',
    'digest-bundle.json',
    'connections-30d.json',
    'cve-signals.json',
    'cve-discovery-leads.json',
    'news-data.json',
    'feed.xml',
    'feed-info.json',
    'sentryinsight-findings.json',
    'sentryinsight-context.json',
    'grcinsight-context.json',
    'config/news-sources.json',
    'archive',
    'sitemap.xml',
  ];

  assert.doesNotMatch(workflow, /^\s*git add \.\s*$/m);
  assert.match(workflow, new RegExp(`^\\s*git add ${generatedFiles.join(' ')}\\s*$`, 'm'));
  for (const file of generatedFiles) {
    assert.match(workflow, new RegExp(`^\\s+${file.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*$`, 'm'));
  }
  assert.match(
    workflow,
    /^\s*if \[ -f grcinsight-findings\.json \]; then\n\s+git add grcinsight-findings\.json\n\s+fi\s*$/m,
  );
});

test('update workflow refreshes current Insight and GRCInsight membership before rendering', () => {
  const workflow = readWorkflow();

  assert.match(
    workflow,
    /- name: Refresh current SentryInsight findings\n\s+run: node scripts\/sync-insight-findings\.js[\s\S]*?- name: Refresh current GRCInsight findings\n\s+run: node scripts\/sync-grc-findings\.js[\s\S]*?- name: Fetch news and build site/,
  );
});

test('update workflow retains dated context before testing and dispatching', () => {
  const workflow = readWorkflow();

  assert.match(
    workflow,
    /- name: Generate RSS feed[\s\S]*?- name: Retain dated digest context\n\s+run: node scripts\/digest-archive\.js[\s\S]*?- name: Test generated site/
  );
});

test('update workflow installs dependencies from the lockfile', () => {
  const workflow = readWorkflow();

  assert.doesNotMatch(workflow, /^\s*run: npm install\s*$/m);
  assert.match(workflow, /^\s*run: npm ci\s*$/m);
});

test('config pushes only run the updater from main', () => {
  const workflow = readWorkflow();

  assert.match(
    workflow,
    /^\s+push:\n\s+branches:\n\s+- main\n\s+paths:/m
  );
});

test('update workflow serializes generated artifact updates', () => {
  const workflow = readWorkflow();

  assert.match(workflow, /^concurrency:\n\s+group: update-news\n\s+cancel-in-progress: false\n\s+queue: max\s*$/m);
});

test('update workflow refreshes the branch before generating artifacts', () => {
  const workflow = readWorkflow();

  assert.match(
    workflow,
    /- name: Refresh branch head\n\s+run: git pull --ff-only origin main\s*\n\s+- name: Set up Node\.js/
  );
});

test('update workflow runs fast Node checks unconditionally and gates Chromium browser checks before committing', () => {
  const workflow = readWorkflow();

  assert.match(
    workflow,
    /- name: Test generated site \(Node checks\)\n\s+run: \|\n\s+npm run test:unit\n\s+npm run syntax\n\s+npm run validate[\s\S]*?- name: Check tracked digest artifact changes\n\s+id: artifact-changes[\s\S]*?git status --porcelain[\s\S]*?- name: Install Chromium for rendered-page tests\n\s+if: steps\.artifact-changes\.outputs\.changed == 'true' \|\| github\.event_name != 'schedule'\n\s+run: npx playwright install chromium --with-deps[\s\S]*?- name: Run rendered-page browser tests\n\s+if: steps\.artifact-changes\.outputs\.changed == 'true' \|\| github\.event_name != 'schedule'\n\s+run: npm run test:browser[\s\S]*?- name: Configure Git/,
  );
});

test('a failed check stops the update before it commits', () => {
  const { defaults, jobs: { 'update-news': job } } = parse(readWorkflow());
  // A default shell could hide a failed command in every step.
  assert.equal(defaults, undefined);
  assert.equal(job.defaults, undefined);
  // Compare whole steps, so an ignored result, another shell or a shorter command is caught.
  const names = job.steps.map(({ name }) => name);
  const commit = names.indexOf('Commit and push if changes');
  assert.equal(job.steps[commit].if, undefined);
  // Its output selects the browser tests, so it must always run and must not fail unnoticed.
  const [changes, ...others] = job.steps.filter(({ id }) => id === 'artifact-changes');
  assert.deepEqual([Object.keys(changes), others], [['name', 'id', 'run'], []]);
  // The script runs every browser test: no filter.
  assert.equal(require('../package.json').scripts['test:browser'], 'playwright test');
  const selected = "steps.artifact-changes.outputs.changed == 'true' || github.event_name != 'schedule'";
  for (const expected of [
    {
      name: 'Test generated site (Node checks)',
      run: 'npm run test:unit\nnpm run syntax\nnpm run validate\n',
    },
    { name: 'Run rendered-page browser tests', if: selected, run: 'npm run test:browser' },
  ]) {
    assert.deepEqual(job.steps.filter(({ name }) => name === expected.name), [expected]);
    assert.ok(names.indexOf(expected.name) < commit, expected.name);
  }
});

test('a change to any committed artifact starts the browser checks', (t) => {
  const { steps } = parse(readWorkflow()).jobs['update-news'];
  const select = steps.find(({ id }) => id === 'artifact-changes').run;
  // Read the paths from the commit step, so a new artifact is covered here too.
  const committed = steps.find(({ id }) => id === 'commit').run
    .match(/^\s*git add .+$/gm)
    .flatMap((line) => line.trim().split(/\s+/).slice(2));
  assert.ok(committed.includes('archive') && committed.includes('grcinsight-findings.json'));

  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'digest-artifact-changes-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const checkout = path.join(root, 'checkout');
  const output = path.join(root, 'output');
  const env = { PATH: process.env.PATH, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: os.devNull, GITHUB_OUTPUT: output };
  const git = (...args) => execFileSync('git', args, { cwd: checkout, env });
  const write = (name, text) => {
    const target = path.join(checkout, name);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, text);
  };
  const selected = () => {
    fs.writeFileSync(output, '');
    execFileSync('bash', ['-e', '-c', select], { cwd: checkout, env });
    return fs.readFileSync(output, 'utf8');
  };

  fs.mkdirSync(checkout);
  git('init', '--quiet');
  const files = committed.map((name) => (name === 'archive' ? 'archive/index.html' : name));
  for (const name of [...files, 'README.md']) write(name, 'before\n');
  git('add', '--all');
  git('-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.invalid', 'commit', '--quiet', '-m', 'Fixture');

  assert.equal(selected(), 'changed=false\n', 'nothing changed');
  write('README.md', 'after\n');
  assert.equal(selected(), 'changed=false\n', 'only a file that this job never commits changed');
  for (const name of files) {
    write(name, 'after\n');
    assert.equal(selected(), 'changed=true\n', name);
    write(name, 'before\n');
  }
  write('archive/2026-12-29/index.html', 'new\n');
  assert.equal(selected(), 'changed=true\n', 'a new dated issue');
});

test('update workflow preserves rendered-page screenshots when browser checks run', () => {
  const workflow = readWorkflow();

  assert.match(
    workflow,
    /- name: Upload rendered-page screenshots\n\s+if: always\(\) && \(steps\.artifact-changes\.outputs\.changed == 'true' \|\| github\.event_name != 'schedule'\)\n\s+uses: actions\/upload-artifact@/,
  );
  assert.match(workflow, /path: test-results\/screenshots/);
});
