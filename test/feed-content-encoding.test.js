const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const { randomBytes } = require('node:crypto');
const { once } = require('node:events');
const fs = require('node:fs');
const http = require('node:http');
const net = require('node:net');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const zlib = require('node:zlib');

const { Effect } = require('../scripts/effect-runtime');
const {
  FEED_FETCH_LIMITS,
  fetchFeedXmlEffect,
  fetchNewsSnapshot,
  fetchRSSFeed,
  writeGeneratedNewsArtifacts,
} = require('../scripts/fetch-news');

const fetchFeedXml = (url, options) => Effect.runPromise(fetchFeedXmlEffect(url, options));

const URL_BASE = 'http://feeds.example.com';
const XML = `<rss version="2.0"><channel><title>Example</title>${Array.from({ length: 200 }, (_, number) =>
  `<item><title>Café story ${number}</title><link>https://example.com/${number}</link><pubDate>Mon, 23 Nov 2026 12:00:00 GMT</pubDate></item>`).join('')}</channel></rss>`;
const COMPRESS = {
  gzip: body => zlib.gzipSync(body),
  br: body => zlib.brotliCompressSync(body, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 4 } }),
};
const LIMIT = FEED_FETCH_LIMITS.maxBytes;

// Serve feeds from a loopback server over real sockets. Only the destination is
// redirected: the client socket reports a public peer, as a real feed would.
async function serveFeeds(t, handler) {
  const seen = { requests: [], decoders: [], sockets: [], connections: new Set() };
  const server = http.createServer((request, response) => {
    seen.requests.push(request);
    handler(request, response, seen.requests.length);
  });
  server.on('connection', (socket) => {
    seen.connections.add(socket);
    socket.on('error', () => {});
    socket.on('close', () => seen.connections.delete(socket));
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => {
    server.closeAllConnections();
    server.close();
  });

  const agent = new http.Agent();
  agent.createConnection = () => {
    const socket = net.connect(server.address().port, '127.0.0.1');
    Object.defineProperty(socket, 'remoteAddress', { value: '93.184.215.14' });
    seen.sockets.push(socket);
    return socket;
  };
  const request = http.request;
  t.mock.method(http, 'request', (url, options, callback) => request(url, { ...options, agent }, (response) => {
    // Some header values cannot be sent by Node's server, so tests can set them here.
    if (seen.encoding !== undefined) response.headers['content-encoding'] = seen.encoding;
    callback(response);
  }));
  for (const name of ['createGunzip', 'createBrotliDecompress']) {
    const create = zlib[name];
    t.mock.method(zlib, name, (...args) => {
      const decoder = create(...args);
      const record = { decoder, bytes: 0 };
      decoder.on('data', (chunk) => { record.bytes += chunk.length; });
      seen.decoders.push(record);
      return decoder;
    });
  }
  seen.port = server.address().port;
  // The client lets go as soon as a fetch settles, without waiting for the server.
  seen.assertClientReleased = () => {
    assert.ok(seen.sockets.every(socket => socket.destroyed), 'sockets are destroyed');
    assert.ok(seen.decoders.every(({ decoder }) => decoder.destroyed), 'decoders are destroyed');
  };
  // Every connection and decoder must be released, whatever the outcome was.
  seen.assertReleased = async () => {
    const deadline = Date.now() + 2000;
    while (seen.connections.size && Date.now() < deadline) await new Promise(resolve => setTimeout(resolve, 5));
    assert.equal(seen.connections.size, 0, 'connections are closed');
    assert.ok(seen.decoders.every(({ decoder }) => decoder.destroyed), 'decoders are destroyed');
  };
  return seen;
}

const reply = (response, encoding, body) => {
  response.writeHead(200, encoding === undefined ? {} : { 'Content-Encoding': encoding });
  response.end(body);
};

test('feeds are read whether or not the server compresses them', async (t) => {
  const cases = [
    [undefined, XML],
    ['', XML],
    ['identity', XML],
    ['Identity', XML],
    ['gzip', COMPRESS.gzip(XML)],
    ['GZip', COMPRESS.gzip(XML)],
    ['x-gzip', COMPRESS.gzip(XML)],
    ['br', COMPRESS.br(XML)],
    ['BR', COMPRESS.br(XML)],
  ];
  const seen = await serveFeeds(t, (request, response, count) => reply(response, ...cases[count - 1]));
  for (const [encoding] of cases) {
    assert.equal(await fetchFeedXml(URL_BASE), XML, `encoding ${encoding}`);
  }
  assert.ok(seen.requests.every(({ headers }) => headers['accept-encoding'] === 'identity'));
  await seen.assertReleased();
});

test('compressed feeds arriving in small chunks keep their text and articles', async (t) => {
  const seen = await serveFeeds(t, async (request, response) => {
    const encoding = request.url.slice(1);
    response.writeHead(200, { 'Content-Encoding': encoding });
    const body = COMPRESS[encoding](XML);
    for (let offset = 0; offset < body.length; offset += 100) {
      response.write(body.subarray(offset, offset + 100));
      await new Promise(resolve => setImmediate(resolve));
    }
    response.end();
  });
  for (const encoding of Object.keys(COMPRESS)) {
    const articles = await fetchRSSFeed({ name: 'Example', url: `${URL_BASE}/${encoding}` });
    assert.equal(articles.length, 200);
    assert.equal(articles[199].title, 'Café story 199');
  }
  await seen.assertReleased();
});

test('other and combined encodings are still refused', async (t) => {
  const encodings = ['deflate', 'zstd', 'compress', 'unknown', 'gzip, gzip', 'gzip, br', 'identity, gzip', ['gzip', 'br']];
  const seen = await serveFeeds(t, (request, response, count) => reply(response, encodings[count - 1], XML));
  for (const encoding of encodings) {
    await assert.rejects(fetchRSSFeed({ name: 'Example', url: URL_BASE }, { retries: 1, retryBaseDelayMs: 1 }), /unsupported content encoding/, `encoding ${encoding}`);
  }
  assert.equal(seen.requests.length, encodings.length);
  assert.equal(seen.decoders.length, 0);
  await seen.assertReleased();
});

test('a refused encoding is named in the log as short plain text', async (t) => {
  const cases = [
    ['Deflate', 'deflate'],
    ['gzip, br', 'gzip, br'],
    ['x'.repeat(5000), 'x'.repeat(40)],
    ['zstd\r\n::error::Example\n##[warning]Example', 'zstd?error?example?warning?example'],
    ['\u001b[31m%0A\u0085\u2028"$(id)`', '?31m?0a?id?'],
  ];
  const seen = await serveFeeds(t, (request, response) => reply(response, undefined, XML));
  for (const [encoding, shown] of cases) {
    seen.encoding = encoding;
    await assert.rejects(fetchFeedXml(URL_BASE), { message: `Feed returned unsupported content encoding "${shown}"` });
  }
  await seen.assertReleased();
});

test('a refused encoding is logged once and stays out of the published files', async (t) => {
  const seen = await serveFeeds(t, (request, response) =>
    reply(response, request.url === '/refused' ? 'marker-encoding' : undefined, XML));
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'sentrydigest-encoding-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const sources = ['refused', 'plain'].map(name => ({ name, url: `${URL_BASE}/${name}`, enabled: true, lastContributedAt: null }));
  const sourceConfig = { config: { sources, settings: { maxNewsItems: 10 } }, enabledRssSources: sources, maxNewsItems: 10 };
  const now = new Date('2026-11-23T13:00:00Z');
  const errors = [];
  const snapshot = await fetchNewsSnapshot({
    sourceConfig,
    now,
    logger: { error: (...args) => errors.push(args.join(' ')), log() {} },
  });
  assert.deepEqual(errors, ['Error fetching from refused: Feed returned unsupported content encoding "marker-encoding"']);

  writeGeneratedNewsArtifacts({
    newsItems: snapshot.newsItems,
    sourceContributions: snapshot.sourceContributions,
    sourceConfig,
    now,
    indexHtmlPath: path.join(root, 'index.html'),
    newsDataPath: path.join(root, 'news-data.json'),
    configPath: path.join(root, 'config/news-sources.json'),
    logger: { log() {} },
  });
  const files = fs.readdirSync(root, { recursive: true }).map(name => path.join(root, name)).filter(file => fs.statSync(file).isFile());
  for (const name of ['index.html', 'news-data.json', 'digest-bundle.json', 'index.md', 'news-sources.json']) {
    assert.ok(files.some(file => path.basename(file) === name), name);
  }
  for (const file of files) {
    assert.doesNotMatch(fs.readFileSync(file, 'utf8'), /marker-encoding|unsupported content encoding/, file);
  }
  await seen.assertReleased();
});

test('a damaged or incomplete compressed feed fails alone and is not parsed', async (t) => {
  const bodies = {};
  for (const [encoding, compress] of Object.entries(COMPRESS)) {
    const body = compress(XML);
    const damaged = Buffer.from(body);
    damaged.fill(0xff, damaged.length >> 1, (damaged.length >> 1) + 16);
    bodies[`/${encoding}/damaged`] = damaged;
    bodies[`/${encoding}/not-compressed`] = Buffer.from(XML);
    bodies[`/${encoding}/half`] = body.subarray(0, body.length >> 1);
    bodies[`/${encoding}/missing-last-byte`] = body.subarray(0, -1);
    bodies[`/${encoding}/empty`] = Buffer.alloc(0);
  }
  const seen = await serveFeeds(t, (request, response) => {
    if (request.url === '/plain') reply(response, undefined, XML);
    else reply(response, request.url.split('/')[1], bodies[request.url]);
  });
  const paths = Object.keys(bodies);
  for (const path of paths) {
    await assert.rejects(fetchRSSFeed({ name: path, url: URL_BASE + path }), /could not be decoded/, path);
  }
  assert.equal(seen.requests.length, paths.length, 'damaged data is not retried');

  const errors = [];
  const snapshot = await fetchNewsSnapshot({
    sourceConfig: {
      enabledRssSources: [...paths, '/plain'].map(path => ({ name: path, url: URL_BASE + path })),
      maxNewsItems: 10,
    },
    logger: { error: (...args) => errors.push(args.join(' ')), log() {} },
  });
  assert.equal(errors.length, paths.length);
  assert.equal(snapshot.newsItems.length, 10);
  assert.ok(snapshot.newsItems.every(({ source }) => source === '/plain'));
  await seen.assertReleased();
});

test('the body limit applies to the decoded feed and stops decoding', async (t) => {
  const text = length => Buffer.alloc(length, 'a');
  const seen = await serveFeeds(t, (request, response) => {
    const [, encoding, size] = request.url.split('/');
    response.writeHead(200, { 'Content-Encoding': encoding });
    response.write(COMPRESS[encoding](text(Number(size))));
    // Leave larger responses open, so only the client can end them.
    if (Number(size) <= LIMIT) response.end();
  });
  for (const encoding of Object.keys(COMPRESS)) {
    assert.equal((await fetchFeedXml(`${URL_BASE}/${encoding}/${LIMIT}`)).length, LIMIT);
    await assert.rejects(fetchFeedXml(`${URL_BASE}/${encoding}/${LIMIT + 1}`), /body exceeds/);
    await assert.rejects(fetchFeedXml(`${URL_BASE}/${encoding}/${LIMIT * 8}`), /body exceeds/);
    assert.ok(seen.decoders.at(-1).bytes <= LIMIT + 64 * 1024, `decoded ${seen.decoders.at(-1).bytes} bytes`);
  }
  await seen.assertReleased();
});

test('the body limit also applies to the compressed bytes', async (t) => {
  // Random data does not shrink, so the gzip form is larger than the content.
  const maxBytes = 200_000;
  const body = zlib.gzipSync(randomBytes(maxBytes));
  assert.ok(body.length > maxBytes);
  const seen = await serveFeeds(t, (request, response) => {
    const declared = request.url === '/declared' ? { 'Content-Length': body.length } : {};
    response.writeHead(200, { 'Content-Encoding': 'gzip', ...declared });
    response.write(body);
    response.end();
  });
  await assert.rejects(fetchFeedXml(`${URL_BASE}/declared`, { maxBytes }), /body exceeds/);
  await assert.rejects(fetchFeedXml(`${URL_BASE}/chunked`, { maxBytes }), /body exceeds/);
  await seen.assertReleased();
});

// Extra bytes that follow a complete compressed feed, in its last chunk or later.
const TRAILING = {
  'gzip/padding': [COMPRESS.gzip(XML), Buffer.alloc(8)],
  'gzip/text': [COMPRESS.gzip(XML), Buffer.from('extra')],
  'br/padding': [COMPRESS.br(XML), Buffer.alloc(8)],
  'br/text': [COMPRESS.br(XML), Buffer.from('extra')],
};

// Send the extra bytes and then, unless the response should end, keep sending.
function sendTrailing(request, response) {
  const [, encoding, kind, timing, ending] = request.url.split('/');
  const [body, extra] = TRAILING[`${encoding}/${kind}`];
  const finish = () => {
    if (ending === 'ends') {
      response.end();
      return;
    }
    const timer = setInterval(() => response.write(Buffer.alloc(16 * 1024)), 5);
    response.on('close', () => clearInterval(timer));
  };
  response.writeHead(200, { 'Content-Encoding': encoding });
  if (timing === 'together') {
    response.write(Buffer.concat([body, extra]));
    finish();
  } else {
    response.write(body);
    setTimeout(() => { response.write(extra); finish(); }, 20);
  }
}

test('data after a compressed feed is refused and the connection is closed at once', async (t) => {
  const seen = await serveFeeds(t, sendTrailing);
  for (const name of Object.keys(TRAILING)) {
    for (const timing of ['together', 'later']) {
      for (const ending of ['ends', 'stays-open']) {
        const label = `${name}/${timing}/${ending}`;
        await assert.rejects(fetchFeedXml(`${URL_BASE}/${label}`), /could not be decoded/, label);
        seen.assertClientReleased();
        const received = seen.sockets.at(-1).bytesRead;
        await new Promise(resolve => setTimeout(resolve, 25));
        assert.equal(seen.sockets.at(-1).bytesRead, received, `${label} reads nothing more`);
      }
    }
  }
  await seen.assertReleased();
});

test('a gzip feed made of several members is read in full', async (t) => {
  const middle = XML.length >> 1;
  const members = [XML.slice(0, middle), XML.slice(middle)].map(COMPRESS.gzip);
  const seen = await serveFeeds(t, (request, response) => {
    response.writeHead(200, { 'Content-Encoding': 'gzip' });
    if (request.url === '/together') return response.end(Buffer.concat(members));
    response.write(members[0]);
    setTimeout(() => response.end(members[1]), 20);
  });
  assert.equal(await fetchFeedXml(`${URL_BASE}/together`), XML);
  assert.equal(await fetchFeedXml(`${URL_BASE}/apart`), XML);
  await seen.assertReleased();
});

test('every outcome releases the connection as soon as the fetch settles', async (t) => {
  const outcomes = {
    '/plain': [200, {}, XML],
    '/gzip': [200, { 'Content-Encoding': 'gzip' }, COMPRESS.gzip(XML)],
    '/br': [200, { 'Content-Encoding': 'br' }, COMPRESS.br(XML)],
    '/redirect': [302, { Location: '/plain' }, 'moved', 'open'],
    '/loop': [302, { Location: '/loop' }, 'moved', 'open'],
    '/private': [302, { Location: 'http://127.0.0.1/' }, 'moved', 'open'],
    '/missing': [404, {}, 'missing', 'open'],
    '/declared': [200, { 'Content-Length': LIMIT + 1 }, 'x', 'open'],
    '/large': [200, {}, Buffer.alloc(LIMIT + 1), 'open'],
    '/refused': [200, { 'Content-Encoding': 'zstd' }, XML, 'open'],
    '/damaged': [200, { 'Content-Encoding': 'gzip' }, XML, 'open'],
    '/charset': [200, { 'Content-Type': 'text/xml; charset=unknown' }, XML],
    '/stalled': [200, {}, XML, 'open'],
    '/stalled-gzip': [200, { 'Content-Encoding': 'gzip' }, COMPRESS.gzip(XML), 'open'],
    '/stalled-br': [200, { 'Content-Encoding': 'br' }, COMPRESS.br(XML), 'open'],
  };
  const succeeds = new Set(['/plain', '/gzip', '/br', '/redirect']);
  const seen = await serveFeeds(t, (request, response) => {
    const [status, headers, body, open] = outcomes[request.url];
    response.writeHead(status, headers);
    response.write(body);
    if (!open) response.end();
  });
  for (const path of Object.keys(outcomes)) {
    const fetched = fetchFeedXml(URL_BASE + path, path.startsWith('/stalled') ? { timeoutMs: 100 } : {});
    if (succeeds.has(path)) assert.equal(await fetched, XML, path);
    else await assert.rejects(fetched, path.startsWith('/stalled') ? /timed out/ : /Feed|encoding/, path);
    // Node closes the socket of a complete response itself, just after its end.
    const socket = seen.sockets.at(-1);
    if (!outcomes[path][3] || path === '/redirect') {
      if (!socket.destroyed) await once(socket, 'close');
    }
    seen.assertClientReleased();
  }
  await seen.assertReleased();
});

test('a process that fetches such a feed exits by itself', async (t) => {
  const seen = await serveFeeds(t, sendTrailing);
  const script = `
    const http = require('node:http');
    const net = require('node:net');
    const agent = new http.Agent();
    agent.createConnection = () => {
      const socket = net.connect(${seen.port}, '127.0.0.1');
      Object.defineProperty(socket, 'remoteAddress', { value: '93.184.215.14' });
      return socket;
    };
    const request = http.request;
    http.request = (url, options, callback) => request(url, { ...options, agent }, callback);
    const { Effect } = require(${JSON.stringify(require.resolve('../scripts/effect-runtime'))});
    const { fetchFeedXmlEffect } = require(${JSON.stringify(require.resolve('../scripts/fetch-news'))});
    Effect.runPromise(fetchFeedXmlEffect(process.argv[1])).then(() => console.log('read'), error => console.log(error.message));
  `;
  await Promise.all(['gzip/padding', 'br/text'].map(async (name) => {
    // The fetch deadline is 10 seconds, so a prompt exit cannot come from it.
    const child = spawn(process.execPath, ['-e', script, `${URL_BASE}/${name}/together/stays-open`], {
      stdio: ['ignore', 'pipe', 'inherit'],
      timeout: 8000,
      killSignal: 'SIGKILL',
    });
    let output = '';
    child.stdout.on('data', (chunk) => { output += chunk; });
    const [code, signal] = await once(child, 'close');
    assert.deepEqual([code, signal], [0, null], `${name} exits by itself`);
    assert.match(output, /could not be decoded: unexpected data/, name);
  }));
  await seen.assertReleased();
});

test('an interrupted compressed response is retried and never yields partial text', async (t) => {
  for (const [encoding, compress] of Object.entries(COMPRESS)) {
    await t.test(encoding, async (t) => {
      const body = compress(XML);
      const seen = await serveFeeds(t, (request, response, count) => {
        if (count === 3) return reply(response, encoding, body);
        response.writeHead(200, { 'Content-Encoding': encoding });
        // The second response carries all the data but not the end of the message.
        response.write(count === 1 ? body.subarray(0, body.length >> 1) : body, () => response.socket.destroy());
      });
      await assert.rejects(fetchFeedXml(URL_BASE), /aborted/);
      const articles = await fetchRSSFeed({ name: 'Example', url: URL_BASE }, { retries: 1, retryBaseDelayMs: 1 });
      assert.equal(articles.length, 200);
      assert.equal(seen.requests.length, 3);
      await seen.assertReleased();
    });
  }
});

test('the deadline and cancellation stop a compressed response in the middle', async (t) => {
  const body = COMPRESS.gzip(XML);
  const seen = await serveFeeds(t, (request, response) => {
    response.writeHead(200, { 'Content-Encoding': 'gzip' });
    response.write(body.subarray(0, body.length >> 1));
  });
  await assert.rejects(fetchFeedXml(URL_BASE, { timeoutMs: 100 }), /timed out/);

  const controller = new AbortController();
  const pending = Effect.runPromiseExit(fetchFeedXmlEffect(URL_BASE), { signal: controller.signal });
  while (seen.decoders.length < 2) await new Promise(resolve => setTimeout(resolve, 5));
  controller.abort();
  assert.equal((await pending)._tag, 'Failure');
  await seen.assertReleased();
});
