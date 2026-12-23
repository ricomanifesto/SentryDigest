const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');

test('Cheerio selects, traverses and reads HTML and RSS in both module formats', async () => {
  for (const { load } of [require('cheerio'), await import('cheerio')]) {
    const $ = load('<main><article><a href="/a">First</a></article><article><a href="/b">Next &amp; last</a></article></main>');
    assert.equal($('main > article:nth-child(2) a[href="/b"]').text(), 'Next & last');
    assert.equal($('article:has(a[href^="/"])').first().children().attr('href'), '/a');
    assert.equal($('article').last().prev().text(), 'First');
    assert.equal($('article').find('a').length, 2);
    assert.equal($('article a').last().parents('main').length, 1);
    assert.equal($('article:first + article').text(), 'Next & last');
    assert.equal(load('<rss><channel><item><title><![CDATA[One & two]]></title></item></channel></rss>', { xmlMode: true })('channel > item title').text(), 'One & two');
  }
});

test('reinstalling selector compatibility is idempotent and rejects dependency drift', async t => {
  const { installSelectorCompatibility } = await import('../scripts/install-selector-compat.mjs');
  const modules = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'selectors-')));
  t.after(() => fs.rmSync(modules, { recursive: true, force: true }));
  const files = [];
  for (const name of ['cheerio-select', 'css-select']) {
    for (const entry of ['lib/index.js', 'lib/esm/index.js']) {
      const file = path.join(modules, name, entry);
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.copyFileSync(path.join(__dirname, '../node_modules', name, entry), file);
      files.push(file);
    }
  }
  const snapshot = () => files.map(file => fs.readFileSync(file, 'utf8'));
  const installed = snapshot();
  installSelectorCompatibility(modules);
  assert.deepEqual(snapshot(), installed);
  fs.appendFileSync(files.at(-1), '\n// upstream revision\n');
  const changed = snapshot();
  assert.throws(() => installSelectorCompatibility(modules), /Unexpected selector dependency/);
  assert.deepEqual(snapshot(), changed);
});
