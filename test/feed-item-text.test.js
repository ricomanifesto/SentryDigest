const assert = require('node:assert/strict');
const test = require('node:test');

// Keep the library's own function before fetch-news replaces it.
const parserText = require('rss-parser/lib/utils');
const libraryStripHtml = parserText.stripHtml;
const { normalizeSummary } = require('../scripts/fetch-news');
const { removeFeedTags } = require('../scripts/feed-item-text');

const Parser = require('rss-parser');

test('feed parsing uses the repository tag removal for every item format', async () => {
  assert.equal(parserText.stripHtml, removeFeedTags);
  const html = 'First line<p>Second <b>line</b></p>';
  const escaped = html.replaceAll('<', '&lt;');
  const rss = `<rss version="2.0"><channel><item><description>${escaped}</description></item></channel></rss>`;
  const atom = `<feed xmlns="http://www.w3.org/2005/Atom"><entry><content>${escaped}</content></entry></feed>`;
  const rdf = '<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"><channel/>'
    + `<item><description>${escaped}</description></item></rdf:RDF>`;
  for (const xml of [rss, atom, rdf]) {
    const { items } = await new Parser().parseString(xml);
    assert.equal(items[0].contentSnippet, libraryStripHtml(html));
    assert.equal(items[0].contentSnippet, 'First line\nSecond line');
  }
});

test('tag removal matches the library for every short mix of markup', () => {
  const parts = ['<', '>', '/', '<p>', '</p>', '<br/>', '<b>', 'a', '\n', '\r'];
  let texts = [''];
  for (let length = 1; length <= 5; length += 1) {
    texts = texts.flatMap(text => parts.map(part => text + part));
    for (const text of texts) {
      const expected = libraryStripHtml(text);
      if (removeFeedTags(text) !== expected) assert.equal(removeFeedTags(text), expected, JSON.stringify(text));
    }
  }
});

test('tag removal reads long item text a fixed number of times', t => {
  const text = 'Update details for this release.<p>\n'.repeat(2000);
  const exec = RegExp.prototype.exec;
  let read = 0;
  t.mock.method(RegExp.prototype, 'exec', function (value) {
    const from = this.lastIndex;
    const match = exec.call(this, value);
    read += (match ? match.index + match[0].length : value.length) - from;
    return match;
  });
  const result = removeFeedTags(text);
  t.mock.restoreAll();
  assert.equal(result, 'Update details for this release.\n'.repeat(2000));
  assert.ok(read > text.length && read < text.length * 10, `read ${read} of ${text.length}`);
});

test('summary endings keep one ellipsis after trailing punctuation', () => {
  const long = 'Investigators are tracing the campaign across affected organizations. '.repeat(3);
  const cases = [
    ['More details […]', 'More details…'],
    ['More details. […]...', 'More details…'],
    ['More details [...] ....', 'More details…'],
    ['More details [...] ……...', 'More details…'],
    ['More [...] details?!', 'More details…'],
    ['[...] ...', ''],
    [`${long}During testing,;:`, `${long}During testing…`],
    [`${long}Wait... what?`, `${long}Wait... what?`],
    ['Short text,', 'Short text,'],
  ];
  for (const [input, expected] of cases) assert.equal(normalizeSummary(input), expected, input);
});
