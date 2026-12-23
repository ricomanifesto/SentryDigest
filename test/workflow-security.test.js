const assert = require('node:assert/strict');
const { execFileSync, spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const { parse } = require('yaml');

const ROOT = path.join(__dirname, '..');
const readWorkflow = (name) => fs.readFileSync(path.join(ROOT, '.github/workflows', name), 'utf8');
const publisher = () => readWorkflow('publish-production.yml');
const ACTION_PINS = {
  'actions/create-github-app-token': 'acaece7d8da19e4b5d04e168913c70a76932682e',
  'actions/checkout': '3d3c42e5aac5ba805825da76410c181273ba90b1',
  'actions/setup-node': '249970729cb0ef3589644e2896645e5dc5ba9c38',
  'actions/upload-artifact': 'cf430e030ddbb5b0abf93d22962f4752f3646cd9',
  'peter-evans/repository-dispatch': '28959ce8df70de7be546dd1250a005dd32156697',
};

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

test('change validation runs the repository check and blocks high or critical npm advisories', () => {
  const workflow = parse(readWorkflow('validate.yml'));
  assert.ok(Object.hasOwn(workflow.on, 'pull_request'));
  assert.deepEqual(workflow.on.push.branches, ['main']);
  const steps = Object.values(workflow.jobs).flatMap(job => job.steps);
  for (const command of ['npm run check', 'npm audit --audit-level=high']) {
    const matching = steps.filter(step => step.run === command);
    assert.equal(matching.length, 1, command);
    assert.equal(matching[0].if, undefined, command);
    assert.ok(!matching[0]['continue-on-error'], command);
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
    assert.doesNotMatch(JSON.stringify(job), /github\.event\.|github\.head_ref|secrets\.|download-artifact/);
  }
});

test('Dependabot groups weekly npm and Actions version updates', () => {
  const { updates } = parse(fs.readFileSync(path.join(ROOT, '.github/dependabot.yml'), 'utf8'));
  assert.deepEqual(updates.map(update => update['package-ecosystem']).sort(), ['github-actions', 'npm']);
  for (const update of updates) {
    assert.equal(update.directory, '/');
    assert.equal(update.schedule.interval, 'weekly');
    assert.equal(update['open-pull-requests-limit'], 1);
    assert.deepEqual(Object.values(update.groups), [{ 'applies-to': 'version-updates', patterns: ['*'] }]);
  }
});

test('privileged workflow actions use the reviewed immutable upstream commits', () => {
  for (const file of ['publish-production.yml', 'update-news.yml']) {
    const uses = [...readWorkflow(file).matchAll(/^\s+uses: ([^\s#]+)/gm)].map((match) => match[1]);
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
  const mint = steps.at(-2);
  const writer = steps.at(-1);
  assert.equal(mint.id, 'publisher_token');
  assert.equal(mint.uses, 'actions/create-github-app-token@' + ACTION_PINS['actions/create-github-app-token']);
  assert.deepEqual(mint.with, {
    'client-id': '${{ vars.PUBLISHER_APP_CLIENT_ID }}',
    'private-key': '${{ secrets.PUBLISHER_APP_PRIVATE_KEY }}',
    'permission-contents': 'write',
  });
  assert.equal(mint.if, undefined);
  assert.ok(!mint['continue-on-error']);
  for (const name of ['Authorize recovery operations', 'Verify source provenance', 'Verify publication kit parity', 'Run repository gate']) {
    assert.ok(steps.slice(0, -2).some(step => step.name === name && !step['continue-on-error']), name);
  }
  assert.equal(writer.name, 'Run publisher');
  assert.equal(writer.env.PUSH_TOKEN, '${{ steps.publisher_token.outputs.token }}');
  assert.equal(writer.env.REPO_ACCESS_TOKEN, '${{ secrets.REPO_ACCESS_TOKEN }}');
  assert.doesNotMatch(JSON.stringify(steps.slice(0, -2)), /PUBLISHER_APP_|publisher_token|REPO_ACCESS_TOKEN/);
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
