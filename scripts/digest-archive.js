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

// src/digest-archive.ts
var digest_archive_exports = {};
__export(digest_archive_exports, {
  PUBLIC_ROOT: () => PUBLIC_ROOT,
  RENDERER_DIGEST_FILES: () => RENDERER_DIGEST_FILES,
  articleFragment: () => import_reporting_identity.articleFragment,
  canonicalArchiveArticle: () => canonicalArchiveArticle,
  listDigestIssueDates: () => listDigestIssueDates,
  normalizeArticleUrl: () => import_reporting_identity.normalizeArticleUrl,
  refreshArchivePresentation: () => refreshArchivePresentation,
  renderArchiveIndex: () => renderArchiveIndex,
  renderArchivePage: () => renderArchivePage,
  runDigestArchive: () => runDigestArchive,
  summarizeArchiveIssue: () => summarizeArchiveIssue,
  writeArchiveIndex: () => writeArchiveIndex,
  writeDigestArchive: () => writeDigestArchive
});
module.exports = __toCommonJS(digest_archive_exports);
var import_node_crypto = __toESM(require("node:crypto"));
var import_node_fs = __toESM(require("node:fs"));
var import_node_path = __toESM(require("node:path"));
var import_effect_runtime = require("./effect-runtime");
var import_reporting_identity = require("./reporting-identity");
var import_insight_sync_context = require("./insight-sync-context");
var import_render_news_html = require("./render-news-html");
var import_article_facets = require("./article-facets");
var import_feed_content_policy = require("./feed-content-policy");
var import_public_site = require("./public-site");
var import_generated_artifact_contracts = require("./generated-artifact-contracts");
var import_current_insight_findings = require("./current-insight-findings");
var import_current_grc_findings = require("./current-grc-findings");
var import_grc_sync_context = require("./grc-sync-context");
var import_digest_bundle = require("./digest-bundle");
var import_reporting_connections = require("./reporting-connections");
var import_exploitation_signals = require("./exploitation-signals");
var import_cve_discovery_leads = require("./cve-discovery-leads");
var PUBLIC_ROOT = (0, import_public_site.emittedOrigin)("SentryDigest");
var decodeArchiveManifest = import_effect_runtime.Schema.decodeUnknownResult(import_generated_artifact_contracts.ArchiveManifestSchema);
var ARCHIVE_RENDER_CACHE_VERSION = 2;
var ARCHIVE_RENDER_CACHE_FILENAME = "digest-archive-v1.json";
var MAX_RENDER_CACHE_ENTRIES = 512;
var ARCHIVE_CVE_PATTERN = /\bCVE-\d{4}-\d{4,}\b/gi;
var TOOL_ROOT = import_node_path.default.resolve(__dirname, "..");
var RENDERER_DIGEST_FILES = [
  "scripts/digest-archive.js",
  "scripts/render-news-html.js",
  "scripts/render-reader-script.js",
  "scripts/article-facets.js",
  "scripts/generated-artifact-contracts.js",
  "scripts/public-site.js",
  "scripts/source-health.js",
  "scripts/source-config-contract.js",
  "scripts/reporting-identity.js",
  "scripts/reporting-connections.js",
  "scripts/current-insight-findings.js",
  "scripts/current-grc-findings.js",
  "scripts/exploitation-signals.js",
  "scripts/exploitation-signal-model.js",
  "scripts/exploitation-telemetry.js",
  "scripts/validate-exploitation-signals.js",
  "scripts/feed-content-policy.js",
  "scripts/insight-sync-context.js",
  "scripts/effect-runtime.js",
  "publication/site.json",
  "publication/kit/config.js",
  "publication/kit/_runtime.js"
];
function isStringArray(value) {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}
function sha256Buffer(data) {
  return import_node_crypto.default.createHash("sha256").update(data).digest("hex");
}
function resolveCacheDir() {
  const configured = process.env.SENTRYDIGEST_CACHE_DIR?.trim();
  if (configured) {
    return import_node_path.default.resolve(configured);
  }
  return import_node_path.default.join(TOOL_ROOT, ".cache");
}
function computeRendererDigest() {
  const hash = import_node_crypto.default.createHash("sha256");
  hash.update(`v${ARCHIVE_RENDER_CACHE_VERSION}\0${PUBLIC_ROOT}\0`);
  for (const relativePath of RENDERER_DIGEST_FILES) {
    hash.update(relativePath);
    hash.update("\0");
    try {
      hash.update(import_node_fs.default.readFileSync(import_node_path.default.join(TOOL_ROOT, relativePath)));
    } catch {
      hash.update("<missing>");
    }
    hash.update("\0");
  }
  return hash.digest("hex");
}
function loadArchiveRenderCache(cachePath) {
  const entries = /* @__PURE__ */ new Map();
  try {
    if (!import_node_fs.default.existsSync(cachePath)) {
      return entries;
    }
    const parsed = JSON.parse(import_node_fs.default.readFileSync(cachePath, "utf8"));
    if (!(0, import_effect_runtime.isPlainObject)(parsed) || parsed.version !== ARCHIVE_RENDER_CACHE_VERSION || !(0, import_effect_runtime.isPlainObject)(parsed.entries)) {
      return entries;
    }
    for (const [key, value] of Object.entries(parsed.entries)) {
      if ((0, import_effect_runtime.isPlainObject)(value) && typeof value.htmlSha256 === "string" && typeof value.articleCount === "number" && Number.isInteger(value.articleCount) && value.articleCount >= 0 && isStringArray(value.sources) && isStringArray(value.cves) && isStringArray(value.headlines)) {
        entries.set(key, {
          htmlSha256: value.htmlSha256,
          articleCount: value.articleCount,
          sources: value.sources,
          cves: value.cves,
          headlines: value.headlines
        });
      }
    }
  } catch {
  }
  return entries;
}
function saveArchiveRenderCache(cachePath, entries) {
  try {
    while (entries.size > MAX_RENDER_CACHE_ENTRIES) {
      const oldestKey = entries.keys().next().value;
      if (oldestKey === void 0) break;
      entries.delete(oldestKey);
    }
    const payload = {
      version: ARCHIVE_RENDER_CACHE_VERSION,
      entries: Object.fromEntries(entries)
    };
    (0, import_effect_runtime.writeFileAtomicSync)(cachePath, `${JSON.stringify(payload)}
`);
  } catch {
  }
}
function writeFileIfChangedSync(filePath, content) {
  const nextBytes = Buffer.isBuffer(content) ? content : Buffer.from(content, "utf8");
  if (import_node_fs.default.existsSync(filePath)) {
    const existingBytes = import_node_fs.default.readFileSync(filePath);
    if (existingBytes.equals(nextBytes)) {
      return false;
    }
  }
  (0, import_effect_runtime.writeFileAtomicSync)(filePath, nextBytes);
  return true;
}
function escapeHtml(value) {
  return String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function validateArticle(article, index) {
  const candidate = article ?? {};
  (0, import_feed_content_policy.assertNoVirtualEventPromotions)([candidate]);
  const label = `Digest article ${index + 1}`;
  for (const field of ["title", "source", "link", "date"]) {
    if (!String(candidate[field] ?? "").trim()) {
      throw new Error(`${label} is missing ${field}`);
    }
  }
  const date = new Date(candidate.date);
  if (!Number.isFinite(date.getTime())) {
    throw new Error(`${label} has an invalid date`);
  }
  const link = (0, import_reporting_identity.normalizeArticleUrl)(candidate.link);
  return {
    id: (0, import_reporting_identity.articleFragment)(link),
    title: String(candidate.title).trim(),
    link,
    date: date.toISOString(),
    source: String(candidate.source).trim(),
    summary: String(candidate.summary ?? "").trim(),
    firstSeen: candidate.firstSeen ? new Date(candidate.firstSeen).toISOString() : void 0
  };
}
var canonicalArchiveArticle = validateArticle;
function listDigestIssueDates(outputRoot) {
  const archiveRoot = import_node_path.default.join(outputRoot, "archive");
  return import_node_fs.default.existsSync(archiveRoot) ? import_node_fs.default.readdirSync(archiveRoot, { withFileTypes: true }).filter((entry) => entry.isDirectory() && /^\d{4}-\d{2}-\d{2}$/.test(entry.name)).map((entry) => entry.name).sort() : [];
}
function summarizeArchiveIssue(issueDate, articles) {
  const sources = /* @__PURE__ */ new Set();
  const cves = /* @__PURE__ */ new Set();
  const headlines = [];
  const seenHeadlines = /* @__PURE__ */ new Set();
  for (const article of articles) {
    const source = typeof article.source === "string" ? article.source.trim() : "";
    if (source) {
      sources.add(source);
    }
    const title = typeof article.title === "string" ? article.title.trim() : "";
    if (title && !seenHeadlines.has(title)) {
      seenHeadlines.add(title);
      headlines.push(title);
    }
    const summary = typeof article.summary === "string" ? article.summary : "";
    const cveMatches = `${title} ${summary}`.match(ARCHIVE_CVE_PATTERN);
    if (cveMatches) {
      for (const match of cveMatches) {
        cves.add(match.toUpperCase());
      }
    }
  }
  return {
    issue_date: issueDate,
    article_count: articles.length,
    sources: Array.from(sources).sort(),
    cves: Array.from(cves).sort(),
    headlines
  };
}
function renderArchiveIndex(issues) {
  return (0, import_render_news_html.generateHTML)([], { view: { kind: "archive", issues } });
}
function writeArchiveIndex(outputRoot, precomputedIssues) {
  const issues = precomputedIssues ? [...precomputedIssues] : listDigestIssueDates(outputRoot).map((issueDate) => {
    const manifest = JSON.parse(
      import_node_fs.default.readFileSync(import_node_path.default.join(outputRoot, "archive", issueDate, "index.json"), "utf8")
    );
    return summarizeArchiveIssue(issueDate, manifest.articles);
  });
  writeFileIfChangedSync(import_node_path.default.join(outputRoot, "archive", "index.html"), renderArchiveIndex(issues));
  return issues.map((issue) => issue.issue_date);
}
function renderArchivePage(manifest, retainedIssueDates = []) {
  const insightContext = manifest.schema_version >= 2 ? (0, import_insight_sync_context.assertInsightSyncContext)(manifest.insight_context) : void 0;
  return (0, import_render_news_html.generateHTML)(manifest.articles, {
    generatedAt: manifest.generated_at ? new Date(manifest.generated_at) : /* @__PURE__ */ new Date(0),
    insightContext,
    retainedIssueDates,
    // Historical context stamps do not contain a verified current finding set.
    currentInsightCves: null,
    view: {
      kind: "issue",
      issueDate: manifest.issue_date,
      insightEditions: manifest.insight_editions === void 0 ? void 0 : (0, import_current_insight_findings.assertInsightEditions)(manifest.insight_editions, manifest.generated_at || "")
    }
  });
}
function decodeExistingManifestBytes(rawBytes, issueDate) {
  if (rawBytes === null) {
    return { schema_version: 1, issue_date: issueDate, generated_at: "", articles: [] };
  }
  const raw = JSON.parse(rawBytes.toString("utf8"));
  const decoded = decodeArchiveManifest(raw);
  if (import_effect_runtime.Result.isFailure(decoded) || decoded.success.issue_date !== issueDate) {
    throw new Error(`Existing digest archive ${issueDate} does not satisfy a supported schema version`);
  }
  if (decoded.success.schema_version === 2) {
    (0, import_insight_sync_context.assertInsightSyncContext)(decoded.success.insight_context);
    if (decoded.success.insight_editions !== void 0) {
      (0, import_current_insight_findings.assertInsightEditions)(decoded.success.insight_editions, decoded.success.generated_at);
    }
  }
  return raw;
}
function loadExistingManifest(manifestPath, issueDate) {
  const rawBytes = import_node_fs.default.existsSync(manifestPath) ? import_node_fs.default.readFileSync(manifestPath) : null;
  return decodeExistingManifestBytes(rawBytes, issueDate);
}
function refreshArchivePresentation(outputRoot) {
  const issueDates = listDigestIssueDates(outputRoot);
  if (issueDates.length === 0) {
    return issueDates;
  }
  const cachePath = import_node_path.default.join(resolveCacheDir(), ARCHIVE_RENDER_CACHE_FILENAME);
  const cacheEntries = loadArchiveRenderCache(cachePath);
  const rendererDigest = computeRendererDigest();
  const issueSummaries = [];
  let cacheDirty = false;
  for (let index = 0; index < issueDates.length; index += 1) {
    const issueDate = issueDates[index];
    const issueRoot = import_node_path.default.join(outputRoot, "archive", issueDate);
    const manifestPath = import_node_path.default.join(issueRoot, "index.json");
    const htmlPath = import_node_path.default.join(issueRoot, "index.html");
    const manifestBytes = import_node_fs.default.existsSync(manifestPath) ? import_node_fs.default.readFileSync(manifestPath) : null;
    const existingHtmlBytes = import_node_fs.default.existsSync(htmlPath) ? import_node_fs.default.readFileSync(htmlPath) : null;
    let cacheKey = null;
    if (manifestBytes !== null) {
      const prevDate = index > 0 ? issueDates[index - 1] : null;
      const nextDate = index + 1 < issueDates.length ? issueDates[index + 1] : null;
      const hash = import_node_crypto.default.createHash("sha256");
      hash.update(`v${ARCHIVE_RENDER_CACHE_VERSION}\0`);
      hash.update(rendererDigest);
      hash.update(`\0${issueDate}\0`);
      hash.update(JSON.stringify([prevDate, nextDate]));
      hash.update("\0");
      hash.update(manifestBytes);
      cacheKey = hash.digest("hex");
      const cached = cacheEntries.get(cacheKey);
      if (cached && existingHtmlBytes !== null && sha256Buffer(existingHtmlBytes) === cached.htmlSha256) {
        cacheEntries.delete(cacheKey);
        cacheEntries.set(cacheKey, cached);
        issueSummaries.push({
          issue_date: issueDate,
          article_count: cached.articleCount,
          sources: cached.sources,
          cves: cached.cves,
          headlines: cached.headlines
        });
        continue;
      }
    }
    const manifest = decodeExistingManifestBytes(manifestBytes, issueDate);
    const htmlBytes = Buffer.from(renderArchivePage(manifest, issueDates), "utf8");
    if (existingHtmlBytes === null || !existingHtmlBytes.equals(htmlBytes)) {
      (0, import_effect_runtime.writeFileAtomicSync)(htmlPath, htmlBytes);
    }
    const summary = summarizeArchiveIssue(issueDate, manifest.articles);
    if (cacheKey !== null) {
      cacheEntries.delete(cacheKey);
      cacheEntries.set(cacheKey, {
        htmlSha256: sha256Buffer(htmlBytes),
        articleCount: summary.article_count,
        sources: summary.sources ?? [],
        cves: summary.cves ?? [],
        headlines: summary.headlines ?? []
      });
      cacheDirty = true;
    }
    issueSummaries.push(summary);
  }
  writeArchiveIndex(outputRoot, issueSummaries);
  if (cacheDirty) {
    saveArchiveRenderCache(cachePath, cacheEntries);
  }
  return issueDates;
}
function writeSitemap(outputRoot, precomputedIssueDates) {
  const issueDates = precomputedIssueDates ? [...precomputedIssueDates] : listDigestIssueDates(outputRoot);
  const urls = [
    PUBLIC_ROOT,
    `${PUBLIC_ROOT}archive/`,
    ...issueDates.map((date) => `${PUBLIC_ROOT}archive/${date}/`)
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url>
    <loc>${escapeHtml(url)}</loc>
    <changefreq>daily</changefreq>
  </url>`).join("\n")}
</urlset>
`;
  writeFileIfChangedSync(import_node_path.default.join(outputRoot, "sitemap.xml"), xml);
}
function writeDigestArchive(options) {
  const { newsItems, outputRoot, generatedAt, insightContext } = options;
  if (!Array.isArray(newsItems)) {
    throw new Error("Digest archive input must be an array");
  }
  if (newsItems.length === 0) {
    throw new Error("Digest archive input must be a non-empty array");
  }
  const generated = new Date(generatedAt);
  if (!Number.isFinite(generated.getTime())) {
    throw new Error("Digest archive generatedAt must be a valid timestamp");
  }
  const validatedInsightContext = (0, import_insight_sync_context.assertInsightSyncContext)(insightContext);
  const issueDate = generated.toISOString().slice(0, 10);
  const issueRoot = import_node_path.default.join(outputRoot, "archive", issueDate);
  const manifestPath = import_node_path.default.join(issueRoot, "index.json");
  const previous = loadExistingManifest(manifestPath, issueDate);
  const byLink = new Map(
    previous.articles.map((article) => [
      (0, import_reporting_identity.normalizeArticleUrl)(article.link),
      validateArticle(article, 0)
    ])
  );
  newsItems.map(validateArticle).forEach((article) => byLink.set(article.link, article));
  const articles = Array.from(byLink.values()).sort(
    (left, right) => right.date.localeCompare(left.date) || left.link.localeCompare(right.link)
  );
  const editions = { ...previous.schema_version === 2 && previous.insight_editions };
  const current = (0, import_insight_sync_context.currentInsightEditions)(validatedInsightContext, options.currentInsightCves);
  for (const article of articles) {
    const [cve] = (0, import_article_facets.extractArticleCves)(article);
    if (cve && current[cve]) editions[cve] ??= current[cve];
  }
  const manifest = {
    schema_version: 2,
    issue_date: issueDate,
    generated_at: generated.toISOString(),
    insight_context: validatedInsightContext,
    insight_editions: editions,
    articles
  };
  import_node_fs.default.mkdirSync(issueRoot, { recursive: true });
  writeFileIfChangedSync(manifestPath, `${JSON.stringify(manifest, null, 2)}
`);
  const issueDates = refreshArchivePresentation(outputRoot);
  writeSitemap(outputRoot, issueDates);
  return { issueDate, issueRoot, issueDates, articleCount: articles.length };
}
function runDigestArchive(options = {}) {
  const outputRoot = options.outputRoot || import_node_path.default.resolve(__dirname, "..");
  const presentationOnly = options.presentationOnly ?? false;
  const newsItems = JSON.parse(import_node_fs.default.readFileSync(import_node_path.default.join(outputRoot, "news-data.json"), "utf8"));
  const feedInfo = JSON.parse(import_node_fs.default.readFileSync(import_node_path.default.join(outputRoot, "feed-info.json"), "utf8"));
  const configPath = import_node_path.default.join(outputRoot, "config/news-sources.json");
  const config = import_node_fs.default.existsSync(configPath) ? JSON.parse(import_node_fs.default.readFileSync(configPath, "utf8")) : null;
  const insightSnapshotPath = import_node_path.default.join(outputRoot, "sentryinsight-findings.json");
  const insightContextPath = import_node_path.default.join(outputRoot, "sentryinsight-context.json");
  const grcSnapshotPath = import_node_path.default.join(outputRoot, "grcinsight-findings.json");
  const grcContextPath = import_node_path.default.join(outputRoot, "grcinsight-context.json");
  const insightContext = (0, import_insight_sync_context.loadInsightSyncContext)(insightContextPath);
  const grcSyncContext = import_node_fs.default.existsSync(grcContextPath) ? (0, import_grc_sync_context.loadGrcSyncContext)(grcContextPath) : null;
  const generatedAt = new Date(feedInfo.lastUpdated);
  const currentInsightCves = import_node_fs.default.existsSync(insightSnapshotPath) ? (0, import_current_insight_findings.getCurrentInsightCves)((0, import_current_insight_findings.loadCurrentInsightFindings)(insightSnapshotPath), generatedAt) : null;
  const result = presentationOnly ? { issueDates: refreshArchivePresentation(outputRoot) } : writeDigestArchive({
    newsItems,
    outputRoot,
    generatedAt,
    currentInsightCves,
    insightContext
  });
  const currentGrcFragments = import_node_fs.default.existsSync(grcSnapshotPath) ? (0, import_current_grc_findings.getCurrentGrcFragments)((0, import_current_grc_findings.loadCurrentGrcFindings)(grcSnapshotPath), generatedAt) : null;
  const connectionsSnapshot = (0, import_reporting_connections.buildReportingConnections)({
    outputRoot,
    newsItems,
    generatedAt
  });
  const priorConnectionsByFragment = (0, import_reporting_connections.groupConnectionsBySourceFragment)(connectionsSnapshot);
  const preservedTelemetry = (0, import_exploitation_signals.loadPreservedExploitationTelemetry)(
    import_node_path.default.join(outputRoot, "cve-signals.json"),
    generatedAt.toISOString().slice(0, 10)
  );
  const exploitationSignals = (0, import_exploitation_signals.buildExploitationSignals)({
    outputRoot,
    newsItems,
    generatedAt,
    telemetry: preservedTelemetry
  });
  (0, import_reporting_connections.writeReportingConnectionsArtifact)({
    outputRoot,
    snapshot: connectionsSnapshot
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
  writeFileIfChangedSync(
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
      retainedIssueDates: result.issueDates,
      sourceHealth: feedInfo.sourceHealth
    })
  );
  (0, import_digest_bundle.writeDigestBundleArtifacts)({
    outputRoot,
    newsItems,
    config,
    feedInfo,
    generatedAt,
    insightContext,
    grcSyncContext,
    currentInsightCves,
    currentGrcFragments,
    connections: connectionsSnapshot,
    exploitationSignals,
    cveDiscoveryLeads
  });
  return { issueDates: result.issueDates };
}
function main() {
  const result = runDigestArchive({
    presentationOnly: process.argv.includes("--presentation-only")
  });
  console.log(`Rendered reader and ${result.issueDates.length} retained issues`);
}
if (require.main === module) {
  try {
    main();
  } catch (error) {
    console.error(`Error generating digest archive: ${error instanceof Error ? error.message : String(error)}`);
    process.exit(1);
  }
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  PUBLIC_ROOT,
  RENDERER_DIGEST_FILES,
  articleFragment,
  canonicalArchiveArticle,
  listDigestIssueDates,
  normalizeArticleUrl,
  refreshArchivePresentation,
  renderArchiveIndex,
  renderArchivePage,
  runDigestArchive,
  summarizeArchiveIssue,
  writeArchiveIndex,
  writeDigestArchive
});
