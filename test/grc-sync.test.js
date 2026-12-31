const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const cheerio = require('cheerio');

const {
  CURRENT_GRC_FINDINGS_URL,
  GRC_REPORT_URL,
  GRC_REPORT_URLS,
  assertCurrentGrcFindings,
  getCurrentGrcFragments,
} = require('../scripts/current-grc-findings');
const {
  GrcSyncContextSchema,
  assertGrcSyncContext,
  loadGrcSyncContext,
} = require('../scripts/grc-sync-context');
const { syncCurrentGrcFindings } = require('../scripts/sync-grc-findings');
const { collectOperatorLanes, deriveHandoffCues } = require('../scripts/article-facets');
const { generateHTML } = require('../scripts/render-news-html');
const { articleFragment } = require('../scripts/reporting-identity');
const {
  validateArtifacts,
  validateReaderExperience,
} = require('../scripts/validate-artifacts');
const { Result, Schema } = require('../scripts/effect-runtime');
const {
  FEED_INFO_CONTRACT,
  RSS_CHANNEL_CONTRACT,
  SITE_METADATA_CONTRACT,
} = require('../scripts/generated-artifact-contracts');
const { collectSourceHealth, describeSourceHealth } = require('../scripts/source-health');
const { writeDigestBundleArtifacts } = require('../scripts/digest-bundle');
const { buildReportingConnections, writeReportingConnectionsArtifact } = require('../scripts/reporting-connections');
const { buildExploitationSignals, writeExploitationSignalsArtifact } = require('../scripts/exploitation-signals');
const { buildCveDiscoveryLeads, writeCveDiscoveryLeadsArtifact } = require('../scripts/cve-discovery-leads');

const SAMPLE_ARTICLE_LINK = 'https://example.com/vendor-firmware-update';
const SAMPLE_FRAGMENT = articleFragment(SAMPLE_ARTICLE_LINK);

const MANIFEST = {
  schema_version: 1,
  report_date: '2026-12-05',
  generated_at: '2026-12-05T12:31:10.123456Z',
  report_url: 'https://grcinsight.ricomanifesto.com/',
  finding_count: 6,
  cited_article_count: 1,
  controls: ['access_management', 'change_management'],
  reporting_fragments: [SAMPLE_FRAGMENT],
};

function makeTempDir(t, prefix) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), prefix));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return dir;
}

test('current GRC findings expose canonical URLs and a fresh reporting fragment set', () => {
  assert.equal(GRC_REPORT_URL, 'https://grcinsight.ricomanifesto.com/');
  assert.deepEqual(GRC_REPORT_URLS, [
    'https://ricomanifesto.github.io/GRCInsight/',
    'https://grcinsight.ricomanifesto.com/',
  ]);
  assert.equal(CURRENT_GRC_FINDINGS_URL, 'https://grcinsight.ricomanifesto.com/current-findings.json');

  assert.equal(assertCurrentGrcFindings(MANIFEST), MANIFEST);
  assert.doesNotThrow(() =>
    assertCurrentGrcFindings({
      ...MANIFEST,
      report_url: 'https://ricomanifesto.github.io/GRCInsight/',
    }),
  );

  const fragments = getCurrentGrcFragments(MANIFEST, new Date('2026-12-05T14:00:00Z'));
  assert.ok(fragments instanceof Set);
  assert.deepEqual([...fragments], [SAMPLE_FRAGMENT]);
});

test('current GRC findings reject malformed shapes, controls, URLs, and reporting fragments', () => {
  assert.throws(() => assertCurrentGrcFindings(null), /JSON object/);
  assert.throws(() => assertCurrentGrcFindings({ ...MANIFEST, extra: true }), /unexpected shape/);
  assert.throws(() => assertCurrentGrcFindings({ ...MANIFEST, schema_version: 2 }), /schema version 1/);
  assert.throws(() => assertCurrentGrcFindings({ ...MANIFEST, report_date: '2026-02-31' }), /UTC date/);
  assert.throws(() => assertCurrentGrcFindings({ ...MANIFEST, generated_at: '2026-12-05T12:31:10+00:00' }), /UTC timestamp/);
  assert.throws(
    () => assertCurrentGrcFindings({ ...MANIFEST, report_url: 'https://sentryinsight.ricomanifesto.com/' }),
    /canonical report/,
  );
  assert.throws(() => assertCurrentGrcFindings({ ...MANIFEST, finding_count: 0 }), /finding_count/);
  assert.throws(() => assertCurrentGrcFindings({ ...MANIFEST, cited_article_count: -1 }), /cited_article_count/);
  assert.throws(
    () => assertCurrentGrcFindings({ ...MANIFEST, controls: ['Access-Management'] }),
    /controls/,
  );
  assert.throws(
    () => assertCurrentGrcFindings({ ...MANIFEST, controls: ['access_management', 'access_management'] }),
    /controls/,
  );
  assert.throws(
    () => assertCurrentGrcFindings({ ...MANIFEST, reporting_fragments: ['reporting-nothex123456'] }),
    /reporting_fragments/,
  );
  assert.throws(
    () => assertCurrentGrcFindings({
      ...MANIFEST,
      cited_article_count: 2,
      reporting_fragments: [SAMPLE_FRAGMENT, SAMPLE_FRAGMENT],
    }),
    /reporting_fragments/,
  );
  assert.throws(
    () => assertCurrentGrcFindings({
      ...MANIFEST,
      cited_article_count: 2,
      reporting_fragments: [SAMPLE_FRAGMENT],
    }),
    /reporting_fragments/,
  );
});

test('GRC sync ignores fields the publisher adds and still refuses a missing one', async t => {
  const outputPath = path.join(makeTempDir(t, 'sentrydigest-grc-added-field-'), 'grcinsight-findings.json');
  const sync = published => syncCurrentGrcFindings({
    outputPath,
    now: new Date('2026-12-05T14:00:00Z'),
    retries: 0,
    fetchImpl: async () => Response.json(published),
    logger: { log() {}, warn() {} },
  });
  const { finding_count: _omitted, ...incomplete } = MANIFEST;

  assert.equal((await sync({ ...incomplete, markdown_sha256: 'a'.repeat(64) })).manifest, null);
  assert.equal(fs.existsSync(outputPath), false);

  assert.equal((await sync({ ...MANIFEST, markdown_sha256: 'a'.repeat(64) })).context.mode, 'current');
  assert.equal(fs.readFileSync(outputPath, 'utf8'), `${JSON.stringify(MANIFEST, null, 2)}\n`);
});

test('current GRC findings enforce report age and clock skew limits', () => {
  // Exact 2-day age boundary is still current.
  assert.ok(getCurrentGrcFragments(MANIFEST, new Date('2026-12-07T23:59:59Z')) instanceof Set);
  // 3 days old is stale.
  assert.equal(getCurrentGrcFragments(MANIFEST, new Date('2026-12-08T00:00:00Z')), null);
  // Future report_date is not current.
  assert.equal(getCurrentGrcFragments(MANIFEST, new Date('2026-12-04T23:00:00Z')), null);
  // Clock skew within 5 minutes is accepted.
  assert.ok(
    getCurrentGrcFragments(
      { ...MANIFEST, generated_at: '2026-12-05T12:05:00Z' },
      new Date('2026-12-05T12:00:00Z'),
    ) instanceof Set,
  );
  // Clock skew beyond 5 minutes is rejected.
  assert.equal(
    getCurrentGrcFragments(
      { ...MANIFEST, generated_at: '2026-12-05T12:05:01Z' },
      new Date('2026-12-05T12:00:00Z'),
    ),
    null,
  );
  assert.throws(() => getCurrentGrcFragments(MANIFEST, 'not-a-date'), /valid timestamp/);
});

test('GRC sync context validates schema version 1 modes and provenance', () => {
  const unavailable = {
    schema_version: 1,
    mode: 'unavailable',
    checked_at: '2026-12-05T00:00:00.000Z',
    report_date: null,
    manifest_generated_at: null,
    report_url: null,
  };
  assert.equal(assertGrcSyncContext(unavailable), unavailable);
  assert.ok(Result.isSuccess(Schema.decodeUnknownResult(GrcSyncContextSchema)(unavailable)));

  const retained = {
    schema_version: 1,
    mode: 'retained',
    checked_at: '2026-12-05T14:00:00.000Z',
    report_date: MANIFEST.report_date,
    manifest_generated_at: MANIFEST.generated_at,
    report_url: MANIFEST.report_url,
  };
  assert.equal(assertGrcSyncContext(retained), retained);
  assert.throws(() => assertGrcSyncContext({ ...retained, schema_version: 2 }), /schema version 1/);
  assert.throws(
    () => assertGrcSyncContext({ ...retained, report_url: 'https://example.com/' }),
    /canonical GRCInsight report/,
  );
  assert.throws(() => assertGrcSyncContext({ ...retained, report_url: null }), /snapshot provenance/);
  assert.throws(
    () => assertGrcSyncContext({ ...unavailable, report_date: '2026-12-05' }),
    /cannot claim snapshot provenance/,
  );
});

test('sync atomically writes a current GRC snapshot and detects unchanged refreshes', async (t) => {
  const root = makeTempDir(t, 'sentrydigest-grc-refresh-');
  const outputPath = path.join(root, 'grcinsight-findings.json');
  const contextPath = path.join(root, 'grcinsight-context.json');
  const requestedUrls = [];

  const first = await syncCurrentGrcFindings({
    outputPath,
    contextPath,
    now: new Date('2026-12-05T14:00:00Z'),
    fetchImpl: async (url) => {
      requestedUrls.push(url);
      return { ok: true, status: 200, json: async () => MANIFEST };
    },
    logger: { log() {}, warn() {} },
  });

  assert.deepEqual(requestedUrls, [CURRENT_GRC_FINDINGS_URL]);
  assert.equal(first.changed, true);
  assert.equal(first.retained, false);
  assert.deepEqual(JSON.parse(fs.readFileSync(outputPath, 'utf8')), MANIFEST);
  assert.deepEqual(fs.readdirSync(root).sort(), ['grcinsight-context.json', 'grcinsight-findings.json']);
  assert.deepEqual(loadGrcSyncContext(contextPath), {
    schema_version: 1,
    mode: 'current',
    checked_at: '2026-12-05T14:00:00.000Z',
    report_date: MANIFEST.report_date,
    manifest_generated_at: MANIFEST.generated_at,
    report_url: MANIFEST.report_url,
  });

  const second = await syncCurrentGrcFindings({
    outputPath,
    contextPath,
    now: new Date('2026-12-05T15:00:00Z'),
    fetchImpl: async () => ({ ok: true, status: 200, json: async () => MANIFEST }),
    logger: { log() {}, warn() {} },
  });

  assert.equal(second.changed, false);
  assert.equal(second.retained, false);
  assert.equal(loadGrcSyncContext(contextPath).mode, 'current');
});

test('sync retries transient 5xx responses and does not retry 404 responses', async (t) => {
  const root = makeTempDir(t, 'sentrydigest-grc-retry-');
  let transientAttempts = 0;

  const ok = await syncCurrentGrcFindings({
    outputPath: path.join(root, 'ok-findings.json'),
    contextPath: path.join(root, 'ok-context.json'),
    now: new Date('2026-12-05T14:00:00Z'),
    retries: 2,
    retryBaseDelayMs: 5,
    retryMaxDelayMs: 20,
    logger: { log() {}, warn() {} },
    fetchImpl: async () => {
      transientAttempts += 1;
      if (transientAttempts === 1) {
        return { ok: false, status: 503, json: async () => ({}) };
      }
      return { ok: true, status: 200, json: async () => MANIFEST };
    },
  });
  assert.equal(transientAttempts, 2);
  assert.equal(ok.changed, true);
  assert.equal(ok.context.mode, 'current');

  let clientAttempts = 0;
  const missing = await syncCurrentGrcFindings({
    outputPath: path.join(root, 'missing-findings.json'),
    contextPath: path.join(root, 'missing-context.json'),
    now: new Date('2026-12-05T14:00:00Z'),
    retries: 2,
    retryBaseDelayMs: 5,
    retryMaxDelayMs: 20,
    logger: { log() {}, warn() {} },
    fetchImpl: async () => {
      clientAttempts += 1;
      return { ok: false, status: 404, json: async () => ({}) };
    },
  });
  assert.equal(clientAttempts, 1);
  assert.equal(missing.context.mode, 'unavailable');
});

test('sync refuses older report_date or generated_at downgrades', async (t) => {
  const root = makeTempDir(t, 'sentrydigest-grc-monotonic-');
  const outputPath = path.join(root, 'grcinsight-findings.json');
  const contextPath = path.join(root, 'grcinsight-context.json');
  const newer = {
    ...MANIFEST,
    generated_at: '2026-12-05T12:31:10.654321Z',
  };
  fs.writeFileSync(outputPath, `${JSON.stringify(newer, null, 2)}\n`);

  const olderMicro = await syncCurrentGrcFindings({
    outputPath,
    contextPath,
    now: new Date('2026-12-05T14:00:00Z'),
    fetchImpl: async () => ({ ok: true, status: 200, json: async () => MANIFEST }),
    logger: { log() {}, warn() {} },
  });

  assert.equal(olderMicro.changed, false);
  assert.equal(olderMicro.retained, true);
  assert.deepEqual(JSON.parse(fs.readFileSync(outputPath, 'utf8')), newer);
  assert.equal(loadGrcSyncContext(contextPath).mode, 'retained');

  const olderDay = await syncCurrentGrcFindings({
    outputPath,
    contextPath,
    now: new Date('2026-12-05T14:00:00Z'),
    fetchImpl: async () => ({
      ok: true,
      status: 200,
      json: async () => ({
        ...MANIFEST,
        report_date: '2026-12-04',
        generated_at: '2026-12-04T23:59:59Z',
      }),
    }),
    logger: { log() {}, warn() {} },
  });

  assert.equal(olderDay.changed, false);
  assert.equal(olderDay.retained, true);
  assert.deepEqual(JSON.parse(fs.readFileSync(outputPath, 'utf8')), newer);
  assert.equal(loadGrcSyncContext(contextPath).mode, 'retained');
});

test('sync retains last-known-good snapshot on outage and distinguishes retained, stale, and unavailable', async (t) => {
  const retainedRoot = makeTempDir(t, 'sentrydigest-grc-retained-');
  const retainedOutput = path.join(retainedRoot, 'grcinsight-findings.json');
  fs.writeFileSync(retainedOutput, `${JSON.stringify(MANIFEST, null, 2)}\n`);
  const warnings = [];

  const retainedResult = await syncCurrentGrcFindings({
    outputPath: retainedOutput,
    now: new Date('2026-12-05T14:00:00Z'),
    retries: 0,
    fetchImpl: async () => { throw new Error('offline'); },
    logger: { log() {}, warn(message) { warnings.push(message); } },
  });

  assert.equal(retainedResult.retained, true);
  assert.equal(retainedResult.changed, false);
  assert.equal(loadGrcSyncContext(path.join(retainedRoot, 'grcinsight-context.json')).mode, 'retained');
  assert.match(warnings.join('\n'), /retaining last-known-good snapshot/);

  const staleResult = await syncCurrentGrcFindings({
    outputPath: retainedOutput,
    now: new Date('2026-12-08T00:00:00Z'),
    retries: 0,
    fetchImpl: async () => { throw new Error('offline'); },
    logger: { log() {}, warn() {} },
  });
  assert.equal(staleResult.retained, true);
  assert.equal(loadGrcSyncContext(path.join(retainedRoot, 'grcinsight-context.json')).mode, 'stale');

  const emptyRoot = makeTempDir(t, 'sentrydigest-grc-unavailable-');
  const unavailableMessages = [];
  const unavailableResult = await syncCurrentGrcFindings({
    outputPath: path.join(emptyRoot, 'grcinsight-findings.json'),
    now: new Date('2026-12-08T00:00:00Z'),
    retries: 0,
    fetchImpl: async () => { throw new Error('offline'); },
    logger: {
      log(message) { unavailableMessages.push(message); },
      warn(message) { unavailableMessages.push(message); },
    },
  });
  assert.deepEqual(unavailableMessages, [
    'Could not load current GRCInsight findings; governance handoffs will use keyword matching: offline',
  ]);
  assert.equal(unavailableResult.retained, false);
  assert.equal(unavailableResult.manifest, null);
  assert.deepEqual(loadGrcSyncContext(path.join(emptyRoot, 'grcinsight-context.json')), {
    schema_version: 1,
    mode: 'unavailable',
    checked_at: '2026-12-08T00:00:00.000Z',
    report_date: null,
    manifest_generated_at: null,
    report_url: null,
  });
});

test('render-news-html grounds GRC handoff cues by reporting fragment only when active', () => {
  const neutralArticle = {
    title: 'Router firmware release addresses memory handling',
    link: SAMPLE_ARTICLE_LINK,
    date: '2026-12-05T11:00:00.000Z',
    firstSeen: '2026-12-05T11:00:00.000Z',
    source: 'Example Security',
    summary: 'Administrators can schedule the routine update during maintenance periods.',
  };
  const keywordArticle = {
    title: 'Regulators publish privacy guidance',
    link: 'https://example.com/privacy-guidance',
    date: '2026-12-05T10:00:00.000Z',
    firstSeen: '2026-12-05T10:00:00.000Z',
    source: 'Example Security',
    summary: 'Organizations should review compliance and audit checklists.',
  };
  const generatedAt = new Date('2026-12-05T14:00:00Z');

  // Without GRC findings, neutral article has no governance cue.
  assert.deepEqual(deriveHandoffCues(neutralArticle), ['SentryInsight: monitor']);

  // With active GRC findings, neutral article gets grounded GRC handoff cue.
  const activeFragments = new Set([SAMPLE_FRAGMENT]);
  assert.deepEqual(deriveHandoffCues(neutralArticle, activeFragments), ['GRCInsight: governance watch']);

  const activeHtml = generateHTML([neutralArticle, keywordArticle], {
    generatedAt,
    currentGrcFragments: getCurrentGrcFragments(MANIFEST, generatedAt),
    grcSyncContext: {
      schema_version: 1,
      mode: 'current',
      checked_at: '2026-12-05T14:00:00.000Z',
      report_date: MANIFEST.report_date,
      manifest_generated_at: MANIFEST.generated_at,
      report_url: MANIFEST.report_url,
    },
  });

  const $ = cheerio.load(activeHtml);
  const neutralCard = $(`article#${SAMPLE_FRAGMENT}`);
  assert.equal(neutralCard.attr('data-handoff-cues'), 'GRCInsight: governance watch');
  const grcLink = neutralCard.find('a.handoff-cue[data-handoff-cue="GRCInsight: governance watch"]');
  assert.equal(grcLink.length, 1);
  assert.equal(grcLink.attr('href'), GRC_REPORT_URL);
  assert.equal(grcLink.attr('data-destination-label'), 'cited in current report');
  assert.equal(grcLink.text().trim(), 'GRCInsight: governance watch · cited in current report');
  assert.match(grcLink.attr('aria-label') || '', /GRCInsight: governance watch.*cited in current report/i);

  // Keyword-only article not in reporting_fragments keeps general report label.
  const keywordCard = $(`article#${articleFragment(keywordArticle.link)}`);
  const keywordGrcLink = keywordCard.find('a.handoff-cue[data-handoff-cue="GRCInsight: governance watch"]');
  assert.equal(keywordGrcLink.attr('href'), GRC_REPORT_URL);
  assert.equal(keywordGrcLink.text().trim(), 'GRCInsight: governance watch · general report');

  // Governance watch operator lane counts both and reflects cited latest article.
  const lanes = collectOperatorLanes([neutralArticle, keywordArticle], null, activeFragments);
  const govLane = lanes.find((lane) => lane.cue === 'GRCInsight: governance watch');
  assert.equal(govLane.count, 2);
  const renderedLane = $('article[data-lane-cue="GRCInsight: governance watch"]');
  assert.equal(renderedLane.find('[data-lane-count] strong').text(), '2');
  assert.equal(renderedLane.find('[data-lane-link]').attr('href'), neutralArticle.link);
  assert.equal(govLane.destination, GRC_REPORT_URL);
  assert.equal(govLane.destinationLabel, 'cited in current report');

  const failures = validateReaderExperience(activeHtml, [neutralArticle, keywordArticle], [], {
    currentGrcFragments: activeFragments,
  });
  assert.deepEqual(failures, []);

  // When GRC context is unavailable or stale, preserve existing fallback behavior.
  for (const mode of ['unavailable', 'stale']) {
    const grcSyncContext = mode === 'unavailable'
      ? {
          schema_version: 1,
          mode: 'unavailable',
          checked_at: '2026-12-05T14:00:00.000Z',
          report_date: null,
          manifest_generated_at: null,
          report_url: null,
        }
      : {
          schema_version: 1,
          mode: 'stale',
          checked_at: '2026-12-08T14:00:00.000Z',
          report_date: MANIFEST.report_date,
          manifest_generated_at: MANIFEST.generated_at,
          report_url: MANIFEST.report_url,
        };
    const fallbackHtml = generateHTML([neutralArticle, keywordArticle], {
      generatedAt,
      currentGrcFragments: getCurrentGrcFragments(MANIFEST, generatedAt),
      grcSyncContext,
    });
    const $fallback = cheerio.load(fallbackHtml);
    assert.equal(
      $fallback(`article#${SAMPLE_FRAGMENT}`).attr('data-handoff-cues'),
      'SentryInsight: monitor',
      mode,
    );
    assert.equal(
      $fallback(`article#${articleFragment(keywordArticle.link)} a.handoff-cue`).text().trim(),
      'GRCInsight: governance watch · general report',
      mode,
    );
    assert.equal($fallback('.insight-context').length, 0, mode);
  }
});

test('validateArtifacts validates grcinsight-context.json, grcinsight-findings.json, and grounded HTML', (t) => {
  const repoRoot = makeTempDir(t, 'sentrydigest-grc-validate-');
  const generatedAt = new Date('2026-12-05T14:00:00.000Z');
  const newsData = [
    {
      title: 'Router firmware release addresses memory handling',
      link: SAMPLE_ARTICLE_LINK,
      date: '2026-12-05T11:00:00.000Z',
      firstSeen: '2026-12-05T11:00:00.000Z',
      source: 'Example Security',
      summary: 'Administrators can schedule the routine update during maintenance periods.',
    },
  ];
  const sources = [
    {
      name: 'Example Security',
      url: 'https://example.com/feed.xml',
      enabled: true,
      lastContributedAt: '2026-12-05T11:00:00.000Z',
    },
  ];
  const sourceHealth = describeSourceHealth(collectSourceHealth(newsData, sources), generatedAt);
  const grcContext = {
    schema_version: 1,
    mode: 'current',
    checked_at: generatedAt.toISOString(),
    report_date: MANIFEST.report_date,
    manifest_generated_at: MANIFEST.generated_at,
    report_url: MANIFEST.report_url,
  };
  const insightFindings = {
    schema_version: 1,
    report_date: '2026-12-05',
    generated_at: '2026-12-05T12:00:00Z',
    report_url: 'https://sentryinsight.ricomanifesto.com/',
    finding_count: 1,
    complete_cve_count: 0,
    cve_ids: [],
  };
  const insightContext = {
    schema_version: 2,
    mode: 'current',
    checked_at: generatedAt.toISOString(),
    report_date: insightFindings.report_date,
    manifest_generated_at: insightFindings.generated_at,
    report_url: insightFindings.report_url,
  };

  const writeJson = (rel, value) => {
    const filePath = path.join(repoRoot, rel);
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, `${JSON.stringify(value, null, 2)}\n`);
  };
  const writeText = (rel, value) => {
    const filePath = path.join(repoRoot, rel);
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, value);
  };

  writeJson('config/news-sources.json', { sources, settings: { maxNewsItems: 30 } });
  writeJson('news-data.json', newsData);
  writeJson('sentryinsight-findings.json', insightFindings);
  writeJson('sentryinsight-context.json', insightContext);
  writeJson('grcinsight-findings.json', MANIFEST);
  writeJson('grcinsight-context.json', grcContext);
  writeJson('feed-info.json', {
    schema_version: FEED_INFO_CONTRACT.schemaVersion,
    title: FEED_INFO_CONTRACT.title,
    url: FEED_INFO_CONTRACT.publicFeedUrl,
    itemCount: newsData.length,
    sources: ['Example Security'],
    sourceHealth,
    lastUpdated: generatedAt.toISOString(),
  });
  writeText(
    'feed.xml',
    `<?xml version="1.0" encoding="UTF-8"?><rss><channel>
      <title>${RSS_CHANNEL_CONTRACT.title}</title>
      <description>${RSS_CHANNEL_CONTRACT.description}</description>
      <link>${RSS_CHANNEL_CONTRACT.publicSiteUrl}</link>
      <atom:link href="${RSS_CHANNEL_CONTRACT.publicFeedUrl}" rel="self" type="application/rss+xml" />
      <dc:creator>${RSS_CHANNEL_CONTRACT.creator}</dc:creator>
      <item>
        <title>${newsData[0].title}</title>
        <link>${newsData[0].link}</link>
        <pubDate>${new Date(newsData[0].date).toUTCString()}</pubDate>
        <dc:date>2026-12-05</dc:date>
      </item>
    </channel></rss>`,
  );
  writeText(
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${SITE_METADATA_CONTRACT.publicSiteUrl}</loc></url>
  <url><loc>${SITE_METADATA_CONTRACT.publicSiteUrl}archive/</loc></url>
</urlset>`,
  );
  writeText(
    'index.html',
    generateHTML(newsData, {
      generatedAt,
      sourceHealth,
      currentInsightCves: new Set(),
      insightContext,
      currentGrcFragments: getCurrentGrcFragments(MANIFEST, generatedAt),
      grcSyncContext: grcContext,
    }),
  );
  const signals = buildExploitationSignals({ outputRoot: repoRoot, newsItems: newsData, generatedAt });
  writeReportingConnectionsArtifact({
    outputRoot: repoRoot,
    snapshot: buildReportingConnections({ outputRoot: repoRoot, newsItems: newsData, generatedAt }),
  });
  writeExploitationSignalsArtifact({ outputRoot: repoRoot, snapshot: signals });
  writeCveDiscoveryLeadsArtifact({
    outputRoot: repoRoot,
    snapshot: buildCveDiscoveryLeads({
      outputRoot: repoRoot,
      newsItems: newsData,
      cveSignals: signals,
      config: { sources, settings: { maxNewsItems: 30 } },
      generatedAt,
    }),
  });
  writeDigestBundleArtifacts({
    outputRoot: repoRoot,
    newsItems: newsData,
    config: { sources, settings: { maxNewsItems: 30 } },
    feedInfo: {
      lastUpdated: generatedAt.toISOString(),
      sourceHealth,
    },
    generatedAt,
    insightContext,
    grcSyncContext: grcContext,
    currentInsightCves: new Set(),
    currentGrcFragments: getCurrentGrcFragments(MANIFEST, generatedAt),
  });

  const validResult = validateArtifacts(repoRoot);
  assert.equal(validResult.valid, true, validResult.failures.join('\n'));

  // Provenance mismatch between grcinsight-context.json and grcinsight-findings.json fails.
  writeJson('grcinsight-context.json', { ...grcContext, report_date: '2026-12-04' });
  const mismatchResult = validateArtifacts(repoRoot);
  assert.equal(mismatchResult.valid, false);
  assert.match(mismatchResult.failures.join('\n'), /grcinsight-context\.json provenance must match/);

  // Active mode without grcinsight-findings.json fails.
  writeJson('grcinsight-context.json', grcContext);
  fs.rmSync(path.join(repoRoot, 'grcinsight-findings.json'));
  const missingFindingsResult = validateArtifacts(repoRoot);
  assert.equal(missingFindingsResult.valid, false);
  assert.match(missingFindingsResult.failures.join('\n'), /grcinsight-findings\.json is missing/);

  // Missing grcinsight-context.json fails.
  fs.rmSync(path.join(repoRoot, 'grcinsight-context.json'));
  const missingContextResult = validateArtifacts(repoRoot);
  assert.equal(missingContextResult.valid, false);
  assert.match(missingContextResult.failures.join('\n'), /grcinsight-context\.json is missing/);
});

test('sync enforces redirect: error, cancels oversized streaming GRC responses before EOF, and retains last-known-good snapshot', async (t) => {
  const root = makeTempDir(t, 'sentrydigest-grc-bounded-');
  const outputPath = path.join(root, 'grcinsight-findings.json');
  const contextPath = path.join(root, 'grcinsight-context.json');
  fs.writeFileSync(outputPath, `${JSON.stringify(MANIFEST, null, 2)}\n`);

  const chunkBytes = 64 * 1024;
  const totalChunks = 32; // 2 MiB total without Content-Length
  let pulledChunks = 0;
  let capturedInit = null;

  const result = await syncCurrentGrcFindings({
    outputPath,
    contextPath,
    now: new Date('2026-12-05T14:00:00Z'),
    retries: 0,
    logger: { log() {}, warn() {} },
    fetchImpl: async (_url, init) => {
      capturedInit = init;
      const body = new ReadableStream({
        pull(controller) {
          if (pulledChunks >= totalChunks) {
            controller.close();
            return;
          }
          pulledChunks += 1;
          controller.enqueue(new Uint8Array(chunkBytes));
        },
      }, { highWaterMark: 0 });
      return new Response(body, { status: 200 });
    },
  });

  assert.equal(capturedInit?.redirect, 'error');
  assert.equal(result.changed, false);
  assert.equal(result.retained, true);
  assert.equal(loadGrcSyncContext(contextPath).mode, 'retained');
  assert.deepEqual(JSON.parse(fs.readFileSync(outputPath, 'utf8')), MANIFEST);
  const maxExpectedPulls = Math.ceil((1024 * 1024) / chunkBytes) + 1;
  assert.ok(
    pulledChunks <= maxExpectedPulls,
    `expected streaming backpressure to stop at <= ${maxExpectedPulls} chunks, pulled ${pulledChunks}`,
  );
});

test('sync times out stalled streaming GRC body reads within the configured timeout budget', async (t) => {
  const root = makeTempDir(t, 'sentrydigest-grc-body-timeout-');
  const outputPath = path.join(root, 'grcinsight-findings.json');
  const contextPath = path.join(root, 'grcinsight-context.json');
  let cancelled = false;

  const result = await syncCurrentGrcFindings({
    outputPath,
    contextPath,
    now: new Date('2026-12-05T14:00:00Z'),
    timeoutMs: 40,
    totalTimeoutMs: 40,
    retries: 0,
    logger: { log() {}, warn() {} },
    fetchImpl: async () => new Response(new ReadableStream({
      pull() {
        return new Promise(() => {});
      },
      cancel() {
        cancelled = true;
      },
    }), { status: 200 }),
  });

  assert.equal(result.changed, false);
  assert.equal(result.retained, false);
  assert.equal(loadGrcSyncContext(contextPath).mode, 'unavailable');
  assert.equal(cancelled, true);
});

test('sync retries stalled streaming GRC body reads up to retries when total budget permits', async (t) => {
  const root = makeTempDir(t, 'sentrydigest-grc-body-retry-');
  const outputPath = path.join(root, 'grcinsight-findings.json');
  const contextPath = path.join(root, 'grcinsight-context.json');
  let calls = 0;

  const result = await syncCurrentGrcFindings({
    outputPath,
    contextPath,
    now: new Date('2026-12-05T14:00:00Z'),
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

  assert.equal(calls, 3, 'stalled body read must be treated as retryable transport timeout');
  assert.equal(result.changed, false);
  assert.equal(result.retained, false);
  assert.equal(loadGrcSyncContext(contextPath).mode, 'unavailable');
});
