const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const { loadPage } = require('../scripts/artifact-inspection');
const { writeDigestArchive } = require('../scripts/digest-archive');
const { articleFragment } = require('../scripts/reporting-identity');

const {
  DIGEST_LEGEND_CONTRACT,
  FEED_INFO_CONTRACT,
  formatSourceShortcutStatus,
  HANDOFF_DESTINATION_CONTRACT,
  ISSUE_TRAIL_CONTRACT,
  NEWSLETTER_URL,
  RSS_CHANNEL_CONTRACT,
  SITE_METADATA_CONTRACT,
  SOURCE_COVERAGE_CONTRACT,
} = require('../scripts/generated-artifact-contracts');
const { generateHTML } = require('../scripts/render-news-html');
const { collectSourceHealth, describeSourceHealth } = require('../scripts/source-health');
const {
  buildDigestBundle,
  renderLlmsTxt,
  renderMarkdownTwin,
  renderRobotsTxt,
} = require('../scripts/digest-bundle');
const {
  buildReportingConnections,
  writeReportingConnectionsArtifact,
} = require('../scripts/reporting-connections');
const {
  buildExploitationSignals,
} = require('../scripts/exploitation-signals');
const {
  buildCveDiscoveryLeads,
  CVE_DISCOVERY_LEADS_EPISTEMIC_DISCLOSURE,
} = require('../scripts/cve-discovery-leads');
const { validateArtifacts } = require('../scripts/validate-artifacts');

function writeJson(filePath, value) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(value, null, 2));
}

function writeText(filePath, value) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, value);
}

function renderArchiveTrail() {
  return `<nav class="${ISSUE_TRAIL_CONTRACT.navClass}" aria-label="Digest navigation">
      <span class="issue-trail-current" aria-current="page">Current digest</span>
      <a href="${ISSUE_TRAIL_CONTRACT.feedHref}">RSS feed</a>
      <a href="${ISSUE_TRAIL_CONTRACT.sourceCoverageHref}">Source coverage</a>
      <span class="issue-trail-meta">Updated <time class="issue-trail-updated" datetime="2026-06-17T18:30:00.000Z">18:30 UTC</time></span>
      <span class="issue-trail-meta issue-trail-cadence" data-cadence-hours="${ISSUE_TRAIL_CONTRACT.cadenceHours}" data-cadence-state="scheduled" role="status" aria-live="polite" aria-atomic="true"><span data-cadence-label>${ISSUE_TRAIL_CONTRACT.cadenceText}</span></span>
    </nav>
    <span id="${ISSUE_TRAIL_CONTRACT.sourceCoverageAnchorId}" class="anchor-target" aria-hidden="true"></span>`;
}

function renderGeneratedMetadata(generatedAt = '2026-06-17T18:30:00.000Z') {
  return `<section id="stats" aria-label="Digest statistics">
      Showing 2 of 2 articles from 1 source
    </section>
    <div class="issue-strip">
      <time datetime="${generatedAt}">18:30 UTC</time>
    </div>`;
}

function renderDashboardRssHead() {
  const structuredData = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'SentryDigest',
    url: SITE_METADATA_CONTRACT.publicSiteUrl,
    description: SITE_METADATA_CONTRACT.description,
    author: {
      '@type': 'Person',
      '@id': SITE_METADATA_CONTRACT.authorId,
      name: SITE_METADATA_CONTRACT.authorName,
      url: SITE_METADATA_CONTRACT.authorUrl,
      sameAs: SITE_METADATA_CONTRACT.authorSameAs,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Rico Manifesto',
      url: SITE_METADATA_CONTRACT.authorUrl,
    },
    sameAs: SITE_METADATA_CONTRACT.githubUrl,
  });
  return `<title>${SITE_METADATA_CONTRACT.title}</title>
    <meta name="description" content="${SITE_METADATA_CONTRACT.description}">
    <link rel="canonical" href="${SITE_METADATA_CONTRACT.publicSiteUrl}">
    <meta property="og:type" content="website">
    <meta property="og:title" content="${SITE_METADATA_CONTRACT.title}">
    <meta property="og:description" content="${SITE_METADATA_CONTRACT.description}">
    <meta property="og:url" content="${SITE_METADATA_CONTRACT.publicSiteUrl}">
    <meta property="og:image" content="${SITE_METADATA_CONTRACT.imageUrl}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${SITE_METADATA_CONTRACT.title}">
    <meta name="twitter:description" content="${SITE_METADATA_CONTRACT.description}">
    <meta name="twitter:image" content="${SITE_METADATA_CONTRACT.imageUrl}">
    <script type="application/ld+json">${structuredData}</script>
    <link rel="alternate" type="application/rss+xml" title="${FEED_INFO_CONTRACT.title}" href="./feed.xml" />
    <link rel="alternate" type="text/markdown" href="/index.md" title="Markdown Twin">
    <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM Context Index">
    <link rel="alternate" type="application/json" href="/cve-signals.json" title="Active Exploitation Signals">`;
}

function renderSitemap() {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${SITE_METADATA_CONTRACT.publicSiteUrl}</loc></url>
  <url><loc>${SITE_METADATA_CONTRACT.publicSiteUrl}archive/</loc></url>
</urlset>`;
}

function renderDashboardRssControls() {
  return '<a class="btn" href="./feed.xml" aria-label="Open generated RSS feed">RSS</a>';
}

function renderDashboardRssFooter() {
  return `<footer><a href="${SITE_METADATA_CONTRACT.authorUrl}">${SITE_METADATA_CONTRACT.authorName}</a><a data-rss-link href="./feed.xml" aria-label="Open generated RSS feed">RSS Feed</a><a data-newsletter-link href="${NEWSLETTER_URL}" target="_blank" rel="noopener noreferrer">Security &amp; GRC Notes</a></footer>`;
}

function renderFilterInsights() {
  return '<div id="filterInsights" class="filter-insights" role="status" aria-live="polite" aria-atomic="true" hidden></div>';
}

function renderDigestLegend({
  sourceSignalName = 'General source',
  sourceSignalDetail = 'Monitor for added context',
  handoffCueName = 'SentryInsight: monitor',
  handoffCueDetail = 'Low-signal item worth monitoring',
} = {}) {
  const handoffCues = Object.entries(DIGEST_LEGEND_CONTRACT.handoffCueDetails)
    .map(([name, detail]) => {
      const renderedDetail = name === handoffCueName ? handoffCueDetail : detail;
      return `<a class="handoff-cue-legend-chip" href="${HANDOFF_DESTINATION_CONTRACT.destinations[name]}"><span class="handoff-cue-name">${name}</span><span class="handoff-cue-detail">${renderedDetail}</span></a>`;
    })
    .join('');

  return `<details class="digest-legend" aria-label="Digest legend">
      <summary class="digest-legend-summary">Digest legend: source signals and handoff cues</summary>
      <div class="digest-legend-body">
        <div class="digest-legend-group source-signal-legend" aria-label="Source signal legend">
          <div class="digest-legend-heading">Source signals</div>
          <div class="source-signal-items"><span class="source-signal-chip"><span class="source-signal-name">${sourceSignalName}</span><span class="source-signal-detail">${sourceSignalDetail}</span></span></div>
        </div>
        <div class="digest-legend-group handoff-cue-legend" aria-label="Handoff cue legend">
          <div class="digest-legend-heading">Handoff cues</div>
          <div class="handoff-cue-legend-items">${handoffCues}</div>
        </div>
      </div>
    </details>`;
}

function collectFixtureSourceCounts(newsData, sourceNames = ['Example Security']) {
  const counts = new Map(sourceNames.map((source) => [source, 0]));

  newsData.forEach((item) => {
    if (!item || typeof item !== 'object' || Array.isArray(item) || typeof item.source !== 'string') {
      return;
    }
    counts.set(item.source, (counts.get(item.source) || 0) + 1);
  });

  return [...counts.entries()].map(([source, count]) => ({ source, count }));
}

function renderFixtureSourceControls(newsData, sourceNames) {
  const sourceCounts = collectFixtureSourceCounts(newsData, sourceNames);
  const activeSourceCount = sourceCounts.filter(({ count }) => count > 0).length;
  const quietSourceCount = sourceCounts.filter(({ count }) => count === 0).length;
  const activeSources = sourceCounts
    .filter(({ count }) => count > 0)
    .map(({ source }) => `<option value="${source}">${source}</option>`)
    .join('');
  const sourceButtons = sourceCounts
    .filter(({ count }) => count > 0)
    .map(({ source, count }) => {
      const articleLabel = count === 1 ? 'article' : 'articles';
      const sourceLabel = `Filter to ${source} source, ${count} ${articleLabel}`;
      return `<button class="source-count" type="button" ${SOURCE_COVERAGE_CONTRACT.buttonDataAttribute}="${source}" aria-label="${sourceLabel}" aria-pressed="false">${source} <strong>${count}</strong></button>`;
    })
    .join('');
  const quietSources = sourceCounts
    .filter(({ count }) => count === 0)
    .map(({ source }) => `<span class="source-health-note" data-source-name="${source}" data-last-contributed-at="">${source} quiet · no contribution recorded</span>`)
    .join('');

  return `<select id="sourceFilter" class="select" aria-label="Filter by source">
      <option value="">All sources</option>
      ${activeSources}
    </select>
    <section class="${SOURCE_COVERAGE_CONTRACT.sectionClass}" aria-label="RSS source coverage">
      <div class="source-counts">${sourceButtons}</div>
      <div class="source-health-summary" data-active-sources="${activeSourceCount}" data-quiet-sources="${quietSourceCount}">
        <span><strong>${activeSourceCount}</strong> active ${activeSourceCount === 1 ? 'feed' : 'feeds'}</span>
        <span><strong>${quietSourceCount}</strong> quiet ${quietSourceCount === 1 ? 'feed' : 'feeds'}</span>
      </div>
      <div class="source-quiet-feeds">${quietSources}</div>
      <div class="source-filter-status" data-source-filter-status aria-live="polite">${formatSourceShortcutStatus(SOURCE_COVERAGE_CONTRACT.statusAllSourcesText, newsData.length)}</div>
      <div class="source-coverage-actions">
        <a class="feed-link" href="./feed.xml" aria-label="Open RSS feed with ${newsData.length} latest articles">RSS feed <span class="feed-link-count">${newsData.length} items</span></a>
        ${renderDigestLegend()}
      </div>
    </section>`;
}

function renderFeedItem(item, overrides = {}) {
  const pubDate = overrides.pubDate || new Date(item.date).toUTCString();
  const dcDate = overrides.dcDate || item.date.slice(0, 10);
  return `<item>
        <title>${item.title}</title>
        <link>${item.link}</link>
        <pubDate>${pubDate}</pubDate>
        <dc:date>${dcDate}</dc:date>
      </item>`;
}

function renderFeedXml(newsData, overrides = {}) {
  const title = overrides.title || RSS_CHANNEL_CONTRACT.title;
  const description = overrides.description || RSS_CHANNEL_CONTRACT.description;
  const siteUrl = overrides.siteUrl || RSS_CHANNEL_CONTRACT.publicSiteUrl;
  const feedUrl = overrides.feedUrl || RSS_CHANNEL_CONTRACT.publicFeedUrl;
  const creator = overrides.creator !== undefined ? overrides.creator : RSS_CHANNEL_CONTRACT.creator;
  const creatorXml = creator === null ? '' : `\n        <dc:creator>${creator}</dc:creator>`;

  return `<?xml version="1.0" encoding="UTF-8"?><rss><channel>
        <title>${title}</title>
        <description>${description}</description>
        <link>${siteUrl}</link>
        <atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />${creatorXml}
        ${newsData.map((item) => renderFeedItem(item)).join('\n')}
      </channel></rss>`;
}

function createFixture(overrides = {}) {
  const repoRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'sentrydigest-'));
  const sourceNames = overrides.sourceNames || ['Example Security'];
  const newsData = overrides.newsData || [
    {
      title: 'Newer item',
      link: 'https://example.com/newer',
      date: '2026-06-17T18:00:00.000Z',
      source: 'Example Security',
      summary: 'Newest story',
    },
    {
      title: 'Older item',
      link: 'https://example.com/older',
      date: '2026-06-17T17:00:00.000Z',
      source: 'Example Security',
      summary: 'Older story',
    },
  ];

  const fixtureSources = sourceNames.map((source) => ({
      name: source,
      url: `https://example.com/${source.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.xml`,
      enabled: true,
      lastContributedAt: null,
    }));
  const feedInfoLastUpdated = overrides.feedInfoLastUpdated || '2026-06-17T18:30:00.000Z';
  const sourceHealth = describeSourceHealth(
    collectSourceHealth(newsData, fixtureSources),
    feedInfoLastUpdated,
  );
  fixtureSources.forEach((source) => {
    source.lastContributedAt = sourceHealth.find((health) => health.name === source.name)?.lastContributedAt || null;
  });
  writeJson(path.join(repoRoot, 'config/news-sources.json'), {
    sources: fixtureSources,
    settings: {
      maxNewsItems: 30,
    },
  });
  writeJson(path.join(repoRoot, 'news-data.json'), newsData);
  const insightFindings = overrides.insightFindings || {
      schema_version: 1,
      report_date: '2026-06-17',
      generated_at: '2026-06-17T18:20:00Z',
      report_url: 'https://ricomanifesto.github.io/SentryInsight/',
      finding_count: 1,
      complete_cve_count: 1,
      cve_ids: ['CVE-2026-1234'],
    };
  writeJson(path.join(repoRoot, 'sentryinsight-findings.json'), insightFindings);
  writeJson(
    path.join(repoRoot, 'sentryinsight-context.json'),
    overrides.insightContext || {
      schema_version: 2,
      mode: 'current',
      checked_at: feedInfoLastUpdated,
      report_date: insightFindings.report_date,
      manifest_generated_at: insightFindings.generated_at,
      report_url: insightFindings.report_url,
    },
  );
  if (overrides.grcFindings) {
    writeJson(path.join(repoRoot, 'grcinsight-findings.json'), overrides.grcFindings);
  }
  writeJson(
    path.join(repoRoot, 'grcinsight-context.json'),
    overrides.grcContext || {
      schema_version: 1,
      mode: 'unavailable',
      checked_at: feedInfoLastUpdated,
      report_date: null,
      manifest_generated_at: null,
      report_url: null,
    },
  );
  writeJson(path.join(repoRoot, 'feed-info.json'), {
    schema_version: FEED_INFO_CONTRACT.schemaVersion,
    title: FEED_INFO_CONTRACT.title,
    url: FEED_INFO_CONTRACT.publicFeedUrl,
    itemCount: overrides.feedInfoItemCount ?? newsData.length,
    sources: overrides.feedInfoSources || Array.from(new Set(newsData.map((item) => item?.source).filter(Boolean))),
    sourceHealth,
    lastUpdated: feedInfoLastUpdated,
    ...(overrides.feedInfo || {}),
  });
  writeText(
    path.join(repoRoot, 'feed.xml'),
    overrides.feedXml || renderFeedXml(newsData)
  );
  writeText(
    path.join(repoRoot, 'index.html'),
    overrides.indexHtml ||
      `<html><head>${renderDashboardRssHead()}</head><body>
        <h1>SentryDigest</h1>
        ${renderDashboardRssControls()}
        ${renderGeneratedMetadata()}
        <section class="issue-strip">
          <a class="issue-link" href="./feed.xml" aria-label="Open rolling RSS feed">Rolling RSS feed</a>
          <time datetime="2026-06-17T18:30:00.000Z">18:30 UTC</time>
        </section>
        ${renderArchiveTrail()}
        ${renderFilterInsights()}
        ${renderFixtureSourceControls(newsData, sourceNames)}
        ${newsData.map((item) => {
          const id = articleFragment(item.link);
          return `<article class="news-item" id="${id}"><a href="${item.link}">${item.title}</a><a class="item-permalink" href="#${id}" aria-label="Permalink to this reporting item">Permalink</a></article>`;
        }).join('\n')}
        ${renderDashboardRssFooter()}
      </body></html>`
  );
  writeText(path.join(repoRoot, 'sitemap.xml'), overrides.sitemapXml || renderSitemap());

  const fixtureConfig = {
    sources: fixtureSources,
    settings: {
      maxNewsItems: 30,
    },
  };
  const fixtureFeedInfo = {
    schema_version: FEED_INFO_CONTRACT.schemaVersion,
    title: FEED_INFO_CONTRACT.title,
    url: FEED_INFO_CONTRACT.publicFeedUrl,
    itemCount: overrides.feedInfoItemCount ?? newsData.length,
    sources: overrides.feedInfoSources || Array.from(new Set(newsData.map((item) => item?.source).filter(Boolean))),
    sourceHealth,
    lastUpdated: feedInfoLastUpdated,
    ...(overrides.feedInfo || {}),
  };
  const fixtureInsightContext = overrides.insightContext || {
    schema_version: 2,
    mode: 'current',
    checked_at: feedInfoLastUpdated,
    report_date: insightFindings.report_date,
    manifest_generated_at: insightFindings.generated_at,
    report_url: insightFindings.report_url,
  };
  const fixtureGrcContext = overrides.grcContext || {
    schema_version: 1,
    mode: 'unavailable',
    checked_at: feedInfoLastUpdated,
    report_date: null,
    manifest_generated_at: null,
    report_url: null,
  };

  let builtBundle = null;
  if (overrides.digestBundle !== undefined) {
    if (overrides.digestBundle !== null) {
      writeJson(path.join(repoRoot, 'digest-bundle.json'), overrides.digestBundle);
    }
  } else {
    try {
      builtBundle = buildDigestBundle({
        newsItems: newsData,
        config: fixtureConfig,
        feedInfo: fixtureFeedInfo,
        insightContext: fixtureInsightContext,
        grcSyncContext: fixtureGrcContext,
      });
      writeJson(path.join(repoRoot, 'digest-bundle.json'), builtBundle);
    } catch {
      writeJson(path.join(repoRoot, 'digest-bundle.json'), {
        schema_version: 1,
        issue_date: '2026-06-17',
        issue_url: `${SITE_METADATA_CONTRACT.publicSiteUrl}archive/2026-06-17/`,
        generated_at: feedInfoLastUpdated,
        source_health_summary: {
          configured_sources: fixtureSources.length,
          enabled_sources: fixtureSources.length,
          contributing_sources: 0,
        },
        items: [],
      });
    }
  }

  if (overrides.indexMd !== null) {
    const renderedMd = overrides.indexMd !== undefined
      ? overrides.indexMd
      : builtBundle
        ? renderMarkdownTwin({
            bundle: builtBundle,
            newsItems: newsData,
            feedInfo: fixtureFeedInfo,
            insightContext: fixtureInsightContext,
            grcSyncContext: fixtureGrcContext,
          })
        : `# SentryDigest\n\n- Author: [${SITE_METADATA_CONTRACT.authorName}](${SITE_METADATA_CONTRACT.authorUrl})\n- Source Repository: ${SITE_METADATA_CONTRACT.githubUrl}\n- Last Updated: ${feedInfoLastUpdated}\n\n## Situation & Signal Velocity\n\n## Source Health Summary\n\n## Cross-Report Context\n\n## Briefing Items\n`;
    writeText(path.join(repoRoot, 'index.md'), renderedMd);
  }

  if (overrides.connections30d !== undefined) {
    if (overrides.connections30d !== null) {
      writeJson(path.join(repoRoot, 'connections-30d.json'), overrides.connections30d);
    }
  } else {
    try {
      const builtConnections = buildReportingConnections({
        outputRoot: repoRoot,
        newsItems: Array.isArray(newsData) ? newsData : [],
        generatedAt: feedInfoLastUpdated,
      });
      writeJson(path.join(repoRoot, 'connections-30d.json'), builtConnections);
    } catch {
      writeJson(path.join(repoRoot, 'connections-30d.json'), {
        schema_version: 1,
        contract: 'reporting-connections',
        contract_version: 1,
        issue_date: '2026-06-17',
        generated_at: feedInfoLastUpdated,
        window_days: 30,
        archive_dates_scanned: [],
        prior_items_scanned: 0,
        epistemic_disclosure: 'Connections identify prior coverage within 30 days.',
        connections: [],
      });
    }
  }

  let builtSignalsForLeads = null;
  if (overrides.cveSignals !== undefined) {
    if (overrides.cveSignals !== null) {
      writeJson(path.join(repoRoot, 'cve-signals.json'), overrides.cveSignals);
      builtSignalsForLeads = overrides.cveSignals;
    }
  } else {
    try {
      const builtSignals = buildExploitationSignals({
        outputRoot: repoRoot,
        newsItems: Array.isArray(newsData) ? newsData : [],
        generatedAt: feedInfoLastUpdated,
      });
      writeJson(path.join(repoRoot, 'cve-signals.json'), builtSignals);
      builtSignalsForLeads = builtSignals;
    } catch {
      const fallbackSignals = {
        schema_version: 1,
        contract: 'exploitation-signals',
        contract_version: 1,
        issue_date: '2026-06-17',
        generated_at: feedInfoLastUpdated,
        window_days: 14,
        epistemic_disclosure: 'Signals fuse deterministic public catalogs (CISA KEV, ENISA EUVD, FIRST EPSS) with multi-source reporting velocity across the 14-day digest window. Tiers prioritize defender review and do not assert unverified compromise.',
        telemetry_providers: {
          cisa_kev: { status: 'offline', checked_at: null },
          enisa_euvd: { status: 'offline', checked_at: null },
          first_epss: { status: 'offline', checked_at: null },
        },
        signals: [],
      };
      writeJson(path.join(repoRoot, 'cve-signals.json'), fallbackSignals);
      builtSignalsForLeads = fallbackSignals;
    }
  }

  if (overrides.cveDiscoveryLeads !== undefined) {
    if (overrides.cveDiscoveryLeads !== null) {
      writeJson(path.join(repoRoot, 'cve-discovery-leads.json'), overrides.cveDiscoveryLeads);
    }
  } else {
    try {
      const builtLeads = buildCveDiscoveryLeads({
        outputRoot: repoRoot,
        newsItems: Array.isArray(newsData) ? newsData : [],
        cveSignals: builtSignalsForLeads,
        config,
        generatedAt: feedInfoLastUpdated,
      });
      writeJson(path.join(repoRoot, 'cve-discovery-leads.json'), builtLeads);
    } catch {
      writeJson(path.join(repoRoot, 'cve-discovery-leads.json'), {
        schema_version: 1,
        contract: 'cve-discovery-leads',
        issue_date: '2026-06-17',
        generated_at: feedInfoLastUpdated,
        epistemic_disclosure: CVE_DISCOVERY_LEADS_EPISTEMIC_DISCLOSURE,
        cve_leads: [],
      });
    }
  }

  if (overrides.llmsTxt !== null) {
    writeText(path.join(repoRoot, 'llms.txt'), overrides.llmsTxt ?? renderLlmsTxt());
  }

  if (overrides.robotsTxt !== null) {
    writeText(path.join(repoRoot, 'robots.txt'), overrides.robotsTxt ?? renderRobotsTxt());
  }

  return repoRoot;
}

test('validateArtifacts passes when generated artifacts agree', () => {
  const repoRoot = createFixture();

  const result = validateArtifacts(repoRoot);

  assert.equal(result.valid, true, result.failures.join('\n'));
  assert.deepEqual(result.failures, []);
  assert.equal(result.itemCount, 2);
  assert.equal(result.enabledSourceCount, 1);
});

test('validateArtifacts accepts stable dated digest URLs in the sitemap', () => {
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${SITE_METADATA_CONTRACT.publicSiteUrl}</loc></url>
  <url><loc>${SITE_METADATA_CONTRACT.publicSiteUrl}archive/</loc></url>
  <url><loc>${SITE_METADATA_CONTRACT.publicSiteUrl}archive/2026-08-12/</loc></url>
  <url><loc>${SITE_METADATA_CONTRACT.publicSiteUrl}archive/2026-08-13/</loc></url>
</urlset>`;
  const repoRoot = createFixture({ sitemapXml });

  const result = validateArtifacts(repoRoot);

  assert.equal(result.valid, true, result.failures.join('\n'));
});

test('validateArtifacts rejects rolling or malformed sitemap handoffs', () => {
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${SITE_METADATA_CONTRACT.publicSiteUrl}</loc></url>
  <url><loc>${SITE_METADATA_CONTRACT.publicSiteUrl}archive/</loc></url>
  <url><loc>${SITE_METADATA_CONTRACT.publicSiteUrl}archive/latest/</loc></url>
</urlset>`;
  const repoRoot = createFixture({ sitemapXml });

  const result = validateArtifacts(repoRoot);

  assert.equal(result.valid, false);
  assert.match(result.failures.join('\n'), /unique dated archive URLs/);
});

test('validateArtifacts rejects sitemaps that omit, misplace, or duplicate the archive landing URL', () => {
  const cases = [
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${SITE_METADATA_CONTRACT.publicSiteUrl}</loc></url>
  <url><loc>${SITE_METADATA_CONTRACT.publicSiteUrl}archive/2026-08-12/</loc></url>
</urlset>`,
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${SITE_METADATA_CONTRACT.publicSiteUrl}</loc></url>
  <url><loc>${SITE_METADATA_CONTRACT.publicSiteUrl}archive/2026-08-12/</loc></url>
  <url><loc>${SITE_METADATA_CONTRACT.publicSiteUrl}archive/</loc></url>
</urlset>`,
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${SITE_METADATA_CONTRACT.publicSiteUrl}</loc></url>
  <url><loc>${SITE_METADATA_CONTRACT.publicSiteUrl}archive/</loc></url>
  <url><loc>${SITE_METADATA_CONTRACT.publicSiteUrl}archive/</loc></url>
  <url><loc>${SITE_METADATA_CONTRACT.publicSiteUrl}archive/2026-08-12/</loc></url>
</urlset>`,
  ];

  for (const sitemapXml of cases) {
    const repoRoot = createFixture({ sitemapXml });
    const result = validateArtifacts(repoRoot);
    assert.equal(result.valid, false);
    assert.match(result.failures.join('\n'), /archive index URL/);
  }
});

test('validateArtifacts cross-checks retained archive manifests and rendered fragments', () => {
  const repoRoot = createFixture();
  writeDigestArchive({
    newsItems: [
      {
        title: 'Retained report',
        link: 'https://example.com/retained-report',
        date: '2026-06-17T18:00:00.000Z',
        source: 'Example Security',
        summary: 'Retained evidence.',
      },
    ],
    outputRoot: repoRoot,
    generatedAt: new Date('2026-06-17T18:30:00.000Z'),
    insightContext: JSON.parse(
      fs.readFileSync(path.join(repoRoot, 'sentryinsight-context.json'), 'utf8'),
    ),
  });
  const issueHtmlPath = path.join(repoRoot, 'archive/2026-06-17/index.html');
  fs.writeFileSync(
    issueHtmlPath,
    fs.readFileSync(issueHtmlPath, 'utf8').replace('id="reporting-', 'id="drifted-'),
  );

  const result = validateArtifacts(repoRoot);

  assert.equal(result.valid, false);
  assert.match(result.failures.join('\n'), /missing its rendered stable fragment/);
});

test('validateArtifacts rejects archive context that drifts from its rendered issue', () => {
  const repoRoot = createFixture();
  const insightContext = JSON.parse(
    fs.readFileSync(path.join(repoRoot, 'sentryinsight-context.json'), 'utf8'),
  );
  writeDigestArchive({
    newsItems: [{
      title: 'Retained report',
      link: 'https://example.com/retained-report',
      date: '2026-06-17T18:00:00.000Z',
      source: 'Example Security',
      summary: 'Retained evidence.',
    }],
    outputRoot: repoRoot,
    generatedAt: new Date('2026-06-17T18:30:00.000Z'),
    insightContext,
  });
  const manifestPath = path.join(repoRoot, 'archive/2026-06-17/index.json');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  writeJson(manifestPath, {
    ...manifest,
    insight_context: {
      ...manifest.insight_context,
      report_url: 'https://example.com/report',
    },
  });

  const result = validateArtifacts(repoRoot);

  assert.equal(result.valid, false);
  assert.match(result.failures.join('\n'), /archive\/2026-06-17\/index\.json insight context is invalid/);
});

test('validateArtifacts rejects valid archive context that drifts from the current sidecar', () => {
  const repoRoot = createFixture();
  const insightContext = JSON.parse(
    fs.readFileSync(path.join(repoRoot, 'sentryinsight-context.json'), 'utf8'),
  );
  writeDigestArchive({
    newsItems: [{
      title: 'Retained report',
      link: 'https://example.com/retained-report',
      date: '2026-06-17T18:00:00.000Z',
      source: 'Example Security',
      summary: 'Retained evidence.',
    }],
    outputRoot: repoRoot,
    generatedAt: new Date('2026-06-17T18:30:00.000Z'),
    insightContext,
  });
  const manifestPath = path.join(repoRoot, 'archive/2026-06-17/index.json');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  writeJson(manifestPath, {
    ...manifest,
    insight_context: {
      ...manifest.insight_context,
      checked_at: '2026-06-17T18:29:59.000Z',
    },
  });

  const result = validateArtifacts(repoRoot);

  assert.equal(result.valid, false);
  assert.match(result.failures.join('\n'), /context must match sentryinsight-context\.json/);
});

test('validateArtifacts rejects a missing project sitemap', () => {
  const repoRoot = createFixture();
  fs.unlinkSync(path.join(repoRoot, 'sitemap.xml'));

  const result = validateArtifacts(repoRoot);

  assert.equal(result.valid, false);
  assert.match(result.failures.join('\n'), /sitemap\.xml is missing/);
});

test('validateArtifacts rejects missing, invalid UTF-8, incomplete, or wildcard-disallowing robots.txt', () => {
  const missingRoot = createFixture();
  fs.unlinkSync(path.join(missingRoot, 'robots.txt'));
  const missingResult = validateArtifacts(missingRoot);
  assert.equal(missingResult.valid, false);
  assert.match(missingResult.failures.join('\n'), /robots\.txt is missing/);

  const invalidUtf8Root = createFixture();
  fs.writeFileSync(path.join(invalidUtf8Root, 'robots.txt'), Buffer.from([0xff, 0xfe, 0xfd]));
  const invalidUtf8Result = validateArtifacts(invalidUtf8Root);
  assert.equal(invalidUtf8Result.valid, false);
  assert.match(invalidUtf8Result.failures.join('\n'), /robots\.txt must be valid UTF-8/);

  const emptyRoot = createFixture({ robotsTxt: '   \n' });
  const emptyResult = validateArtifacts(emptyRoot);
  assert.equal(emptyResult.valid, false);
  assert.match(emptyResult.failures.join('\n'), /robots\.txt must not be empty/);

  const disallowRoot = createFixture({
    robotsTxt: `User-agent: *\nAllow: /\nDisallow: /\n\nSitemap: ${SITE_METADATA_CONTRACT.publicSiteUrl}sitemap.xml\n`,
  });
  const disallowResult = validateArtifacts(disallowRoot);
  assert.equal(disallowResult.valid, false);
  assert.match(disallowResult.failures.join('\n'), /must not contain a wildcard Disallow: \//);

  const groupedDisallowRoot = createFixture({
    robotsTxt: `User-agent: *\nUser-agent: ExampleBot\nDisallow: /*\n\nSitemap: ${SITE_METADATA_CONTRACT.publicSiteUrl}sitemap.xml\n`,
  });
  const groupedDisallowResult = validateArtifacts(groupedDisallowRoot);
  assert.equal(groupedDisallowResult.valid, false);
  assert.match(groupedDisallowResult.failures.join('\n'), /must not contain a wildcard Disallow: \//);

  const missingDirectivesRoot = createFixture({
    robotsTxt: 'User-agent: ExampleBot\nAllow: /\n',
  });
  const missingDirectivesResult = validateArtifacts(missingDirectivesRoot);
  assert.equal(missingDirectivesResult.valid, false);
  assert.match(missingDirectivesResult.failures.join('\n'), /must include User-agent: \*/);
  assert.match(missingDirectivesResult.failures.join('\n'), /must include Allow: \//);
  assert.match(
    missingDirectivesResult.failures.join('\n'),
    new RegExp(`must include Sitemap: ${SITE_METADATA_CONTRACT.publicSiteUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}sitemap\\.xml`),
  );
});

test('validateArtifacts rejects JSON-LD missing canonical author @id or drifted author sameAs', () => {
  const sampleItems = [
    {
      title: 'Newer item',
      link: 'https://example.com/newer',
      date: '2026-06-17T18:00:00.000Z',
      source: 'Example Security',
      summary: 'Newest story',
    },
    {
      title: 'Older item',
      link: 'https://example.com/older',
      date: '2026-06-17T17:00:00.000Z',
      source: 'Example Security',
      summary: 'Older story',
    },
  ];
  const baseHtml = generateHTML(sampleItems, {
    generatedAt: new Date('2026-06-17T18:30:00.000Z'),
    sourceNames: ['Example Security'],
  });

  const missingIdHtml = baseHtml.replace(`"@id":"${SITE_METADATA_CONTRACT.authorId}",`, '');
  const missingIdResult = validateArtifacts(createFixture({ indexHtml: missingIdHtml }));
  assert.equal(missingIdResult.valid, false);
  assert.match(missingIdResult.failures.join('\n'), /index\.html JSON-LD must match the public SentryDigest identity contract/);

  const driftedSameAsHtml = baseHtml.replace('https://x.com/ricomanifesto', 'https://example.invalid/ricomanifesto');
  const driftedSameAsResult = validateArtifacts(createFixture({ indexHtml: driftedSameAsHtml }));
  assert.equal(driftedSameAsResult.valid, false);
  assert.match(driftedSameAsResult.failures.join('\n'), /index\.html JSON-LD must match the public SentryDigest identity contract/);
});

test('validateArtifacts rejects missing canonical site metadata', () => {
  const generatedHtml = generateHTML([
    {
      title: 'Newer item',
      link: 'https://example.com/newer',
      date: '2026-06-17T18:00:00.000Z',
      source: 'Example Security',
      summary: 'Newest story',
    },
    {
      title: 'Older item',
      link: 'https://example.com/older',
      date: '2026-06-17T17:00:00.000Z',
      source: 'Example Security',
      summary: 'Older story',
    },
  ], {
    generatedAt: new Date('2026-06-17T18:30:00.000Z'),
    sourceNames: ['Example Security'],
  }).replace(`<link rel="canonical" href="${SITE_METADATA_CONTRACT.publicSiteUrl}">`, '');
  const repoRoot = createFixture({ indexHtml: generatedHtml });

  const result = validateArtifacts(repoRoot);

  assert.equal(result.valid, false);
  assert.match(result.failures.join('\n'), /index\.html canonical URL/);
});

test('validateArtifacts reports every changed downstream artifact mismatch', () => {
  const repoRoot = createFixture({
    feedInfoItemCount: 1,
    feedXml: `<?xml version="1.0" encoding="UTF-8"?><rss><channel>
      <atom:link href="https://ricomanifesto.github.io/SentryDigest/feed.xml" />
      <item><title>Only one item</title></item>
    </channel></rss>`,
    indexHtml: `<html><body>
      <h1>SentryDigest</h1>
      <a href="./feed.xml">RSS</a>
      <article class="news-item">Only one item</article>
    </body></html>`,
  });

  const result = validateArtifacts(repoRoot);

  assert.equal(result.valid, false);
  assert.match(
    result.failures.join('\n'),
    /feed-info\.json itemCount 1 does not match news-data\.json length 2/
  );
  assert.match(result.failures.join('\n'), /feed\.xml has 1 items, expected 2/);
  assert.match(result.failures.join('\n'), /index\.html renders 1 article cards, expected 2/);
});

test('validateArtifacts rejects malformed feed-info identity fields', () => {
  const repoRoot = createFixture({
    feedInfo: {
      title: 'Alternate RSS Feed',
      url: 'https://example.com/feed.xml',
    },
  });

  const result = validateArtifacts(repoRoot);

  assert.equal(result.valid, false);
  assert.match(result.failures.join('\n'), /feed-info\.json title must match the feed info contract/);
  assert.match(result.failures.join('\n'), /feed-info\.json url must match the public SentryDigest feed URL/);
});

test('validateArtifacts rejects missing, non-integer, and unsupported feed-info schema_version values', () => {
  for (const [label, schemaVersion] of [
    ['missing', undefined],
    ['string', '1'],
    ['boolean', true],
    ['float', 1.5],
    ['unsupported integer', 2],
  ]) {
    const repoRoot = createFixture({
      feedInfo: {
        schema_version: schemaVersion,
      },
    });

    const result = validateArtifacts(repoRoot);

    assert.equal(result.valid, false, label);
    assert.match(result.failures.join('\n'), /feed-info\.json schema_version must be 1/, label);
  }
});

test('validateArtifacts rejects malformed RSS channel identity fields', () => {
  const newsData = [
    {
      title: 'Newer item',
      link: 'https://example.com/newer',
      date: '2026-06-17T18:00:00.000Z',
      source: 'Example Security',
      summary: 'Newest story',
    },
    {
      title: 'Older item',
      link: 'https://example.com/older',
      date: '2026-06-17T17:00:00.000Z',
      source: 'Example Security',
      summary: 'Older story',
    },
  ];
  const repoRoot = createFixture({
    newsData,
    feedXml: renderFeedXml(newsData, {
      title: 'Alternate Security Feed',
      description: 'Alternate feed description',
      siteUrl: 'https://example.com/',
      feedUrl: 'https://example.com/feed.xml',
      creator: 'Alternate Curator',
    }),
  });

  const result = validateArtifacts(repoRoot);

  assert.equal(result.valid, false);
  assert.match(result.failures.join('\n'), /feed\.xml channel title must match the RSS channel contract/);
  assert.match(result.failures.join('\n'), /feed\.xml channel description must match the RSS channel contract/);
  assert.match(result.failures.join('\n'), /feed\.xml channel link must match the public SentryDigest site URL/);
  assert.match(result.failures.join('\n'), /feed\.xml atom self link must match the public SentryDigest feed URL/);
  assert.match(result.failures.join('\n'), /feed\.xml channel dc:creator must match the RSS channel contract/);
});

test('validateArtifacts rejects missing channel dc:creator even when items declare dc:creator', () => {
  const newsData = [
    {
      title: 'Newer item',
      link: 'https://example.com/newer',
      date: '2026-06-17T18:00:00.000Z',
      source: 'Example Security',
      summary: 'Newest story',
    },
  ];
  const feedXmlWithoutChannelCreator = renderFeedXml(newsData, { creator: null }).replace(
    '</dc:date>',
    `</dc:date>\n        <dc:creator>${RSS_CHANNEL_CONTRACT.creator}</dc:creator>`,
  );
  const repoRoot = createFixture({
    newsData,
    feedXml: feedXmlWithoutChannelCreator,
  });

  const result = validateArtifacts(repoRoot);

  assert.equal(result.valid, false);
  assert.match(result.failures.join('\n'), /feed\.xml channel dc:creator must match the RSS channel contract/);
});

test('validateArtifacts rejects feed-info and RSS atom self link drift', () => {
  const newsData = [
    {
      title: 'Newer item',
      link: 'https://example.com/newer',
      date: '2026-06-17T18:00:00.000Z',
      source: 'Example Security',
      summary: 'Newest story',
    },
    {
      title: 'Older item',
      link: 'https://example.com/older',
      date: '2026-06-17T17:00:00.000Z',
      source: 'Example Security',
      summary: 'Older story',
    },
  ];
  const repoRoot = createFixture({
    newsData,
    feedInfo: {
      url: 'https://example.com/feed-info.xml',
    },
    feedXml: renderFeedXml(newsData, {
      feedUrl: 'https://example.com/feed.xml',
    }),
  });

  const result = validateArtifacts(repoRoot);

  assert.equal(result.valid, false);
  assert.match(
    result.failures.join('\n'),
    /feed-info\.json url must match the public SentryDigest feed URL/
  );
  assert.match(
    result.failures.join('\n'),
    /feed\.xml atom self link must match the public SentryDigest feed URL/
  );
  assert.match(
    result.failures.join('\n'),
    /feed-info\.json url must match feed\.xml atom self link/
  );
});

test('validateArtifacts rejects feed links that drift from news-data', () => {
  const repoRoot = createFixture({
    feedXml: `<?xml version="1.0" encoding="UTF-8"?><rss><channel>
      <atom:link href="https://ricomanifesto.github.io/SentryDigest/feed.xml" />
      ${renderFeedItem({
        title: 'Newer item',
        link: 'https://example.com/wrong-newer',
        date: '2026-06-17T18:00:00.000Z',
      })}
      ${renderFeedItem({
        title: 'Older item',
        link: 'https://example.com/older',
        date: '2026-06-17T17:00:00.000Z',
      })}
    </channel></rss>`,
  });

  const result = validateArtifacts(repoRoot);

  assert.equal(result.valid, false);
  assert.match(
    result.failures.join('\n'),
    /feed\.xml item 1 link https:\/\/example\.com\/wrong-newer does not match news-data\.json link https:\/\/example\.com\/newer/
  );
});

test('validateArtifacts rejects feed item date drift from news-data', () => {
  const repoRoot = createFixture({
    feedXml: `<?xml version="1.0" encoding="UTF-8"?><rss><channel>
      <atom:link href="https://ricomanifesto.github.io/SentryDigest/feed.xml" />
      ${renderFeedItem({
        title: 'Newer item',
        link: 'https://example.com/newer',
        date: '2026-06-17T18:00:00.000Z',
      }, {
        pubDate: 'Wed, 17 Jun 2026 16:00:00 GMT',
        dcDate: '2026-06-17',
      })}
      ${renderFeedItem({
        title: 'Older item',
        link: 'https://example.com/older',
        date: '2026-06-17T17:00:00.000Z',
      })}
    </channel></rss>`,
  });

  const result = validateArtifacts(repoRoot);

  assert.equal(result.valid, false);
  assert.match(
    result.failures.join('\n'),
    /feed\.xml item 1 pubDate Wed, 17 Jun 2026 16:00:00 GMT does not match news-data\.json date 2026-06-17T18:00:00.000Z/
  );
});

test('validateArtifacts rejects feed item dc date drift from news-data', () => {
  const repoRoot = createFixture({
    feedXml: `<?xml version="1.0" encoding="UTF-8"?><rss><channel>
      <atom:link href="https://ricomanifesto.github.io/SentryDigest/feed.xml" />
      ${renderFeedItem({
        title: 'Newer item',
        link: 'https://example.com/newer',
        date: '2026-06-17T18:00:00.000Z',
      }, {
        dcDate: '2026-06-16',
      })}
      ${renderFeedItem({
        title: 'Older item',
        link: 'https://example.com/older',
        date: '2026-06-17T17:00:00.000Z',
      })}
    </channel></rss>`,
  });

  const result = validateArtifacts(repoRoot);

  assert.equal(result.valid, false);
  assert.match(
    result.failures.join('\n'),
    /feed\.xml item 1 dc:date 2026-06-16 does not match news-data\.json date 2026-06-17/
  );
});

test('validateArtifacts accepts RSS pubDate second precision', () => {
  const newsData = [
    {
      title: 'Millisecond item',
      link: 'https://example.com/millisecond',
      date: '2026-06-17T18:00:00.123Z',
      source: 'Example Security',
      summary: 'Story with millisecond precision.',
    },
  ];
  const repoRoot = createFixture({
    newsData,
    feedXml: renderFeedXml(newsData),
    indexHtml: `<html><head>${renderDashboardRssHead()}</head><body>
      <h1>SentryDigest</h1>
      ${renderDashboardRssControls()}
      ${renderGeneratedMetadata()}
      <section class="issue-strip">
        <a class="issue-link" href="./feed.xml" aria-label="Open rolling RSS feed">Rolling RSS feed</a>
        <time datetime="2026-06-17T18:30:00.000Z">18:30 UTC</time>
      </section>
      ${renderArchiveTrail()}
      ${renderFilterInsights()}
      ${renderFixtureSourceControls([
        {
          source: 'Example Security',
        },
      ], ['Example Security'])}
      <article class="news-item" id="${articleFragment(newsData[0].link)}"><a href="https://example.com/millisecond">Millisecond item</a><a class="item-permalink" href="#${articleFragment(newsData[0].link)}" aria-label="Permalink to this reporting item">Permalink</a></article>
      ${renderDashboardRssFooter()}
    </body></html>`,
  });

  const result = validateArtifacts(repoRoot);

  assert.equal(result.valid, true, result.failures.join('\n'));
  assert.deepEqual(result.failures, []);
});

test('validateArtifacts rejects generated HTML article links that drift from news-data', () => {
  const repoRoot = createFixture({
    indexHtml: `<html><body>
      <h1>SentryDigest</h1>
      <a href="./feed.xml">RSS</a>
      <article class="news-item"><a href="https://example.com/wrong-newer">Newer item</a></article>
      <article class="news-item"><a href="https://example.com/older">Older item</a></article>
    </body></html>`,
  });

  const result = validateArtifacts(repoRoot);

  assert.equal(result.valid, false);
  assert.match(
    result.failures.join('\n'),
    /index\.html article item 1 href https:\/\/example\.com\/wrong-newer does not match news-data\.json link https:\/\/example\.com\/newer/
  );
});

test('validateArtifacts rejects generated dashboard RSS link drift', () => {
  const repoRoot = createFixture({
    indexHtml: `<html><head>
      <link rel="alternate" type="application/rss+xml" title="Cybersecurity News RSS Feed" href="./feed.xml" />
    </head><body>
      <h1>SentryDigest</h1>
      <a class="btn" href="./feed.xml">RSS</a>
      ${renderGeneratedMetadata()}
      ${renderArchiveTrail()}
      ${renderFixtureSourceControls([
        {
          title: 'Newer item',
          link: 'https://example.com/newer',
          date: '2026-06-17T18:00:00.000Z',
          source: 'Example Security',
          summary: 'Newest story',
        },
      ], ['Example Security'])}
      <section class="${SOURCE_COVERAGE_CONTRACT.sectionClass}" aria-label="RSS source coverage">
        <a class="feed-link" href="./wrong-feed.xml">RSS feed <span class="feed-link-count">1 item</span></a>
      </section>
      <article class="news-item"><a href="https://example.com/newer">Newer item</a></article>
    </body></html>`,
    newsData: [
      {
        title: 'Newer item',
        link: 'https://example.com/newer',
        date: '2026-06-17T18:00:00.000Z',
        source: 'Example Security',
        summary: 'Newest story',
      },
    ],
  });

  const result = validateArtifacts(repoRoot);

  assert.equal(result.valid, false);
  assert.match(
    result.failures.join('\n'),
    /index\.html RSS link \.source-coverage a\.feed-link href \.\/wrong-feed\.xml must match the dashboard RSS link contract/
  );
});

test('validateArtifacts rejects generated dashboard RSS link label drift', () => {
  const repoRoot = createFixture({
    indexHtml: `<html><head>
      <link rel="alternate" type="application/rss+xml" title="Cybersecurity News RSS Feed" href="./feed.xml" />
    </head><body>
      <h1>SentryDigest</h1>
      <a class="btn" href="./feed.xml" aria-label="Open stale feed">RSS</a>
      ${renderGeneratedMetadata()}
      <section class="issue-strip">
        <a class="issue-link" href="./feed.xml" aria-label="Open stale archive">RSS archive</a>
        <time datetime="2026-06-17T18:30:00.000Z">18:30 UTC</time>
      </section>
      ${renderArchiveTrail()}
      ${renderFilterInsights()}
      ${renderFixtureSourceControls([
        {
          source: 'Example Security',
        },
        {
          source: 'Example Security',
        },
      ], ['Example Security'])}
      <article class="news-item"><a href="https://example.com/newer">Newer item</a></article>
      <article class="news-item"><a href="https://example.com/older">Older item</a></article>
      <footer><a data-rss-link href="./feed.xml" aria-label="Open stale footer feed">RSS Feed</a></footer>
    </body></html>`,
  });

  const result = validateArtifacts(repoRoot);

  assert.equal(result.valid, false);
  assert.match(
    result.failures.join('\n'),
    /index\.html RSS link a\.btn label Open stale feed must match Open generated RSS feed/
  );
  assert.match(
    result.failures.join('\n'),
    /index\.html RSS link \.issue-strip a\.issue-link label Open stale archive must match Open rolling RSS feed/
  );
  assert.match(
    result.failures.join('\n'),
    /index\.html RSS link footer a\[data-rss-link\] label Open stale footer feed must match Open generated RSS feed/
  );
});

test('validateArtifacts rejects generated digest legend detail drift', () => {
  const newsData = [
    {
      title: 'Security news roundup',
      link: 'https://www.bleepingcomputer.com/news/security/example/',
      date: '2026-06-17T18:00:00.000Z',
      source: 'Bleeping Computer',
      summary: 'Industry reporting on security activity.',
    },
  ];
  const repoRoot = createFixture({
    newsData,
    sourceNames: ['Bleeping Computer'],
    indexHtml: `<html><head>${renderDashboardRssHead()}</head><body>
      <h1>SentryDigest</h1>
      ${renderDashboardRssControls()}
      ${renderGeneratedMetadata()}
      <section class="issue-strip">
        <a class="issue-link" href="./feed.xml" aria-label="Open rolling RSS feed">Rolling RSS feed</a>
        <time datetime="2026-06-17T18:30:00.000Z">18:30 UTC</time>
      </section>
      ${renderArchiveTrail()}
      ${renderFilterInsights()}
      ${renderFixtureSourceControls(newsData, ['Bleeping Computer']).replace(
        renderDigestLegend(),
        renderDigestLegend({
          sourceSignalName: 'Industry media',
          sourceSignalDetail: 'Stale source detail',
          handoffCueName: 'SentryInsight: monitor',
          handoffCueDetail: 'Stale handoff detail',
        })
      )}
      <article class="news-item"><a href="https://www.bleepingcomputer.com/news/security/example/">Security news roundup</a></article>
      ${renderDashboardRssFooter()}
    </body></html>`,
  });

  const result = validateArtifacts(repoRoot);

  assert.equal(result.valid, false);
  assert.match(
    result.failures.join('\n'),
    /index\.html source signal legend detail for Industry media Stale source detail does not match expected Security news reporting/
  );
  assert.match(
    result.failures.join('\n'),
    /index\.html handoff cue legend detail for SentryInsight: monitor Stale handoff detail does not match expected Low-signal item worth monitoring/
  );
});

test('validateArtifacts rejects generated operator lane drift', () => {
  const newsData = [
    {
      title: 'Ransomware crew steals credentials from exchange',
      link: 'https://example.com/incident',
      date: '2026-06-17T18:00:00.000Z',
      source: 'Example Security',
      summary: 'Incident response teams are investigating stolen credentials.',
    },
    {
      title: 'Cisco VPN vulnerability patched by vendor',
      link: 'https://example.com/vuln',
      date: '2026-06-17T17:00:00.000Z',
      source: 'Example Security',
      summary: 'CVE-2026-1234 affects exposed appliances.',
    },
  ];
  const generatedHtml = generateHTML(newsData, {
    generatedAt: new Date('2026-06-17T18:30:00.000Z'),
    sourceNames: ['Example Security'],
  });
  const staleHtml = generatedHtml
    .replace(
      '<span class="operator-lane-count" data-lane-count><strong>1</strong> item</span>\n        <a href="https://example.com/incident" class="operator-lane-link" data-lane-link>Ransomware crew steals credentials from exchange</a>',
      '<span class="operator-lane-count" data-lane-count><strong>0</strong> items</span>\n        <a href="https://example.com/stale" class="operator-lane-link" data-lane-link>Stale incident lane</a>'
    );

  const repoRoot = createFixture({
    indexHtml: staleHtml,
    newsData,
    sourceNames: ['Example Security'],
  });

  const result = validateArtifacts(repoRoot);

  assert.equal(result.valid, false);
  assert.match(
    result.failures.join('\n'),
    /index\.html operator lane Incident watch count 0 does not match expected 1/
  );
  assert.match(
    result.failures.join('\n'),
    /index\.html operator lane Incident watch latest link https:\/\/example\.com\/stale does not match expected https:\/\/example\.com\/incident/
  );
  assert.match(
    result.failures.join('\n'),
    /index\.html operator lane Incident watch latest title Stale incident lane does not match expected Ransomware crew steals credentials from exchange/
  );
});

test('validateArtifacts rejects missing generated dashboard RSS link affordances', () => {
  const repoRoot = createFixture({
    indexHtml: `<html><body>
      <h1>SentryDigest</h1>
      <a href="./feed.xml">RSS</a>
      ${renderGeneratedMetadata()}
      ${renderArchiveTrail()}
      ${renderFixtureSourceControls([
        {
          title: 'Newer item',
          link: 'https://example.com/newer',
          date: '2026-06-17T18:00:00.000Z',
          source: 'Example Security',
          summary: 'Newest story',
        },
      ], ['Example Security'])}
      <article class="news-item"><a href="https://example.com/newer">Newer item</a></article>
    </body></html>`,
    newsData: [
      {
        title: 'Newer item',
        link: 'https://example.com/newer',
        date: '2026-06-17T18:00:00.000Z',
        source: 'Example Security',
        summary: 'Newest story',
      },
    ],
  });

  const result = validateArtifacts(repoRoot);

  assert.equal(result.valid, false);
  assert.match(
    result.failures.join('\n'),
    /index\.html must render RSS link link\[rel="alternate"\]\[type="application\/rss\+xml"\] for the dashboard RSS link contract/
  );
  assert.match(
    result.failures.join('\n'),
    /index\.html must render RSS link \.issue-strip a\.issue-link for the dashboard RSS link contract/
  );
  assert.match(
    result.failures.join('\n'),
    /index\.html must render RSS link footer a\[data-rss-link\] for the dashboard RSS link contract/
  );
});

test('validateArtifacts rejects cadence metadata that cannot age in the browser', () => {
  const repoRoot = createFixture();
  const indexPath = path.join(repoRoot, 'index.html');
  fs.writeFileSync(
    indexPath,
    fs.readFileSync(indexPath, 'utf8').replace(` data-cadence-hours="${ISSUE_TRAIL_CONTRACT.cadenceHours}"`, ''),
  );

  const result = validateArtifacts(repoRoot);

  assert.equal(result.valid, false);
  assert.match(result.failures.join('\n'), /index\.html must render the digest archive trail contract/);
});

test('validateArtifacts rejects generated source coverage count drift', () => {
  const repoRoot = createFixture({
    indexHtml: `<html><head>${renderDashboardRssHead()}</head><body>
      <h1>SentryDigest</h1>
      ${renderDashboardRssControls()}
      ${renderGeneratedMetadata()}
      <section class="issue-strip">
        <a class="issue-link" href="./feed.xml" aria-label="Open rolling RSS feed">Rolling RSS feed</a>
        <time datetime="2026-06-17T18:30:00.000Z">18:30 UTC</time>
      </section>
      ${renderArchiveTrail()}
      <select id="sourceFilter" class="select" aria-label="Filter by source">
        <option value="">All sources</option>
        <option value="Example Security">Example Security</option>
      </select>
      <section class="${SOURCE_COVERAGE_CONTRACT.sectionClass}" aria-label="RSS source coverage">
        <div class="source-counts">
          <button class="source-count" type="button" ${SOURCE_COVERAGE_CONTRACT.buttonDataAttribute}="Example Security" aria-pressed="false">Example Security <strong>1</strong></button>
        </div>
        <div class="source-health-summary" data-active-sources="1" data-quiet-sources="0">
          <span><strong>1</strong> active feed</span>
          <span><strong>0</strong> quiet feeds</span>
        </div>
        <div class="source-coverage-actions">
          <a class="feed-link" href="./feed.xml" aria-label="Open RSS feed with 2 latest articles">RSS feed <span class="feed-link-count">2 items</span></a>
        </div>
      </section>
      <article class="news-item"><a href="https://example.com/newer">Newer item</a></article>
      <article class="news-item"><a href="https://example.com/older">Older item</a></article>
      ${renderDashboardRssFooter()}
    </body></html>`,
  });

  const result = validateArtifacts(repoRoot);

  assert.equal(result.valid, false);
  assert.match(result.failures.join('\n'), /index\.html source coverage count for Example Security 1 does not match news-data\.json count 2/);
});

test('validateArtifacts rejects generated source health count drift', () => {
  const repoRoot = createFixture({
    indexHtml: `<html><head>${renderDashboardRssHead()}</head><body>
      <h1>SentryDigest</h1>
      ${renderDashboardRssControls()}
      ${renderGeneratedMetadata()}
      <section class="issue-strip">
        <a class="issue-link" href="./feed.xml" aria-label="Open rolling RSS feed">Rolling RSS feed</a>
        <time datetime="2026-06-17T18:30:00.000Z">18:30 UTC</time>
      </section>
      ${renderArchiveTrail()}
      <select id="sourceFilter" class="select" aria-label="Filter by source">
        <option value="">All sources</option>
        <option value="Example Security">Example Security</option>
      </select>
      <section class="${SOURCE_COVERAGE_CONTRACT.sectionClass}" aria-label="RSS source coverage">
        <div class="source-counts">
          <button class="source-count" type="button" ${SOURCE_COVERAGE_CONTRACT.buttonDataAttribute}="Example Security" aria-pressed="false">Example Security <strong>2</strong></button>
        </div>
        <div class="source-health-summary" data-active-sources="0" data-quiet-sources="1">
          <span><strong>0</strong> active feeds</span>
          <span><strong>1</strong> quiet feed</span>
        </div>
        <div class="source-coverage-actions">
          <a class="feed-link" href="./feed.xml" aria-label="Open RSS feed with 2 latest articles">RSS feed <span class="feed-link-count">2 items</span></a>
        </div>
      </section>
      <article class="news-item"><a href="https://example.com/newer">Newer item</a></article>
      <article class="news-item"><a href="https://example.com/older">Older item</a></article>
      ${renderDashboardRssFooter()}
    </body></html>`,
  });

  const result = validateArtifacts(repoRoot);

  assert.equal(result.valid, false);
  assert.match(result.failures.join('\n'), /index\.html source health active count 0 does not match expected 1/);
  assert.match(result.failures.join('\n'), /index\.html source health quiet count 1 does not match expected 0/);
});

test('validateArtifacts rejects visible contributing source count drift', () => {
  const repoRoot = createFixture({
    indexHtml: `<html><head>${renderDashboardRssHead()}</head><body>
      <h1>SentryDigest</h1>
      ${renderDashboardRssControls()}
      ${renderGeneratedMetadata()}
      <section class="issue-strip">
        <a class="issue-link" href="./feed.xml" aria-label="Open rolling RSS feed">Rolling RSS feed</a>
        <time datetime="2026-06-17T18:30:00.000Z">18:30 UTC</time>
      </section>
      ${renderArchiveTrail()}
      <select id="sourceFilter" class="select" aria-label="Filter by source">
        <option value="">All sources</option>
        <option value="Example Security">Example Security</option>
      </select>
      <section class="${SOURCE_COVERAGE_CONTRACT.sectionClass}" aria-label="RSS source coverage">
        <div class="source-counts">
          <button class="source-count" type="button" ${SOURCE_COVERAGE_CONTRACT.buttonDataAttribute}="Example Security" aria-pressed="false">Example Security <strong>2</strong></button>
        </div>
        <div class="source-health-summary" data-active-sources="1" data-quiet-sources="0">
          <span><strong>99</strong> active feeds</span>
          <span><strong>42</strong> quiet feeds</span>
        </div>
        <div class="source-coverage-actions">
          <a class="feed-link" href="./feed.xml" aria-label="Open RSS feed with 2 latest articles">RSS feed <span class="feed-link-count">2 items</span></a>
        </div>
      </section>
      <article class="news-item"><a href="https://example.com/newer">Newer item</a></article>
      <article class="news-item"><a href="https://example.com/older">Older item</a></article>
      ${renderDashboardRssFooter()}
    </body></html>`,
  });

  const result = validateArtifacts(repoRoot);

  assert.equal(result.valid, false);
  assert.match(result.failures.join('\n'), /index\.html source health visible active count 99 does not match expected 1/);
});

test('validateArtifacts rejects non-contributing sources exposed as selectable filters', () => {
  const newsData = [
    {
      title: 'Only active item',
      link: 'https://example.com/active',
      date: '2026-06-17T18:00:00.000Z',
      source: 'Example Security',
      summary: 'Active story',
    },
  ];
  const repoRoot = createFixture({
    newsData,
    indexHtml: `<html><head>${renderDashboardRssHead()}</head><body>
      <h1>SentryDigest</h1>
      ${renderDashboardRssControls()}
      ${renderGeneratedMetadata()}
      <section class="issue-strip">
        <a class="issue-link" href="./feed.xml" aria-label="Open rolling RSS feed">Rolling RSS feed</a>
        <time datetime="2026-06-17T18:30:00.000Z">18:30 UTC</time>
      </section>
      ${renderArchiveTrail()}
      <select id="sourceFilter" class="select" aria-label="Filter by source">
        <option value="">All sources</option>
        <option value="Example Security">Example Security</option>
        <option value="Quiet Feed">Quiet Feed</option>
      </select>
      <section class="${SOURCE_COVERAGE_CONTRACT.sectionClass}" aria-label="RSS source coverage">
        <div class="source-counts">
          <button class="source-count" type="button" ${SOURCE_COVERAGE_CONTRACT.buttonDataAttribute}="Example Security" aria-pressed="false">Example Security <strong>1</strong></button>
          <button class="source-count source-count-empty" type="button" ${SOURCE_COVERAGE_CONTRACT.buttonDataAttribute}="Quiet Feed" aria-pressed="false" aria-disabled="true" disabled>Quiet Feed <strong>0</strong></button>
        </div>
        <div class="source-health-summary" data-active-sources="1" data-quiet-sources="1">
          <span><strong>1</strong> active feed</span>
          <span><strong>1</strong> quiet feed</span>
          <span class="source-health-note">wrong label</span>
        </div>
        <div class="source-coverage-actions">
          <a class="feed-link" href="./feed.xml" aria-label="Open RSS feed with 1 latest article">RSS feed <span class="feed-link-count">1 item</span></a>
        </div>
      </section>
      <article class="news-item"><a href="https://example.com/active">Only active item</a></article>
      ${renderDashboardRssFooter()}
    </body></html>`,
    sourceNames: ['Example Security', 'Quiet Feed'],
  });

  const result = validateArtifacts(repoRoot);

  assert.equal(result.valid, false);
  assert.match(result.failures.join('\n'), /index\.html source coverage includes unexpected source Quiet Feed/);
  assert.match(result.failures.join('\n'), /index\.html source health includes unexpected quiet source missing/);
});

test('validateArtifacts rejects active source shortcut label drift', () => {
  const repoRoot = createFixture({
    indexHtml: `<html><head>${renderDashboardRssHead()}</head><body>
      <h1>SentryDigest</h1>
      ${renderDashboardRssControls()}
      ${renderGeneratedMetadata()}
      <section class="issue-strip">
        <a class="issue-link" href="./feed.xml" aria-label="Open rolling RSS feed">Rolling RSS feed</a>
        <time datetime="2026-06-17T18:30:00.000Z">18:30 UTC</time>
      </section>
      ${renderArchiveTrail()}
      ${renderFilterInsights()}
      <select id="sourceFilter" class="select" aria-label="Filter by source">
        <option value="">All sources</option>
        <option value="Example Security">Example Security</option>
      </select>
      <section class="${SOURCE_COVERAGE_CONTRACT.sectionClass}" aria-label="RSS source coverage">
        <div class="source-counts">
          <button class="source-count" type="button" ${SOURCE_COVERAGE_CONTRACT.buttonDataAttribute}="Example Security" aria-label="Filter to stale source" aria-pressed="false">Example Security <strong>2</strong></button>
        </div>
        <div class="source-health-summary" data-active-sources="1" data-quiet-sources="0">
          <span><strong>1</strong> active feed</span>
          <span><strong>0</strong> quiet feeds</span>
        </div>
        <div class="source-filter-status" data-source-filter-status aria-live="polite">All contributing feeds (2 articles)</div>
        <div class="source-coverage-actions">
          <a class="feed-link" href="./feed.xml" aria-label="Open RSS feed with 2 latest articles">RSS feed <span class="feed-link-count">2 items</span></a>
        </div>
      </section>
      <article class="news-item"><a href="https://example.com/newer">Newer item</a></article>
      <article class="news-item"><a href="https://example.com/older">Older item</a></article>
      ${renderDashboardRssFooter()}
    </body></html>`,
  });

  const result = validateArtifacts(repoRoot);

  assert.equal(result.valid, false);
  assert.match(
    result.failures.join('\n'),
    /index\.html source coverage label for Example Security Filter to stale source does not match expected Filter to Example Security source, 2 articles/
  );
});

test('validateArtifacts rejects source filter status drift', () => {
  const repoRoot = createFixture({
    indexHtml: `<html><head>${renderDashboardRssHead()}</head><body>
      <h1>SentryDigest</h1>
      ${renderDashboardRssControls()}
      ${renderGeneratedMetadata()}
      <section class="issue-strip">
        <a class="issue-link" href="./feed.xml" aria-label="Open rolling RSS feed">Rolling RSS feed</a>
        <time datetime="2026-06-17T18:30:00.000Z">18:30 UTC</time>
      </section>
      ${renderArchiveTrail()}
      <select id="sourceFilter" class="select" aria-label="Filter by source">
        <option value="">All sources</option>
        <option value="Example Security">Example Security</option>
      </select>
      <section class="${SOURCE_COVERAGE_CONTRACT.sectionClass}" aria-label="RSS source coverage">
        <div class="source-counts">
          <button class="source-count" type="button" ${SOURCE_COVERAGE_CONTRACT.buttonDataAttribute}="Example Security" aria-pressed="false">Example Security <strong>2</strong></button>
        </div>
        <div class="source-health-summary" data-active-sources="1" data-quiet-sources="0">
          <span><strong>1</strong> active feed</span>
          <span><strong>0</strong> quiet feeds</span>
        </div>
        <div class="source-filter-status" data-source-filter-status aria-live="polite">Source shortcut: stale source</div>
        <div class="source-coverage-actions">
          <a class="feed-link" href="./feed.xml" aria-label="Open RSS feed with 2 latest articles">RSS feed <span class="feed-link-count">2 items</span></a>
        </div>
      </section>
      <article class="news-item"><a href="https://example.com/newer">Newer item</a></article>
      <article class="news-item"><a href="https://example.com/older">Older item</a></article>
      ${renderDashboardRssFooter()}
    </body></html>`,
  });

  const result = validateArtifacts(repoRoot);

  assert.equal(result.valid, false);
  assert.match(result.failures.join('\n'), /index\.html source filter status Source shortcut: stale source does not match expected All contributing feeds \(2 articles\)/);
});

test('validateArtifacts rejects visible generated filter insights by default', () => {
  const repoRoot = createFixture({
    indexHtml: `<html><head>${renderDashboardRssHead()}</head><body>
      <h1>SentryDigest</h1>
      ${renderDashboardRssControls()}
      ${renderGeneratedMetadata()}
      <section class="issue-strip">
        <a class="issue-link" href="./feed.xml" aria-label="Open rolling RSS feed">Rolling RSS feed</a>
        <time datetime="2026-06-17T18:30:00.000Z">18:30 UTC</time>
      </section>
      ${renderArchiveTrail()}
      <div id="filterInsights" class="filter-insights" role="status" aria-live="polite" aria-atomic="true"></div>
      ${renderFixtureSourceControls([
        {
          source: 'Example Security',
        },
        {
          source: 'Example Security',
        },
      ], ['Example Security'])}
      <article class="news-item"><a href="https://example.com/newer">Newer item</a></article>
      <article class="news-item"><a href="https://example.com/older">Older item</a></article>
      ${renderDashboardRssFooter()}
    </body></html>`,
  });

  const result = validateArtifacts(repoRoot);

  assert.equal(result.valid, false);
  assert.match(result.failures.join('\n'), /index\.html filter insights region must render hidden by default/);
});

test('validateArtifacts rejects feed-info timestamp drift from the generated digest', () => {
  const repoRoot = createFixture({
    feedInfoLastUpdated: '2026-06-17T17:00:00.000Z',
  });

  const result = validateArtifacts(repoRoot);

  assert.equal(result.valid, false);
  assert.match(result.failures.join('\n'), /feed-info\.json lastUpdated must align with generated index\.html metadata/);
});

test('validateArtifacts rejects malformed generated metadata timestamps', () => {
  const repoRoot = createFixture({
    indexHtml: `<html><body>
      <h1>SentryDigest</h1>
      <a href="./feed.xml">RSS</a>
      <section id="stats" aria-label="Digest statistics">Showing 2 articles</section>
      <div class="issue-strip">
        <time datetime="not-a-date">Broken</time>
      </div>
      ${renderArchiveTrail()}
      ${renderFixtureSourceControls([
        {
          source: 'Example Security',
        },
      ], ['Example Security'])}
      <article class="news-item"><a href="https://example.com/newer">Newer item</a></article>
      <article class="news-item"><a href="https://example.com/older">Older item</a></article>
    </body></html>`,
  });

  const result = validateArtifacts(repoRoot);

  assert.equal(result.valid, false);
  assert.match(result.failures.join('\n'), /index\.html generated metadata timestamp for issue strip must be a valid date/);
});

test('validateArtifacts accepts escaped generated HTML article hrefs', () => {
  const repoRoot = createFixture({
    newsData: [
      {
        title: 'Query item',
        link: 'https://example.com/article?x=1&y=2',
        date: '2026-06-17T18:00:00.000Z',
        source: 'Example Security',
        summary: 'Story with query params',
      },
    ],
    indexHtml: `<html><head>${renderDashboardRssHead()}</head><body>
      <h1>SentryDigest</h1>
      ${renderDashboardRssControls()}
      ${renderGeneratedMetadata()}
      <section class="issue-strip">
        <a class="issue-link" href="./feed.xml" aria-label="Open rolling RSS feed">Rolling RSS feed</a>
        <time datetime="2026-06-17T18:30:00.000Z">18:30 UTC</time>
      </section>
      ${renderArchiveTrail()}
      ${renderFilterInsights()}
      ${renderFixtureSourceControls([
        {
          source: 'Example Security',
        },
      ], ['Example Security'])}
      <article class="news-item" id="${articleFragment('https://example.com/article?x=1&y=2')}"><a href="https://example.com/article?x=1&amp;y=2">Query item</a><a class="item-permalink" href="#${articleFragment('https://example.com/article?x=1&y=2')}" aria-label="Permalink to this reporting item">Permalink</a></article>
      ${renderDashboardRssFooter()}
    </body></html>`,
  });

  const result = validateArtifacts(repoRoot);

  assert.equal(result.valid, true, result.failures.join('\n'));
  assert.deepEqual(result.failures, []);
});

test('validateArtifacts accepts renderer-normalized generated HTML article hrefs', () => {
  const repoRoot = createFixture({
    newsData: [
      {
        title: 'Normalized item',
        link: 'https://example.com',
        date: '2026-06-17T18:00:00.000Z',
        source: 'Example Security',
        summary: 'Story with normalized URL',
      },
    ],
    indexHtml: `<html><head>${renderDashboardRssHead()}</head><body>
      <h1>SentryDigest</h1>
      ${renderDashboardRssControls()}
      ${renderGeneratedMetadata()}
      <section class="issue-strip">
        <a class="issue-link" href="./feed.xml" aria-label="Open rolling RSS feed">Rolling RSS feed</a>
        <time datetime="2026-06-17T18:30:00.000Z">18:30 UTC</time>
      </section>
      ${renderArchiveTrail()}
      ${renderFilterInsights()}
      ${renderFixtureSourceControls([
        {
          source: 'Example Security',
        },
      ], ['Example Security'])}
      <article class="news-item" id="${articleFragment('https://example.com')}"><a href="https://example.com/">Normalized item</a><a class="item-permalink" href="#${articleFragment('https://example.com')}" aria-label="Permalink to this reporting item">Permalink</a></article>
      ${renderDashboardRssFooter()}
    </body></html>`,
  });

  const result = validateArtifacts(repoRoot);

  assert.equal(result.valid, true, result.failures.join('\n'));
  assert.deepEqual(result.failures, []);
});

test('validateArtifacts reports malformed news-data items without throwing during link comparison', () => {
  const repoRoot = createFixture({
    newsData: [null],
    feedXml: `<?xml version="1.0" encoding="UTF-8"?><rss><channel>
      <atom:link href="https://ricomanifesto.github.io/SentryDigest/feed.xml" />
      <item>
        <title>Malformed</title>
        <link>https://example.com/malformed</link>
        <pubDate>Wed, 17 Jun 2026 18:00:00 GMT</pubDate>
        <dc:date>2026-06-17</dc:date>
      </item>
    </channel></rss>`,
    indexHtml: `<html><body>
      <h1>SentryDigest</h1>
      <a href="./feed.xml">RSS</a>
      <article class="news-item"><a href="https://example.com/malformed">Malformed</a></article>
    </body></html>`,
  });

  assert.doesNotThrow(() => validateArtifacts(repoRoot));

  const result = validateArtifacts(repoRoot);
  assert.equal(result.valid, false);
  assert.match(result.failures.join('\n'), /news-data.json item 1 must be an object/);
});

test('validateArtifacts reports missing generated artifacts', () => {
  const repoRoot = createFixture();
  fs.rmSync(path.join(repoRoot, 'feed.xml'));

  const result = validateArtifacts(repoRoot);

  assert.equal(result.valid, false);
  assert.match(result.failures.join('\n'), /feed\.xml is missing/);
});

test('validateArtifacts rejects unsafe article links in generated HTML', () => {
  const repoRoot = createFixture({
    indexHtml: `<html><body>
      <h1>SentryDigest</h1>
      <a href="./feed.xml">RSS</a>
      <article class="news-item"><a href="javascript:alert(1)">Unsafe</a></article>
      <article class="news-item"><a href="https://example.com/older">Older</a></article>
    </body></html>`,
  });

  const result = validateArtifacts(repoRoot);

  assert.equal(result.valid, false);
  assert.match(result.failures.join('\n'), /index\.html contains unsafe article href javascript:alert\(1\)/);
});

test('validateArtifacts rejects single-quoted unsafe article links in generated HTML', () => {
  const repoRoot = createFixture({
    indexHtml: `<html><body>
      <h1>SentryDigest</h1>
      <a href="./feed.xml">RSS</a>
      <article class="news-item"><a href='javascript:alert(1)'>Unsafe</a></article>
      <article class="news-item"><a href="https://example.com/older">Older</a></article>
    </body></html>`,
  });

  const result = validateArtifacts(repoRoot);

  assert.equal(result.valid, false);
  assert.match(result.failures.join('\n'), /index\.html contains unsafe article href javascript:alert\(1\)/);
});

test('validateArtifacts checks parsed article hrefs regardless of markup spelling or link class', () => {
  for (const anchor of [
    '<a href=mailto:reader@example.invalid>Unsupported source</a>',
    '<a title="A > B" href="mailto:reader@example.invalid">Unsupported source</a>',
    '<a class="summary-continuation" href="mailto:reader@example.invalid">Unsupported continuation</a>',
    '<a class="item-permalink" href="mailto:reader@example.invalid">Unsupported permalink</a>',
    '<a class="handoff-cue" href="mailto:reader@example.invalid">Unsupported handoff</a>',
  ]) {
    const repoRoot = createFixture();
    const indexPath = path.join(repoRoot, 'index.html');
    fs.writeFileSync(indexPath, fs.readFileSync(indexPath, 'utf8').replace(
      '<a href="https://example.com/newer">Newer item</a>', anchor,
    ));

    const result = validateArtifacts(repoRoot);

    assert.match(result.failures.join('\n'), /index\.html contains unsafe article href mailto:reader@example\.invalid/, anchor);
    fs.rmSync(repoRoot, { recursive: true, force: true });
  }
});

test('validateArtifacts accepts browser-decoded source hrefs and alternate article attribute quoting', () => {
  const repoRoot = createFixture();
  const indexPath = path.join(repoRoot, 'index.html');
  fs.writeFileSync(indexPath, fs.readFileSync(indexPath, 'utf8')
    .replaceAll('class="news-item"', "class='news-item'")
    .replace('href="https://example.com/newer"', 'href=https&colon;//example.com/newer'));

  const result = validateArtifacts(repoRoot);

  assert.equal(result.valid, true, result.failures.join('\n'));
  fs.rmSync(repoRoot, { recursive: true, force: true });
});

test('validateArtifacts rejects stale source health presented as ordinary quiet', () => {
  const lastUpdated = '2026-06-17T18:30:00.000Z';
  const newsData = [
    {
      title: 'Only active item',
      link: 'https://example.com/active',
      date: '2026-06-17T18:00:00.000Z',
      source: 'Example Security',
      summary: 'Active story.',
    },
  ];
  const repoRoot = createFixture({
    feedInfoLastUpdated: lastUpdated,
    newsData,
    sourceNames: ['Example Security', 'Stale Feed'],
  });
  const configPath = path.join(repoRoot, 'config/news-sources.json');
  const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
  config.sources.find((source) => source.name === 'Stale Feed').lastContributedAt = '2026-05-01T12:00:00.000Z';
  writeJson(configPath, config);
  const rawSourceHealth = collectSourceHealth(newsData, config.sources);
  const feedInfoPath = path.join(repoRoot, 'feed-info.json');
  const feedInfo = JSON.parse(fs.readFileSync(feedInfoPath, 'utf8'));
  feedInfo.sourceHealth = describeSourceHealth(rawSourceHealth, lastUpdated);
  writeJson(feedInfoPath, feedInfo);
  const indexHtml = generateHTML(newsData, {
    generatedAt: new Date(lastUpdated),
    sourceHealth: rawSourceHealth,
  }).replace(/data-health-status="stale"/g, 'data-health-status="quiet"');
  assert.match(indexHtml, /data-source-name="Stale Feed"[^>]*data-health-status="quiet"/);
  writeText(path.join(repoRoot, 'index.html'), indexHtml);

  const result = validateArtifacts(repoRoot);

  assert.equal(result.valid, false);
  assert.match(result.failures.join('\n'), /Stale Feed health status quiet does not match expected stale/);
});

test('validateArtifacts caches passing archive issues outside repoRoot and catches injected mutations immediately', (t) => {
  const cacheDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sentrydigest-validate-cache-'));
  const previousCacheDir = process.env.SENTRYDIGEST_CACHE_DIR;
  process.env.SENTRYDIGEST_CACHE_DIR = cacheDir;

  const lastUpdated = '2026-06-17T18:30:00.000Z';
  const newsData = [
    {
      title: 'Newer item',
      link: 'https://example.com/newer',
      date: '2026-06-17T18:00:00.000Z',
      source: 'Example Security',
      summary: 'Newest story.',
    },
    {
      title: 'Older item',
      link: 'https://example.com/older',
      date: '2026-06-17T17:00:00.000Z',
      source: 'Example Security',
      summary: 'Older story.',
    },
  ];
  const repoRoot = createFixture({
    feedInfoLastUpdated: lastUpdated,
    newsData,
    indexHtml: generateHTML(newsData, {
      generatedAt: new Date(lastUpdated),
      sourceNames: ['Example Security'],
      retainedIssueDates: ['2026-06-16', '2026-06-17'],
      currentInsightCves: ['CVE-2026-1234'],
    }),
  });
  t.after(() => {
    if (previousCacheDir === undefined) delete process.env.SENTRYDIGEST_CACHE_DIR;
    else process.env.SENTRYDIGEST_CACHE_DIR = previousCacheDir;
    fs.rmSync(repoRoot, { recursive: true, force: true });
    fs.rmSync(cacheDir, { recursive: true, force: true });
  });

  const insightContext = JSON.parse(
    fs.readFileSync(path.join(repoRoot, 'sentryinsight-context.json'), 'utf8'),
  );
  writeDigestArchive({
    newsItems: [{
      title: 'Historical report',
      link: 'https://example.com/historical-report',
      date: '2026-06-16T18:00:00.000Z',
      source: 'Example Security',
      summary: 'Historical evidence.',
    }],
    outputRoot: repoRoot,
    generatedAt: new Date('2026-06-16T18:30:00.000Z'),
    insightContext: { ...insightContext, checked_at: '2026-06-16T18:30:00.000Z', report_date: '2026-06-16' },
  });
  writeDigestArchive({
    newsItems: newsData,
    outputRoot: repoRoot,
    generatedAt: new Date(lastUpdated),
    insightContext,
  });
  writeReportingConnectionsArtifact({
    outputRoot: repoRoot,
    newsItems: newsData,
    generatedAt: lastUpdated,
  });

  const cold = validateArtifacts(repoRoot);
  assert.equal(cold.valid, true, cold.failures.join('\n'));
  assert.equal(fs.existsSync(path.join(repoRoot, '.cache')), false, 'must not create .cache inside repoRoot');
  assert.equal(fs.existsSync(path.join(cacheDir, 'validate-artifacts-v1.json')), true, 'must persist validation cache in configured cache dir');

  const warm = validateArtifacts(repoRoot);
  assert.deepEqual(warm, cold);

  const issueHtmlPath = path.join(repoRoot, 'archive/2026-06-16/index.html');
  const issueJsonPath = path.join(repoRoot, 'archive/2026-06-16/index.json');
  const originalHtml = fs.readFileSync(issueHtmlPath, 'utf8');
  const originalJson = fs.readFileSync(issueJsonPath, 'utf8');

  // 1. HTML fragment mutation caught immediately even with warm cache
  fs.writeFileSync(issueHtmlPath, originalHtml.replace('id="reporting-', 'id="drifted-'));
  const driftedHtml = validateArtifacts(repoRoot);
  assert.equal(driftedHtml.valid, false);
  assert.match(driftedHtml.failures.join('\n'), /missing its rendered stable fragment/);
  fs.writeFileSync(issueHtmlPath, originalHtml);

  // 1b. A second card with the same reporting ID is caught
  fs.writeFileSync(issueHtmlPath, originalHtml.replace(
    /<article[^>]*id="reporting-[\s\S]*?<\/article>/,
    (card) => card + card,
  ));
  const repeatedCard = validateArtifacts(repoRoot);
  assert.equal(repeatedCard.valid, false);
  assert.match(repeatedCard.failures.join('\n'), /missing its rendered stable fragment/);
  fs.writeFileSync(issueHtmlPath, originalHtml);

  // 2. Unsafe href mutation caught immediately
  fs.writeFileSync(issueHtmlPath, originalHtml.replace('href="https://example.com/historical-report"', 'href="javascript:alert(1)"'));
  const unsafeHref = validateArtifacts(repoRoot);
  assert.equal(unsafeHref.valid, false);
  assert.match(unsafeHref.failures.join('\n'), /unsafe article href/);
  fs.writeFileSync(issueHtmlPath, originalHtml);

  // 3. Promotion injection caught immediately
  fs.writeFileSync(issueHtmlPath, originalHtml.replaceAll('Historical report', '[Virtual Event] Register now'));
  const promoInjected = validateArtifacts(repoRoot);
  assert.equal(promoInjected.valid, false);
  assert.match(promoInjected.failures.join('\n'), /must exclude virtual event promotions/);
  fs.writeFileSync(issueHtmlPath, originalHtml);

  // 4. JSON manifest mutation caught immediately
  const parsedJson = JSON.parse(originalJson);
  parsedJson.articles[0].id = 'reporting-000000000000';
  fs.writeFileSync(issueJsonPath, `${JSON.stringify(parsedJson, null, 2)}\n`);
  const driftedJson = validateArtifacts(repoRoot);
  assert.equal(driftedJson.valid, false);
  assert.match(driftedJson.failures.join('\n'), /unique URL-derived reporting ID/);
  fs.writeFileSync(issueJsonPath, originalJson);

  // 5. Corrupt cache degrades silently to full validation
  fs.writeFileSync(path.join(cacheDir, 'validate-artifacts-v1.json'), '{corrupt-cache');
  const afterCorrupt = validateArtifacts(repoRoot);
  assert.equal(afterCorrupt.valid, true, afterCorrupt.failures.join('\n'));
});

test('validateArtifacts rejects missing Security & GRC Notes footer link', (t) => {
  const repoRoot = createFixture();
  t.after(() => fs.rmSync(repoRoot, { recursive: true, force: true }));
  const indexPath = path.join(repoRoot, 'index.html');
  fs.writeFileSync(
    indexPath,
    fs.readFileSync(indexPath, 'utf8').replace(/<a data-newsletter-link[^>]*>[\s\S]*?<\/a>/, ''),
  );

  const result = validateArtifacts(repoRoot);

  assert.equal(result.valid, false);
  assert.match(result.failures.join('\n'), /index\.html footer must link Security & GRC Notes/);
});

test('loadPage shares one parsed page per HTML text and replaces it when the text changes', () => {
  const first = loadPage('<p id="a">One</p>');
  assert.equal(loadPage('<p id="a">One</p>'), first);

  const second = loadPage('<p id="a">Two</p>');
  assert.notEqual(second, first);
  assert.equal(second('#a').text(), 'Two');
  assert.equal(loadPage('<p id="a">One</p>')('#a').text(), 'One');
});

test('validateArtifacts leaves the shared parsed page unchanged', (t) => {
  const lastUpdated = '2026-06-17T18:30:00.000Z';
  const newsData = [{
    title: 'Vendor confirms CVE-2026-1234 is exploited in the wild',
    link: 'https://example.com/newer',
    date: '2026-06-17T18:00:00.000Z',
    source: 'Example Security',
    summary: 'Newest story.',
  }];
  const indexHtml = generateHTML(newsData, {
    generatedAt: new Date(lastUpdated),
    sourceNames: ['Example Security'],
    currentInsightCves: ['CVE-2026-1234'],
  });
  const repoRoot = createFixture({ feedInfoLastUpdated: lastUpdated, newsData, indexHtml });
  t.after(() => fs.rmSync(repoRoot, { recursive: true, force: true }));
  const writtenHtml = fs.readFileSync(path.join(repoRoot, 'index.html'), 'utf8');
  const page = loadPage(writtenHtml);
  const before = page.html();
  assert.ok(page('[data-lane-destination-label]').length > 0, 'the page must include a lane heading that a check edits as a clone');

  validateArtifacts(repoRoot);

  assert.equal(loadPage(writtenHtml), page, 'validation must reuse the shared page');
  assert.equal(page.html(), before, 'validation must not change the shared page');
});
