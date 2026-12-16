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

// src/rebuild-offline.ts
var rebuild_offline_exports = {};
__export(rebuild_offline_exports, {
  rebuildOfflineArtifacts: () => rebuildOfflineArtifacts
});
module.exports = __toCommonJS(rebuild_offline_exports);
var import_node_fs = __toESM(require("node:fs"));
var import_node_path = __toESM(require("node:path"));
var import_effect_runtime = require("./effect-runtime");
var import_source_config_contract = require("./source-config-contract");
var import_generate_rss = require("./generate-rss");
var import_render_news_html = require("./render-news-html");
var import_digest_archive = require("./digest-archive");
var import_current_insight_findings = require("./current-insight-findings");
var import_insight_sync_context = require("./insight-sync-context");
var import_current_grc_findings = require("./current-grc-findings");
var import_grc_sync_context = require("./grc-sync-context");
var import_digest_bundle = require("./digest-bundle");
var import_reporting_connections = require("./reporting-connections");
var import_exploitation_signals = require("./exploitation-signals");
var import_cve_discovery_leads = require("./cve-discovery-leads");
function rebuildOfflineArtifacts(options = {}) {
  const outputRoot = options.outputRoot || import_node_path.default.resolve(__dirname, "..");
  const newsDataPath = import_node_path.default.join(outputRoot, "news-data.json");
  const configPath = import_node_path.default.join(outputRoot, "config/news-sources.json");
  const feedInfoPath = import_node_path.default.join(outputRoot, "feed-info.json");
  const rssOutputPath = import_node_path.default.join(outputRoot, "feed.xml");
  const newsItems = JSON.parse(import_node_fs.default.readFileSync(newsDataPath, "utf8"));
  const config = JSON.parse(import_node_fs.default.readFileSync(configPath, "utf8"));
  (0, import_source_config_contract.assertSourceConfigContract)(config);
  const existingFeedInfo = JSON.parse(import_node_fs.default.readFileSync(feedInfoPath, "utf8"));
  const generatedAt = new Date(existingFeedInfo.lastUpdated);
  if (!Number.isFinite(generatedAt.getTime())) {
    throw new Error("feed-info.json lastUpdated must be a valid timestamp for offline rebuild");
  }
  const issueDate = generatedAt.toISOString().slice(0, 10);
  const rssResult = (0, import_generate_rss.generateRSSFeed)({
    newsDataPath,
    configPath,
    rssOutputPath,
    feedInfoPath,
    now: generatedAt,
    logger: { log() {
    } }
  });
  const insightSnapshotPath = import_node_path.default.join(outputRoot, "sentryinsight-findings.json");
  const insightContextPath = import_node_path.default.join(outputRoot, "sentryinsight-context.json");
  const grcSnapshotPath = import_node_path.default.join(outputRoot, "grcinsight-findings.json");
  const grcContextPath = import_node_path.default.join(outputRoot, "grcinsight-context.json");
  const insightContext = import_node_fs.default.existsSync(insightContextPath) ? (0, import_insight_sync_context.loadInsightSyncContext)(insightContextPath) : null;
  const grcSyncContext = import_node_fs.default.existsSync(grcContextPath) ? (0, import_grc_sync_context.loadGrcSyncContext)(grcContextPath) : null;
  const currentInsightCves = import_node_fs.default.existsSync(insightSnapshotPath) ? (0, import_current_insight_findings.getCurrentInsightCves)((0, import_current_insight_findings.loadCurrentInsightFindings)(insightSnapshotPath), generatedAt) : null;
  const currentGrcFragments = import_node_fs.default.existsSync(grcSnapshotPath) ? (0, import_current_grc_findings.getCurrentGrcFragments)((0, import_current_grc_findings.loadCurrentGrcFindings)(grcSnapshotPath), generatedAt) : null;
  const issueDates = (0, import_digest_archive.listDigestIssueDates)(outputRoot);
  const currentArchiveManifestPath = import_node_path.default.join(outputRoot, "archive", issueDate, "index.json");
  const currentArchiveHtmlPath = import_node_path.default.join(outputRoot, "archive", issueDate, "index.html");
  if (import_node_fs.default.existsSync(currentArchiveManifestPath)) {
    const manifest = JSON.parse(
      import_node_fs.default.readFileSync(currentArchiveManifestPath, "utf8")
    );
    const renderedArchiveHtml = (0, import_digest_archive.renderArchivePage)(manifest, issueDates);
    const existingArchiveHtml = import_node_fs.default.existsSync(currentArchiveHtmlPath) ? import_node_fs.default.readFileSync(currentArchiveHtmlPath, "utf8") : null;
    if (existingArchiveHtml !== renderedArchiveHtml) {
      (0, import_effect_runtime.writeFileAtomicSync)(currentArchiveHtmlPath, renderedArchiveHtml);
    }
  }
  if (issueDates.length > 0) {
    (0, import_digest_archive.writeArchiveIndex)(outputRoot);
  }
  const connectionsSnapshot = (0, import_reporting_connections.buildReportingConnections)({
    outputRoot,
    newsItems,
    generatedAt
  });
  const priorConnectionsByFragment = (0, import_reporting_connections.groupConnectionsBySourceFragment)(connectionsSnapshot);
  (0, import_reporting_connections.writeReportingConnectionsArtifact)({
    outputRoot,
    newsItems,
    generatedAt,
    snapshot: connectionsSnapshot
  });
  const preservedTelemetry = (0, import_exploitation_signals.loadPreservedExploitationTelemetry)(
    import_node_path.default.join(outputRoot, "cve-signals.json"),
    issueDate
  );
  const exploitationSignals = (0, import_exploitation_signals.buildExploitationSignals)({
    outputRoot,
    newsItems,
    generatedAt,
    telemetry: preservedTelemetry
  });
  (0, import_exploitation_signals.writeExploitationSignalsArtifact)({
    outputRoot,
    snapshot: exploitationSignals
  });
  const cveDiscoveryLeads = (0, import_cve_discovery_leads.buildCveDiscoveryLeads)({
    outputRoot,
    newsItems,
    cveSignals: exploitationSignals,
    config,
    generatedAt
  });
  (0, import_cve_discovery_leads.writeCveDiscoveryLeadsArtifact)({
    outputRoot,
    snapshot: cveDiscoveryLeads
  });
  (0, import_effect_runtime.writeFileAtomicSync)(
    import_node_path.default.join(outputRoot, "index.html"),
    (0, import_render_news_html.generateHTML)(newsItems, {
      currentInsightCves,
      currentGrcFragments,
      exploitationSignals,
      cveDiscoveryLeads,
      generatedAt,
      insightContext,
      grcSyncContext,
      priorConnectionsByFragment,
      retainedIssueDates: issueDates,
      sourceHealth: rssResult.feedInfo.sourceHealth
    })
  );
  (0, import_digest_bundle.writeDigestBundleArtifacts)({
    outputRoot,
    newsItems,
    config,
    feedInfo: rssResult.feedInfo,
    generatedAt,
    insightContext,
    grcSyncContext,
    currentInsightCves,
    currentGrcFragments,
    connections: connectionsSnapshot,
    exploitationSignals,
    cveDiscoveryLeads
  });
  return {
    issueDate,
    generatedAt: generatedAt.toISOString(),
    itemCount: newsItems.length,
    signalCount: exploitationSignals.signals.length
  };
}
if (require.main === module) {
  try {
    const result = rebuildOfflineArtifacts();
    console.log(
      `Rebuilt offline artifacts for ${result.issueDate} (${result.itemCount} items, ${result.signalCount} CVE signals)`
    );
  } catch (error) {
    console.error(
      `Offline rebuild failed: ${error instanceof Error ? error.message : String(error)}`
    );
    process.exit(1);
  }
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  rebuildOfflineArtifacts
});
