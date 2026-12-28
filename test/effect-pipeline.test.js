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

const { Result, Schema, writeFileAtomicSync } = require('../scripts/effect-runtime');
const {
  EnabledRssSourceSchema,
  PublicFeedUrlSchema,
  validateSourceConfig,
} = require('../scripts/source-config-contract');
const { NewsArticleSchema } = require('../scripts/news-data-contract');
const {
  ArchiveManifestSchema,
  FEED_INFO_CONTRACT,
  FEED_INFO_SCHEMA_VERSION,
  FeedInfoSchema,
} = require('../scripts/generated-artifact-contracts');
const { CurrentInsightFindingsSchema } = require('../scripts/current-insight-findings');
const { InsightSyncContextSchema } = require('../scripts/insight-sync-context');
const {
  fetchFeedXml,
  fetchNewsSnapshot,
  fetchRSSFeed,
} = require('../scripts/fetch-news');
const edition = require('./insight-edition-fixture');
const { syncCurrentInsightFindings } = require('../scripts/sync-insight-findings');
const { classifyTrackedPath } = require('../scripts/build-static-artifact');

const XML = '<rss version="2.0"><channel><title>Example</title><item><title>Patch alert</title><link>https://example.com/patch</link><pubDate>Mon, 23 Nov 2026 12:00:00 GMT</pubDate><description>Details.</description></item></channel></rss>';

function mockHttpSequence(t, responses, addresses = [{ address: '93.184.215.14', family: 4 }]) {
  const requests = [];
  t.mock.method(dns, 'lookup', (_hostname, _options, callback) => {
    queueMicrotask(() => callback(null, addresses));
  });
  const request = (url, options, callback) => {
    const req = new EventEmitter();
    req.destroyed = false;
    req.destroy = () => {
      req.destroyed = true;
    };
    const record = { url: new URL(url), options, req };
    requests.push(record);
    req.end = () => {
      options.lookup(record.url.hostname.replace(/^\[|\]$/g, ''), { all: true }, (error, resolved) => {
        if (error) {
          req.emit('error', error);
          return;
        }
        if (req.destroyed) return;
        const spec = responses[requests.indexOf(record)] || {};
        const socket = new EventEmitter();
        socket.remoteAddress = spec.remoteAddress || resolved[0].address;
        req.emit('socket', socket);
        socket.emit('connect');
        if (req.destroyed) return;
        if (spec.wait) return;
        if (spec.networkError) {
          queueMicrotask(() => req.emit('error', new Error(spec.networkError)));
          return;
        }
        const response = new PassThrough();
        response.statusCode = spec.status || 200;
        response.headers = spec.headers || {};
        record.response = response;
        callback(response);
        if (!response.destroyed) {
          response.write(spec.body ?? XML);
          response.end();
        }
      });
    };
    return req;
  };
  t.mock.method(http, 'request', request);
  t.mock.method(https, 'request', request);
  return requests;
}

test('Effect Schema contracts decode valid payloads and reject invalid shapes', () => {
  assert.ok(Result.isSuccess(Schema.decodeUnknownResult(PublicFeedUrlSchema)('https://feeds.example.com/rss.xml')));
  assert.ok(Result.isFailure(Schema.decodeUnknownResult(PublicFeedUrlSchema)('http://127.0.0.1/rss.xml')));
  assert.ok(Result.isFailure(Schema.decodeUnknownResult(PublicFeedUrlSchema)('https://user:pass@example.com/rss.xml')));

  assert.ok(
    Result.isSuccess(
      Schema.decodeUnknownResult(EnabledRssSourceSchema)({
        name: 'Example Feed',
        url: 'https://feeds.example.com/rss.xml',
        enabled: true,
        lastContributedAt: null,
      }),
    ),
  );
  assert.ok(
    Result.isFailure(
      Schema.decodeUnknownResult(EnabledRssSourceSchema)({
        name: '   ',
        url: 'https://feeds.example.com/rss.xml',
        enabled: true,
      }),
    ),
  );

  assert.ok(
    Result.isSuccess(
      Schema.decodeUnknownResult(NewsArticleSchema)({
        title: 'Security Advisory',
        link: 'https://example.com/advisory',
        date: '2026-11-23T12:00:00.000Z',
        source: 'Example Feed',
        summary: 'Summary text.',
      }),
    ),
  );
  assert.ok(
    Result.isFailure(
      Schema.decodeUnknownResult(NewsArticleSchema)({
        title: '',
        link: 'ftp://example.com/advisory',
        date: 'not-a-date',
        source: 'Example Feed',
      }),
    ),
  );

  assert.ok(
    Result.isFailure(
      Schema.decodeUnknownResult(CurrentInsightFindingsSchema)({
        schema_version: 1,
        report_date: '2026-11-23',
        generated_at: '2026-11-23T12:00:00Z',
        report_url: 'https://evil.example/',
        finding_count: 1,
        complete_cve_count: 1,
        cve_ids: ['CVE-2026-0001'],
      }),
    ),
  );

  assert.ok(
    Result.isFailure(
      Schema.decodeUnknownResult(InsightSyncContextSchema)({
        schema_version: 2,
        mode: 'unavailable',
        checked_at: '2026-11-23T12:00:00.000Z',
        report_date: '2026-11-23',
        manifest_generated_at: null,
        report_url: null,
      }),
    ),
  );

  assert.equal(FEED_INFO_SCHEMA_VERSION, 1);
  assert.equal(FEED_INFO_CONTRACT.schemaVersion, 1);
  assert.ok(
    Result.isSuccess(
      Schema.decodeUnknownResult(FeedInfoSchema)({
        schema_version: 1,
        title: FEED_INFO_CONTRACT.title,
        url: FEED_INFO_CONTRACT.publicFeedUrl,
        itemCount: 0,
        sources: [],
        sourceHealth: [],
        lastUpdated: '2026-11-23T12:00:00.000Z',
      }),
    ),
  );
  for (const invalidSchemaVersion of [undefined, '1', 2, true, 1.5]) {
    const candidate = {
      title: FEED_INFO_CONTRACT.title,
      url: FEED_INFO_CONTRACT.publicFeedUrl,
      itemCount: 0,
      sources: [],
      sourceHealth: [],
      lastUpdated: '2026-11-23T12:00:00.000Z',
      ...(invalidSchemaVersion === undefined ? {} : { schema_version: invalidSchemaVersion }),
    };
    assert.ok(Result.isFailure(Schema.decodeUnknownResult(FeedInfoSchema)(candidate)));
  }

  assert.ok(
    Result.isFailure(
      Schema.decodeUnknownResult(FeedInfoSchema)({
        schema_version: 1,
        title: 'Wrong Title',
        url: 'https://example.com/feed.xml',
        itemCount: -1,
        sources: [],
        sourceHealth: [],
        lastUpdated: 'invalid',
      }),
    ),
  );

  const decodeArchive = Schema.decodeUnknownResult(ArchiveManifestSchema);
  const historicalIssue = {
    schema_version: 1,
    issue_date: '2026-11-23',
    generated_at: '2026-11-23T12:00:00Z',
    articles: [],
  };
  assert.ok(Result.isSuccess(decodeArchive(historicalIssue)));
  assert.ok(Result.isFailure(decodeArchive({ ...historicalIssue, schema_version: 99 })));
  assert.ok(Result.isFailure(decodeArchive({ ...historicalIssue, issue_date: 'not-a-date' })));

  const { failures } = validateSourceConfig({
    sources: [{ name: 'Bad', url: 'http://localhost/feed', enabled: true }],
  });
  assert.ok(failures.length > 0);
});

test('fetchRSSFeed retries transient 5xx failures with bounded backoff and succeeds', async (t) => {
  const requests = mockHttpSequence(t, [
    { status: 503 },
    { status: 502 },
    { status: 200, body: XML },
  ]);

  const articles = await fetchRSSFeed(
    { name: 'Example Feed', url: 'https://feeds.example.com/feed.xml' },
    { retries: 2, retryBaseDelayMs: 5, retryMaxDelayMs: 20 },
  );

  assert.equal(requests.length, 3);
  assert.equal(articles.length, 1);
  assert.equal(articles[0].title, 'Patch alert');
});

test('fetchRSSFeed never retries SSRF policy rejections or 404 client errors', async (t) => {
  const nonPublicRequests = mockHttpSequence(
    t,
    [{ status: 200 }],
    [{ address: '10.0.0.5', family: 4 }],
  );
  await assert.rejects(
    fetchRSSFeed(
      { name: 'Private Feed', url: 'https://private.example.com/feed.xml' },
      { retries: 3, retryBaseDelayMs: 5, retryMaxDelayMs: 20 },
    ),
    /public/i,
  );
  assert.equal(nonPublicRequests.length, 1);

  const notFoundRequests = mockHttpSequence(t, [{ status: 404 }, { status: 200 }]);
  await assert.rejects(
    fetchRSSFeed(
      { name: 'Missing Feed', url: 'https://feeds.example.com/missing.xml' },
      { retries: 3, retryBaseDelayMs: 5, retryMaxDelayMs: 20 },
    ),
    /404/,
  );
  assert.equal(notFoundRequests.length, 1);
});

test('fetchFeedXml enforces configurable per-request timeout and supports explicit retries', async (t) => {
  const requests = mockHttpSequence(t, [
    { wait: true },
    { status: 200, body: XML },
  ]);

  const xml = await fetchFeedXml('https://feeds.example.com/feed.xml', {
    timeoutMs: 25,
    retries: 1,
    retryBaseDelayMs: 5,
    retryMaxDelayMs: 20,
  });

  assert.equal(requests.length, 2);
  assert.equal(requests[0].req.destroyed, true);
  assert.equal(xml, XML);
});

test('fetchNewsSnapshot bounds concurrent feed execution via Effect concurrency', async () => {
  let active = 0;
  let peak = 0;
  const sources = Array.from({ length: 8 }, (_, index) => ({
    name: `Source ${index + 1}`,
    url: `https://feeds.example.com/s${index + 1}.xml`,
    enabled: true,
  }));

  const snapshot = await fetchNewsSnapshot({
    sourceConfig: { enabledRssSources: sources, maxNewsItems: 30 },
    concurrency: 2,
    logger: { error() {} },
    fetchFeed: async (source) => {
      active += 1;
      peak = Math.max(peak, active);
      await new Promise((resolve) => setTimeout(resolve, 15));
      active -= 1;
      return [{
        title: `Story from ${source.name}`,
        link: `https://example.com/${encodeURIComponent(source.name)}`,
        date: new Date('2026-11-23T12:00:00.000Z'),
        source: source.name,
        summary: 'Summary.',
      }];
    },
  });

  assert.equal(snapshot.newsItems.length, 8);
  assert.ok(peak <= 2, `expected peak concurrency <= 2, observed ${peak}`);
});

test('syncCurrentInsightFindings retries transient 5xx and succeeds without retrying 404', async (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'sentrydigest-sync-retry-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const manifest = {
    schema_version: 1,
    report_date: '2026-08-13',
    generated_at: '2026-08-13T21:54:18Z',
    report_url: 'https://sentryinsight.ricomanifesto.com/',
    finding_count: 5,
    complete_cve_count: 1,
    cve_ids: ['CVE-2026-59310'],
  };

  let transientAttempts = 0;
  const okResult = await syncCurrentInsightFindings({
    outputPath: path.join(root, 'findings-ok.json'),
    contextPath: path.join(root, 'context-ok.json'),
    now: new Date('2026-08-13T23:00:00Z'),
    retries: 2,
    retryBaseDelayMs: 5,
    retryMaxDelayMs: 20,
    logger: { log() {}, warn() {} },
    fetchImpl: async url => {
      if (url.endsWith('.html')) return new Response(edition(manifest));
      transientAttempts += 1;
      if (transientAttempts === 1) {
        return { ok: false, status: 503, json: async () => ({}) };
      }
      return Response.json(manifest);
    },
  });
  assert.equal(transientAttempts, 2);
  assert.equal(okResult.changed, true);

  let clientErrorAttempts = 0;
  const failResult = await syncCurrentInsightFindings({
    outputPath: path.join(root, 'findings-404.json'),
    contextPath: path.join(root, 'context-404.json'),
    now: new Date('2026-08-13T23:00:00Z'),
    retries: 2,
    retryBaseDelayMs: 5,
    retryMaxDelayMs: 20,
    logger: { log() {}, warn() {} },
    fetchImpl: async () => {
      clientErrorAttempts += 1;
      return { ok: false, status: 404, json: async () => ({}) };
    },
  });
  assert.equal(clientErrorAttempts, 1);
  assert.equal(failResult.context.mode, 'unavailable');
});

test('scoped atomic file writer commits cleanly without leaving temp files', (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sentrydigest-atomic-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const target = path.join(dir, 'artifact.json');

  writeFileAtomicSync(target, '{"ok":true}\n');
  assert.equal(fs.readFileSync(target, 'utf8'), '{"ok":true}\n');
  assert.deepEqual(fs.readdirSync(dir), ['artifact.json']);
});

test('build-ts.mjs --check detects drift between src/*.ts and scripts/*.js', async (t) => {
  const { buildAll } = await import('../scripts/build-ts.mjs');
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sentrydigest-build-drift-'));
  t.after(() => fs.rmSync(tmpDir, { recursive: true, force: true }));
  const srcDir = path.join(tmpDir, 'src');
  const scriptsDir = path.join(tmpDir, 'scripts');
  fs.mkdirSync(srcDir, { recursive: true });
  fs.writeFileSync(path.join(srcDir, 'sample.ts'), 'export const value: number = 42;\n');

  const built = await buildAll({ srcDir, scriptsDir });
  assert.deepEqual(built.built, ['scripts/sample.js']);
  assert.deepEqual((await buildAll({ check: true, srcDir, scriptsDir })).drifted, []);

  fs.appendFileSync(path.join(scriptsDir, 'sample.js'), '// manual drift\n');
  const drifted = await buildAll({ check: true, srcDir, scriptsDir });
  assert.deepEqual(drifted.drifted, ['scripts/sample.js']);
});

test('static artifact path classifier excludes TypeScript source and config', () => {
  assert.equal(classifyTrackedPath('tsconfig.json'), 'exclude');
  assert.equal(classifyTrackedPath('src/fetch-news.ts'), 'exclude');
  assert.equal(classifyTrackedPath('src/vendor.d.ts'), 'exclude');
  assert.equal(classifyTrackedPath('scripts/build-ts.mjs'), 'exclude');
  assert.equal(classifyTrackedPath('scripts/effect-runtime.js'), 'exclude');
});

test('only compiled TypeScript entries are marked as generated JavaScript', async () => {
  const { listTypeScriptEntries } = await import('../scripts/build-ts.mjs');
  const scriptsDir = path.join(__dirname, '..', 'scripts');
  const outputs = fs.readdirSync(scriptsDir).filter(file => file.endsWith('.js')).sort();
  assert.deepEqual(outputs, listTypeScriptEntries().map(name => name.replace(/\.ts$/, '.js')));
  const attributes = fs.readFileSync(path.join(scriptsDir, '.gitattributes'), 'utf8');
  assert.match(attributes, /^\/\*\.js linguist-generated=true$/m);
  assert.equal(classifyTrackedPath('scripts/.gitattributes'), 'exclude');
});

test('syncCurrentInsightFindings enforces a shared monotonic deadline across hops and retries', async (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'sentrydigest-deadline-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const manifest = {
    schema_version: 1,
    report_date: '2026-08-13',
    generated_at: '2026-08-13T21:54:18Z',
    report_url: 'https://ricomanifesto.github.io/SentryInsight/',
    finding_count: 14,
    complete_cve_count: 2,
    cve_ids: ['CVE-2026-59310', 'CVE-2026-71362'],
  };

  let fakeMonotonicMs = 1000;
  let calls = 0;
  const result = await syncCurrentInsightFindings({
    outputPath: path.join(root, 'sentryinsight-findings.json'),
    contextPath: path.join(root, 'sentryinsight-context.json'),
    now: new Date('2026-08-13T23:00:00Z'),
    timeoutMs: 500,
    totalTimeoutMs: 500,
    retries: 2,
    retryBaseDelayMs: 5,
    retryMaxDelayMs: 10,
    monotonicNow: () => fakeMonotonicMs,
    logger: { log() {}, warn() {} },
    fetchImpl: async (url) => {
      calls += 1;
      if (url.endsWith('.json')) {
        // Consume the entire 500ms budget during hop 1 so hop 2 and retries must fail fast.
        fakeMonotonicMs += 520;
        return Response.json(manifest);
      }
      return new Response(edition(manifest));
    },
  });

  assert.equal(calls, 1, 'hop 2 and retries must not start once the shared monotonic deadline is exhausted');
  assert.equal(result.changed, false);
  assert.equal(result.context.mode, 'unavailable');
});

test('parent Effect fiber interruption aborts in-flight sync fetch and telemetry HTTP sockets immediately', async (t) => {
  const { Effect, Fiber } = require('../scripts/effect-runtime');
  const { syncCurrentInsightFindingsEffect } = require('../scripts/sync-insight-findings');
  const { fetchLiveExploitationTelemetryEffect } = require('../scripts/exploitation-telemetry');

  // 1. Insight sync fiber interruption propagates AbortSignal to fetchImpl.
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'sentrydigest-interrupt-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  let capturedSignal = null;
  let fetchCalls = 0;

  const syncFiber = Effect.runFork(
    syncCurrentInsightFindingsEffect({
      outputPath: path.join(root, 'sentryinsight-findings.json'),
      contextPath: path.join(root, 'sentryinsight-context.json'),
      now: new Date('2026-08-13T23:00:00Z'),
      timeoutMs: 10_000,
      retries: 2,
      logger: { log() {}, warn() {} },
      fetchImpl: (_url, init) => {
        fetchCalls += 1;
        capturedSignal = init?.signal || null;
        return new Promise((_resolve, reject) => {
          init?.signal?.addEventListener('abort', () => reject(new Error('aborted')), { once: true });
        });
      },
    }),
  );
  await new Promise((resolve) => setTimeout(resolve, 25));
  await Effect.runPromise(Fiber.interrupt(syncFiber));
  assert.equal(fetchCalls, 1);
  assert.ok(capturedSignal, 'fetchImpl must receive an AbortSignal');
  assert.equal(capturedSignal.aborted, true, 'interrupting Effect fiber must abort fetch signal');

  // 2. Telemetry fiber interruption destroys in-flight HTTP sockets without orphaned retries.
  const requests = mockHttpSequence(t, [{ wait: true }, { wait: true }, { wait: true }]);
  const telemetryFiber = Effect.runFork(
    fetchLiveExploitationTelemetryEffect(['CVE-2026-11111'], {
      timeoutMs: 10_000,
      cisaBudgetMs: 10_000,
      enisaBudgetMs: 10_000,
      epssBudgetMs: 10_000,
    }),
  );
  await new Promise((resolve) => setTimeout(resolve, 40));
  assert.ok(requests.length >= 1, 'expected at least one in-flight telemetry HTTP request');
  await Effect.runPromise(Fiber.interrupt(telemetryFiber));
  for (const record of requests) {
    assert.equal(record.req.destroyed, true, 'interrupting telemetry fiber must destroy active sockets');
  }
});

test('Retry-After parser handles delta-seconds and HTTP-date and fails fast when Retry-After exceeds budget', async (t) => {
  const { parseRetryAfterMs } = require('../scripts/effect-runtime');
  const { fetchPublicJson } = require('../scripts/exploitation-telemetry');

  assert.equal(parseRetryAfterMs('3', 1000), 3000);
  assert.equal(parseRetryAfterMs('Wed, 21 Oct 2026 07:28:05 GMT', Date.parse('Wed, 21 Oct 2026 07:28:00 GMT')), 5000);
  assert.equal(parseRetryAfterMs('invalid-header', 1000), null);

  // 429 with Retry-After: 60 exceeding maxRetryAfterMs: 200 fails fast on attempt 1.
  const fastFailReqs = mockHttpSequence(t, [
    { status: 429, headers: { 'retry-after': '60' }, body: '{}' },
    { status: 200, body: '{"ok":true}' },
  ]);
  await assert.rejects(
    fetchPublicJson('https://api.example.org/rate-limited', {
      retries: 2,
      retryBaseDelayMs: 5,
      retryMaxDelayMs: 10,
      maxRetryAfterMs: 200,
      retryJitter: false,
    }),
    /status 429/,
  );
  assert.equal(fastFailReqs.length, 1, 'Retry-After exceeding cap must fail fast without retrying');

  // 429 with Retry-After: 0 within cap retries and succeeds.
  const retryOkReqs = mockHttpSequence(t, [
    { status: 429, headers: { 'retry-after': '0' }, body: '{}' },
    { status: 200, body: '{"ok":true}' },
  ]);
  const okPayload = await fetchPublicJson('https://api.example.org/rate-limited-ok', {
    retries: 2,
    retryBaseDelayMs: 5,
    retryMaxDelayMs: 20,
    maxRetryAfterMs: 200,
  });
  assert.deepEqual(okPayload, { ok: true });
  assert.equal(retryOkReqs.length, 2);
});

test('syncCurrentInsightFindings retries stalled streaming body reads when budget permits and skips backoff exceeding remaining deadline', async (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'sentrydigest-insight-body-retry-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));

  let calls = 0;
  const retryResult = await syncCurrentInsightFindings({
    outputPath: path.join(root, 'sentryinsight-findings.json'),
    contextPath: path.join(root, 'sentryinsight-context.json'),
    now: new Date('2026-08-13T23:00:00Z'),
    timeoutMs: 30,
    totalTimeoutMs: 500,
    retries: 2,
    retryBaseDelayMs: 5,
    retryMaxDelayMs: 10,
    logger: { log() {}, warn() {} },
    fetchImpl: async () => {
      calls += 1;
      return new Response(new ReadableStream({
        pull() {
          return new Promise(() => {});
        },
      }), { status: 200 });
    },
  });

  assert.equal(calls, 3, 'stalled Insight body read must retry as a transport timeout');
  assert.equal(retryResult.changed, false);
  assert.equal(retryResult.context.mode, 'unavailable');

  // When planned exponential backoff exceeds remaining deadline budget (even with null retryAfterMs), fail fast without sleeping past budget.
  let fakeNowMs = 0;
  let cappedCalls = 0;
  await syncCurrentInsightFindings({
    outputPath: path.join(root, 'capped-findings.json'),
    contextPath: path.join(root, 'capped-context.json'),
    now: new Date('2026-08-13T23:00:00Z'),
    timeoutMs: 50,
    totalTimeoutMs: 60,
    retries: 2,
    retryBaseDelayMs: 500,
    retryMaxDelayMs: 500,
    monotonicNow: () => fakeNowMs,
    logger: { log() {}, warn() {} },
    fetchImpl: async () => {
      cappedCalls += 1;
      fakeNowMs += 20;
      return new Response('{}', { status: 503 });
    },
  });
  assert.equal(cappedCalls, 1, 'retry schedule must not sleep past remaining monotonic deadline when backoff exceeds budget');
});
