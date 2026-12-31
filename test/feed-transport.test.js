const assert = require('node:assert/strict');
const dns = require('node:dns');
const { EventEmitter } = require('node:events');
const http = require('node:http');
const https = require('node:https');
const { PassThrough } = require('node:stream');
const test = require('node:test');

const Parser = require('rss-parser');
const { Effect } = require('../scripts/effect-runtime');
const { FEED_FETCH_LIMITS, fetchRSSFeed, fetchFeedXmlEffect, fetchNewsSnapshot } = require('../scripts/fetch-news');

const fetchFeedXml = (url, options) => Effect.runPromise(fetchFeedXmlEffect(url, options));

const SOURCE = { name: 'Example Feed', url: 'https://feeds.example.com/feed.xml' };
const XML = '<rss version="2.0"><channel><title>Example</title><item><title>Security update</title><link>https://example.com/update</link><pubDate>Mon, 23 Nov 2026 12:00:00 GMT</pubDate><description>Update details.</description></item></channel></rss>';

// No sockets or upstream feeds are contacted. The fake transport invokes the
// same lookup callback that Node uses when connecting, then emits response data.
function mockTransport(t, responses, addresses = [{ address: '93.184.215.14', family: 4 }]) {
  const requests = [];
  t.mock.method(dns, 'lookup', (hostname, options, callback) => {
    queueMicrotask(() => callback(null, typeof addresses === 'function' ? addresses(hostname) : addresses));
  });
  const request = (url, options, callback) => {
    const req = new EventEmitter();
    req.destroyed = false;
    req.destroy = (error) => {
      req.destroyed = true;
      if (error) queueMicrotask(() => req.emit('error', error));
    };
    const record = { url: new URL(url), options, req };
    requests.push(record);
    req.end = () => {
      options.lookup(record.url.hostname.replace(/^\[|\]$/g, ''), { all: true }, (error, resolved) => {
        if (error) {
          req.emit('error', error);
          return;
        }
        record.resolved = resolved;
        if (req.destroyed) return;
        const spec = responses[requests.indexOf(record)] || {};
        const socket = new EventEmitter();
        socket.remoteAddress = spec.remoteAddress || resolved[0].address;
        req.emit('socket', socket);
        socket.emit('connect');
        if (req.destroyed) return;
        if (spec.wait) return;
        const response = new PassThrough();
        response.statusCode = spec.status || 200;
        response.headers = spec.headers || {};
        record.response = response;
        if (spec.abortOnDestroy) {
          const destroy = response.destroy.bind(response);
          response.destroy = () => { response.emit('aborted'); return destroy(); };
        }
        if (spec.lateErrorOnDestroy) {
          const destroy = response.destroy.bind(response);
          response.destroy = () => {
            queueMicrotask(() => {
              response.emit('error', new Error('Disposed response closed'));
              req.emit('error', new Error('Disposed request closed'));
            });
            return destroy();
          };
        }
        callback(response);
        if (spec.stall) return;
        for (const chunk of spec.chunks || [XML]) {
          if (!response.destroyed) response.write(chunk);
        }
        if (spec.aborted) { response.emit('aborted'); return; }
        if (!response.destroyed) response.end();
      });
    };
    return req;
  };
  t.mock.method(http, 'request', request);
  t.mock.method(https, 'request', request);
  // Existing parser URL fetching is also stubbed, so the red run never goes to
  // the network and demonstrates why parser-owned transport must be replaced.
  t.mock.method(Parser.prototype, 'parseURL', async () => new Parser().parseString(XML));
  return requests;
}

test('RSS parsing uses bounded XML transport and preserves normalized article data', async (t) => {
  const requests = mockTransport(t, [{}]);
  const articles = await fetchRSSFeed(SOURCE);
  assert.equal(requests.length, 1);
  assert.equal(requests[0].options.agent, false);
  assert.equal(requests[0].resolved[0].address, '93.184.215.14');
  assert.equal(articles[0].title, 'Security update');
  assert.equal(articles[0].summary, 'Update details.');
  assert.equal(articles[0].source, SOURCE.name);
});

test('feed transport rejects nonpublic DNS answers, including mixed address sets', async (t) => {
  const requests = mockTransport(t, [{}], [
    { address: '93.184.215.14', family: 4 },
    { address: '10.20.30.40', family: 4 },
  ]);
  await assert.rejects(fetchRSSFeed(SOURCE), /public|destination/i);
  assert.equal(requests[0].response, undefined);
});

test('every redirect destination is revalidated before connection', async (t) => {
  const requests = mockTransport(t, [{ status: 302, headers: { location: 'http://127.0.0.1/feed' } }]);
  await assert.rejects(fetchRSSFeed(SOURCE), /public|destination/i);
  assert.equal(requests.length, 1);
  assert.equal(requests[0].response.destroyed, true);
});

test('redirect hostname resolution is validated at its own connection', async (t) => {
  const requests = mockTransport(t, [
    { status: 302, headers: { location: 'https://redirect.example.com/feed' } },
    {},
  ], (hostname) => [{ address: hostname.startsWith('redirect.') ? '192.168.2.3' : '93.184.215.14', family: 4 }]);
  await assert.rejects(fetchRSSFeed(SOURCE), /public|destination/i);
  assert.equal(requests.length, 2);
  assert.equal(requests[1].response, undefined);
});

test('relative redirects retain support while redirect count stays bounded', async (t) => {
  const requests = mockTransport(t, [
    { status: 302, headers: { location: '/moved.xml' } },
    { status: 302, headers: { location: '/again.xml' } },
  ]);
  await assert.rejects(fetchFeedXml(SOURCE.url, { maxRedirects: 1 }), /redirect/i);
  assert.equal(requests.length, 2);
  assert.equal(requests[1].url.pathname, '/moved.xml');
  assert.ok(requests.every(({ response }) => response.destroyed));
});

test('normal redirect cleanup is not mistaken for an upstream abort', async (t) => {
  const requests = mockTransport(t, [
    { status: 302, headers: { location: '/moved.xml' }, abortOnDestroy: true },
    {},
  ]);
  assert.equal(await fetchFeedXml(SOURCE.url), XML);
  assert.equal(requests.length, 2);
});

test('actual socket peer must remain a public address', async (t) => {
  const requests = mockTransport(t, [{ remoteAddress: '10.20.30.40' }]);
  await assert.rejects(fetchFeedXml(SOURCE.url), /public|destination/i);
  assert.equal(requests[0].req.destroyed, true);
  assert.equal(requests[0].response, undefined);
});

test('late errors from deliberately discarded redirects do not cancel the next hop', async (t) => {
  mockTransport(t, [
    { status: 302, headers: { location: '/moved.xml' }, lateErrorOnDestroy: true },
    {},
  ]);
  assert.equal(await fetchFeedXml(SOURCE.url), XML);
});

test('declared and streamed feed bodies are limited in bytes', async (t) => {
  const requests = mockTransport(t, [
    { headers: { 'content-length': '50' }, chunks: [] },
    { chunks: [Buffer.alloc(12), Buffer.alloc(12)] },
  ]);
  await assert.rejects(fetchFeedXml(SOURCE.url, { maxBytes: 20 }), /body|size|byte/i);
  await assert.rejects(fetchFeedXml(SOURCE.url, { maxBytes: 20 }), /body|size|byte/i);
  assert.ok(requests.every(({ response }) => response.destroyed));
});

test('deadline destroys requests waiting for headers and stalled response bodies', async (t) => {
  const requests = mockTransport(t, [{ wait: true }, { stall: true }]);
  await assert.rejects(fetchFeedXml(SOURCE.url, { timeoutMs: 20 }), /timed out|deadline/i);
  await assert.rejects(fetchFeedXml(SOURCE.url, { timeoutMs: 20 }), /timed out|deadline/i);
  assert.ok(requests.every(({ req }) => req.destroyed));
  assert.equal(requests[1].response.destroyed, true);
});

test('deadline includes DNS resolution', async (t) => {
  const requests = mockTransport(t, [{}]);
  t.mock.method(dns, 'lookup', () => {});
  await assert.rejects(fetchFeedXml(SOURCE.url, { timeoutMs: 20 }), /timed out|deadline/i);
  assert.equal(requests[0].req.destroyed, true);
});

test('aborted and non-success responses fail rather than parse partial XML', async (t) => {
  const requests = mockTransport(t, [{ status: 503 }, { chunks: [], aborted: true }]);
  await assert.rejects(fetchFeedXml(SOURCE.url), /503/);
  await assert.rejects(fetchFeedXml(SOURCE.url), /aborted/);
  assert.equal(requests[0].response.destroyed, true);
  assert.equal(requests[1].response.destroyed, true);
});

test('a parseable XML prefix from an aborted response cannot contribute to the snapshot', async (t) => {
  // The XML root has closed, but the response still owes trailing bytes.
  const interrupted = {
    headers: { 'content-length': String(Buffer.byteLength(XML) + 10) },
    chunks: [XML],
    aborted: true,
  };
  const later = { name: 'Second feed', url: 'https://second.example.com/rss' };
  const requests = mockTransport(t, [interrupted, interrupted, {
    chunks: [XML.replace('Security update', 'Later story').replace('/update', '/later')],
  }]);
  await assert.rejects(fetchFeedXml(SOURCE.url), /aborted/);
  const snapshot = await fetchNewsSnapshot({
    sourceConfig: { enabledRssSources: [SOURCE, later], maxNewsItems: 10 },
    concurrency: 1,
    logger: { error() {}, log() {} },
    fetchFeed: source => fetchRSSFeed(source, { retries: 0 }),
  });
  assert.equal(requests.length, 3);
  assert.deepEqual(snapshot.newsItems.map(item => item.title), ['Later story']);
  assert.deepEqual(snapshot.sourceContributions.map(source => source.name), [later.name]);
});

const DAY_MS = 24 * 60 * 60 * 1000;
const NEWEST = Date.UTC(2026, 10, 23, 12);
// Story 0 is the newest and each later number is one day older.
const story = (number, { date = new Date(NEWEST - number * DAY_MS).toUTCString(), host = 'example.com' } = {}) =>
  `<item><title>Story ${number}</title><link>https://${host}/${number}</link><pubDate>${date}</pubDate></item>`;
const rss = items => `<rss version="2.0"><channel><title>Example</title>${items.join('')}</channel></rss>`;
const range = (length, map) => Array.from({ length }, (_, index) => map(index));
const titles = articles => articles.map(article => article.title);
const NEWEST_TITLES = range(FEED_FETCH_LIMITS.maxItems, number => `Story ${number}`);

test('a feed over the item limit contributes its newest items in any feed order', async t => {
  const count = FEED_FETCH_LIMITS.maxItems * 3;
  const newestFirst = range(count, number => number);
  const orders = {
    'newest first': newestFirst,
    'oldest first': newestFirst.toReversed(),
    // 7 is coprime with the count, so this visits every story once.
    mixed: newestFirst.map(number => (number * 7) % count),
  };
  mockTransport(t, Object.values(orders).map(order => ({ chunks: [rss(order.map(number => story(number)))] })));
  for (const name of Object.keys(orders)) {
    assert.deepEqual(titles(await fetchRSSFeed(SOURCE)), NEWEST_TITLES, name);
  }
});

test('a feed at the item limit keeps every item in feed order', async t => {
  const order = range(FEED_FETCH_LIMITS.maxItems, number => number).toReversed();
  mockTransport(t, [{ chunks: [rss(order.map(number => story(number)))] }]);
  assert.deepEqual(titles(await fetchRSSFeed(SOURCE)), order.map(number => `Story ${number}`));
});

test('a large Atom feed keeps its newest entries', async t => {
  const entries = range(FEED_FETCH_LIMITS.maxItems + 100, number =>
    `<entry><title>Story ${number}</title><link href="https://example.com/${number}"/><updated>${new Date(NEWEST - number * DAY_MS).toISOString()}</updated></entry>`);
  mockTransport(t, [{ chunks: [`<feed xmlns="http://www.w3.org/2005/Atom"><title>Example</title>${entries.toReversed().join('')}</feed>`] }]);
  assert.deepEqual(titles(await fetchRSSFeed(SOURCE)), NEWEST_TITLES);
});

test('items without a usable date never displace dated items in a large feed', async t => {
  const undated = range(FEED_FETCH_LIMITS.maxItems, number =>
    `<item><title>Undated ${number}</title><link>https://example.com/undated/${number}</link>${number % 2 ? '<pubDate>not a date</pubDate>' : ''}</item>`);
  const dated = range(10, number => story(number));
  mockTransport(t, [{ chunks: [rss([...undated, ...dated])] }]);
  const articles = await fetchRSSFeed(SOURCE);
  assert.equal(articles.length, FEED_FETCH_LIMITS.maxItems);
  assert.deepEqual(titles(articles), [
    ...range(10, number => `Story ${number}`),
    ...range(FEED_FETCH_LIMITS.maxItems - 10, number => `Undated ${number}`),
  ]);
});

test('unusable items and nested item elements do not use up the item limit', async t => {
  const unusable = range(FEED_FETCH_LIMITS.maxItems, number =>
    `<item><title>Private ${number}</title><link>http://localhost/${number}</link><pubDate>${new Date(NEWEST).toUTCString()}</pubDate></item>`);
  const nested = '<media:group><media:item/><item/><entry/></media:group>'.repeat(FEED_FETCH_LIMITS.maxItems);
  const body = rss([...unusable, story(0).replace('</item>', `${nested}</item>`), story(1)])
    .replace('<rss ', '<rss xmlns:media="http://search.yahoo.com/mrss/" ');
  mockTransport(t, [{ chunks: [body] }]);
  assert.deepEqual(titles(await fetchRSSFeed(SOURCE)), ['Story 0', 'Story 1']);
});

test('feed structure limits still reject whatever the item count', async t => {
  const large = range(FEED_FETCH_LIMITS.maxItems + 1, number => story(number));
  const deep = '<a>'.repeat(FEED_FETCH_LIMITS.maxDepth) + '</a>'.repeat(FEED_FETCH_LIMITS.maxDepth);
  const parse = t.mock.method(Parser.prototype, 'parseString');
  mockTransport(t, [
    { chunks: [rss(['<item/>'.repeat(FEED_FETCH_LIMITS.maxElements)])] },
    { chunks: [rss([...large, deep])] },
    { chunks: [`<!DOCTYPE rss>${rss(large)}`] },
    { chunks: [rss(large), Buffer.alloc(FEED_FETCH_LIMITS.maxBytes, ' ')] },
  ]);
  await assert.rejects(fetchRSSFeed(SOURCE), /structure exceeds limit/);
  await assert.rejects(fetchRSSFeed(SOURCE), /structure exceeds limit/);
  await assert.rejects(fetchRSSFeed(SOURCE), /document types are not supported/);
  await assert.rejects(fetchRSSFeed(SOURCE), /body exceeds/);
  assert.equal(parse.mock.callCount(), 0);
});

test('the largest feed the element limit allows is cut to the item limit', async t => {
  // Each story has four elements, and the feed itself has three.
  const largest = Math.floor((FEED_FETCH_LIMITS.maxElements - 3) / 4);
  const oldestFirst = extra => rss(range(largest + extra, number => story(number)).toReversed());
  mockTransport(t, [{ chunks: [oldestFirst(0)] }, { chunks: [oldestFirst(1)] }]);
  assert.deepEqual(titles(await fetchRSSFeed(SOURCE)), NEWEST_TITLES);
  await assert.rejects(fetchRSSFeed(SOURCE), /structure exceeds limit/);
});

test('large feeds do not fill the digest with old stories', async t => {
  const now = new Date(NEWEST);
  const large = { name: 'Large feed', url: 'https://large.example.com/rss' };
  // The large feed lists one story from today twice and one from five days ago.
  // The rest of its history is older than everything in the other feed.
  const history = range(FEED_FETCH_LIMITS.maxItems * 2, number => story(number + 60, { host: 'large.example.com' }));
  const fresh = [0, 0, 5].map(number => story(number, { host: 'large.example.com' }));
  const other = range(45, number => story(number + 1));
  mockTransport(t, [{ chunks: [rss([...history, ...fresh])] }, { chunks: [rss(other)] }]);
  const snapshot = await fetchNewsSnapshot({
    sourceConfig: { enabledRssSources: [large, SOURCE], maxNewsItems: 45 },
    concurrency: 1,
    now,
  });
  assert.equal(snapshot.newsItems.length, 45);
  assert.deepEqual(
    titles(snapshot.newsItems.filter(item => item.source === large.name)),
    ['Story 0', 'Story 5'],
  );
  assert.equal(snapshot.sourceContributions[0].lastContributedAt, now.toISOString());
});

test('invalid entries do not displace valid stories or poison source timestamps', async t => {
  const entries = [
    '<item><title>No link</title></item>',
    '<item><title>Local</title><link>http://localhost/item</link></item>',
    '<item><title>Private</title><link>https://192.168.2.3/item</link></item>',
    '<item><title>Future</title><link>https://example.com/later</link><pubDate>2029-01-01</pubDate></item>',
    '<item><title>Duplicate</title><link>https://example.com/update</link></item>',
  ].join('');
  mockTransport(t, [{ chunks: [XML.replace('</channel>', entries + '</channel>')] }]);
  const result = await fetchNewsSnapshot({
    sourceConfig: { enabledRssSources: [SOURCE], maxNewsItems: 2 },
    now: new Date('2026-11-23T13:00:00Z'),
  });
  assert.deepEqual(result.newsItems.map(item => item.title), ['Security update']);
  assert.equal(result.sourceContributions[0].lastContributedAt, '2026-11-23T12:00:00.000Z');
});

test('snapshot selection accepts Date and ISO timestamps and drops invalid or future values', async () => {
  const dates = [
    new Date('2026-11-23T12:00:00Z'),
    '2026-11-23T12:30:00.000Z',
    'invalid',
    new Date(NaN),
    '2026-11-23T13:06:00Z',
    new Date('2026-11-23T13:06:00Z'),
  ];
  const snapshot = await fetchNewsSnapshot({
    sourceConfig: { enabledRssSources: [SOURCE], maxNewsItems: 10 },
    now: new Date('2026-11-23T13:00:00Z'),
    fetchFeed: async () => dates.map((date, index) => ({
      date, link: 'https://example.com/' + index, title: 'Update ' + index, source: SOURCE.name, summary: 'Details',
    })),
  });
  assert.deepEqual(snapshot.newsItems.map(item => item.title), ['Update 1', 'Update 0']);
  assert.equal(snapshot.sourceContributions[0].lastContributedAt, dates[1]);
});
