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

// src/digest-bundle.ts
var digest_bundle_exports = {};
__export(digest_bundle_exports, {
  DIGEST_BUNDLE_ITEM_KEYS: () => DIGEST_BUNDLE_ITEM_KEYS,
  DIGEST_BUNDLE_SCHEMA_VERSION: () => DIGEST_BUNDLE_SCHEMA_VERSION,
  DIGEST_BUNDLE_SOURCE_HEALTH_KEYS: () => DIGEST_BUNDLE_SOURCE_HEALTH_KEYS,
  DIGEST_BUNDLE_TOP_LEVEL_KEYS: () => DIGEST_BUNDLE_TOP_LEVEL_KEYS,
  NEWSLETTER_URL: () => import_generated_artifact_contracts.NEWSLETTER_URL,
  PORTFOLIO_URL: () => PORTFOLIO_URL,
  SENTRYSEARCH_URL: () => SENTRYSEARCH_URL,
  assertDigestBundle: () => assertDigestBundle,
  buildDigestBundle: () => buildDigestBundle,
  canonicalUrlSha256: () => canonicalUrlSha256,
  computeSourceHealthSummary: () => computeSourceHealthSummary,
  deriveItemCategories: () => deriveItemCategories,
  extractCanonicalCves: () => extractCanonicalCves,
  isValidUtcDateString: () => isValidUtcDateString,
  normalizeReportingUrl: () => normalizeReportingUrl,
  renderLlmsTxt: () => renderLlmsTxt,
  renderMarkdownTwin: () => renderMarkdownTwin,
  renderRobotsTxt: () => renderRobotsTxt,
  reportingFragment: () => reportingFragment,
  sentrydigestIssueDate: () => sentrydigestIssueDate,
  sentrydigestIssueUrl: () => sentrydigestIssueUrl,
  sentrydigestItemUrl: () => sentrydigestItemUrl,
  validateDigestBundle: () => validateDigestBundle,
  writeDigestBundleArtifacts: () => writeDigestBundleArtifacts
});
module.exports = __toCommonJS(digest_bundle_exports);
var import_node_crypto = __toESM(require("node:crypto"));
var import_node_fs = __toESM(require("node:fs"));
var import_node_path = __toESM(require("node:path"));
var import_effect_runtime = require("./effect-runtime");
var import_feed_content_policy = require("./feed-content-policy");
var import_generated_artifact_contracts = require("./generated-artifact-contracts");
var import_public_site = require("./public-site");
var import_reporting_identity = require("./reporting-identity");
var import_render_news_html = require("./render-news-html");
var import_source_health = require("./source-health");
var import_source_config_contract = require("./source-config-contract");
var import_current_insight_findings = require("./current-insight-findings");
var import_insight_sync_context = require("./insight-sync-context");
var import_current_grc_findings = require("./current-grc-findings");
var import_grc_sync_context = require("./grc-sync-context");
var import_reporting_connections = require("./reporting-connections");
var import_exploitation_signals = require("./exploitation-signals");
var import_exploitation_signal_model = require("./exploitation-signal-model");
var import_cve_discovery_leads = require("./cve-discovery-leads");
var DIGEST_BUNDLE_SCHEMA_VERSION = 1;
var SENTRYSEARCH_URL = "https://sentrysearch.ricomanifesto.com/";
var PORTFOLIO_URL = "https://ricomanifesto.com/";
var DIGEST_BUNDLE_TOP_LEVEL_KEYS = Object.freeze([
  "generated_at",
  "issue_date",
  "issue_url",
  "items",
  "schema_version",
  "source_health_summary"
]);
var DIGEST_BUNDLE_SOURCE_HEALTH_KEYS = Object.freeze([
  "configured_sources",
  "contributing_sources",
  "enabled_sources"
]);
var DIGEST_BUNDLE_ITEM_KEYS = Object.freeze([
  "canonical_url_sha256",
  "categories",
  "cves",
  "digest_item_url",
  "published_at",
  "reporting_fragment",
  "source_name",
  "summary",
  "title",
  "url"
]);
var ISSUE_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
var SHA256_PATTERN = /^[0-9a-f]{64}$/;
var REPORTING_FRAGMENT_PATTERN = /^#reporting-[0-9a-f]{12}$/;
var CVE_PATTERN = /^CVE-\d{4}-\d{4,}$/;
function compareAscii(left, right) {
  return left < right ? -1 : left > right ? 1 : 0;
}
function normalizeSiteOrigin(siteOrigin = (0, import_public_site.emittedOrigin)("SentryDigest")) {
  const parsed = new URL(siteOrigin);
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error("Site origin must use http or https");
  }
  const normalized = parsed.toString();
  return normalized.endsWith("/") ? normalized : `${normalized}/`;
}
function parseValidDate(value, label) {
  if (value === null || value === void 0 || value === "") {
    throw new Error(`${label} must be a valid timestamp`);
  }
  const parsed = value instanceof Date ? new Date(value.getTime()) : new Date(value);
  if (!Number.isFinite(parsed.getTime())) {
    throw new Error(`${label} must be a valid timestamp`);
  }
  return parsed;
}
function isValidUtcDateString(value) {
  if (!import_effect_runtime.Predicate.isString(value) || !ISSUE_DATE_PATTERN.test(value)) {
    return false;
  }
  const parsed = /* @__PURE__ */ new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}
function normalizeReportingUrl(value) {
  return (0, import_reporting_identity.normalizeArticleUrl)(value);
}
function canonicalUrlSha256(value) {
  const normalized = normalizeReportingUrl(value);
  return import_node_crypto.default.createHash("sha256").update(normalized, "utf8").digest("hex");
}
function reportingFragment(value) {
  return `#${(0, import_reporting_identity.articleFragment)(normalizeReportingUrl(value))}`;
}
function sentrydigestIssueDate(generatedAt) {
  return parseValidDate(generatedAt, "generatedAt").toISOString().slice(0, 10);
}
function sentrydigestIssueUrl(siteOrigin = (0, import_public_site.emittedOrigin)("SentryDigest"), issueDate) {
  if (!isValidUtcDateString(issueDate)) {
    throw new Error(`Invalid SentryDigest issue_date: ${String(issueDate)}`);
  }
  return `${normalizeSiteOrigin(siteOrigin)}archive/${issueDate}/`;
}
function sentrydigestItemUrl(siteOrigin, issueDate, articleUrl) {
  return `${sentrydigestIssueUrl(siteOrigin, issueDate)}${reportingFragment(articleUrl)}`;
}
function extractCanonicalCves(article) {
  return (0, import_render_news_html.extractArticleCves)({
    title: import_effect_runtime.Predicate.isString(article?.title) ? article.title : "",
    summary: import_effect_runtime.Predicate.isString(article?.summary) ? article.summary : "",
    link: import_effect_runtime.Predicate.isString(article?.link) ? article.link : ""
  });
}
function deriveItemCategories(article) {
  const facets = (0, import_render_news_html.deriveArticleFacets)(article);
  return Array.from(new Set(facets.tags.filter((tag) => Boolean(tag && tag.trim())))).sort(compareAscii);
}
function computeSourceHealthSummary(newsItems, config, feedInfo) {
  const contributingNames = new Set(
    newsItems.map((item) => import_effect_runtime.Predicate.isString(item?.source) ? item.source.trim() : "").filter(Boolean)
  );
  const contributing_sources = contributingNames.size;
  if (config && Array.isArray(config.sources)) {
    const configured_sources = config.sources.length;
    const enabled_sources = config.sources.filter(
      (source) => (0, import_effect_runtime.isPlainObject)(source) && source.enabled === true
    ).length;
    return {
      configured_sources,
      enabled_sources,
      contributing_sources
    };
  }
  if (feedInfo && Array.isArray(feedInfo.sourceHealth)) {
    const count = feedInfo.sourceHealth.length;
    return {
      configured_sources: count,
      enabled_sources: count,
      contributing_sources
    };
  }
  return {
    configured_sources: contributing_sources,
    enabled_sources: contributing_sources,
    contributing_sources
  };
}
function resolveGeneratedAtIso(options) {
  const candidates = [
    [options.generatedAt, "generatedAt"],
    [options.feedInfo?.lastUpdated, "feedInfo.lastUpdated"],
    [options.config?.settings?.lastUpdated, "config.settings.lastUpdated"]
  ];
  for (const [candidate, label] of candidates) {
    if (candidate !== void 0 && candidate !== null && candidate !== "") {
      return parseValidDate(candidate, label).toISOString();
    }
  }
  throw new Error("Digest bundle requires a deterministic generatedAt or lastUpdated timestamp");
}
function buildDigestBundle(options) {
  const { newsItems, config = null, feedInfo = null, siteOrigin = (0, import_public_site.emittedOrigin)("SentryDigest") } = options;
  if (!Array.isArray(newsItems) || newsItems.length === 0) {
    throw new Error("Digest bundle requires a non-empty newsItems array");
  }
  (0, import_feed_content_policy.assertNoVirtualEventPromotions)(newsItems);
  const generatedAt = resolveGeneratedAtIso(options);
  const issueDate = sentrydigestIssueDate(generatedAt);
  const issueUrl = sentrydigestIssueUrl(siteOrigin, issueDate);
  const sourceHealthSummary = computeSourceHealthSummary(newsItems, config, feedInfo);
  const items = newsItems.map((article, index) => {
    const label = `Digest bundle item ${index + 1}`;
    const title = import_effect_runtime.Predicate.isString(article?.title) ? article.title.trim() : "";
    const summary = import_effect_runtime.Predicate.isString(article?.summary) ? article.summary.trim() : "";
    const sourceName = import_effect_runtime.Predicate.isString(article?.source) ? article.source.trim() : "";
    if (!title) {
      throw new Error(`${label} is missing title`);
    }
    if (!sourceName) {
      throw new Error(`${label} is missing source`);
    }
    const publishedAt = parseValidDate(article?.date, `${label} date`).toISOString();
    const url = normalizeReportingUrl(article?.link);
    const sha256 = canonicalUrlSha256(url);
    const fragment = `#reporting-${sha256.slice(0, 12)}`;
    const digestItemUrl = `${issueUrl}${fragment}`;
    const normalizedArticle = {
      ...article,
      title,
      summary,
      source: sourceName,
      link: url,
      date: publishedAt
    };
    return {
      url,
      canonical_url_sha256: sha256,
      reporting_fragment: fragment,
      digest_item_url: digestItemUrl,
      title,
      summary,
      source_name: sourceName,
      published_at: publishedAt,
      categories: deriveItemCategories(normalizedArticle),
      cves: extractCanonicalCves(normalizedArticle)
    };
  });
  return {
    schema_version: DIGEST_BUNDLE_SCHEMA_VERSION,
    issue_date: issueDate,
    issue_url: issueUrl,
    generated_at: generatedAt,
    source_health_summary: sourceHealthSummary,
    items
  };
}
function validateDigestBundle(bundle, options = {}) {
  const failures = [];
  const siteOrigin = normalizeSiteOrigin(options.siteOrigin || import_generated_artifact_contracts.SITE_METADATA_CONTRACT.publicSiteUrl);
  if (!(0, import_effect_runtime.isPlainObject)(bundle)) {
    failures.push("digest-bundle.json must be a JSON object");
    return failures;
  }
  const actualKeys = Object.keys(bundle).sort(compareAscii);
  if (JSON.stringify(actualKeys) !== JSON.stringify(DIGEST_BUNDLE_TOP_LEVEL_KEYS)) {
    failures.push("digest-bundle.json has an unexpected top-level shape");
  }
  if (bundle.schema_version !== DIGEST_BUNDLE_SCHEMA_VERSION) {
    failures.push("digest-bundle.json schema_version must be 1");
  }
  let validGeneratedAt = null;
  if (!import_effect_runtime.Predicate.isString(bundle.generated_at)) {
    failures.push("digest-bundle.json generated_at must be an ISO-8601 UTC timestamp");
  } else {
    const parsed = new Date(bundle.generated_at);
    if (!Number.isFinite(parsed.getTime()) || parsed.toISOString() !== bundle.generated_at) {
      failures.push("digest-bundle.json generated_at must be a valid canonical ISO-8601 UTC timestamp");
    } else {
      validGeneratedAt = bundle.generated_at;
    }
  }
  const validIssueDate = isValidUtcDateString(bundle.issue_date);
  if (!validIssueDate) {
    failures.push("digest-bundle.json issue_date must be a valid UTC YYYY-MM-DD date");
  } else if (validGeneratedAt && validGeneratedAt.slice(0, 10) !== bundle.issue_date) {
    failures.push("digest-bundle.json issue_date must match the UTC date of generated_at");
  }
  if (options.feedInfo && import_effect_runtime.Predicate.isString(options.feedInfo.lastUpdated)) {
    const feedInfoDate = new Date(options.feedInfo.lastUpdated);
    if (Number.isFinite(feedInfoDate.getTime()) && validGeneratedAt && validGeneratedAt !== feedInfoDate.toISOString()) {
      failures.push(
        `digest-bundle.json generated_at ${validGeneratedAt} must match feed-info.json lastUpdated ${feedInfoDate.toISOString()}`
      );
    }
  }
  if (validIssueDate) {
    const expectedIssueUrl = sentrydigestIssueUrl(siteOrigin, bundle.issue_date);
    if (bundle.issue_url !== expectedIssueUrl) {
      failures.push(`digest-bundle.json issue_url must match ${expectedIssueUrl}`);
    }
  }
  if (!(0, import_effect_runtime.isPlainObject)(bundle.source_health_summary)) {
    failures.push("digest-bundle.json source_health_summary must be an object");
  } else {
    const summaryKeys = Object.keys(bundle.source_health_summary).sort(compareAscii);
    if (JSON.stringify(summaryKeys) !== JSON.stringify(DIGEST_BUNDLE_SOURCE_HEALTH_KEYS)) {
      failures.push("digest-bundle.json source_health_summary has an unexpected shape");
    }
    const { configured_sources, enabled_sources, contributing_sources } = bundle.source_health_summary;
    const isNonNegInt = (v) => typeof v === "number" && Number.isInteger(v) && v >= 0;
    if (!isNonNegInt(configured_sources) || !isNonNegInt(enabled_sources) || !isNonNegInt(contributing_sources)) {
      failures.push("digest-bundle.json source_health_summary fields must be non-negative integers");
    } else {
      if (enabled_sources > configured_sources) {
        failures.push("digest-bundle.json enabled_sources cannot exceed configured_sources");
      }
      if (contributing_sources > enabled_sources) {
        failures.push("digest-bundle.json contributing_sources cannot exceed enabled_sources");
      }
      if (Array.isArray(options.newsData)) {
        const expectedSummary = computeSourceHealthSummary(
          options.newsData.filter((item) => (0, import_effect_runtime.isPlainObject)(item)),
          (0, import_effect_runtime.isPlainObject)(options.config) ? options.config : null,
          options.feedInfo
        );
        if (JSON.stringify(bundle.source_health_summary) !== JSON.stringify(expectedSummary)) {
          failures.push("digest-bundle.json source_health_summary must match configured and contributing sources");
        }
      }
    }
  }
  if (!Array.isArray(bundle.items) || bundle.items.length === 0) {
    failures.push("digest-bundle.json items must be a non-empty array");
    return failures;
  }
  if (Array.isArray(options.newsData) && bundle.items.length !== options.newsData.length) {
    failures.push(`digest-bundle.json has ${bundle.items.length} items, expected ${options.newsData.length}`);
  }
  bundle.items.forEach((rawItem, index) => {
    const label = `digest-bundle.json item ${index + 1}`;
    if (!(0, import_effect_runtime.isPlainObject)(rawItem)) {
      failures.push(`${label} must be an object`);
      return;
    }
    const itemKeys = Object.keys(rawItem).sort(compareAscii);
    if (JSON.stringify(itemKeys) !== JSON.stringify(DIGEST_BUNDLE_ITEM_KEYS)) {
      failures.push(`${label} has an unexpected shape`);
    }
    if ((0, import_feed_content_policy.isVirtualEventPromotion)({
      title: rawItem.title,
      summary: rawItem.summary,
      link: rawItem.url
    })) {
      failures.push(`${label} must exclude virtual event promotions as whole records`);
    }
    let normalizedUrl = null;
    if (!import_effect_runtime.Predicate.isString(rawItem.url)) {
      failures.push(`${label} url must be a canonical http(s) URL`);
    } else {
      try {
        const canonical = normalizeReportingUrl(rawItem.url);
        if (rawItem.url !== canonical) {
          failures.push(`${label} url must already be normalized to ${canonical}`);
        } else {
          normalizedUrl = canonical;
        }
      } catch {
        failures.push(`${label} url must be a valid credential-free http(s) URL`);
      }
    }
    if (normalizedUrl) {
      const expectedSha = canonicalUrlSha256(normalizedUrl);
      if (!import_effect_runtime.Predicate.isString(rawItem.canonical_url_sha256) || !SHA256_PATTERN.test(rawItem.canonical_url_sha256) || rawItem.canonical_url_sha256 !== expectedSha) {
        failures.push(`${label} canonical_url_sha256 must match SHA-256 of canonical url`);
      }
      const expectedFragment = `#reporting-${expectedSha.slice(0, 12)}`;
      if (!import_effect_runtime.Predicate.isString(rawItem.reporting_fragment) || !REPORTING_FRAGMENT_PATTERN.test(rawItem.reporting_fragment) || rawItem.reporting_fragment !== expectedFragment) {
        failures.push(`${label} reporting_fragment must match ${expectedFragment}`);
      }
      if (validIssueDate) {
        const expectedItemUrl = sentrydigestItemUrl(siteOrigin, bundle.issue_date, normalizedUrl);
        if (rawItem.digest_item_url !== expectedItemUrl) {
          failures.push(`${label} digest_item_url must match ${expectedItemUrl}`);
        }
      }
    }
    if (!import_effect_runtime.Predicate.isString(rawItem.title) || !rawItem.title.trim()) {
      failures.push(`${label} title must be a non-empty string`);
    }
    if (!import_effect_runtime.Predicate.isString(rawItem.summary)) {
      failures.push(`${label} summary must be a string`);
    }
    if (!import_effect_runtime.Predicate.isString(rawItem.source_name) || !rawItem.source_name.trim()) {
      failures.push(`${label} source_name must be a non-empty string`);
    }
    if (!import_effect_runtime.Predicate.isString(rawItem.published_at)) {
      failures.push(`${label} published_at must be an ISO-8601 UTC timestamp`);
    } else {
      const parsedPublished = new Date(rawItem.published_at);
      if (!Number.isFinite(parsedPublished.getTime()) || parsedPublished.toISOString() !== rawItem.published_at) {
        failures.push(`${label} published_at must be a canonical ISO-8601 UTC timestamp`);
      }
    }
    if (!Array.isArray(rawItem.categories)) {
      failures.push(`${label} categories must be an array`);
    } else {
      const cats = rawItem.categories;
      const validStrings = cats.every((c) => import_effect_runtime.Predicate.isString(c) && Boolean(c.trim()));
      const sortedUnique = Array.from(new Set(cats)).sort(compareAscii);
      if (!validStrings || JSON.stringify(cats) !== JSON.stringify(sortedUnique)) {
        failures.push(`${label} categories must be a sorted unique non-empty string array`);
      }
    }
    if (!Array.isArray(rawItem.cves)) {
      failures.push(`${label} cves must be an array`);
    } else {
      const cves = rawItem.cves;
      const seen = /* @__PURE__ */ new Set();
      for (const cve of cves) {
        if (!import_effect_runtime.Predicate.isString(cve) || !CVE_PATTERN.test(cve) || seen.has(cve)) {
          failures.push(`${label} cves must contain unique uppercase CVE-YYYY-NNNN+ identifiers`);
          break;
        }
        seen.add(cve);
      }
    }
    if (Array.isArray(options.newsData) && index < options.newsData.length) {
      const sourceArticle = options.newsData[index];
      if ((0, import_effect_runtime.isPlainObject)(sourceArticle)) {
        if (import_effect_runtime.Predicate.isString(sourceArticle.link)) {
          try {
            const expectedUrl = normalizeReportingUrl(sourceArticle.link);
            if (rawItem.url !== expectedUrl) {
              failures.push(`${label} url does not match news-data.json order/link`);
            }
          } catch {
          }
        }
        if (import_effect_runtime.Predicate.isString(sourceArticle.title) && rawItem.title !== sourceArticle.title.trim()) {
          failures.push(`${label} title does not match news-data.json`);
        }
        if (import_effect_runtime.Predicate.isString(sourceArticle.summary) && rawItem.summary !== sourceArticle.summary.trim()) {
          failures.push(`${label} summary does not match news-data.json`);
        }
        if (import_effect_runtime.Predicate.isString(sourceArticle.source) && rawItem.source_name !== sourceArticle.source.trim()) {
          failures.push(`${label} source_name does not match news-data.json`);
        }
        if (sourceArticle.date) {
          const expectedPublished = new Date(sourceArticle.date);
          if (Number.isFinite(expectedPublished.getTime()) && rawItem.published_at !== expectedPublished.toISOString()) {
            failures.push(`${label} published_at does not match news-data.json`);
          }
        }
        const expectedCves = extractCanonicalCves({
          title: sourceArticle.title,
          summary: sourceArticle.summary,
          link: sourceArticle.link
        });
        if (JSON.stringify(rawItem.cves) !== JSON.stringify(expectedCves)) {
          failures.push(`${label} cves must match first-seen CVEs from news-data.json`);
        }
        const expectedCategories = deriveItemCategories(sourceArticle);
        if (JSON.stringify(rawItem.categories) !== JSON.stringify(expectedCategories)) {
          failures.push(`${label} categories must match derived categories for news-data.json`);
        }
      }
    }
  });
  return failures;
}
function assertDigestBundle(bundle, options = {}) {
  const failures = validateDigestBundle(bundle, options);
  if (failures.length > 0) {
    throw new Error(failures.join("; "));
  }
  return bundle;
}
function sanitizeMarkdownText(value) {
  return String(value ?? "").replace(/\u2014/g, " - ").replace(/\r?\n+/g, " ").replace(/\s+/g, " ").trim();
}
function escapeMarkdownLinkText(value) {
  return sanitizeMarkdownText(value).replace(/\[/g, "\\[").replace(/\]/g, "\\]");
}
function formatContextSummaryLine(productName, context, defaultUrl) {
  if (!context) {
    return `- ${productName}: status not recorded ([${defaultUrl}](${defaultUrl}))`;
  }
  if (context.mode === "unavailable") {
    return `- ${productName}: mode \`unavailable\` (checked ${context.checked_at}); report link [${defaultUrl}](${defaultUrl})`;
  }
  const reportUrl = context.report_url || defaultUrl;
  return `- ${productName}: mode \`${context.mode}\`, report date \`${context.report_date}\`, generated \`${context.manifest_generated_at}\`, checked \`${context.checked_at}\` ([${reportUrl}](${reportUrl}))`;
}
function formatMarkdownSignalAttestations(signal) {
  const details = [];
  const rv = signal.reporting_velocity;
  details.push(`${rv.distinct_publishers_7d} ${rv.distinct_publishers_7d === 1 ? "publisher" : "publishers"} (7d)`);
  if (rv.distinct_publishers_24h >= 2) {
    details.push(`${rv.distinct_publishers_24h} in 24h`);
  }
  if (rv.frontline_mdr_publishers.length > 0) {
    details.push(`MDR: ${rv.frontline_mdr_publishers.join(", ")}`);
  }
  if (signal.cisa_kev.listed) {
    details.push(
      signal.cisa_kev.ransomware_campaign_use === "Known" ? "CISA KEV (Ransomware Known)" : "CISA KEV"
    );
  }
  if (signal.enisa_euvd.exploited) {
    details.push("ENISA EUVD Exploited");
  }
  const epssLabel = (0, import_exploitation_signal_model.formatEpssLabel)(signal.epss);
  if (epssLabel) {
    details.push(epssLabel);
  }
  if (signal.enisa_euvd.cvss_base_score !== null) {
    details.push(
      `CVSS ${signal.enisa_euvd.cvss_base_score.toFixed(1)}${signal.enisa_euvd.pre_auth_network ? " Pre-Auth" : ""}`
    );
  }
  if (rv.in_the_wild_claim) {
    details.push("Active exploitation reported");
  }
  if (rv.waf_or_emergency_mitigation_cue) {
    details.push("Emergency mitigation");
  }
  if (rv.poc_or_weaponization_cue) {
    details.push("PoC / Weaponization");
  }
  return details;
}
var UNMEASURED_SNAPSHOT_TEXT = "unmeasured (snapshot unavailable)";
function formatTierVelocitySummary(label, cves) {
  return cves.length > 0 ? `${label}: ${cves.length} (${cves.join(", ")})` : `${label}: 0`;
}
function renderMarkdownTwin(options) {
  const {
    bundle,
    newsItems,
    feedInfo = null,
    insightContext = null,
    grcSyncContext = null,
    currentInsightCves = null,
    currentGrcFragments = null,
    connections = null,
    exploitationSignals = null,
    cveDiscoveryLeads = null
  } = options;
  const siteOrigin = normalizeSiteOrigin(options.siteOrigin || import_generated_artifact_contracts.SITE_METADATA_CONTRACT.publicSiteUrl);
  const grcSyncInactive = grcSyncContext?.mode === "unavailable" || grcSyncContext?.mode === "stale";
  const effectiveGrcFragments = grcSyncInactive ? null : currentGrcFragments;
  const connectionsByFragment = (0, import_reporting_connections.groupConnectionsBySourceFragment)(connections);
  const hasMeasuredSourceHealth = Array.isArray(feedInfo?.sourceHealth);
  const sourceHealth = hasMeasuredSourceHealth ? feedInfo.sourceHealth : [];
  let signalTiersSummary = UNMEASURED_SNAPSHOT_TEXT;
  if (exploitationSignals && Array.isArray(exploitationSignals.signals)) {
    const allSignals = exploitationSignals.signals;
    const goingWildCves = allSignals.filter((signal) => signal.tier === "going_wild").map((signal) => signal.cve_id);
    const confirmedExploitedCves = allSignals.filter((signal) => signal.tier === "confirmed_exploited").map((signal) => signal.cve_id);
    const weaponizationWatchCves = allSignals.filter((signal) => signal.tier === "weaponization_watch").map((signal) => signal.cve_id);
    signalTiersSummary = `${formatTierVelocitySummary("going_wild", goingWildCves)}; ${formatTierVelocitySummary("confirmed_exploited", confirmedExploitedCves)}; ${formatTierVelocitySummary("weaponization_watch", weaponizationWatchCves)}`;
  }
  let developingThreadsSummary = UNMEASURED_SNAPSHOT_TEXT;
  if (connections && Array.isArray(connections.connections)) {
    const developingThreadItemCount = connectionsByFragment.size;
    const priorConnectionCount = connections.connections.length;
    developingThreadsSummary = priorConnectionCount > 0 ? `${developingThreadItemCount} ${developingThreadItemCount === 1 ? "item" : "items"} linked across ${priorConnectionCount} prior-coverage ${priorConnectionCount === 1 ? "connection" : "connections"}` : "0 items linked to prior coverage";
  }
  let sourceHealthVelocityLine = `- Stale feeds (>=${import_source_health.SOURCE_STALE_AFTER_DAYS}d quiet): ${UNMEASURED_SNAPSHOT_TEXT}`;
  if (hasMeasuredSourceHealth) {
    const staleSources = sourceHealth.filter((entry) => entry.status === "stale").slice().sort((left, right) => compareAscii(left.name, right.name));
    const quietSourceCount = sourceHealth.filter((entry) => entry.status === "quiet").length;
    const unobservedSources = sourceHealth.filter((entry) => entry.status === "unobserved").slice().sort((left, right) => compareAscii(left.name, right.name));
    const staleFeedsSummary = staleSources.length > 0 ? `${staleSources.length} (${staleSources.map((entry) => {
      const daysLabel = entry.quietForDays === null ? "quiet days unknown" : `quiet for ${entry.quietForDays}d`;
      return `${sanitizeMarkdownText(entry.name)}: ${daysLabel}`;
    }).join("; ")})` : "0";
    const unobservedSuffix = unobservedSources.length > 0 ? ` | Unobserved feeds: ${unobservedSources.length} (${unobservedSources.map((entry) => sanitizeMarkdownText(entry.name)).join("; ")})` : "";
    sourceHealthVelocityLine = `- Stale feeds (>=${import_source_health.SOURCE_STALE_AFTER_DAYS}d quiet): ${staleFeedsSummary} | Quiet feeds (<${import_source_health.SOURCE_STALE_AFTER_DAYS}d): ${quietSourceCount}${unobservedSuffix}`;
  }
  const lines = [
    "# SentryDigest",
    "",
    "Clean Markdown twin of the current SentryDigest cybersecurity briefing.",
    "",
    `- Author: [${import_generated_artifact_contracts.SITE_METADATA_CONTRACT.authorName}](${import_generated_artifact_contracts.SITE_METADATA_CONTRACT.authorUrl})`,
    `- Source Repository: ${import_generated_artifact_contracts.SITE_METADATA_CONTRACT.githubUrl}`,
    `- Canonical URL: ${siteOrigin}`,
    `- Issue Date: ${bundle.issue_date}`,
    `- Issue URL: ${bundle.issue_url}`,
    `- Last Updated: ${bundle.generated_at}`,
    `- Items: ${bundle.items.length}`,
    `- Machine Snapshot: ${siteOrigin}digest-bundle.json`,
    `- Prior Coverage (30d): ${siteOrigin}connections-30d.json`,
    `- Exploitation Signals (14d): ${siteOrigin}cve-signals.json`,
    `- CVE Discovery Leads: ${siteOrigin}cve-discovery-leads.json`,
    `- RSS Feed: ${siteOrigin}feed.xml`,
    `- LLM Context Index: ${siteOrigin}llms.txt`,
    "",
    "## Situation & Signal Velocity",
    "",
    `- Exploitation signal tiers (14d): ${signalTiersSummary}`,
    `- Developing threads (30d): ${developingThreadsSummary}`,
    sourceHealthVelocityLine
  ];
  const activeSignals = (0, import_exploitation_signals.getActiveExploitationSignals)(exploitationSignals);
  const discoveryLeadsByCve = new Map(
    (cveDiscoveryLeads?.cve_leads || []).map((group) => [group.cve_id, group.leads])
  );
  if (exploitationSignals && activeSignals.length > 0) {
    lines.push("", "## Active Exploitation Signals", "");
    lines.push(sanitizeMarkdownText(exploitationSignals.epistemic_disclosure), "");
    for (const signal of activeSignals) {
      const attestations = formatMarkdownSignalAttestations(signal).join(" | ");
      const jumpLinks = signal.supporting_items.map(
        (item) => `[${escapeMarkdownLinkText(item.source_name)}: ${escapeMarkdownLinkText(item.title)}](${item.digest_item_url})`
      ).join("; ");
      lines.push(
        `- **${signal.cve_id}** (${sanitizeMarkdownText(signal.tier_label)}): ${sanitizeMarkdownText(attestations)} | Supporting items: ${jumpLinks}`
      );
      const leads = discoveryLeadsByCve.get(signal.cve_id) || [];
      if (leads.length > 0) {
        const formattedLeads = leads.map(
          (lead) => `[${escapeMarkdownLinkText(lead.label)}](${lead.url}) (${lead.lead_kind})`
        ).join("; ");
        lines.push(`  - Discovery leads (unverified): ${formattedLeads}`);
      }
    }
  }
  lines.push(
    "",
    "## Source Health Summary",
    "",
    `- Configured sources: ${bundle.source_health_summary.configured_sources}`,
    `- Enabled sources: ${bundle.source_health_summary.enabled_sources}`,
    `- Contributing sources: ${bundle.source_health_summary.contributing_sources}`
  );
  if (sourceHealth.length > 0) {
    lines.push("");
    for (const entry of sourceHealth) {
      const lastContributed = entry.lastContributedAt || "none recorded";
      const quietDetail = entry.status === "active" ? `${entry.itemCount} items` : entry.quietForDays === null ? "no contribution recorded" : `quiet for ${entry.quietForDays}d, last contributed ${lastContributed}`;
      lines.push(`- ${sanitizeMarkdownText(entry.name)}: ${entry.status} (${quietDetail})`);
    }
  }
  lines.push(
    "",
    "## Cross-Report Context",
    "",
    formatContextSummaryLine("SentryInsight", insightContext, import_current_insight_findings.INSIGHT_REPORT_URL),
    formatContextSummaryLine("GRCInsight", grcSyncContext, import_current_grc_findings.GRC_REPORT_URL),
    `- SentrySearch: search and verification workspace ([${SENTRYSEARCH_URL}](${SENTRYSEARCH_URL}))`,
    `- Security & GRC Notes: email briefings combining active exploitation, governance shifts, and security radar ([${import_generated_artifact_contracts.NEWSLETTER_URL}](${import_generated_artifact_contracts.NEWSLETTER_URL}))`
  );
  lines.push(
    "",
    "## Briefing Items",
    ""
  );
  const knownInsightCves = currentInsightCves === null || currentInsightCves === void 0 ? null : currentInsightCves instanceof Set ? currentInsightCves : new Set(currentInsightCves);
  const editions = (0, import_insight_sync_context.currentInsightEditions)(insightContext, knownInsightCves);
  bundle.items.forEach((item, index) => {
    const articleForFacets = newsItems?.[index] || {
      title: item.title,
      summary: item.summary,
      link: item.url,
      source: item.source_name,
      date: item.published_at
    };
    const facets = (0, import_render_news_html.deriveArticleFacets)(articleForFacets);
    const cues = (0, import_render_news_html.deriveHandoffCues)(articleForFacets, effectiveGrcFragments);
    const handoffLinks = [];
    const hasInsightCue = cues.some((cue) => cue.startsWith("SentryInsight"));
    if (hasInsightCue) {
      const matchedCve = knownInsightCves === null ? item.cves[0] : item.cves.find((cve) => knownInsightCves.has(cve));
      if (matchedCve) {
        const destination = `${import_current_insight_findings.INSIGHT_REPORT_URL}#${matchedCve.toLowerCase()}`;
        const label = knownInsightCves === null ? `CVE reference: ${matchedCve}` : `CVE analysis: ${matchedCve}`;
        handoffLinks.push(`[SentryInsight (${label})](${(0, import_current_insight_findings.insightEditionHref)(destination, editions)})`);
      } else {
        const insightCue = cues.find((cue) => cue.startsWith("SentryInsight"));
        const destination = (0, import_render_news_html.getHandoffDestination)(insightCue, articleForFacets, knownInsightCves) || import_current_insight_findings.INSIGHT_REPORT_URL;
        const label = (0, import_render_news_html.describeHandoffDestination)(destination, knownInsightCves, {
          cue: insightCue,
          article: articleForFacets,
          currentGrcFragments: effectiveGrcFragments
        });
        handoffLinks.push(`[SentryInsight (${sanitizeMarkdownText(label)})](${(0, import_current_insight_findings.insightEditionHref)(destination, editions)})`);
      }
    }
    const hasGrcCue = cues.includes("GRCInsight: governance watch");
    if (hasGrcCue) {
      const grounded = (0, import_render_news_html.isGrcCitedArticle)(articleForFacets, effectiveGrcFragments);
      const label = grounded ? "cited in current report" : "general report";
      handoffLinks.push(`[GRCInsight (${label})](${import_current_grc_findings.GRC_REPORT_URL})`);
    }
    handoffLinks.push(`[SentrySearch](${SENTRYSEARCH_URL})`);
    const safeTitle = escapeMarkdownLinkText(item.title);
    const safeSource = sanitizeMarkdownText(item.source_name);
    const safeSummary = sanitizeMarkdownText(item.summary);
    const metaParts = [
      `Source: ${safeSource}`,
      `Published: ${item.published_at}`,
      `Severity: ${facets.severity}`,
      `Anchor: [${item.reporting_fragment}](${item.digest_item_url})`
    ];
    if (item.categories.length > 0) {
      metaParts.push(`Categories: ${item.categories.join(", ")}`);
    }
    if (item.cves.length > 0) {
      metaParts.push(`CVEs: ${item.cves.join(", ")}`);
    }
    lines.push(`### ${index + 1}. [${safeTitle}](${item.url})`);
    lines.push("");
    lines.push(`- ${metaParts.join(" | ")}`);
    if (safeSummary) {
      lines.push(`- Summary: ${safeSummary}`);
    }
    const bareFragment = item.reporting_fragment.replace(/^#/, "");
    const itemConnections = connectionsByFragment.get(bareFragment) || [];
    if (itemConnections.length > 0) {
      const formattedPrior = itemConnections.map((conn) => {
        const linkTitle = escapeMarkdownLinkText(conn.target_title);
        const basisDetail = conn.basis === "same_cve" ? `same CVE: ${conn.shared_terms.join(", ")}` : conn.basis === "cites_prior_source" ? "cited prior source" : `related: ${conn.shared_terms.join(", ")}`;
        return `[${linkTitle}](${conn.target_digest_item_url}) (${conn.days_apart}d earlier, ${conn.target_issue_date}, ${sanitizeMarkdownText(basisDetail)})`;
      });
      lines.push(`- Earlier related coverage (30d): ${formattedPrior.join("; ")}`);
    }
    lines.push(`- Handoffs: ${handoffLinks.join(", ")}`);
    lines.push("");
  });
  return `${lines.join("\n").replace(/\u2014/g, " - ").trimEnd()}
`;
}
function renderLlmsTxt(siteOriginInput = import_generated_artifact_contracts.SITE_METADATA_CONTRACT.publicSiteUrl) {
  const siteOrigin = normalizeSiteOrigin(siteOriginInput);
  const lines = [
    "# SentryDigest",
    "",
    "> Automated cybersecurity news digest and reporting-identity anchor for the Rico Manifesto security portfolio.",
    "",
    "## Primary Context & Machine Artifacts",
    "",
    `- [Markdown Twin](${siteOrigin}index.md): Clean Markdown representation of the current SentryDigest issue.`,
    `- [Digest Bundle Snapshot](${siteOrigin}digest-bundle.json): Version-1 structured digest snapshot with canonical URLs, SHA-256 digests, reporting fragments, categories, and CVEs.`,
    `- [30-Day Prior Coverage Connections](${siteOrigin}connections-30d.json): Forward-only 30-day backward thread links across retained issues by shared CVE, direct source citation, or bounded entity correlation.`,
    `- [Active Exploitation Signals](${siteOrigin}cve-signals.json): Version-1 CVE exploitation-velocity signals fusing CISA KEV, ENISA EUVD, and FIRST EPSS with 14-day multi-publisher reporting velocity.`,
    `- [CVE Discovery Leads (JSON)](${siteOrigin}cve-discovery-leads.json): Untrusted outbound primary-research, PoC, and vendor mitigation leads extracted for active CVEs.`,
    `- [Rolling News Data](${siteOrigin}news-data.json): Raw ordered JSON array of current briefing items.`,
    `- [RSS Feed](${siteOrigin}feed.xml): Generated RSS 2.0 feed for the rolling digest.`,
    `- [Feed Health Metadata](${siteOrigin}feed-info.json): Source contribution counts, quiet/stale health status, and lastUpdated timestamp.`,
    `- [SentryInsight Sync Context](${siteOrigin}sentryinsight-context.json): Active synchronization provenance for SentryInsight CVE analysis handoffs.`,
    `- [GRCInsight Sync Context](${siteOrigin}grcinsight-context.json): Active synchronization provenance for GRCInsight governance handoffs.`,
    "",
    "## Versioned Contracts",
    "",
    `- [Reporting Identity Contract v1](${siteOrigin}contracts/reporting-identity-v1.json): Canonical URL normalization and reporting-fragment test vectors.`,
    `- [Portfolio Primitives Contract v1](${siteOrigin}contracts/portfolio-primitives-v1.json): Shared public artifact boundary, fetch policy, and epistemic surface contracts.`,
    `- [Digest Bundle Contract v1](${siteOrigin}contracts/digest-bundle-v1.json): Schema rules and deterministic test vectors for digest-bundle.json.`,
    `- [Reporting Connections Contract v1](${siteOrigin}contracts/reporting-connections-v1.json): Schema rules, bounded anchor criteria, and deterministic test vectors for 30-day prior-coverage connections.`,
    `- [Exploitation Signals Contract v1](${siteOrigin}contracts/exploitation-signals-v1.json): Schema rules, deterministic tier classification rules, and test vectors for cve-signals.json.`,
    "",
    "## Sibling Portfolio Indexes",
    "",
    `- [Rico Manifesto Portfolio](${PORTFOLIO_URL}llms.txt): Root portfolio context index.`,
    `- [SentryInsight](${import_current_insight_findings.INSIGHT_REPORT_URL}llms.txt): Threat intelligence and CVE analysis reports.`,
    `- [SentryInsight Threat Trends (JSON)](${import_current_insight_findings.INSIGHT_REPORT_URL}reports/trends.json): Longitudinal CVE, vendor, and threat trend feed from SentryInsight.`,
    `- [GRCInsight](${import_current_grc_findings.GRC_REPORT_URL}llms.txt): Governance, risk, and compliance briefings.`,
    `- [GRCInsight Control-Area Trends (JSON)](${import_current_grc_findings.GRC_REPORT_URL}control-trends.json): 30-day control-area source velocity, prior-window comparisons, and coverage boundaries from GRCInsight.`,
    `- [SentrySearch](${SENTRYSEARCH_URL}llms.txt): Evidence search and verification workspace.`,
    `- [Security & GRC Notes](${import_generated_artifact_contracts.NEWSLETTER_URL}): Email briefings combining active exploitation, governance shifts, and security radar.`,
    `- [Security & GRC Notes LLM Context Index](${import_generated_artifact_contracts.NEWSLETTER_URL}llms.txt): Machine-readable context index for Security & GRC Notes.`,
    ""
  ];
  return lines.join("\n");
}
function renderRobotsTxt(siteOriginInput = import_generated_artifact_contracts.SITE_METADATA_CONTRACT.publicSiteUrl) {
  const siteOrigin = normalizeSiteOrigin(siteOriginInput);
  return `User-agent: *
Allow: /

Sitemap: ${siteOrigin}sitemap.xml
`;
}
function writeDigestBundleArtifacts(options) {
  const outputRoot = options.outputRoot || import_node_path.default.resolve(__dirname, "..");
  const digestBundlePath = options.digestBundlePath || import_node_path.default.join(outputRoot, "digest-bundle.json");
  const indexMdPath = options.indexMdPath || import_node_path.default.join(outputRoot, "index.md");
  const llmsTxtPath = options.llmsTxtPath || import_node_path.default.join(outputRoot, "llms.txt");
  const robotsTxtPath = options.robotsTxtPath || import_node_path.default.join(outputRoot, "robots.txt");
  const bundle = buildDigestBundle({
    newsItems: options.newsItems,
    config: options.config,
    feedInfo: options.feedInfo,
    generatedAt: options.generatedAt,
    siteOrigin: options.siteOrigin,
    insightContext: options.insightContext,
    grcSyncContext: options.grcSyncContext
  });
  const resolvedFeedInfo = options.feedInfo || (options.config && Array.isArray(options.config.sources) ? {
    lastUpdated: bundle.generated_at,
    sourceHealth: (0, import_source_health.describeSourceHealth)(
      (0, import_source_health.collectSourceHealth)(
        options.newsItems,
        options.config.sources.filter((s) => (0, import_effect_runtime.isPlainObject)(s) && s.enabled === true && import_effect_runtime.Predicate.isString(s.name)).map((s) => ({
          name: s.name,
          enabled: true,
          lastContributedAt: s.lastContributedAt ?? null
        }))
      ),
      bundle.generated_at
    )
  } : null);
  const markdownTwin = renderMarkdownTwin({
    bundle,
    newsItems: options.newsItems,
    feedInfo: resolvedFeedInfo,
    insightContext: options.insightContext,
    grcSyncContext: options.grcSyncContext,
    currentInsightCves: options.currentInsightCves,
    currentGrcFragments: options.currentGrcFragments,
    connections: options.connections,
    exploitationSignals: options.exploitationSignals,
    cveDiscoveryLeads: options.cveDiscoveryLeads,
    siteOrigin: options.siteOrigin
  });
  const llmsTxt = renderLlmsTxt(options.siteOrigin);
  const robotsTxt = renderRobotsTxt(options.siteOrigin);
  (0, import_effect_runtime.writeFileAtomicSync)(digestBundlePath, `${JSON.stringify(bundle, null, 2)}
`);
  (0, import_effect_runtime.writeFileAtomicSync)(indexMdPath, markdownTwin);
  (0, import_effect_runtime.writeFileAtomicSync)(llmsTxtPath, llmsTxt);
  (0, import_effect_runtime.writeFileAtomicSync)(robotsTxtPath, robotsTxt);
  return { bundle, markdownTwin, llmsTxt, robotsTxt };
}
function main() {
  const outputRoot = import_node_path.default.resolve(__dirname, "..");
  const newsItems = JSON.parse(
    import_node_fs.default.readFileSync(import_node_path.default.join(outputRoot, "news-data.json"), "utf8")
  );
  const config = JSON.parse(
    import_node_fs.default.readFileSync(import_node_path.default.join(outputRoot, "config/news-sources.json"), "utf8")
  );
  (0, import_source_config_contract.assertSourceConfigContract)(config);
  const feedInfoPath = import_node_path.default.join(outputRoot, "feed-info.json");
  const feedInfo = import_node_fs.default.existsSync(feedInfoPath) ? JSON.parse(import_node_fs.default.readFileSync(feedInfoPath, "utf8")) : null;
  const generatedAt = new Date(
    String(feedInfo?.lastUpdated || config?.settings?.lastUpdated || "")
  );
  const insightSnapshotPath = import_node_path.default.join(outputRoot, "sentryinsight-findings.json");
  const insightContextPath = import_node_path.default.join(outputRoot, "sentryinsight-context.json");
  const grcSnapshotPath = import_node_path.default.join(outputRoot, "grcinsight-findings.json");
  const grcContextPath = import_node_path.default.join(outputRoot, "grcinsight-context.json");
  const insightContext = import_node_fs.default.existsSync(insightContextPath) ? (0, import_insight_sync_context.loadInsightSyncContext)(insightContextPath) : null;
  const grcSyncContext = import_node_fs.default.existsSync(grcContextPath) ? (0, import_grc_sync_context.loadGrcSyncContext)(grcContextPath) : null;
  const currentInsightCves = import_node_fs.default.existsSync(insightSnapshotPath) ? (0, import_current_insight_findings.getCurrentInsightCves)((0, import_current_insight_findings.loadCurrentInsightFindings)(insightSnapshotPath), generatedAt) : null;
  const currentGrcFragments = import_node_fs.default.existsSync(grcSnapshotPath) ? (0, import_current_grc_findings.getCurrentGrcFragments)((0, import_current_grc_findings.loadCurrentGrcFindings)(grcSnapshotPath), generatedAt) : null;
  const connectionsSnapshot = (0, import_reporting_connections.buildReportingConnections)({
    outputRoot,
    newsItems,
    generatedAt
  });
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
  const cveDiscoveryLeads = (0, import_cve_discovery_leads.buildCveDiscoveryLeads)({
    outputRoot,
    newsItems,
    cveSignals: exploitationSignals,
    config,
    generatedAt
  });
  const { bundle } = writeDigestBundleArtifacts({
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
  console.log(
    `Generated digest-bundle.json (${bundle.items.length} items for ${bundle.issue_date}), index.md, llms.txt, and robots.txt`
  );
}
if (require.main === module) {
  try {
    main();
  } catch (error) {
    console.error(
      `Error generating digest bundle: ${error instanceof Error ? error.message : String(error)}`
    );
    process.exit(1);
  }
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  DIGEST_BUNDLE_ITEM_KEYS,
  DIGEST_BUNDLE_SCHEMA_VERSION,
  DIGEST_BUNDLE_SOURCE_HEALTH_KEYS,
  DIGEST_BUNDLE_TOP_LEVEL_KEYS,
  NEWSLETTER_URL,
  PORTFOLIO_URL,
  SENTRYSEARCH_URL,
  assertDigestBundle,
  buildDigestBundle,
  canonicalUrlSha256,
  computeSourceHealthSummary,
  deriveItemCategories,
  extractCanonicalCves,
  isValidUtcDateString,
  normalizeReportingUrl,
  renderLlmsTxt,
  renderMarkdownTwin,
  renderRobotsTxt,
  reportingFragment,
  sentrydigestIssueDate,
  sentrydigestIssueUrl,
  sentrydigestItemUrl,
  validateDigestBundle,
  writeDigestBundleArtifacts
});
