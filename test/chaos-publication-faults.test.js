const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const { createAdmission, findAdmissionReport, snapshotFeedUrl } = require('../publication/kit/admission');
const { canonicalJson } = require('../publication/kit/canonical');
const { loadSiteConfig } = require('../publication/kit/config');
const { createGit } = require('../publication/kit/git');
const { LAYOUT, buildDescriptor } = require('../publication/kit/release');
const { createStore } = require('../publication/kit/store');
const { GIT_ENV, git, sha256, siteConfig, tempDir } = require('../publication/test/helpers');
const { createWorld } = require('../publication/test/world');

const OFF = { mode: 'prepare', proof: 'off' };
const ON = { mode: 'prepare', proof: 'on' };
const ACTIVE = { mode: 'active', proof: 'on' };
const DIGEST_ORIGIN = 'https://sentrydigest.ricomanifesto.com/';
const DIGEST_CONFIG = loadSiteConfig(siteConfig());

function createPeerStore(t, remote, branch = 'publication-state', site = 'SentryDigest') {
  const peerDir = tempDir(t, 'publication-peer-');
  git(peerDir, 'init', '--quiet', '--initial-branch=main');
  git(peerDir, 'remote', 'add', 'origin', remote);
  const peerGit = createGit(peerDir, { env: GIT_ENV });
  return createStore({ git: peerGit, remote, branch, site });
}

function deliveryStatuses(records, releaseKey, consumer) {
  return records
    .filter((record) => record.stage === 'delivery' && record.release_key === releaseKey && record.consumer === consumer)
    .map((record) => record.status);
}

function makeDigestRelease({ releaseRef, sourceRevision, feedText, newsText }) {
  const feed = Buffer.from(feedText);
  const contentIdentity = {
    digest_content_digest: sha256(newsText),
    feed_sha256: sha256(feed),
    news_data_sha256: sha256(newsText),
    newest_issue_date: '2026-12-05',
  };
  const built = buildDescriptor({
    config: DIGEST_CONFIG,
    kind: 'release',
    sourceRevision,
    sourceCommittedAt: '2026-12-05T00:00:00.000Z',
    publicationMode: ACTIVE,
    payloadEntries: [
      { path: 'feed.xml', sha256: sha256(feed), bytes: feed.length },
      { path: 'news-data.json', sha256: sha256(newsText), bytes: Buffer.byteLength(newsText) },
    ],
    contentIdentity,
  });
  const receipt = Buffer.from(canonicalJson({
    schema_version: 1,
    repository: 'ricomanifesto/SentryDigest',
    git_ref: 'vercel-production',
    git_commit_sha: releaseRef,
    environment: 'production',
    production_host: 'sentrydigest.ricomanifesto.com',
    release_key: built.releaseKey,
  }));
  const event = {
    schema: 'sentrydigest-release/v1',
    site: 'SentryDigest',
    release_key: built.releaseKey,
    release_ref: releaseRef,
    source_revision: sourceRevision,
    payload_digest: built.payloadDigest,
    digest_content_digest: contentIdentity.digest_content_digest,
    feed_sha256: contentIdentity.feed_sha256,
    news_data_sha256: contentIdentity.news_data_sha256,
  };
  return { event, descriptorBytes: built.bytes, receipt, feed };
}

test('concurrent CAS races on publication-state during store.append and afterArtifactPush preserve every record without duplicate artifact commits', async (t) => {
  const world = createWorld(t, { publication: OFF });
  const primaryStore = createStore({
    git: createGit(world.source, { env: GIT_ENV }),
    remote: world.remote,
    branch: 'publication-state',
    site: 'SentryDigest',
  });
  const peerStore = createPeerStore(t, world.remote);

  await primaryStore.append(() => [{ stage: 'chaos-init', seq: 0 }]);

  // Competing writer advances publication-state twice while primaryStore is mid-append.
  let decideCalls = 0;
  const appended = await primaryStore.append(async (records) => {
    decideCalls += 1;
    if (decideCalls <= 2) {
      await peerStore.append(() => [{ stage: 'peer-race', seq: decideCalls }]);
    }
    return [{ stage: 'primary-final', seen_count: records.length }];
  });

  assert.equal(decideCalls, 3);
  assert.deepEqual(
    appended.records.map((record) => ({ stage: record.stage, seq: record.seq, seen_count: record.seen_count })),
    [
      { stage: 'chaos-init', seq: 0, seen_count: undefined },
      { stage: 'peer-race', seq: 1, seen_count: undefined },
      { stage: 'peer-race', seq: 2, seen_count: undefined },
      { stage: 'primary-final', seq: undefined, seen_count: 3 },
    ],
  );

  // Competing writer advances publication-state during hooks.afterArtifactPush.
  const src = world.commitSource(world.payload, OFF, 'release-1');
  let afterPushCalls = 0;
  world.hooks.afterArtifactPush = async () => {
    afterPushCalls += 1;
    await peerStore.append(() => [{ stage: 'peer-after-push', marker: 'concurrent-state' }]);
  };
  const released = await world.publisher().publish({ sourceRevision: src });
  assert.equal(released.outcome, 'released');
  assert.equal(afterPushCalls, 1);
  assert.equal(world.branchCommits('vercel-production').length, 1);

  const records = await world.records();
  assert.deepEqual(
    records.map((record) => record.stage),
    ['chaos-init', 'peer-race', 'peer-race', 'primary-final', 'peer-after-push', 'released'],
  );
  assert.equal(records.at(-1).release_ref, world.remoteTip('vercel-production'));
  assert.equal(records.at(-1).release_key, released.release_key);
});

test('competing vercel-production releases during beforeArtifactPush trigger CAS retry/hold and cap at MAX_ADVANCE_ATTEMPTS', async (t) => {
  // Part A: in proof-on mode, a competing unproved release advancing vercel-production
  // during beforeArtifactPush forces CAS retry into a hold without overwriting or duplicating commits.
  const proofWorld = createWorld(t, { publication: ON });
  const base = proofWorld.commitSource(proofWorld.payload, ON, 'base');
  await proofWorld.publisher().publish({ sourceRevision: base });
  proofWorld.deploy();
  await proofWorld.publisher().resume();

  const older = proofWorld.commitSource({ 'index.html': '<!doctype html><title>older</title>\n' }, ON, 'older');
  const newer = proofWorld.commitSource({ 'index.html': '<!doctype html><title>newer</title>\n' }, ON, 'newer');

  let racedOnce = false;
  proofWorld.hooks.beforeArtifactPush = async () => {
    if (racedOnce) return;
    racedOnce = true;
    delete proofWorld.hooks.beforeArtifactPush;
    const competing = await proofWorld.publisher({ hooks: {} }).publish({ sourceRevision: older });
    assert.equal(competing.outcome, 'verification-failed');
  };

  const held = await proofWorld.publisher().publish({ sourceRevision: newer });
  assert.equal(held.outcome, 'held');
  assert.equal(held.tip_status, 'verification-failed');
  assert.equal(proofWorld.branchCommits('vercel-production').length, 2);
  assert.equal(proofWorld.readDescriptor(proofWorld.remoteTip('vercel-production')).source_revision, older);

  const proofRecords = await proofWorld.records();
  const heldRecord = proofRecords.find((record) => record.stage === 'held' && record.source_revision === newer);
  assert.ok(heldRecord);
  assert.equal(heldRecord.tip_status, 'verification-failed');
  assert.equal(proofRecords.filter((record) => record.stage === 'released').length, 2);

  // Part B: repeated competing pushes within MAX_ADVANCE_ATTEMPTS (5) converge cleanly,
  // and 5 consecutive CAS losses give up with zero lost records or duplicate artifact commits.
  const raceWorld = createWorld(t, { publication: OFF });
  const rootSrc = raceWorld.commitSource(raceWorld.payload, OFF, 'root');
  await raceWorld.publisher().publish({ sourceRevision: rootSrc });

  const c1 = raceWorld.commitSource({ 'index.html': 'c1\n' }, OFF, 'c1');
  const c2 = raceWorld.commitSource({ 'index.html': 'c2\n' }, OFF, 'c2');
  const c3 = raceWorld.commitSource({ 'index.html': 'c3\n' }, OFF, 'c3');

  const retryCompetitors = [c1, c2];
  let retryAttempts = 0;
  raceWorld.hooks.beforeArtifactPush = async () => {
    retryAttempts += 1;
    const nextComp = retryCompetitors.shift();
    if (nextComp) {
      await raceWorld.publisher({ hooks: {} }).publish({ sourceRevision: nextComp });
    }
  };
  const converged = await raceWorld.publisher().publish({ sourceRevision: c3 });
  assert.equal(converged.outcome, 'released');
  assert.equal(retryAttempts, 3);
  assert.equal(raceWorld.branchCommits('vercel-production').length, 4);
  assert.deepEqual(
    raceWorld.branchCommits('vercel-production').map((commit) => raceWorld.readDescriptor(commit).source_revision),
    [rootSrc, c1, c2, c3],
  );

  // Exhaust MAX_ADVANCE_ATTEMPTS (5) consecutive CAS losses.
  const dSources = [];
  for (let i = 1; i <= 6; i += 1) {
    dSources.push(raceWorld.commitSource({ 'index.html': `d${i}\n` }, OFF, `d${i}`));
  }
  let exhaustAttempts = 0;
  raceWorld.hooks.beforeArtifactPush = async () => {
    exhaustAttempts += 1;
    await raceWorld.publisher({ hooks: {} }).publish({ sourceRevision: dSources[exhaustAttempts - 1] });
  };
  await assert.rejects(
    raceWorld.publisher().publish({ sourceRevision: dSources[5] }),
    /vercel-production kept moving; gave up after 5 attempts/,
  );
  assert.equal(exhaustAttempts, 5);

  const commits = raceWorld.branchCommits('vercel-production');
  assert.equal(commits.length, 9);
  assert.equal(new Set(commits).size, 9);
  const expectedRevisions = [rootSrc, c1, c2, c3, ...dSources.slice(0, 5)];
  assert.deepEqual(
    commits.map((commit) => raceWorld.readDescriptor(commit).source_revision),
    expectedRevisions,
  );
  const releasedRecords = (await raceWorld.records()).filter((record) => record.stage === 'released');
  assert.deepEqual(
    releasedRecords.map((record) => record.source_revision),
    expectedRevisions,
  );
});

test('afterDispatch crash after consumer 1 succeeds resumes only consumer 2 when healthy', async (t) => {
  const world = createWorld(t, { publication: ACTIVE });
  const source = world.commitSource(world.payload, ACTIVE, 'active-release');
  const release = await world.publisher().publish({ sourceRevision: source });
  world.deploy();

  world.hooks.afterDispatch = (consumer) => {
    if (consumer.name === 'GRCInsight') {
      throw new Error('crashed after consumer 2 dispatch');
    }
  };
  await assert.rejects(world.publisher().resume(), /crashed after consumer 2 dispatch/);

  let records = await world.records();
  assert.deepEqual(deliveryStatuses(records, release.release_key, 'SentryInsight'), ['pending', 'sending', 'sent']);
  assert.deepEqual(deliveryStatuses(records, release.release_key, 'GRCInsight'), ['pending', 'sending']);

  delete world.hooks.afterDispatch;
  world.dispatched.length = 0;
  const resumed = await world.publisher().resume();
  assert.equal(resumed.tip.outcome, 'serving');
  assert.equal(resumed.tip.delivery.status, 'delivered');
  assert.deepEqual(world.dispatched.map((entry) => entry.consumer), ['GRCInsight']);

  records = await world.records();
  assert.deepEqual(deliveryStatuses(records, release.release_key, 'SentryInsight'), ['pending', 'sending', 'sent']);
  assert.deepEqual(
    deliveryStatuses(records, release.release_key, 'GRCInsight'),
    ['pending', 'sending', 'uncertain', 'sending', 'sent'],
  );
});

test('mid-recovery alias-regressed or authority flip after consumer 1 succeeds holds consumer 2 without re-notifying consumer 1', async (t) => {
  // Sub-case A: origin regresses to an attested-failed release (alias-regressed) before resume().
  const regressedWorld = createWorld(t, { publication: ACTIVE });
  const srcA = regressedWorld.commitSource(regressedWorld.payload, ACTIVE, 'failed-A');
  const relA = await regressedWorld.publisher().publish({ sourceRevision: srcA });
  const commitA = regressedWorld.remoteTip('vercel-production');
  await regressedWorld.publisher().resolve({
    releaseKey: relA.release_key,
    attestation: 'provider build failed for A',
  });

  const srcB = regressedWorld.commitSource({ 'news-data.json': '[{"id":"b"}]\n' }, ACTIVE, 'healthy-B');
  const relB = await regressedWorld.publisher().publish({ sourceRevision: srcB });
  regressedWorld.deploy();

  regressedWorld.hooks.afterDispatch = (consumer) => {
    if (consumer.name === 'GRCInsight') throw new Error('runner crashed mid-delivery');
  };
  await assert.rejects(regressedWorld.publisher().resume(), /runner crashed mid-delivery/);
  assert.equal(deliveryStatuses(await regressedWorld.records(), relB.release_key, 'SentryInsight').at(-1), 'sent');
  assert.equal(deliveryStatuses(await regressedWorld.records(), relB.release_key, 'GRCInsight').at(-1), 'sending');

  delete regressedWorld.hooks.afterDispatch;
  regressedWorld.dispatched.length = 0;
  regressedWorld.deploy(commitA);

  const repaired = await regressedWorld.publisher().resume();
  assert.equal(repaired.tip.outcome, 'alias-regressed');
  assert.equal(repaired.tip.served_release_key, relA.release_key);
  assert.deepEqual(regressedWorld.dispatched, []);
  const regressedRecords = await regressedWorld.records();
  assert.ok(
    regressedRecords.some(
      (record) => record.stage === 'alias-regressed' && record.release_key === relB.release_key,
    ),
  );

  // Deploying the repair rollback supersedes incomplete delivery and wakes neither consumer.
  regressedWorld.deploy();
  const afterRepair = await regressedWorld.publisher().resume();
  assert.equal(afterRepair.tip.outcome, 'serving');
  assert.equal(afterRepair.tip.delivery.status, 'not-applicable');
  assert.deepEqual(regressedWorld.dispatched, []);
  assert.equal(
    deliveryStatuses(await regressedWorld.records(), relB.release_key, 'GRCInsight').at(-1),
    'superseded',
  );

  // Sub-case B: main flips out of active before resume().
  const authorityWorld = createWorld(t, { publication: ACTIVE });
  const src = authorityWorld.commitSource(authorityWorld.payload, ACTIVE, 'active-C');
  const rel = await authorityWorld.publisher().publish({ sourceRevision: src });
  authorityWorld.deploy();

  authorityWorld.hooks.afterDispatch = (consumer) => {
    if (consumer.name === 'GRCInsight') throw new Error('runner crashed mid-delivery');
  };
  await assert.rejects(authorityWorld.publisher().resume(), /runner crashed mid-delivery/);
  assert.equal(deliveryStatuses(await authorityWorld.records(), rel.release_key, 'SentryInsight').at(-1), 'sent');

  delete authorityWorld.hooks.afterDispatch;
  authorityWorld.dispatched.length = 0;
  authorityWorld.mainHeadPublication = { mode: 'prepare', proof: 'on' };

  const held = await authorityWorld.publisher().resume();
  assert.equal(held.tip.outcome, 'serving');
  assert.equal(held.tip.delivery.status, 'awaiting-authority');
  assert.deepEqual(authorityWorld.dispatched, []);
  assert.equal(
    (await authorityWorld.records())
      .filter((record) => record.stage === 'delivery-summary' && record.release_key === rel.release_key)
      .at(-1).status,
    'awaiting-authority',
  );

  // Once authority returns to active, resume() delivers only consumer 2 without re-notifying consumer 1.
  authorityWorld.mainHeadPublication = null;
  const restored = await authorityWorld.publisher().resume();
  assert.equal(restored.tip.delivery.status, 'delivered');
  assert.deepEqual(authorityWorld.dispatched.map((entry) => entry.consumer), ['GRCInsight']);
  assert.deepEqual(deliveryStatuses(await authorityWorld.records(), rel.release_key, 'SentryInsight'), ['pending', 'sending', 'sent']);
});

test('interrupted invoked episode blocks alternating dispatch and schedule triggers until trailer recovery or readmit resolves it', async (t) => {
  const root = tempDir(t, 'admission-chaos-');
  const remote = path.join(root, 'remote.git');
  const repo = path.join(root, 'consumer');
  git(root, 'init', '--quiet', '--bare', remote);
  fs.mkdirSync(repo);
  git(repo, 'init', '--quiet', '--initial-branch=main');
  git(repo, 'remote', 'add', 'origin', remote);
  fs.writeFileSync(path.join(repo, 'README.md'), 'consumer\n');
  git(repo, 'add', '--all');
  git(repo, 'commit', '--quiet', '-m', 'init');
  git(repo, 'push', '--quiet', 'origin', 'HEAD:refs/heads/main');

  const repoGit = createGit(repo, { env: GIT_ENV });
  const r1 = makeDigestRelease({
    releaseRef: '1'.repeat(40),
    sourceRevision: 'a'.repeat(40),
    feedText: '<?xml version="1.0"?><rss version="2.0"><channel><title>R1</title></channel></rss>\n',
    newsText: '[{"link":"https://example.com/1","title":"One"}]\n',
  });
  const r2 = makeDigestRelease({
    releaseRef: '2'.repeat(40),
    sourceRevision: 'b'.repeat(40),
    feedText: '<?xml version="1.0"?><rss version="2.0"><channel><title>R2</title></channel></rss>\n',
    newsText: '[{"link":"https://example.com/2","title":"Two"}]\n',
  });
  const r3 = makeDigestRelease({
    releaseRef: '3'.repeat(40),
    sourceRevision: 'c'.repeat(40),
    feedText: '<?xml version="1.0"?><rss version="2.0"><channel><title>R3</title></channel></rss>\n',
    newsText: '[{"link":"https://example.com/3","title":"Three"}]\n',
  });

  let serving = r1;
  const snapshots = new Map([
    [snapshotFeedUrl(r1.event.release_ref), r1.feed],
    [snapshotFeedUrl(r2.event.release_ref), r2.feed],
    [snapshotFeedUrl(r3.event.release_ref), r3.feed],
  ]);
  const fetched = [];
  const fetchUrl = async (url) => {
    fetched.push(url);
    if (url === `${DIGEST_ORIGIN}${LAYOUT.descriptor}`) {
      return { status: 200, headers: new Map(), body: serving.descriptorBytes };
    }
    if (url === `${DIGEST_ORIGIN}${LAYOUT.receipt}`) {
      return { status: 200, headers: new Map(), body: serving.receipt };
    }
    if (snapshots.has(url)) {
      return { status: 200, headers: new Map(), body: snapshots.get(url) };
    }
    return { status: 404, headers: new Map(), body: Buffer.from('not found') };
  };

  const admission = () => createAdmission({
    repoRoot: repo,
    remote,
    config: loadSiteConfig(siteConfig({ site: 'SentryInsight', repository: 'ricomanifesto/SentryInsight' })),
    consumer: 'SentryInsight',
    fetchUrl,
    findRecoveredReport: (key, admitted) => Boolean(
      findAdmissionReport({
        git: repoGit,
        ref: 'HEAD',
        key,
        feedUrl: admitted.feed_url,
        reportPath: 'index.md',
      }),
    ),
    gitEnv: GIT_ENV,
    bindingAttempts: 2,
    sleep: async () => {},
  });

  const dispatchEvent = (payload, runId, readmit = false) => ({
    eventName: 'repository_dispatch',
    payload,
    runId: String(runId),
    runAttempt: '1',
    readmit,
  });
  const scheduleEvent = (runId, readmit = false) => ({
    eventName: 'schedule',
    payload: null,
    runId: String(runId),
    runAttempt: '1',
    readmit,
  });

  // Episode 1: bound dispatch admitted and invoked, then interrupted without completion.
  const first = await admission().admit(dispatchEvent(r1.event, 10));
  assert.equal(first.decision, 'admitted');
  await admission().invoked({ admissionKey: first.admission_key, runId: '10' });

  // Alternating schedule and repository_dispatch triggers stay blocked-uncertain without fetching.
  serving = r2;
  fetched.length = 0;
  for (const trigger of [
    scheduleEvent(11),
    dispatchEvent(r2.event, 12),
    scheduleEvent(13),
    dispatchEvent(r1.event, 14),
  ]) {
    const blocked = await admission().admit(trigger);
    assert.equal(blocked.decision, 'uncertain');
    assert.equal(blocked.uncertain_key, first.admission_key);
    assert.equal(blocked.exit_code, 0);
  }
  assert.deepEqual(fetched, []);

  // A report commit with mismatched Admission-Feed trailer does not unblock the episode.
  fs.writeFileSync(path.join(repo, 'index.md'), 'wrong feed report\n');
  git(repo, 'add', '--all');
  git(repo, 'commit', '--quiet', '-m', `Report\n\nAdmission-Key: ${first.admission_key}\nAdmission-Feed: none`);
  assert.equal((await admission().admit(scheduleEvent(15))).decision, 'uncertain');

  // Landing the authentic report commit with matching Admission-Key + Admission-Feed recovers R1 and admits R2.
  fs.writeFileSync(path.join(repo, 'index.md'), 'recovered bound report\n');
  git(repo, 'add', '--all');
  git(
    repo,
    'commit',
    '--quiet',
    '-m',
    `Update report\n\nAdmission-Key: ${first.admission_key}\nAdmission-Feed: ${first.feed_url}`,
  );

  const second = await admission().admit(dispatchEvent(r2.event, 16));
  assert.equal(second.decision, 'admitted');
  assert.equal(second.admission_key, `digest:${r2.event.source_revision}`);

  // Episode 2: R2 is invoked and interrupted; alternating dispatch and schedule are blocked until readmit: true.
  await admission().invoked({ admissionKey: second.admission_key, runId: '16' });
  serving = r3;
  assert.equal((await admission().admit(dispatchEvent(r3.event, 17))).decision, 'uncertain');
  assert.equal((await admission().admit(scheduleEvent(18))).decision, 'uncertain');

  const resolved = await admission().admit(scheduleEvent(19, true));
  assert.equal(resolved.decision, 'admitted');
  assert.equal(resolved.admission_key, 'run:19');

  // All prior state records across both episodes remain preserved in append-only order.
  const { records } = await admission().readState();
  const uncertainSkips = records.filter((record) => record.stage === 'skipped' && record.decision === 'uncertain');
  assert.deepEqual(
    uncertainSkips.map((record) => record.run_id),
    ['11', '12', '13', '14', '15', '17', '18'],
  );
  assert.ok(
    records.some(
      (record) =>
        record.stage === 'completed'
        && record.admission_key === first.admission_key
        && record.outcome === 'recovered'
        && record.digest_content_digest === r1.event.digest_content_digest,
    ),
  );
  assert.ok(
    records.some(
      (record) =>
        record.stage === 'readmitted'
        && record.admission_key === second.admission_key
        && record.run_id === '19',
    ),
  );
  assert.equal(records.at(-1).stage, 'admitted');
  assert.equal(records.at(-1).admission_key, 'run:19');
});
