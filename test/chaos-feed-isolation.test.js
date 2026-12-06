const assert = require('node:assert/strict');
const dns = require('node:dns');
const { EventEmitter } = require('node:events');
const fs = require('node:fs');
const http = require('node:http');
const https = require('node:https');
const os = require('node:os');
const path = require('node:path');
const { PassThrough } = require('node:stream');
const test = require('node:test');

const {
  FEED_FETCH_LIMITS,
  fetchNewsSnapshot,
  fetchRSSFeed,
  loadSourceConfig,
  writeGeneratedNewsArtifacts,
} = require('../scripts/fetch-news');
const { generateRSSFeed } = require('../scripts/generate-rss');
const { listDigestIssueDates, writeDigestArchive } = require('../scripts/digest-archive');

const ACTIVE_NOW = new Date('2026-12-05T14:00:00.000Z');
const INSIGHT_CONTEXT = {
  schema_version: 2,
  mode: 'current',
  checked_at: '2026-12-05T14:00:00.000Z',
  report_date: '2026-12-05',
  manifest_generated_at: '2026-12-05T13:45:00Z',
  report_url: 'https://ricomanifesto.github.io/SentryInsight/',
};

const SURVIVING_XML = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<rss version="2.0"><channel><title>Surviving Feed</title>',
  '<item><title>Edge router zero-day patched</title><link>https://healthy.example.com/advisories/router-zero-day</link><pubDate>Sat, 05 Dec 2026 13:30:00 GMT</pubDate><description>Vendor issued an emergency fix for active exploitation.</description></item>',
  '<item><title>Supply chain package compromise contained</title><link>https://healthy.example.com/advisories/pkg-compromise</link><pubDate>Sat, 05 Dec 2026 12:15:00 GMT</pubDate><description>Maintainers revoked malicious releases.</description></item>',
  '</channel></rss>',
].join('');

function mockRoutedTransport(t, { dnsByHost, handlerByHost }) {
  const byHost = new Map();
  t.mock.method(dns, 'lookup', (hostname, _options, callback) => {
    const addresses = dnsByHost[hostname] || [{ address: '93.184.215.14', family: 4 }];
    queueMicrotask(() => callback(null, addresses));
  });

  const request = (url, options, callback) => {
    const parsed = new URL(url);
    const req = new EventEmitter();
    req.destroyed = false;
    req.destroy = () => {
      req.destroyed = true;
    };
    const hostRecords = byHost.get(parsed.hostname) || [];
    const attemptIndex = hostRecords.length;
    const record = { url: parsed, options, req, attemptIndex };
    hostRecords.push(record);
    byHost.set(parsed.hostname, hostRecords);

    req.end = () => {
      options.lookup(parsed.hostname.replace(/^\[|\]$/g, ''), { all: true }, (error, resolved) => {
        if (error) {
          req.emit('error', error);
          return;
        }
        if (req.destroyed) return;
        const spec = handlerByHost[parsed.hostname]?.(attemptIndex, record) || { status: 200, chunks: [SURVIVING_XML] };
        const socket = new EventEmitter();
        socket.remoteAddress = spec.remoteAddress || resolved[0].address;
        req.emit('socket', socket);
        socket.emit('connect');
        if (req.destroyed) return;
        if (spec.wait) return;

        const response = new PassThrough();
        response.statusCode = spec.status ?? 200;
        response.headers = spec.headers || {};
        record.response = response;
        callback(response);

        for (const chunk of spec.chunks ?? []) {
          if (response.destroyed) break;
          response.write(chunk);
        }
        if (!response.destroyed) {
          response.end();
        }
      });
    };
    return req;
  };

  t.mock.method(http, 'request', request);
  t.mock.method(https, 'request', request);
  return byHost;
}

function createWorkspace(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'sentrydigest-chaos-feeds-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));

  const configDir = path.join(root, 'config');
  fs.mkdirSync(configDir, { recursive: true });
  const configPath = path.join(configDir, 'news-sources.json');
  const initialConfig = {
    sources: [
      {
        name: 'Oversized Stream Feed',
        url: 'https://oversized.example.com/feed.xml',
        type: 'rss',
        enabled: true,
        lastContributedAt: null,
      },
      {
        name: 'Loopback Redirect Feed',
        url: 'https://redirect.example.com/feed.xml',
        type: 'rss',
        enabled: true,
        lastContributedAt: '2026-12-02T12:00:00.000Z',
      },
      {
        name: 'Flaky Timeout Feed',
        url: 'https://flaky.example.com/feed.xml',
        type: 'rss',
        enabled: true,
        lastContributedAt: '2026-10-31T12:00:00.000Z',
      },
      {
        name: 'Surviving Feed',
        url: 'https://healthy.example.com/feed.xml',
        type: 'rss',
        enabled: true,
        lastContributedAt: '2026-12-04T12:00:00.000Z',
      },
    ],
    settings: {
      maxNewsItems: 30,
      lastUpdated: '2026-12-05T08:00:00.000Z',
    },
  };
  fs.writeFileSync(configPath, `${JSON.stringify(initialConfig, null, 2)}\n`);

  // Seed two closed historical issues plus an earlier same-day active issue.
  writeDigestArchive({
    outputRoot: root,
    generatedAt: new Date('2026-12-03T18:00:00.000Z'),
    insightContext: { ...INSIGHT_CONTEXT, report_date: '2026-12-03', checked_at: '2026-12-03T18:00:00.000Z' },
    newsItems: [
      {
        title: 'Closed issue Dec 3 advisory',
        link: 'https://archive.example.com/dec-3',
        date: '2026-12-03T15:00:00.000Z',
        source: 'Loopback Redirect Feed',
        summary: 'Historical Dec 3 summary.',
      },
    ],
  });
  writeDigestArchive({
    outputRoot: root,
    generatedAt: new Date('2026-12-04T18:00:00.000Z'),
    insightContext: { ...INSIGHT_CONTEXT, report_date: '2026-12-04', checked_at: '2026-12-04T18:00:00.000Z' },
    newsItems: [
      {
        title: 'Closed issue Dec 4 advisory',
        link: 'https://archive.example.com/dec-4',
        date: '2026-12-04T15:00:00.000Z',
        source: 'Surviving Feed',
        summary: 'Historical Dec 4 summary.',
      },
    ],
  });
  writeDigestArchive({
    outputRoot: root,
    generatedAt: new Date('2026-12-05T08:00:00.000Z'),
    insightContext: { ...INSIGHT_CONTEXT, checked_at: '2026-12-05T08:00:00.000Z' },
    newsItems: [
      {
        title: 'Morning Dec 5 advisory',
        link: 'https://archive.example.com/dec-5-morning',
        date: '2026-12-05T07:00:00.000Z',
        source: 'Surviving Feed',
        summary: 'Earlier same-day summary.',
      },
    ],
  });

  return {
    root,
    configPath,
    indexHtmlPath: path.join(root, 'index.html'),
    newsDataPath: path.join(root, 'news-data.json'),
    rssOutputPath: path.join(root, 'feed.xml'),
    feedInfoPath: path.join(root, 'feed-info.json'),
  };
}

function buildFaultHandlers({ failSurviving = false } = {}) {
  const oneMiB = Buffer.alloc(1024 * 1024, 0x20);
  const fiveMiBPlusOneChunks = [oneMiB, oneMiB, oneMiB, oneMiB, oneMiB, Buffer.from('x')];
  assert.equal(
    fiveMiBPlusOneChunks.reduce((sum, chunk) => sum + chunk.length, 0),
    FEED_FETCH_LIMITS.maxBytes + 1,
  );

  return {
    dnsByHost: {
      'oversized.example.com': [{ address: '93.184.215.14', family: 4 }],
      'redirect.example.com': [{ address: '93.184.215.14', family: 4 }],
      'loopback-hop.example.com': [{ address: '127.0.0.1', family: 4 }],
      'flaky.example.com': [{ address: '93.184.215.14', family: 4 }],
      'healthy.example.com': [{ address: '93.184.215.14', family: 4 }],
    },
    handlerByHost: {
      'oversized.example.com': () => ({
        status: 200,
        headers: { 'content-type': 'application/rss+xml; charset=utf-8' },
        chunks: fiveMiBPlusOneChunks,
      }),
      'redirect.example.com': () => ({
        status: 302,
        headers: { location: 'https://loopback-hop.example.com/rss.xml' },
        chunks: [],
      }),
      'flaky.example.com': (attempt) => {
        if (attempt === 1) return { wait: true };
        return { status: 503, chunks: ['Service Unavailable'] };
      },
      'healthy.example.com': () => (
        failSurviving
          ? { status: 503, chunks: ['Service Unavailable'] }
          : { status: 200, headers: { 'content-type': 'application/rss+xml; charset=utf-8' }, chunks: [SURVIVING_XML] }
      ),
    },
  };
}

test('3-of-4 simultaneous feed faults isolate cleanly, record degraded health, and keep closed historical archives byte-for-byte immutable', async (t) => {
  const ws = createWorkspace(t);
  const requestsByHost = mockRoutedTransport(t, buildFaultHandlers());

  const closedFiles = [
    path.join(ws.root, 'archive', '2026-12-03', 'index.json'),
    path.join(ws.root, 'archive', '2026-12-03', 'index.html'),
    path.join(ws.root, 'archive', '2026-12-04', 'index.json'),
    path.join(ws.root, 'archive', '2026-12-04', 'index.html'),
  ];
  const beforeClosed = new Map(closedFiles.map((file) => [file, fs.readFileSync(file)]));

  const errorLogs = [];
  const logger = { log() {}, error: (...args) => errorLogs.push(args.join(' ')) };
  const sourceConfig = loadSourceConfig({ configPath: ws.configPath, logger, now: ACTIVE_NOW });

  const snapshot = await fetchNewsSnapshot({
    sourceConfig,
    logger,
    fetchFeed: (source) => fetchRSSFeed(source, {
      retries: 2,
      retryBaseDelayMs: 5,
      retryMaxDelayMs: 15,
      timeoutMs: 30,
    }),
  });

  // Verify exact fault isolation & bounded-retry mechanics for each failing feed.
  assert.equal(requestsByHost.get('oversized.example.com').length, 1);
  assert.equal(requestsByHost.get('oversized.example.com')[0].response.destroyed, true);
  assert.equal(requestsByHost.get('redirect.example.com').length, 1);
  assert.equal(requestsByHost.get('loopback-hop.example.com').length, 1);
  assert.equal(requestsByHost.get('loopback-hop.example.com')[0].response, undefined);
  assert.equal(requestsByHost.get('flaky.example.com').length, 3);
  assert.equal(requestsByHost.get('flaky.example.com')[1].req.destroyed, true);
  assert.equal(requestsByHost.get('healthy.example.com').length, 1);

  assert.equal(errorLogs.length, 3);
  assert.ok(errorLogs.some((line) => line.includes('Oversized Stream Feed') && line.includes(String(FEED_FETCH_LIMITS.maxBytes))));
  assert.ok(errorLogs.some((line) => line.includes('Loopback Redirect Feed') && /public/i.test(line)));
  assert.ok(errorLogs.some((line) => line.includes('Flaky Timeout Feed') && /503|timed out/i.test(line)));

  // Refresh digest artifacts, RSS/feed-info, and active UTC day archive.
  assert.equal(snapshot.newsItems.length, 2);
  assert.deepEqual(snapshot.sourceContributions.map((entry) => entry.name), ['Surviving Feed']);

  writeGeneratedNewsArtifacts({
    newsItems: snapshot.newsItems,
    sourceConfig,
    sourceContributions: snapshot.sourceContributions,
    indexHtmlPath: ws.indexHtmlPath,
    newsDataPath: ws.newsDataPath,
    configPath: ws.configPath,
    now: ACTIVE_NOW,
    retainedIssueDates: listDigestIssueDates(ws.root),
    logger,
  });
  const rssResult = generateRSSFeed({
    newsDataPath: ws.newsDataPath,
    configPath: ws.configPath,
    rssOutputPath: ws.rssOutputPath,
    feedInfoPath: ws.feedInfoPath,
    now: ACTIVE_NOW,
    logger,
  });
  const writtenNews = JSON.parse(fs.readFileSync(ws.newsDataPath, 'utf8'));
  writeDigestArchive({
    newsItems: writtenNews,
    outputRoot: ws.root,
    generatedAt: ACTIVE_NOW,
    insightContext: INSIGHT_CONTEXT,
  });

  // Surviving feed refreshes digest cleanly; failed sources record degraded health without losing prior timestamps.
  assert.equal(rssResult.itemCount, 2);
  assert.deepEqual(rssResult.feedInfo.sources, ['Surviving Feed']);
  const healthByName = new Map(rssResult.feedInfo.sourceHealth.map((entry) => [entry.name, entry]));
  assert.deepEqual(healthByName.get('Surviving Feed'), {
    name: 'Surviving Feed',
    itemCount: 2,
    lastContributedAt: '2026-12-05T13:30:00.000Z',
    status: 'active',
    quietForDays: 0,
  });
  assert.deepEqual(healthByName.get('Oversized Stream Feed'), {
    name: 'Oversized Stream Feed',
    itemCount: 0,
    lastContributedAt: null,
    status: 'unobserved',
    quietForDays: null,
  });
  assert.deepEqual(healthByName.get('Loopback Redirect Feed'), {
    name: 'Loopback Redirect Feed',
    itemCount: 0,
    lastContributedAt: '2026-12-02T12:00:00.000Z',
    status: 'quiet',
    quietForDays: 3,
  });
  assert.deepEqual(healthByName.get('Flaky Timeout Feed'), {
    name: 'Flaky Timeout Feed',
    itemCount: 0,
    lastContributedAt: '2026-10-31T12:00:00.000Z',
    status: 'stale',
    quietForDays: 35,
  });

  const savedConfig = JSON.parse(fs.readFileSync(ws.configPath, 'utf8'));
  const savedByName = new Map(savedConfig.sources.map((entry) => [entry.name, entry.lastContributedAt]));
  assert.equal(savedByName.get('Loopback Redirect Feed'), '2026-12-02T12:00:00.000Z');
  assert.equal(savedByName.get('Flaky Timeout Feed'), '2026-10-31T12:00:00.000Z');

  // Active UTC date accumulated the surviving feed's new items while closed historical issues stayed byte-identical.
  const activeManifest = JSON.parse(
    fs.readFileSync(path.join(ws.root, 'archive', '2026-12-05', 'index.json'), 'utf8'),
  );
  assert.equal(activeManifest.articles.length, 3);
  for (const [file, expectedBytes] of beforeClosed) {
    assert.equal(
      Buffer.compare(fs.readFileSync(file), expectedBytes),
      0,
      `historical archive file mutated: ${path.relative(ws.root, file)}`,
    );
  }
});

test('opening a new UTC date under partial outage preserves all prior archive manifests, and 4-of-4 outage aborts before mutating artifacts', async (t) => {
  const ws = createWorkspace(t);
  mockRoutedTransport(t, buildFaultHandlers());

  const priorManifests = ['2026-12-03', '2026-12-04', '2026-12-05'].map((date) =>
    path.join(ws.root, 'archive', date, 'index.json'),
  );
  const nonAdjacentHtml = [
    path.join(ws.root, 'archive', '2026-12-03', 'index.html'),
    path.join(ws.root, 'archive', '2026-12-04', 'index.html'),
  ];
  const beforeBytes = new Map(
    [...priorManifests, ...nonAdjacentHtml].map((file) => [file, fs.readFileSync(file)]),
  );

  const logger = { log() {}, error() {} };
  const nextDay = new Date('2026-12-06T09:00:00.000Z');
  const sourceConfig = loadSourceConfig({ configPath: ws.configPath, logger, now: nextDay });
  const snapshot = await fetchNewsSnapshot({
    sourceConfig,
    logger,
    fetchFeed: (source) => fetchRSSFeed(source, {
      retries: 2,
      retryBaseDelayMs: 5,
      retryMaxDelayMs: 15,
      timeoutMs: 30,
    }),
  });
  writeGeneratedNewsArtifacts({
    newsItems: snapshot.newsItems,
    sourceConfig,
    sourceContributions: snapshot.sourceContributions,
    indexHtmlPath: ws.indexHtmlPath,
    newsDataPath: ws.newsDataPath,
    configPath: ws.configPath,
    now: nextDay,
    retainedIssueDates: listDigestIssueDates(ws.root),
    logger,
  });
  writeDigestArchive({
    newsItems: JSON.parse(fs.readFileSync(ws.newsDataPath, 'utf8')),
    outputRoot: ws.root,
    generatedAt: nextDay,
    insightContext: { ...INSIGHT_CONTEXT, report_date: '2026-12-06', checked_at: nextDay.toISOString() },
  });

  for (const [file, expectedBytes] of beforeBytes) {
    assert.equal(
      Buffer.compare(fs.readFileSync(file), expectedBytes),
      0,
      `closed historical file mutated on new UTC date: ${path.relative(ws.root, file)}`,
    );
  }
  assert.ok(fs.existsSync(path.join(ws.root, 'archive', '2026-12-06', 'index.json')));

  // Now simulate a 4-of-4 total outage and confirm fetchNewsSnapshot aborts cleanly without touching existing artifacts.
  const newsBeforeOutage = fs.readFileSync(ws.newsDataPath);
  const dec6BeforeOutage = fs.readFileSync(path.join(ws.root, 'archive', '2026-12-06', 'index.json'));
  mockRoutedTransport(t, buildFaultHandlers({ failSurviving: true }));

  await assert.rejects(
    fetchNewsSnapshot({
      sourceConfig,
      logger,
      fetchFeed: (source) => fetchRSSFeed(source, {
        retries: 1,
        retryBaseDelayMs: 5,
        retryMaxDelayMs: 10,
        timeoutMs: 25,
      }),
    }),
    /Failed to fetch all 4 enabled RSS sources/,
  );
  assert.equal(Buffer.compare(fs.readFileSync(ws.newsDataPath), newsBeforeOutage), 0);
  assert.equal(
    Buffer.compare(fs.readFileSync(path.join(ws.root, 'archive', '2026-12-06', 'index.json')), dec6BeforeOutage),
    0,
  );
});
