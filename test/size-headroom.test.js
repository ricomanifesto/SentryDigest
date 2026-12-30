// A weekly job warns once before the site reaches a size limit of its builder.
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const { parse } = require('yaml');
const { DEFAULT_LIMITS } = require('../scripts/build-static-artifact');

const ROOT = path.join(__dirname, '..');
const SCRIPT = path.join(ROOT, 'scripts/check-size-headroom.js');
const BOT = 'github-actions[bot]';
const MARKER = '<!-- site-size-headroom -->';
const FULL = { maxTotalBytes: DEFAULT_LIMITS.maxTotalBytes };
const FAKE_GH = `#!${process.execPath}
const fs = require('node:fs');
const { GH_CALLS, GH_ISSUES, GH_CREATE_STATUS } = process.env;
const args = process.argv.slice(2);
fs.appendFileSync(GH_CALLS, JSON.stringify(args) + '\\n');
const status = args[0] === 'api' ? (GH_ISSUES ? 200 : 502) : Number(GH_CREATE_STATUS);
if (status >= 400) {
  console.error('HTTP ' + status);
  process.exit(1);
}
console.log(args[0] === 'api' ? GH_ISSUES : 'https://github.com/owner/site/issues/7');
`;

const record = (used = {}) => ({
  revision: 'a'.repeat(40),
  largestFile: 'archive/index.html',
  used: { maxFileBytes: 1, maxTotalBytes: 1, ...used },
  limits: DEFAULT_LIMITS,
});

const issue = (overrides = {}) => ({
  user: { login: BOT },
  body: MARKER,
  html_url: 'https://github.com/owner/site/issues/3',
  ...overrides,
});

// Run the real command against a stand-in for the GitHub CLI.
function warn(t, contents, { issues = [[]], createStatus = 201 } = {}) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'digest-size-'));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  const file = (name) => path.join(directory, name);
  fs.writeFileSync(file('gh'), FAKE_GH, { mode: 0o755 });
  fs.writeFileSync(file('calls'), '');
  if (contents !== undefined) {
    fs.writeFileSync(file('record.json'), typeof contents === 'string' ? contents : JSON.stringify(contents));
  }
  const result = spawnSync(process.execPath, [SCRIPT, 'warn', file('record.json')], {
    encoding: 'utf8',
    env: {
      PATH: `${directory}${path.delimiter}${process.env.PATH}`,
      GITHUB_REPOSITORY: 'owner/site',
      GH_CALLS: file('calls'),
      GH_ISSUES: issues ? JSON.stringify(issues) : '',
      GH_CREATE_STATUS: String(createStatus),
    },
  });
  const calls = fs.readFileSync(file('calls'), 'utf8').split('\n').filter(Boolean).map((line) => JSON.parse(line));
  return { ...result, created: calls.filter(([command]) => command === 'issue') };
}

for (const [name, limit] of Object.entries(DEFAULT_LIMITS)) {
  test(`an issue is opened from three quarters of ${name}`, (t) => {
    const threshold = (limit * 3) / 4;
    for (const [size, expected] of [[threshold - 1, 0], [threshold, 1], [threshold + 1, 1]]) {
      const result = warn(t, record({ [name]: size }));
      assert.equal(result.status, 0, result.stderr);
      assert.equal(result.created.length, expected, String(size));
    }
    const { created: [call] } = warn(t, record({ [name]: limit * 2 }));
    const option = (flag) => call[call.indexOf(flag) + 1];
    assert.equal(option('--repo'), 'owner/site');
    for (const text of [MARKER, '| 200% |', '`archive/index.html`']) {
      assert.ok(option('--body').includes(text), text);
    }
  });
}

test('an open warning stops a second issue', (t) => {
  // The open warning can be on a later page of the list.
  const result = warn(t, record(FULL), { issues: [[issue({ body: null })], [issue()]] });
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(result.created, []);
  assert.match(result.stdout, /issues\/3/);
});

test('an unrelated issue does not hide the warning', (t) => {
  for (const other of [issue({ user: { login: 'visitor' } }), issue({ body: 'Another report' })]) {
    const result = warn(t, record(FULL), { issues: [[other]] });
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.created.length, 1, JSON.stringify(other));
  }
});

test('a missing or partial measurement fails', (t) => {
  for (const contents of [
    undefined,
    '',
    '{}',
    { ...record(), used: {} },
    { ...record(), used: {}, limits: {} },
    { ...record(), used: { maxTotalBytes: 1 } },
    { ...record(), limits: { maxTotalBytes: 2 } },
    { ...record(), used: { maxTotalBytes: 1, other: 1 } },
    record({ maxTotalBytes: 0 }),
    record({ maxTotalBytes: null }),
  ]) {
    const result = warn(t, contents);
    assert.notEqual(result.status, 0, JSON.stringify(contents));
    assert.deepEqual(result.created, []);
  }
});

test('a failed GitHub call fails the job', (t) => {
  const unreadable = warn(t, record(FULL), { issues: null });
  assert.notEqual(unreadable.status, 0);
  assert.deepEqual(unreadable.created, []);
  const refused = warn(t, record(FULL), { createStatus: 403 });
  assert.notEqual(refused.status, 0);
  assert.equal(refused.created.length, 1);
});

test('the limits stay within what the publisher can check', () => {
  const mebibytes = (file, pattern) => {
    const match = fs.readFileSync(path.join(ROOT, 'publication/src', file), 'utf8').match(pattern);
    assert.ok(match, file);
    return Number(match[1]) * 2 ** 20;
  };
  assert.ok(DEFAULT_LIMITS.maxFileBytes <= mebibytes('cli.ts', /MAX_FETCH_BYTES = (\d+) \* 1024 \* 1024;/));
  assert.ok(DEFAULT_LIMITS.maxTotalBytes < mebibytes('git.ts', /maxBuffer: (\d+) \* 1024 \* 1024,/));
});

test('only the warning step can write issues, and no failure is ignored', () => {
  const folder = path.join(ROOT, '.github/workflows');
  const source = fs.readFileSync(path.join(folder, 'site-size.yml'), 'utf8');
  const { jobs, ...shared } = parse(source);
  assert.deepEqual(shared.permissions, { contents: 'read' });
  assert.equal(shared.env, undefined);
  assert.equal(shared.defaults, undefined);
  assert.deepEqual(Object.keys(jobs), ['headroom']);
  const { steps, ...job } = jobs.headroom;
  assert.deepEqual(job, {
    name: 'Warn before a size limit is reached',
    if: "github.ref == 'refs/heads/main'",
    'runs-on': 'ubuntu-latest',
    'timeout-minutes': 15,
    permissions: { contents: 'read', issues: 'write' },
  });
  // Exact steps also rule out a skipped step or an ignored failure, which would
  // look like enough room left.
  assert.deepEqual(steps.slice(-2), [
    {
      name: 'Measure the site',
      run: 'node scripts/check-size-headroom.js measure "$RUNNER_TEMP/site-size.json"',
    },
    {
      name: 'Open an issue when a limit is close',
      env: { GH_TOKEN: '${{ github.token }}' },
      run: 'node scripts/check-size-headroom.js warn "$RUNNER_TEMP/site-size.json"',
    },
  ]);
  assert.equal(source.split('github.token').length, 2);
  assert.doesNotMatch(source, /secrets\.|continue-on-error/);
});
