// A publishing job ends red unless the release was proved live.
const assert = require('node:assert/strict');
const { execFileSync, spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const { parse } = require('yaml');

const ROOT = path.join(__dirname, '..');
const steps = () => parse(fs.readFileSync(path.join(ROOT, '.github/workflows/publish-production.yml'), 'utf8')).jobs.publish.steps;

// Publisher outcome, state of the release that was current, and whether the
// job may pass. Rollback, resolve and seed report no current release.
const CASES = [
  ['serving', 'serving', true],
  ['serving', 'alias-regressed', true],
  ['released', 'none', true],
  ['disabled', 'not-resumed', true],
  ['no-op', 'serving', true],
  ['no-op', 'pre-boundary', true],
  ['superseded', 'serving', true],
  ['verification-failed', 'serving', false],
  ['held', 'verification-failed', false],
  ['no-op', 'verification-failed', false],
  ['no-op', 'failed-attested', false],
  ['no-op', 'alias-regressed', false],
  ['superseded', 'verification-failed', false],
  ['rejected', 'serving', false],
  ['none', 'none', true],
  ['pre-boundary', 'pre-boundary', true],
  ['failed-attested', 'failed-attested', true],
  ['verification-failed', 'verification-failed', false],
  ['alias-regressed', 'alias-regressed', false],
  ['serving', '', true],
  ['failed-attested', '', true],
  ['seeded', '', true],
  ['verification-failed', '', false],
  ['held', '', false],
  ['no-op', '', false],
  ['', '', false],
  ['some-new-outcome', 'serving', false],
];

test('the publishing job passes only when the release is proved live', () => {
  const script = steps().at(-1).run;
  for (const [outcome, tipOutcome, live] of CASES) {
    const result = spawnSync('bash', ['-e', '-c', script], {
      encoding: 'utf8', env: { OUTCOME: outcome, TIP_OUTCOME: tipOutcome },
    });
    const label = JSON.stringify([outcome, tipOutcome]);
    assert.equal(result.status, live ? 0 : 1, label);
    assert.equal(result.stdout.includes('::error::'), !live, label);
  }
});

test('the live-release check always follows the publisher and reads its result', () => {
  const [publisher, check] = steps().slice(-2);
  assert.equal(publisher.name, 'Run publisher');
  assert.equal(check.name, 'Require a release proved live');
  for (const step of [publisher, check]) {
    assert.equal(step.if, undefined);
    assert.equal(step['continue-on-error'], undefined);
  }
  assert.deepEqual(check.env, {
    OUTCOME: `\${{ steps.${publisher.id}.outputs.outcome }}`,
    TIP_OUTCOME: `\${{ steps.${publisher.id}.outputs.tip_outcome }}`,
  });
});

// A real resume in a repository with no release yet, without a network.
test('the publisher writes the outputs the check reads', t => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'publisher-output-'));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  const [site, remote, output] = ['site', 'remote.git', 'output'].map(name => path.join(directory, name));
  fs.cpSync(path.join(ROOT, 'publication'), path.join(site, 'publication'), { recursive: true });
  const env = { PATH: process.env.PATH, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: os.devNull, GITHUB_OUTPUT: output };
  for (const [command, ...args] of [
    ['git', 'init', '-q', '--bare', remote],
    ['git', 'init', '-q', site],
    ['git', '-C', site, 'remote', 'add', 'origin', remote],
    ['node', path.join(site, 'publication/cli.js'), 'resume'],
  ]) execFileSync(command, args, { env, stdio: 'ignore' });
  assert.equal(fs.readFileSync(output, 'utf8'), 'outcome=none\ntip_outcome=none\n');
});

// What the publisher reports each time it is called, and whether the job may pass.
const RUNS = [
  // A repeated rollback names no current state, so a resume reads it.
  ['rollback', ['no-op', 'serving:serving'], true],
  ['rollback', ['no-op', 'verification-failed:verification-failed'], false],
  ['rollback', ['no-op', 'failed-attested:failed-attested'], false],
  ['rollback', ['no-op', 'none:none'], false],
  ['publish', ['superseded:alias-regressed', 'failed-attested:failed-attested'], false],
  // A repaired release first reports the fault, then its real state.
  ['resume', ['alias-regressed:alias-regressed', 'serving:serving'], true],
  ['resume', ['alias-regressed:alias-regressed', 'verification-failed:verification-failed'], false],
  ['publish', ['superseded:alias-regressed', 'serving:serving'], true],
  ['publish', ['no-op:alias-regressed', 'serving:serving'], true],
  // A release that was held or not proved is never replaced by a later state.
  ['publish', ['held:alias-regressed'], false],
  ['publish', ['verification-failed:alias-regressed'], false],
  ['rollback', ['held'], false],
  // Every other result stands on its own.
  ['publish', ['serving:alias-regressed'], true],
  ['publish', ['no-op:serving'], true],
  ['publish', ['no-op:verification-failed'], false],
  ['rollback', ['serving'], true],
  ['seed', ['seeded'], true],
];

// Run the real step with a stand-in publisher that reports these results.
test('the publisher step reads the state the release ended in', t => {
  const [publisher, check] = steps().slice(-2);
  for (const [invocation, results, live] of RUNS) {
    const label = JSON.stringify([invocation, results]);
    const cwd = fs.mkdtempSync(path.join(os.tmpdir(), 'publisher-step-'));
    t.after(() => fs.rmSync(cwd, { recursive: true, force: true }));
    const output = path.join(cwd, 'output');
    fs.writeFileSync(path.join(cwd, 'results'), `${results.join('\n')}\n`);
    fs.mkdirSync(path.join(cwd, 'bin'));
    fs.writeFileSync(path.join(cwd, 'bin/node'), `#!/bin/bash
echo "$2" >> calls
IFS=: read -r outcome tip <<< "$(sed -n "$(wc -l < calls | tr -d ' ')p" results)"
echo "outcome=$outcome" >> "$GITHUB_OUTPUT"
if [ -n "$tip" ]; then echo "tip_outcome=$tip" >> "$GITHUB_OUTPUT"; fi
`, { mode: 0o755 });
    execFileSync('bash', ['-e', '-c', publisher.run], {
      cwd,
      stdio: 'ignore',
      env: {
        PATH: `${path.join(cwd, 'bin')}:${process.env.PATH}`, GITHUB_OUTPUT: output, PUSH_TOKEN: 'example',
        INVOCATION: invocation, SOURCE_SHA: '0'.repeat(40), RELEASE_KEY: 'example', REASON: 'example',
        ATTESTATION: 'example', SEED_INSIGHT: 'example', SEED_GRC: 'example',
      },
    });
    assert.deepEqual(
      fs.readFileSync(path.join(cwd, 'calls'), 'utf8').trim().split('\n'),
      [invocation, 'resume'].slice(0, results.length), label,
    );
    const final = Object.fromEntries(fs.readFileSync(output, 'utf8').trim().split('\n').map(line => line.split('=')));
    const result = spawnSync('bash', ['-e', '-c', check.run], {
      env: { OUTCOME: final.outcome, TIP_OUTCOME: final.tip_outcome ?? '' },
    });
    assert.equal(result.status, live ? 0 : 1, label);
  }
});
