"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/clean-virtual-event-artifacts.ts
var clean_virtual_event_artifacts_exports = {};
__export(clean_virtual_event_artifacts_exports, {
  cleanVirtualEventArtifacts: () => cleanVirtualEventArtifacts
});
module.exports = __toCommonJS(clean_virtual_event_artifacts_exports);
var import_node_fs = __toESM(require("node:fs"));
var import_node_path = __toESM(require("node:path"));
var import_effect_runtime = require("./effect-runtime");
var import_feed_content_policy = require("./feed-content-policy");
var import_news_data_contract = require("./news-data-contract");
var import_source_config_contract = require("./source-config-contract");
var import_source_health = require("./source-health");
var import_digest_archive = require("./digest-archive");
var import_generate_rss = require("./generate-rss");
var import_render_news_html = require("./render-news-html");
var import_current_insight_findings = require("./current-insight-findings");
var import_insight_sync_context = require("./insight-sync-context");
var import_current_grc_findings = require("./current-grc-findings");
var import_grc_sync_context = require("./grc-sync-context");
var import_validate_artifacts = require("./validate-artifacts");
var import_digest_bundle = require("./digest-bundle");
var import_reporting_connections = require("./reporting-connections");
var import_exploitation_signals = require("./exploitation-signals");
var import_cve_discovery_leads = require("./cve-discovery-leads");
function cleanVirtualEventArtifacts(options = {}) {
  const { outputRoot = import_node_path.default.resolve(__dirname, "..") } = options;
  const readJson = (relative) => JSON.parse(import_node_fs.default.readFileSync(import_node_path.default.join(outputRoot, relative), "utf8"));
  const config = readJson("config/news-sources.json");
  const { enabledRssSources, maxNewsItems } = (0, import_source_config_contract.assertSourceConfigContract)(config);
  const previousNews = readJson("news-data.json");
  if (!Array.isArray(previousNews)) {
    throw new Error("news-data.json must be an array");
  }
  const typedPreviousNews = previousNews;
  const news = typedPreviousNews.filter((article) => !(0, import_feed_content_policy.isVirtualEventPromotion)(article));
  (0, import_news_data_contract.assertNewsDataContract)(news, enabledRssSources, maxNewsItems);
  const removed = typedPreviousNews.filter(import_feed_content_policy.isVirtualEventPromotion);
  const retained = [...news];
  const issueDates = (0, import_digest_archive.listDigestIssueDates)(outputRoot);
  const archiveChanges = [];
  const issues = issueDates.map((issueDate) => {
    const relative = `archive/${issueDate}/index.json`;
    const manifest = readJson(relative);
    const articles = manifest.articles.filter((article) => !(0, import_feed_content_policy.isVirtualEventPromotion)(article));
    const excluded = manifest.articles.filter(import_feed_content_policy.isVirtualEventPromotion);
    if (excluded.length && articles.length === 0) {
      throw new Error(`archive/${issueDate} has no publishable articles; preserve a non-empty issue`);
    }
    retained.push(...articles);
    removed.push(...excluded);
    if (excluded.length) {
      archiveChanges.push({
        relative,
        manifest: { ...manifest, articles },
        removed: excluded.length
      });
    }
    return (0, import_digest_archive.summarizeArchiveIssue)(issueDate, articles);
  });
  for (const source of config.sources) {
    const previousTimestamp = (0, import_source_health.normalizeContributionTimestamp)(source.lastContributedAt);
    if (previousTimestamp && removed.some(
      (article) => article.source === source.name && (0, import_source_health.normalizeContributionTimestamp)(article.date) === previousTimestamp
    )) {
      source.lastContributedAt = (0, import_source_health.newestContributionTimestamp)(
        retained.filter((article) => article.source === source.name).map((article) => article.date)
      );
    }
  }
  const result = {
    removedCurrent: typedPreviousNews.length - news.length,
    currentCount: news.length,
    archives: archiveChanges.map(({ manifest, removed: count }) => ({
      issueDate: manifest.issue_date,
      removed: count,
      remaining: manifest.articles.length
    })),
    changedFiles: []
  };
  if (!removed.length) {
    const validation = (0, import_validate_artifacts.validateArtifacts)(outputRoot);
    if (!validation.valid) {
      throw new Error(validation.failures.join("; "));
    }
    return result;
  }
  const files = [
    "news-data.json",
    "index.html",
    "index.md",
    "llms.txt",
    "robots.txt",
    "digest-bundle.json",
    "connections-30d.json",
    "cve-signals.json",
    "cve-discovery-leads.json",
    "feed.xml",
    "feed-info.json",
    "config/news-sources.json",
    "sitemap.xml",
    "sentryinsight-context.json",
    "sentryinsight-findings.json",
    "grcinsight-context.json",
    ...import_node_fs.default.existsSync(import_node_path.default.join(outputRoot, "grcinsight-findings.json")) ? ["grcinsight-findings.json"] : [],
    "archive/index.html",
    ...issueDates.flatMap((date) => [`archive/${date}/index.json`, `archive/${date}/index.html`])
  ];
  const original = new Map(
    files.map((file) => [file, import_node_fs.default.readFileSync(import_node_path.default.join(outputRoot, file))])
  );
  return (0, import_effect_runtime.withTempStageSync)(outputRoot, ".virtual-event-cleanup-", (stage) => {
    for (const [file, contents] of original) {
      import_node_fs.default.mkdirSync(import_node_path.default.dirname(import_node_path.default.join(stage, file)), { recursive: true });
      import_node_fs.default.writeFileSync(import_node_path.default.join(stage, file), contents);
    }
    import_node_fs.default.writeFileSync(import_node_path.default.join(stage, "news-data.json"), JSON.stringify(news, null, 2));
    import_node_fs.default.writeFileSync(import_node_path.default.join(stage, "config/news-sources.json"), JSON.stringify(config, null, 2));
    for (const { relative, manifest } of archiveChanges) {
      import_node_fs.default.writeFileSync(import_node_path.default.join(stage, relative), `${JSON.stringify(manifest, null, 2)}
`);
      import_node_fs.default.writeFileSync(
        import_node_path.default.join(stage, import_node_path.default.dirname(relative), "index.html"),
        (0, import_digest_archive.renderArchivePage)(manifest, issueDates)
      );
    }
    import_node_fs.default.writeFileSync(import_node_path.default.join(stage, "archive/index.html"), (0, import_digest_archive.renderArchiveIndex)(issues));
    const feedInfo = readJson("feed-info.json");
    const generatedAt = new Date(feedInfo.lastUpdated);
    const rss = (0, import_generate_rss.generateRSSFeed)({
      newsDataPath: import_node_path.default.join(stage, "news-data.json"),
      configPath: import_node_path.default.join(stage, "config/news-sources.json"),
      rssOutputPath: import_node_path.default.join(stage, "feed.xml"),
      feedInfoPath: import_node_path.default.join(stage, "feed-info.json"),
      now: new Date(feedInfo.lastUpdated),
      logger: { log() {
      } }
    });
    const grcFindingsStagePath = import_node_path.default.join(stage, "grcinsight-findings.json");
    const grcSyncContext = (0, import_grc_sync_context.loadGrcSyncContext)(import_node_path.default.join(stage, "grcinsight-context.json"));
    const currentGrcFragments = import_node_fs.default.existsSync(grcFindingsStagePath) ? (0, import_current_grc_findings.getCurrentGrcFragments)((0, import_current_grc_findings.loadCurrentGrcFindings)(grcFindingsStagePath), generatedAt) : null;
    const currentInsightCves = (0, import_current_insight_findings.getCurrentInsightCves)(
      (0, import_current_insight_findings.loadCurrentInsightFindings)(import_node_path.default.join(stage, "sentryinsight-findings.json")),
      generatedAt
    );
    const insightContext = (0, import_insight_sync_context.loadInsightSyncContext)(import_node_path.default.join(stage, "sentryinsight-context.json"));
    const connectionsSnapshot = (0, import_reporting_connections.buildReportingConnections)({
      outputRoot: stage,
      newsItems: news,
      generatedAt
    });
    const priorConnectionsByFragment = (0, import_reporting_connections.groupConnectionsBySourceFragment)(connectionsSnapshot);
    const preservedTelemetry = (0, import_exploitation_signals.loadPreservedExploitationTelemetry)(
      import_node_path.default.join(stage, "cve-signals.json"),
      generatedAt.toISOString().slice(0, 10)
    );
    const exploitationSignals = (0, import_exploitation_signals.buildExploitationSignals)({
      outputRoot: stage,
      newsItems: news,
      generatedAt,
      telemetry: preservedTelemetry
    });
    (0, import_reporting_connections.writeReportingConnectionsArtifact)({
      outputRoot: stage,
      newsItems: news,
      generatedAt,
      snapshot: connectionsSnapshot
    });
    (0, import_exploitation_signals.writeExploitationSignalsArtifact)({
      outputRoot: stage,
      snapshot: exploitationSignals
    });
    const cveDiscoveryLeads = (0, import_cve_discovery_leads.buildCveDiscoveryLeads)({
      outputRoot: stage,
      newsItems: news,
      cveSignals: exploitationSignals,
      config,
      generatedAt
    });
    (0, import_cve_discovery_leads.writeCveDiscoveryLeadsArtifact)({
      outputRoot: stage,
      snapshot: cveDiscoveryLeads
    });
    import_node_fs.default.writeFileSync(
      import_node_path.default.join(stage, "index.html"),
      (0, import_render_news_html.generateHTML)(news, {
        generatedAt,
        currentInsightCves,
        currentGrcFragments,
        exploitationSignals,
        cveDiscoveryLeads,
        insightContext,
        grcSyncContext,
        priorConnectionsByFragment,
        retainedIssueDates: issueDates,
        sourceHealth: rss.feedInfo.sourceHealth
      })
    );
    (0, import_digest_bundle.writeDigestBundleArtifacts)({
      outputRoot: stage,
      newsItems: news,
      config,
      feedInfo: rss.feedInfo,
      generatedAt,
      insightContext,
      grcSyncContext,
      currentInsightCves,
      currentGrcFragments,
      connections: connectionsSnapshot,
      exploitationSignals,
      cveDiscoveryLeads
    });
    const validation = (0, import_validate_artifacts.validateArtifacts)(stage);
    if (!validation.valid) {
      throw new Error(validation.failures.join("; "));
    }
    const changes = files.filter(
      (file) => !import_node_fs.default.readFileSync(import_node_path.default.join(stage, file)).equals(original.get(file))
    );
    for (const [file, contents] of original) {
      if (!import_node_fs.default.readFileSync(import_node_path.default.join(outputRoot, file)).equals(contents)) {
        throw new Error(`Artifact changed during cleanup: ${file}`);
      }
    }
    for (const file of changes) {
      import_node_fs.default.renameSync(import_node_path.default.join(stage, file), import_node_path.default.join(outputRoot, file));
    }
    result.changedFiles = changes;
    return result;
  });
}
if (require.main === module) {
  try {
    console.log(JSON.stringify(cleanVirtualEventArtifacts(), null, 2));
  } catch (error) {
    console.error(`Artifact cleanup aborted: ${error instanceof Error ? error.message : String(error)}`);
    process.exitCode = 1;
  }
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  cleanVirtualEventArtifacts
});
