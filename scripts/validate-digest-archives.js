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

// src/validate-digest-archives.ts
var validate_digest_archives_exports = {};
__export(validate_digest_archives_exports, {
  VALIDATOR_DIGEST_FILES: () => VALIDATOR_DIGEST_FILES,
  validateDigestArchives: () => validateDigestArchives
});
module.exports = __toCommonJS(validate_digest_archives_exports);
var import_node_crypto = __toESM(require("node:crypto"));
var import_node_fs = __toESM(require("node:fs"));
var import_node_path = __toESM(require("node:path"));
var cheerio = __toESM(require("cheerio"));
var import_effect_runtime = require("./effect-runtime");
var import_generated_artifact_contracts = require("./generated-artifact-contracts");
var import_render_news_html = require("./render-news-html");
var import_news_data_contract = require("./news-data-contract");
var import_reporting_identity = require("./reporting-identity");
var import_current_insight_findings = require("./current-insight-findings");
var import_insight_sync_context = require("./insight-sync-context");
var import_feed_content_policy = require("./feed-content-policy");
var import_artifact_inspection = require("./artifact-inspection");
var VALIDATION_CACHE_VERSION = 1;
var VALIDATION_CACHE_FILENAME = "validate-artifacts-v1.json";
var MAX_VALIDATION_CACHE_ENTRIES = 512;
var TOOL_ROOT = import_node_path.default.resolve(__dirname, "..");
var VALIDATOR_DIGEST_FILES = [
  "scripts/validate-artifacts.js",
  "scripts/artifact-inspection.js",
  "scripts/validate-digest-archives.js",
  "scripts/validate-dashboard.js",
  "scripts/news-data-contract.js",
  "scripts/article-facets.js",
  "scripts/render-reader-script.js",
  "scripts/render-news-html.js",
  "scripts/feed-content-policy.js",
  "scripts/generated-artifact-contracts.js",
  "scripts/reporting-identity.js",
  "scripts/reporting-connections.js",
  "scripts/insight-sync-context.js",
  "scripts/public-site.js",
  "scripts/source-health.js",
  "scripts/source-config-contract.js",
  "scripts/current-insight-findings.js",
  "scripts/current-grc-findings.js",
  "scripts/exploitation-signals.js",
  "scripts/exploitation-signal-model.js",
  "scripts/exploitation-telemetry.js",
  "scripts/validate-exploitation-signals.js",
  "scripts/effect-runtime.js",
  "publication/site.json",
  "publication/kit/config.js",
  "publication/kit/_runtime.js",
  "scripts/install-selector-compat.mjs",
  "package-lock.json"
];
function resolveCacheDir() {
  const configured = process.env.SENTRYDIGEST_CACHE_DIR?.trim();
  if (configured) {
    return import_node_path.default.resolve(configured);
  }
  return import_node_path.default.join(TOOL_ROOT, ".cache");
}
function computeValidatorDigest() {
  const hash = import_node_crypto.default.createHash("sha256");
  hash.update(`v${VALIDATION_CACHE_VERSION}\0${import_generated_artifact_contracts.SITE_METADATA_CONTRACT.publicSiteUrl}\0`);
  for (const relativePath of VALIDATOR_DIGEST_FILES) {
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
function loadValidationCache(cachePath) {
  const entries = /* @__PURE__ */ new Set();
  try {
    if (!import_node_fs.default.existsSync(cachePath)) {
      return entries;
    }
    const parsed = JSON.parse(import_node_fs.default.readFileSync(cachePath, "utf8"));
    if (!(0, import_effect_runtime.isPlainObject)(parsed) || parsed.version !== VALIDATION_CACHE_VERSION || !Array.isArray(parsed.keys)) {
      return entries;
    }
    for (const key of parsed.keys) {
      if (typeof key === "string") {
        entries.add(key);
      }
    }
  } catch {
  }
  return entries;
}
function saveValidationCache(cachePath, entries) {
  try {
    while (entries.size > MAX_VALIDATION_CACHE_ENTRIES) {
      const oldestKey = entries.values().next().value;
      if (oldestKey === void 0) break;
      entries.delete(oldestKey);
    }
    const payload = {
      version: VALIDATION_CACHE_VERSION,
      keys: Array.from(entries)
    };
    (0, import_effect_runtime.writeFileAtomicSync)(cachePath, `${JSON.stringify(payload)}
`);
  } catch {
  }
}
function validateDigestArchives(repoRoot, sitemapXml, failures, options = {}) {
  const currentInsightContext = options.currentInsightContext || null;
  const currentIssueDate = options.currentIssueDate || null;
  const archiveRoot = import_node_path.default.join(repoRoot, "archive");
  if (!import_node_fs.default.existsSync(archiveRoot)) {
    return [];
  }
  const entries = import_node_fs.default.readdirSync(archiveRoot, { withFileTypes: true });
  const issueDates = [];
  for (const entry of entries) {
    if (entry.isFile() && entry.name === "index.html") {
      continue;
    }
    if (!entry.isDirectory() || !/^\d{4}-\d{2}-\d{2}$/.test(entry.name)) {
      (0, import_artifact_inspection.fail)(failures, `archive contains unexpected entry ${entry.name}`);
      continue;
    }
    issueDates.push(entry.name);
  }
  issueDates.sort();
  if (issueDates.length > 0) {
    const cachePath = import_node_path.default.join(resolveCacheDir(), VALIDATION_CACHE_FILENAME);
    const cacheEntries = loadValidationCache(cachePath);
    const validatorDigest = computeValidatorDigest();
    let cacheDirty = false;
    for (let issueIndex = 0; issueIndex < issueDates.length; issueIndex += 1) {
      const issueDate = issueDates[issueIndex];
      const issueRoot = import_node_path.default.join(archiveRoot, issueDate);
      const manifestPath = import_node_path.default.join(issueRoot, "index.json");
      const issueHtmlPath = import_node_path.default.join(issueRoot, "index.html");
      const manifestBytes = import_node_fs.default.existsSync(manifestPath) ? import_node_fs.default.readFileSync(manifestPath) : null;
      const issueHtmlBytes = import_node_fs.default.existsSync(issueHtmlPath) ? import_node_fs.default.readFileSync(issueHtmlPath) : null;
      const isCurrentIssue = issueDate === currentIssueDate;
      let cacheKey = null;
      if (manifestBytes !== null && issueHtmlBytes !== null) {
        const prevDate = issueIndex > 0 ? issueDates[issueIndex - 1] : null;
        const nextDate = issueIndex + 1 < issueDates.length ? issueDates[issueIndex + 1] : null;
        const hash = import_node_crypto.default.createHash("sha256");
        hash.update(`v${VALIDATION_CACHE_VERSION}\0`);
        hash.update(validatorDigest);
        hash.update(`\0${issueDate}\0`);
        hash.update(JSON.stringify([prevDate, nextDate]));
        hash.update(`\0${isCurrentIssue ? "current" : "historical"}\0`);
        hash.update(isCurrentIssue ? JSON.stringify(currentInsightContext) : "");
        hash.update("\0");
        hash.update(manifestBytes);
        hash.update("\0");
        hash.update(issueHtmlBytes);
        cacheKey = hash.digest("hex");
        if (cacheEntries.has(cacheKey)) {
          cacheEntries.delete(cacheKey);
          cacheEntries.add(cacheKey);
          continue;
        }
      }
      const issueFailures = [];
      let manifest = null;
      if (manifestBytes === null) {
        (0, import_artifact_inspection.fail)(
          issueFailures,
          `archive/${issueDate}/index.json is missing at ${import_node_path.default.relative(repoRoot, manifestPath)}`
        );
      } else {
        try {
          manifest = JSON.parse(manifestBytes.toString("utf8"));
        } catch (error) {
          (0, import_artifact_inspection.fail)(
            issueFailures,
            `archive/${issueDate}/index.json is not valid JSON: ${error instanceof Error ? error.message : String(error)}`
          );
        }
      }
      let issueHtml = null;
      if (issueHtmlBytes === null) {
        (0, import_artifact_inspection.fail)(
          issueFailures,
          `archive/${issueDate}/index.html is missing at ${import_node_path.default.relative(repoRoot, issueHtmlPath)}`
        );
      } else {
        issueHtml = issueHtmlBytes.toString("utf8");
      }
      if (!(0, import_effect_runtime.isPlainObject)(manifest) || !issueHtml) {
        failures.push(...issueFailures);
        continue;
      }
      const schemaVersion = manifest.schema_version;
      const expectedKeys = schemaVersion === 1 ? ["articles", "generated_at", "issue_date", "schema_version"] : ["articles", "generated_at", "insight_context", "issue_date", "schema_version"];
      if (schemaVersion === 2 && manifest.insight_editions !== void 0) {
        expectedKeys.push("insight_editions");
        expectedKeys.sort();
      }
      if (schemaVersion !== 1 && schemaVersion !== 2 || JSON.stringify(Object.keys(manifest).sort()) !== JSON.stringify(expectedKeys) || manifest.issue_date !== issueDate || !import_effect_runtime.Predicate.isString(manifest.generated_at) || !(0, import_news_data_contract.isValidDate)(manifest.generated_at) || !Array.isArray(manifest.articles)) {
        (0, import_artifact_inspection.fail)(issueFailures, `archive/${issueDate}/index.json must satisfy a supported dated archive schema`);
        failures.push(...issueFailures);
        continue;
      }
      if (!manifest.generated_at.startsWith(`${issueDate}T`)) {
        (0, import_artifact_inspection.fail)(issueFailures, `archive/${issueDate}/index.json generated_at must use its UTC issue date`);
      }
      const $ = cheerio.load(issueHtml);
      (0, import_artifact_inspection.validateHtmlPromotionExclusions)($, `archive/${issueDate}/index.html`, issueFailures);
      (0, import_artifact_inspection.validateArticleHrefSafety)($, `archive/${issueDate}/index.html`, issueFailures);
      const expectedCanonical = `${import_generated_artifact_contracts.SITE_METADATA_CONTRACT.publicSiteUrl}archive/${issueDate}/`;
      if ($('link[rel="canonical"]').attr("href") !== expectedCanonical) {
        (0, import_artifact_inspection.fail)(issueFailures, `archive/${issueDate}/index.html must publish its dated canonical URL`);
      }
      if (issueHtml.includes("fetch(") || $("main article h2 a").length !== manifest.articles.length) {
        (0, import_artifact_inspection.fail)(issueFailures, `archive/${issueDate}/index.html must remain meaningful without JavaScript`);
      }
      if (schemaVersion === 1 && isCurrentIssue) {
        (0, import_artifact_inspection.fail)(issueFailures, `archive/${issueDate}/index.json must stamp current SentryInsight context using schema version 2`);
      }
      if (schemaVersion === 2) {
        try {
          const archiveContext = (0, import_insight_sync_context.assertInsightSyncContext)(manifest.insight_context);
          if (manifest.insight_editions !== void 0) {
            (0, import_current_insight_findings.assertInsightEditions)(manifest.insight_editions, manifest.generated_at);
          }
          const expectedContextLine = (0, import_render_news_html.renderInsightContext)(archiveContext);
          const hasContextLine = issueHtml.includes('class="insight-context"');
          if (archiveContext.mode === "current" ? hasContextLine : !issueHtml.includes(expectedContextLine)) {
            (0, import_artifact_inspection.fail)(issueFailures, `archive/${issueDate}/index.html must render its stamped SentryInsight context honestly`);
          }
          if (isCurrentIssue && JSON.stringify(archiveContext) !== JSON.stringify(currentInsightContext)) {
            (0, import_artifact_inspection.fail)(issueFailures, `archive/${issueDate}/index.json context must match sentryinsight-context.json`);
          }
        } catch (error) {
          (0, import_artifact_inspection.fail)(issueFailures, `archive/${issueDate}/index.json insight context is invalid: ${error instanceof Error ? error.message : String(error)}`);
        }
      }
      if ($("article.reporting-item").length !== manifest.articles.length) {
        (0, import_artifact_inspection.fail)(issueFailures, `archive/${issueDate}/index.html article count must match index.json`);
      }
      const seenIds = /* @__PURE__ */ new Set();
      manifest.articles.forEach((article, index) => {
        const label = `archive/${issueDate} article ${index + 1}`;
        const record = article ?? {};
        if ((0, import_feed_content_policy.isVirtualEventPromotion)(record)) {
          (0, import_artifact_inspection.fail)(issueFailures, `${label} must exclude virtual event promotions as whole records`);
        }
        try {
          const normalizedLink = (0, import_reporting_identity.normalizeArticleUrl)(record.link);
          const expectedId = (0, import_reporting_identity.articleFragment)(normalizedLink);
          if (record.id !== expectedId || seenIds.has(expectedId)) {
            (0, import_artifact_inspection.fail)(issueFailures, `${label} must use a unique URL-derived reporting ID`);
          }
          seenIds.add(expectedId);
          const card = $(`article#${expectedId}`);
          if (card.length !== 1) {
            (0, import_artifact_inspection.fail)(issueFailures, `${label} is missing its rendered stable fragment`);
            return;
          }
          const sourceLink = card.find("h2 a").first();
          if ((0, import_reporting_identity.normalizeArticleUrl)(sourceLink.attr("href")) !== normalizedLink || sourceLink.attr("rel") !== "noopener noreferrer") {
            (0, import_artifact_inspection.fail)(issueFailures, `${label} rendered source link must match its safe original URL`);
          }
        } catch (error) {
          (0, import_artifact_inspection.fail)(issueFailures, `${label} is invalid: ${error instanceof Error ? error.message : String(error)}`);
        }
      });
      if (issueFailures.length > 0) {
        failures.push(...issueFailures);
      } else if (cacheKey !== null) {
        cacheEntries.delete(cacheKey);
        cacheEntries.add(cacheKey);
        cacheDirty = true;
      }
    }
    if (cacheDirty) {
      saveValidationCache(cachePath, cacheEntries);
    }
  }
  const archiveIndex = (0, import_artifact_inspection.readText)(
    "archive/index.html",
    import_node_path.default.join(archiveRoot, "index.html"),
    repoRoot,
    failures
  );
  if (archiveIndex) {
    const $ = cheerio.load(archiveIndex);
    if ($('link[rel="canonical"]').attr("href") !== `${import_generated_artifact_contracts.SITE_METADATA_CONTRACT.publicSiteUrl}archive/` || archiveIndex.includes("fetch(")) {
      (0, import_artifact_inspection.fail)(failures, "archive/index.html must be a canonical no-JavaScript issue index");
    }
    const actualDates = $("main ol a[href]").map((_, element) => $(element).attr("href") || "").get().map((href) => /^\.\/(\d{4}-\d{2}-\d{2})\/$/.exec(href)?.[1]).filter((date) => Boolean(date));
    if (JSON.stringify(actualDates) !== JSON.stringify(issueDates.slice().sort().reverse())) {
      (0, import_artifact_inspection.fail)(failures, "archive/index.html links must match retained digest issues newest first");
    }
  }
  if (sitemapXml) {
    const expected = [
      `${import_generated_artifact_contracts.SITE_METADATA_CONTRACT.publicSiteUrl}archive/`,
      ...issueDates.sort().map((date) => `${import_generated_artifact_contracts.SITE_METADATA_CONTRACT.publicSiteUrl}archive/${date}/`)
    ];
    const $xml = cheerio.load(sitemapXml, { xmlMode: true });
    const actual = $xml("urlset > url > loc").map((_, element) => $xml(element).text().trim()).get().slice(1);
    if (JSON.stringify(actual) !== JSON.stringify(expected)) {
      (0, import_artifact_inspection.fail)(failures, "sitemap.xml archive URLs must match the archive index and retained digest archive directories");
    }
  }
  return issueDates.sort();
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  VALIDATOR_DIGEST_FILES,
  validateDigestArchives
});
