const assert = require('node:assert/strict');
const { execFileSync, spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const { isDeepStrictEqual } = require('node:util');
const { parse } = require('yaml');

const ROOT = path.join(__dirname, '..');
const readWorkflow = (name) => fs.readFileSync(path.join(ROOT, '.github/workflows', name), 'utf8');
const publisher = () => readWorkflow('publish-production.yml');
const ACTION_PINS = {
  'actions/create-github-app-token': 'acaece7d8da19e4b5d04e168913c70a76932682e',
  'actions/checkout': '3d3c42e5aac5ba805825da76410c181273ba90b1',
  'actions/download-artifact': '9000827ccba6bdab643e8b6fd33ac0654aef8333',
  'actions/setup-node': '8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce',
  'actions/upload-artifact': 'cf430e030ddbb5b0abf93d22962f4752f3646cd9',
  'peter-evans/repository-dispatch': '3f40440ec41d4ddbb8d5547227de8c83cd0ca85d',
};
// Jobs that share out `npm run check`.
const CHECK_PARTS = ['source', 'unit', 'site'];
// Without a token or run id, this can only read artifacts from its own run.
const UNIT_COVERAGE_DOWNLOAD = {
  uses: `actions/download-artifact@${ACTION_PINS['actions/download-artifact']}`,
  with: { pattern: 'unit-coverage-*', path: '.cache/coverage/tmp', 'merge-multiple': true },
};
const FULL_CHECK = 'npm run check:source && npm run validate && npm run test:coverage && npm run test:site';
// The unit test groups. The full check runs them in turn, and CI side by side.
const UNIT_PARTS = ['publication', 'artifacts', 'other'];
const UNIT_PART_COMMAND = 'npm run test:unit:${{ matrix.part }}';
const packageJson = () => JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
const packageScripts = () => packageJson().scripts;
const commands = (job) => job.steps.map(step => step.run).filter(Boolean);

// The one permitted use of event data in validation: a fixed status value that
// skips work the publish gate already did. Commit and branch data stay banned.
const GATED_UPDATE_SKIP = "github.event_name != 'workflow_run' || github.event.workflow_run.conclusion != 'success'";
const VALIDATE_CONDITIONS = {
  publication: GATED_UPDATE_SKIP,
  audit: undefined,
  source: undefined,
  unit: GATED_UPDATE_SKIP,
  site: GATED_UPDATE_SKIP,
  // Without always(), a failed part would skip this job instead of failing it.
  check: `always() && (${GATED_UPDATE_SKIP})`,
};

// Covers bracket, whole-object and mixed-case forms, which Actions also accepts.
const UNTRUSTED_DATA = /github\.event(?!_name\b)|github\.head_ref|github\s*\[|\(\s*github\s*\)|GITHUB_EVENT_PATH|\bsecrets\b|download-artifact/i;

function assertTrustedValidateWorkflow({ jobs, ...shared }) {
  // A default shell could hide a failed command in every step.
  assert.equal(shared.defaults, undefined);
  assert.doesNotMatch(JSON.stringify(shared), UNTRUSTED_DATA, 'workflow-level settings');
  assert.deepEqual(Object.keys(jobs).sort(), Object.keys(VALIDATE_CONDITIONS).sort());
  for (const [name, job] of Object.entries(jobs)) {
    const { if: condition, ...rest } = job;
    assert.equal(condition, VALIDATE_CONDITIONS[name], name);
    if (name === 'check') {
      const isDownload = (step) => isDeepStrictEqual(step, UNIT_COVERAGE_DOWNLOAD);
      assert.equal(job.steps.filter(isDownload).length, 1, name);
      rest.steps = job.steps.filter((step) => !isDownload(step));
    }
    assert.doesNotMatch(JSON.stringify(rest), UNTRUSTED_DATA, name);
    // A dependency on a skipped job would skip this one too.
    assert.deepEqual(job.needs, name === 'check' ? CHECK_PARTS : undefined, name);
    assert.equal(job.defaults, undefined, name);
    assert.equal(job['continue-on-error'], undefined, name);
    for (const step of job.steps) {
      assert.equal(step.if, undefined, name);
      assert.equal(step.shell, undefined, name);
      assert.ok(!step['continue-on-error'], name);
    }
  }
}

// Validation may be skipped only because this gate cannot pass without running.
function assertGateAlwaysRuns(caller, published) {
  const { publish } = published.jobs;
  assert.equal(caller.jobs.publish.with.invocation, 'publish');
  assert.equal(caller.jobs.publish.if, caller.jobs['update-news'].if);
  for (const job of [caller.jobs['update-news'], caller.jobs.publish, publish]) {
    assert.equal(job['continue-on-error'], undefined);
  }
  // A default shell could hide a failed command in every step.
  for (const level of [published, publish]) assert.equal(level.defaults, undefined);
  // Compare whole steps, so a changed command, shell or failure setting is caught.
  const condition = "inputs.invocation == 'publish'";
  for (const expected of [
    {
      name: 'Verify publication kit parity',
      if: condition,
      run: 'node publication/build.mjs --check\n'
        + 'python3 contracts/portfolio-primitives-verifier-v4.py verify-publication-kit --repo-root .\n',
    },
    { name: 'Run repository gate', if: condition, run: 'npm test' },
  ]) {
    assert.deepEqual(publish.steps.filter((step) => step.name === expected.name), [expected]);
  }
}

function assertEachRejected(load, check, mutations) {
  check(load());
  for (const [name, mutate] of Object.entries(mutations)) {
    const changed = load();
    mutate(changed);
    assert.throws(() => check(changed), assert.AssertionError, name);
  }
}

function provenanceShell() {
  const step = publisher().match(/      - name: Verify source provenance\n([\s\S]*?)(?=\n      - name:|$)/);
  assert.ok(step, 'publisher must verify provenance before selecting a source');
  const script = step[1].match(/        run: \|\n([\s\S]*)/);
  assert.ok(script, 'provenance must be runner shell, independent of requested repository code');
  return script[1].split('\n').map((line) => line.replace(/^ {10}/, '')).join('\n');
}

test('workflows default to read-only, bound runner time and restrict write access to main', () => {
  for (const file of fs.readdirSync(path.join(ROOT, '.github/workflows')).filter(name => /\.ya?ml$/.test(name))) {
    const workflow = parse(readWorkflow(file));
    assert.deepEqual(workflow.permissions, { contents: 'read' }, file);
    for (const [name, job] of Object.entries(workflow.jobs)) {
      const id = file + '/' + name;
      if (id === 'update-news.yml/update-news') {
        assert.deepEqual(job.permissions, { contents: 'write' }, id);
        assert.equal(job.if, "github.ref == 'refs/heads/main'", id);
      } else if (id === 'site-size.yml/headroom') {
        // It opens an issue when the site is close to a size limit.
        assert.deepEqual(job.permissions, { contents: 'read', issues: 'write' }, id);
        assert.equal(job.if, "github.ref == 'refs/heads/main'", id);
      } else {
        assert.deepEqual(job.permissions ?? workflow.permissions, { contents: 'read' }, id);
      }
      if (job.steps) {
        const minutes = job['timeout-minutes'];
        assert.ok(Number.isInteger(minutes) && minutes > 0 && minutes < 180, id);
      }
    }
  }
});

test('change validation runs every repository check and blocks high or critical npm advisories', () => {
  const workflow = parse(readWorkflow('validate.yml'));
  // Compare every trigger whole: a path filter would let some changes start no checks.
  const everyChange = { pull_request: null, push: { branches: ['main'] }, merge_group: null };
  assert.deepEqual(parse(readWorkflow('workflow-lint.yml')).on, everyChange);
  assert.deepEqual(workflow.on, {
    ...everyChange,
    workflow_run: { workflows: ['Update Cybersecurity News'], types: ['completed'], branches: ['main'] },
  });
  const steps = Object.values(workflow.jobs).flatMap(job => job.steps);
  for (const command of [
    'npm run check:source', UNIT_PART_COMMAND, 'npm run test:site', 'npm run coverage:check',
    'npm audit --audit-level=high',
  ]) {
    assert.equal(steps.filter(step => step.run === command).length, 1, command);
  }
  assertTrustedValidateWorkflow(workflow);
});

test('no setting beyond the listed conditions can skip a check or hide its failure', () => {
  const overrides = (name) => {
    const { defaults, jobs } = parse(readWorkflow(name));
    const found = defaults ? [[name, 'defaults', defaults]] : [];
    for (const [id, { steps, ...job }] of Object.entries(jobs)) {
      for (const part of [job, ...steps]) {
        for (const key of ['if', 'continue-on-error', 'shell', 'defaults']) {
          if (Object.hasOwn(part, key)) found.push([id, key, part[key]]);
        }
        if (/\|\|\s*(true|:)/.test(part.run)) found.push([id, 'run', part.run]);
      }
    }
    return found;
  };
  // A successful update already ran these on the commit it pushed.
  const notAfterUpdate = "github.event_name != 'workflow_run' || github.event.workflow_run.conclusion != 'success'";
  assert.deepEqual(overrides('validate.yml'), [
    ['publication', 'if', notAfterUpdate],
    ['unit', 'if', notAfterUpdate],
    ['site', 'if', notAfterUpdate],
    ['check', 'if', `always() && (${notAfterUpdate})`],
  ]);
  assert.deepEqual(overrides('workflow-lint.yml'), []);
});

test('the parallel jobs together run everything in the full check', () => {
  const { jobs } = parse(readWorkflow('validate.yml'));
  const scripts = packageScripts();
  assert.equal(scripts.check, FULL_CHECK);
  assert.equal(commands(jobs.source).filter(command => command === 'npm run check:source').length, 1);
  assert.deepEqual(commands(jobs.unit), [
    'npm ci --no-audit', 'npm run validate', 'npm run coverage:clear', UNIT_PART_COMMAND,
  ]);
  assert.deepEqual(jobs.unit.strategy.matrix, { part: UNIT_PARTS });
  assert.equal(commands(jobs.site).at(-1), 'npm run test:site');
  // Each part keeps its raw coverage, and the limits apply to all parts together.
  assert.equal(scripts['test:coverage'], [
    'coverage:clear', ...UNIT_PARTS.map(part => `test:unit:${part}`), 'coverage:check',
  ].map(name => `npm run ${name}`).join(' && '));
  assert.equal(scripts['coverage:check'], 'c8 report');
  const { all, 'check-coverage': enforced, lines, functions, branches } = packageJson().c8;
  assert.deepEqual({ all, enforced, lines, functions, branches }, {
    all: true, enforced: true, lines: 80, functions: 75, branches: 72,
  });
  const upload = jobs.unit.steps.at(-1);
  assert.equal(upload.uses, `actions/upload-artifact@${ACTION_PINS['actions/upload-artifact']}`);
  assert.equal(upload.with.name, 'unit-coverage-${{ matrix.part }}');
  assert.equal(upload.with.path, UNIT_COVERAGE_DOWNLOAD.with.path);
  assert.equal(upload.with['if-no-files-found'], 'error');
  assert.deepEqual(jobs.check.steps.at(-2), UNIT_COVERAGE_DOWNLOAD);
  assert.equal(jobs.check.steps.at(-1).run, 'npm run coverage:check');
});

test('the unit test parts run every test file exactly once', (t) => {
  const scripts = packageScripts();
  // Run the real commands on empty tests that have the real file names.
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'digest-unit-parts-'));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  const log = path.join(directory, 'ran');
  const files = fs.readdirSync(__dirname).filter(name => name.endsWith('.test.js')).sort();
  fs.mkdirSync(path.join(directory, 'test'));
  for (const name of files) {
    fs.writeFileSync(path.join(directory, 'test', name), `require('node:fs').appendFileSync(process.env.RAN, '${name}\\n');`);
  }
  const { NODE_TEST_CONTEXT, NODE_V8_COVERAGE, ...env } = process.env;
  const run = (name) => {
    const result = spawnSync('bash', ['-c', scripts[name]], {
      cwd: directory, encoding: 'utf8', env: { ...env, RAN: log },
    });
    assert.equal(result.status, 0, `${name}: ${result.stderr}`);
  };
  const coverage = path.join(directory, UNIT_COVERAGE_DOWNLOAD.with.path);
  for (const part of UNIT_PARTS) {
    const before = fs.existsSync(coverage) ? fs.readdirSync(coverage).length : 0;
    run(`test:unit:${part}`);
    assert.ok(fs.readdirSync(coverage).length > before, `${part} adds its coverage`);
  }
  assert.deepEqual(fs.readFileSync(log, 'utf8').trim().split('\n').sort(), files);
  // Coverage left by an earlier run must not count towards the limits.
  run('coverage:clear');
  assert.equal(fs.existsSync(coverage), false);
});

test('repository checks pass only when every part succeeded', () => {
  const { check } = parse(readWorkflow('validate.yml')).jobs;
  assert.equal(check.name, 'Repository checks');
  assert.deepEqual(check.needs, CHECK_PARTS);
  assert.equal(check.if, VALIDATE_CONDITIONS.check);
  const [guard] = check.steps;
  assert.deepEqual(guard.env, { RESULTS: "${{ join(needs.*.result, ' ') }}" });
  const status = (results) => spawnSync('bash', ['-e', '-c', guard.run], {
    env: { PATH: process.env.PATH, RESULTS: results.join(' ') },
  }).status;
  const passed = CHECK_PARTS.map(() => 'success');
  assert.equal(status(passed), 0);
  assert.notEqual(status([]), 0);
  for (const index of CHECK_PARTS.keys()) {
    for (const result of ['failure', 'cancelled', 'skipped', '']) {
      assert.notEqual(status(passed.with(index, result)), 0, `${CHECK_PARTS[index]}: ${result}`);
    }
  }
});

test('news completion checks main with read-only permissions and default checkout', () => {
  const workflow = parse(readWorkflow('validate.yml'));
  assert.equal(parse(readWorkflow('update-news.yml')).name, 'Update Cybersecurity News');
  assert.deepEqual(workflow.on.workflow_run, {
    workflows: ['Update Cybersecurity News'],
    types: ['completed'],
    branches: ['main'],
  });
  assert.ok(Object.hasOwn(workflow.on, 'merge_group'));
  assert.deepEqual(workflow.permissions, { contents: 'read' });
  for (const [name, job] of Object.entries(workflow.jobs)) {
    assert.equal(job.permissions, undefined, name);
    const checkouts = job.steps.filter(step => step.uses?.startsWith('actions/checkout@'));
    assert.equal(checkouts.length, 1, name);
    assert.deepEqual(checkouts[0].with, { 'persist-credentials': false }, name);
  }
  assertTrustedValidateWorkflow(workflow);
});

test('validation rejects any other job condition or use of event data', () => {
  const setJob = (name, key, value) => ({ jobs }) => { jobs[name][key] = value; };
  const eventEnv = (value) => (workflow) => { workflow.env = { VALUE: value }; };
  assertEachRejected(() => parse(readWorkflow('validate.yml')), assertTrustedValidateWorkflow, {
    'the exception on another job': setJob('source', 'if', GATED_UPDATE_SKIP),
    'the exception on the audit': setJob('audit', 'if', GATED_UPDATE_SKIP),
    'a longer condition': setJob('check', 'if', `${GATED_UPDATE_SKIP} || github.event.workflow_run.head_branch == 'x'`),
    'another event field': setJob('check', 'if', GATED_UPDATE_SKIP.replace('conclusion', 'head_branch')),
    'the exception inside a step': ({ jobs }) => { jobs.check.steps[0].if = GATED_UPDATE_SKIP; },
    'event data in a command': ({ jobs }) => {
      jobs.publication.steps.push({ run: 'echo ${{ github.event.workflow_run.conclusion }}' });
    },
    'a missing condition': ({ jobs }) => { delete jobs.check.if; },
    'an audit condition': setJob('audit', 'if', "github.event_name != 'workflow_run'"),
    'an unlisted job': ({ jobs }) => { jobs.extra = { if: 'false', steps: [] }; },
    'a skipped source step': ({ jobs }) => { jobs.source.steps[3].if = 'false'; },
    'an ignored job failure': setJob('source', 'continue-on-error', true),
    'an ignored step failure': ({ jobs }) => { jobs.source.steps[3]['continue-on-error'] = true; },
    'a dependency on a skipped job': setJob('source', 'needs', 'unit'),
    'an unchecked part': setJob('check', 'needs', ['source', 'unit']),
    'a final job that a failed part would skip': setJob('check', 'if', GATED_UPDATE_SKIP),
    'coverage from another run': ({ jobs }) => { jobs.check.steps.at(-2).with['run-id'] = '1'; },
    'an artifact in another job': ({ jobs }) => { jobs.site.steps.push(UNIT_COVERAGE_DOWNLOAD); },
    'a workflow default shell': (workflow) => { workflow.defaults = { run: { shell: 'bash {0} || true' } }; },
    'a job default shell': setJob('check', 'defaults', { run: { shell: 'bash {0} || true' } }),
    'a step shell that hides failures': ({ jobs }) => { jobs.check.steps[0].shell = 'bash {0} || true'; },
    'event data in workflow env': eventEnv('${{ github.event.workflow_run.head_branch }}'),
    'event data in brackets': eventEnv("${{ github['event'].workflow_run.head_branch }}"),
    'the whole event': eventEnv('${{ toJSON(github.event) }}'),
    'the whole context': eventEnv('${{ toJSON(github) }}'),
    'event data in other letter case': eventEnv('${{ GitHub.Event.workflow_run.head_branch }}'),
    'the event file in a command': ({ jobs }) => { jobs.source.steps.push({ run: 'cat "$GITHUB_EVENT_PATH"' }); },
    'all secrets': setJob('check', 'env', { VALUE: '${{ toJSON(secrets) }}' }),
    'event data in job env': setJob('check', 'env', { VALUE: '${{ github.event.workflow_run.head_branch }}' }),
  });
});

test('the publish gate cannot be skipped or ignored by a successful update', () => {
  const step = (name, change) => ({ published }) => {
    change(published.jobs.publish.steps.find((candidate) => candidate.name === name));
  };
  const gate = (change) => step('Run repository gate', change);
  const load = () => ({ caller: parse(readWorkflow('update-news.yml')), published: parse(publisher()) });
  assertEachRejected(load, ({ caller, published }) => assertGateAlwaysRuns(caller, published), {
    'an ignored test result': gate((value) => { value.run = 'npm test || true'; }),
    'a shorter test command': gate((value) => { value.run = 'npm run test:unit'; }),
    'an ignored gate step': gate((value) => { value['continue-on-error'] = true; }),
    'a different shell': gate((value) => { value.shell = 'bash {0} || true'; }),
    'a narrower gate condition': gate((value) => { value.if += " && github.event_name != 'schedule'"; }),
    'an ignored parity result': step('Verify publication kit parity', (value) => {
      value.run = value.run.replace('--check\n', '--check || true\n');
    }),
    'a missing gate': ({ published: { jobs: { publish } } }) => {
      publish.steps = publish.steps.filter(({ name }) => name !== 'Run repository gate');
    },
    'a workflow default shell': ({ published }) => { published.defaults = { run: { shell: 'bash {0} || true' } }; },
    'a job default shell': ({ published }) => {
      published.jobs.publish.defaults = { run: { shell: 'bash {0} || true' } };
    },
    'an ignored publisher job': ({ published }) => { published.jobs.publish['continue-on-error'] = true; },
    'an ignored caller job': ({ caller }) => { caller.jobs.publish['continue-on-error'] = true; },
    'an ignored update job': ({ caller }) => { caller.jobs['update-news']['continue-on-error'] = true; },
    'another invocation': ({ caller }) => { caller.jobs.publish.with.invocation = 'resume'; },
  });
});

test('only a successful update skips the jobs that its publish gate already ran', () => {
  const workflow = parse(readWorkflow('validate.yml'));
  // Everything else in the full check still runs after every update.
  const scripts = packageScripts();
  assert.equal(scripts.check, FULL_CHECK);
  assert.equal(scripts.test, 'npm run test:unit && npm run test:site');
  const source = workflow.jobs.source.steps.map((step) => step.run).filter(Boolean);
  assert.deepEqual(source.slice(1), ['npm run check:source', 'node --test publication/test/verification-budget.test.js']);
  // A mostly skipped digest run must not replace a pending push run.
  assert.equal(workflow.concurrency.group, '${{ github.workflow }}-${{ github.ref }}-${{ github.event_name }}');
});

test('workflow actions use the reviewed immutable upstream commits', () => {
  for (const file of ['publish-production.yml', 'site-size.yml', 'update-news.yml', 'validate.yml']) {
    const uses = [...readWorkflow(file).matchAll(/^\s+(?:- )?uses: ([^\s#]+)/gm)].map((match) => match[1]);
    assert.ok(uses.length > 0);
    for (const action of uses.filter((value) => !value.startsWith('./'))) {
      const [name, revision] = action.split('@');
      assert.equal(revision, ACTION_PINS[name], `${file}: ${name} must use its reviewed full commit`);
    }
    assert.match(readWorkflow(file), /package-manager-cache: false/);
  }
});

test('the scheduled publisher passes only the named repository token and environment key', () => {
  const callers = fs.readdirSync(path.join(ROOT, '.github/workflows'))
    .filter(name => /\.ya?ml$/.test(name))
    .flatMap(name => Object.values(parse(readWorkflow(name)).jobs))
    .filter(job => job.uses === './.github/workflows/publish-production.yml');
  assert.deepEqual(callers.map(job => job.secrets), [{
    REPO_ACCESS_TOKEN: '${{ secrets.REPO_ACCESS_TOKEN }}',
    PUBLISHER_APP_PRIVATE_KEY: '${{ secrets.PUBLISHER_APP_PRIVATE_KEY }}',
  }]);
});

test('only the final publisher step receives a repository-scoped App token after the gates', () => {
  const workflow = parse(publisher());
  const { environment, steps } = workflow.jobs.publish;
  assert.equal(environment, 'sentrydigest-publisher');
  assert.equal(workflow.on.workflow_call.secrets.PUBLISHER_APP_PRIVATE_KEY.required, true);
  const mint = steps.at(-3);
  const writer = steps.at(-2);
  assert.equal(mint.id, 'publisher_token');
  assert.ok(mint.uses.startsWith('actions/create-github-app-token@'));
  assert.deepEqual(mint.with, {
    'client-id': '${{ vars.PUBLISHER_APP_CLIENT_ID }}',
    'private-key': '${{ secrets.PUBLISHER_APP_PRIVATE_KEY }}',
    'permission-contents': 'write',
  });
  assert.equal(mint.if, undefined);
  assert.ok(!mint['continue-on-error']);
  for (const name of ['Authorize recovery operations', 'Verify source provenance', 'Verify publication kit parity', 'Run repository gate']) {
    assert.ok(steps.slice(0, -3).some(step => step.name === name && !step['continue-on-error']), name);
  }
  assert.equal(writer.name, 'Run publisher');
  assert.equal(writer.env.PUSH_TOKEN, '${{ steps.publisher_token.outputs.token }}');
  assert.equal(writer.env.REPO_ACCESS_TOKEN, '${{ secrets.REPO_ACCESS_TOKEN }}');
  assert.doesNotMatch(JSON.stringify([...steps.slice(0, -3), steps.at(-1)]), /PUBLISHER_APP_|publisher_token|REPO_ACCESS_TOKEN/);
  assert.doesNotMatch(publisher(), /github\.token|GITHUB_TOKEN/);
  const run = token => spawnSync('bash', ['-e', '-c', 'node() { echo invoked; }\n' + writer.run], {
    encoding: 'utf8', env: { INVOCATION: 'resume', PUSH_TOKEN: token },
  });
  const missing = run('');
  assert.notEqual(missing.status, 0);
  assert.equal(missing.stdout, '');
  const ready = run('synthetic');
  assert.equal(ready.status, 0, ready.stderr);
  assert.equal(ready.stdout.trim(), 'invoked');
});

test('manual and reusable publisher paths and the producer jobs are main-only', () => {
  for (const [file, jobs] of [['publish-production.yml', ['publish']], ['update-news.yml', ['update-news', 'publish']]]) {
    const workflow = readWorkflow(file);
    for (const job of jobs) {
      assert.match(workflow, new RegExp(`^  ${job}:\\n    if: github\\.ref == 'refs/heads/main'\\n`, 'm'));
    }
  }
  assert.match(readWorkflow('update-news.yml'), /ref: refs\/heads\/main/);
  assert.match(readWorkflow('update-news.yml'), /git pull --ff-only origin main/);
  assert.match(readWorkflow('update-news.yml'), /git push origin HEAD:refs\/heads\/main/);
});

test('publisher validates before selected checkout, installs, tests or publisher code', () => {
  const workflow = publisher();
  const trustedCheckout = workflow.indexOf('- name: Checkout trusted main');
  const provenance = workflow.indexOf('- name: Verify source provenance');
  const verifiedCheckout = workflow.indexOf('- name: Checkout verified source');
  assert.ok(trustedCheckout >= 0 && provenance > trustedCheckout && verifiedCheckout > provenance);
  assert.match(workflow.slice(trustedCheckout, provenance), /ref: refs\/heads\/main\n\s+fetch-depth: 0\n\s+persist-credentials: false/);
  assert.match(workflow.slice(verifiedCheckout), /ref: \$\{\{ steps\.source\.outputs\.source_sha \}\}/);
  assert.match(workflow, /SOURCE_SHA: \$\{\{ steps\.source\.outputs\.source_sha \}\}/);
  assert.doesNotMatch(workflow, /ref: \$\{\{ inputs\.source_sha/);
  assert.doesNotMatch(workflow.slice(0, verifiedCheckout), /\brun: (?:npm|node|npx)\b/);
  for (const command of ['run: npm ci', 'run: npm test', 'node publication/cli.js']) {
    assert.ok(workflow.indexOf(command) > verifiedCheckout, command);
  }
  assert.doesNotMatch(provenanceShell(), /\b(?:npm|node|npx|checkout)\b/);
});

function localWorld(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'digest-workflow-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const upstream = path.join(root, 'upstream');
  const remote = path.join(root, 'remote.git');
  const runner = path.join(root, 'runner');
  const git = (directory, ...args) => execFileSync('git', ['-C', directory, ...args], {
    encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'],
    env: { ...process.env, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: os.devNull },
  }).trim();
  fs.mkdirSync(upstream);
  git(root, 'init', '--bare', '--quiet', '--initial-branch=main', remote);
  git(upstream, 'init', '--quiet', '--initial-branch=main');
  git(upstream, 'config', 'user.name', 'Workflow test');
  git(upstream, 'config', 'user.email', 'workflow@example.invalid');
  git(upstream, 'remote', 'add', 'origin', remote);
  git(upstream, 'commit', '--quiet', '--allow-empty', '-m', 'Initial main');
  git(upstream, 'push', '--quiet', 'origin', 'HEAD:refs/heads/main');
  const eventSha = git(upstream, 'rev-parse', 'HEAD');
  git(root, 'clone', '--quiet', remote, runner);
  // The producer can push after this workflow's original event SHA was fixed.
  git(upstream, 'commit', '--quiet', '--allow-empty', '-m', 'Generated update');
  git(upstream, 'push', '--quiet', 'origin', 'HEAD:refs/heads/main');
  const generatedSha = git(upstream, 'rev-parse', 'HEAD');
  git(upstream, 'switch', '--quiet', '-c', 'other-source');
  git(upstream, 'commit', '--quiet', '--allow-empty', '-m', 'Other source');
  const otherSha = git(upstream, 'rev-parse', 'HEAD');
  git(upstream, 'push', '--quiet', 'origin', 'HEAD:refs/heads/other-source');
  git(runner, 'fetch', '--quiet', 'origin', 'refs/heads/other-source:refs/remotes/origin/other-source');
  const output = path.join(root, 'outputs');
  return {
    eventSha, generatedSha, otherSha,
    advanceMain() {
      git(upstream, 'switch', '--quiet', 'main');
      git(upstream, 'commit', '--quiet', '--allow-empty', '-m', 'Concurrent main update');
      git(upstream, 'push', '--quiet', 'origin', 'HEAD:refs/heads/main');
    },
    run({ invocation = 'publish', source = generatedSha, event = 'schedule' } = {}) {
      fs.writeFileSync(output, '');
      const result = spawnSync('bash', ['--noprofile', '--norc', '-e', '-o', 'pipefail', '-c', provenanceShell()], {
        cwd: runner, encoding: 'utf8',
        env: { ...process.env, INVOCATION: invocation, REQUESTED_SOURCE_SHA: source,
          EVENT_SOURCE_SHA: eventSha, EVENT_NAME: event, GITHUB_OUTPUT: output,
          GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: os.devNull },
      });
      return { ...result, outputs: fs.readFileSync(output, 'utf8'), head: git(runner, 'rev-parse', 'HEAD') };
    },
  };
}

test('provenance accepts only the fresh producer commit even on reusable calls', (t) => {
  const world = localWorld(t);
  const result = world.run();
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.outputs, `source_sha=${world.generatedSha}\n`);
  assert.equal(result.head, world.eventSha);
  world.advanceMain();
  for (const source of [world.generatedSha, world.eventSha, '']) {
    const stale = world.run({ source });
    assert.notEqual(stale.status, 0);
    assert.equal(stale.outputs, '');
    assert.match(stale.stderr, /current main/);
  }
});

test('manual recovery requires the owner as both original actor and rerun actor', () => {
  const [guard] = parse(publisher()).jobs.publish.steps;
  assert.equal(guard.if, "inputs.invocation != 'publish' && inputs.invocation != 'resume'");
  const env = { OWNER: 'owner', ACTOR: 'owner', TRIGGER: 'owner', EVENT: 'workflow_dispatch' };
  const check = changes => spawnSync('bash', ['-c', guard.run], { env: { ...env, ...changes } }).status;
  assert.equal(check({}), 0);
  for (const changes of [{ ACTOR: 'collaborator' }, { TRIGGER: 'collaborator' }, { EVENT: 'schedule' }]) {
    assert.notEqual(check(changes), 0);
  }
});

test('provenance rejects other branches, incomplete or unknown commits before selecting code', (t) => {
  const world = localWorld(t);
  for (const source of [world.otherSha, world.generatedSha.slice(0, 12), 'main', 'f'.repeat(40)]) {
    const result = world.run({ source });
    assert.notEqual(result.status, 0, source);
    if (source === world.otherSha) assert.match(result.stderr, /not part of trusted main history/);
    assert.equal(result.outputs, '', 'refused revisions are never exported for checkout');
    assert.equal(result.head, world.eventSha);
  }
});

test('manual publishing requires current main rather than a historical source override', (t) => {
  const world = localWorld(t);
  assert.equal(world.run({ source: world.generatedSha, event: 'workflow_dispatch' }).status, 0);
  assert.equal(world.run({ source: '', event: 'workflow_dispatch' }).outputs, `source_sha=${world.generatedSha}\n`);
  const stale = world.run({ source: world.eventSha, event: 'workflow_dispatch' });
  assert.notEqual(stale.status, 0);
  assert.match(stale.stderr, /current main/);
});

test('operational invocations use current trusted main and reject source overrides', (t) => {
  const world = localWorld(t);
  for (const invocation of ['resume', 'rollback', 'resolve', 'seed']) {
    const result = world.run({ invocation, source: '', event: 'workflow_dispatch' });
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.outputs, `source_sha=${world.generatedSha}\n`);
    const override = world.run({ invocation, source: world.otherSha });
    assert.notEqual(override.status, 0, invocation);
    assert.equal(override.outputs, '');
  }
  assert.notEqual(world.run({ invocation: 'unknown', source: '' }).status, 0);
});

test('no checkout leaves credentials behind for builds, tests or artifact uploads', () => {
  for (const file of fs.readdirSync(path.join(ROOT, '.github/workflows')).filter(name => /\.ya?ml$/.test(name))) {
    for (const job of Object.values(parse(readWorkflow(file)).jobs)) {
      for (const step of job.steps ?? []) {
        if (step.uses?.startsWith('actions/checkout@')) {
          assert.equal(step.with?.['persist-credentials'], false, file + ': ' + step.name);
        }
      }
    }
  }
});

test('only Git writers receive an ephemeral repository-scoped helper, including publisher subprocesses', (t) => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'digest-credentials-'));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  const repository = 'example/digest';
  const server = 'https://github.com';
  const token = 'synthetic-test-value';
  const env = {
    PATH: process.env.PATH, GIT_TERMINAL_PROMPT: '0', GIT_CONFIG_GLOBAL: os.devNull,
    GIT_CONFIG_NOSYSTEM: '1', HOME: directory,
  };
  const lookup = (url, config) => spawnSync('git', ['credential', 'fill'], {
    input: 'url=' + url + '\n\n', cwd: directory, encoding: 'utf8', env: { ...env, ...config },
  });
  for (const [file, writer, tokenSource] of [
    ['update-news.yml', 'Commit and push if changes', '${{ github.token }}'],
    ['publish-production.yml', 'Run publisher', '${{ steps.publisher_token.outputs.token }}'],
  ]) {
    const workflow = parse(readWorkflow(file));
    const steps = Object.values(workflow.jobs).flatMap(job => job.steps ?? []);
    const writerSteps = steps.filter(step => step.env?.PUSH_TOKEN);
    assert.deepEqual(writerSteps.map(step => step.name), [writer]);
    const settings = writerSteps[0].env;
    assert.equal(settings.PUSH_TOKEN, tokenSource);
    const config = { PUSH_TOKEN: token };
    for (const [key, value] of Object.entries(settings)) {
      if (!key.startsWith('GIT_CONFIG_')) continue;
      config[key] = value.replaceAll('${{ github.server_url }}', server).replaceAll('${{ github.repository }}', repository);
    }
    for (const suffix of ['', '.git']) {
      const result = lookup(server + '/' + repository + suffix, config);
      assert.equal(result.status, 0, result.stderr);
      assert.match(result.stdout, /^username=x-access-token$/m);
      assert.ok(result.stdout.includes('password=' + token + '\n'));
    }
    for (const url of [server + '/example/other', 'https://other.invalid/' + repository]) {
      assert.notEqual(lookup(url, config).status, 0, url);
    }
    assert.notEqual(lookup(server + '/' + repository, {}).status, 0);
    assert.deepEqual(fs.readdirSync(directory), []);
  }
});
