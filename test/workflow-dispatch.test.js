const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const { parse } = require('yaml');
const { ISSUE_TRAIL_CONTRACT } = require('../scripts/generated-artifact-contracts');

const workflowPath = path.join(__dirname, '../.github/workflows/update-news.yml');
const gitignorePath = path.join(__dirname, '../.gitignore');
const lockfilePath = path.join(__dirname, '../package-lock.json');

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
  const gitignore = fs.readFileSync(gitignorePath, 'utf8');

  assert.equal(fs.existsSync(lockfilePath), true);
  assert.doesNotMatch(gitignore, /^package-lock\.json\s*$/m);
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

test('update workflow declares minimum token permissions for artifact commits', () => {
  const workflow = parse(readWorkflow());

  assert.deepEqual(workflow.permissions, { contents: 'read' });
  assert.deepEqual(workflow.jobs['update-news'].permissions, { contents: 'write' });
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

test('update workflow installs Chromium and preserves rendered-page screenshots when browser checks run', () => {
  const workflow = readWorkflow();

  assert.match(workflow, /actions\/setup-node@249970729cb0ef3589644e2896645e5dc5ba9c38/);
  assert.match(workflow, /node-version: '24'/);
  assert.match(workflow, /run: npx playwright install chromium --with-deps/);
  assert.match(
    workflow,
    /- name: Upload rendered-page screenshots\n\s+if: always\(\) && \(steps\.artifact-changes\.outputs\.changed == 'true' \|\| github\.event_name != 'schedule'\)\n\s+uses: actions\/upload-artifact@cf430e030ddbb5b0abf93d22962f4752f3646cd9/,
  );
  assert.equal((workflow.match(/uses: peter-evans\/repository-dispatch@28959ce8df70de7be546dd1250a005dd32156697/g) || []).length, 2);
  assert.match(workflow, /path: test-results\/screenshots/);
});
