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
  ['serving', 'serving', true],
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
