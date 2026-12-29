const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const { readCurrentBuild } = require('../scripts/build-static-artifact');
const {
  build,
  commitAll,
  git,
  makeTempDir,
  snapshot,
  stageWorkingTreeIntoTemplate,
} = require('./static-artifact-fixture');

// Inserts text immediately after the XML declaration.
function afterXmlDeclaration(insert) {
  return (text) => {
    const end = text.indexOf('?>') + 2;
    return `${text.slice(0, end)}${insert}${text.slice(end)}`;
  };
}

// Real committed content and the real repository validator, from a disposable clone.
test('content gate on committed content keeps the accepted build', async (t) => {
  const root = path.join(__dirname, '..');
  const workspace = makeTempDir(t, 'digest-content-');
  const template = path.join(workspace, 'template');
  git(root, 'clone', '--quiet', '--shared', '--no-checkout', root, template);
  git(template, 'checkout', '--quiet', 'HEAD', '--', '.');
  stageWorkingTreeIntoTemplate(root, template);
  const issueDates = git(template, 'ls-files', 'archive')
    .split('\n')
    .map((name) => name.match(/^archive\/(\d{4}-\d{2}-\d{2})\/index\.json$/)?.[1])
    .filter(Boolean)
    .sort();
  const newestIssue = `archive/${issueDates.at(-1)}/index.json`;

  function fixtureAt(name) {
    const fixtureRoot = path.join(workspace, name);
    return {
      workspace: fixtureRoot,
      source: path.join(fixtureRoot, 'source'),
      revision: git(template, 'rev-parse', 'HEAD'),
      output: path.join(fixtureRoot, 'store'),
      receipts: path.join(fixtureRoot, 'receipts'),
    };
  }

  // Every case starts from the same accepted build. Run the real builder and
  // validator on it once, then give each case its own copy.
  const pristine = fixtureAt('pristine');
  fs.cpSync(template, pristine.source, { recursive: true, verbatimSymlinks: true });
  const accepted = build(pristine);
  const before = snapshot(pristine.output);

  // Each case removes its own copy (about 100 MB) when it finishes.
  function acceptedFixture(subtest, name) {
    const fixture = fixtureAt(name);
    subtest.after(() => fs.rmSync(fixture.workspace, { recursive: true, force: true }));
    fs.cpSync(pristine.workspace, fixture.workspace, { recursive: true, verbatimSymlinks: true });
    assert.deepEqual(snapshot(fixture.output), before);
    return { fixture, accepted, before };
  }

  function commitChange(fixture, relativePath, change) {
    const filePath = path.join(fixture.source, relativePath);
    fs.writeFileSync(filePath, change(fs.readFileSync(filePath, 'utf8')));
    return commitAll(fixture.source, `change ${relativePath}`);
  }

  await t.test('the committed content passes the real validator before promotion', (subtest) => {
    const { fixture, accepted } = acceptedFixture(subtest, 'accepted');
    const receipt = JSON.parse(fs.readFileSync(accepted.receiptPath, 'utf8'));
    assert.ok(receipt.commands.some((command) => command.argv.join(' ').includes('validate-artifacts.js')));
    assert.equal(readCurrentBuild(fixture.output).inventoryDigest, accepted.inventoryDigest);
  });

  await t.test('XML whitespace after the declarations of the real feed and sitemap still promotes', (subtest) => {
    const { fixture, accepted } = acceptedFixture(subtest, 'xml-whitespace-control');
    for (const relativePath of ['feed.xml', 'sitemap.xml']) {
      const filePath = path.join(fixture.source, relativePath);
      fs.writeFileSync(filePath, afterXmlDeclaration(' \t\r\n')(fs.readFileSync(filePath, 'utf8')));
    }
    const revision = commitAll(fixture.source, 'XML whitespace in the prolog');

    const promoted = build({ ...fixture, revision });
    assert.notEqual(promoted.inventoryDigest, accepted.inventoryDigest);
    assert.equal(readCurrentBuild(fixture.output).inventoryDigest, promoted.inventoryDigest);
  });

  for (const [name, relativePath, change, expected] of [
    ['malformed news JSON', 'news-data.json', (text) => text.slice(0, -20), /news-data\.json is not valid JSON/],
    ['malformed dated issue JSON', newestIssue, (text) => `${text}}`, /archive\/\d{4}-\d{2}-\d{2}\/index\.json is not valid JSON/],
    ['malformed sitemap XML', 'sitemap.xml', (text) => text.replace('</urlset>', ''), /sitemap\.xml is not well-formed XML/],
    ['malformed feed XML', 'feed.xml', (text) => text.replace('</channel>', '</chanel>'), /feed\.xml is not well-formed XML/],
    [
      'current page that fails the repository validator',
      'index.html',
      (text) => text.replace('id="reporting-', 'id="broken-'),
      /failed scripts\/validate-artifacts\.js.*must expose stable id/s,
    ],
  ]) {
    await t.test(`${name} fails and keeps the accepted build`, (subtest) => {
      const { fixture, accepted, before } = acceptedFixture(subtest, name.replaceAll(' ', '-'));
      const revision = commitChange(fixture, relativePath, change);

      assert.throws(() => build({ ...fixture, revision }), expected);
      assert.deepEqual(snapshot(fixture.output), before);
      assert.equal(readCurrentBuild(fixture.output).inventoryDigest, accepted.inventoryDigest);
    });
  }
});
