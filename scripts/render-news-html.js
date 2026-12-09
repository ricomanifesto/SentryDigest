"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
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
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/render-news-html.ts
var render_news_html_exports = {};
__export(render_news_html_exports, {
  collectFacetFilterOptions: () => collectFacetFilterOptions,
  collectOperatorLanes: () => collectOperatorLanes,
  collectSourceCoverage: () => collectSourceCoverage,
  deriveAgeBucket: () => deriveAgeBucket,
  deriveArticleFacets: () => deriveArticleFacets,
  deriveHandoffCues: () => deriveHandoffCues,
  describeHandoffDestination: () => describeHandoffDestination,
  escapeHtml: () => escapeHtml,
  extractArticleCves: () => extractArticleCves,
  formatArticleDate: () => formatArticleDate,
  generateHTML: () => generateHTML,
  getHandoffDestination: () => getHandoffDestination,
  getSummaryPreview: () => getSummaryPreview,
  isGrcCitedArticle: () => isGrcCitedArticle,
  renderArticleCard: () => renderArticleCard,
  renderInsightContext: () => renderInsightContext,
  safeArticleLink: () => safeArticleLink
});
module.exports = __toCommonJS(render_news_html_exports);
var import_generated_artifact_contracts = require("./generated-artifact-contracts");
var import_exploitation_signals = require("./exploitation-signals");
var import_reporting_connections = require("./reporting-connections");
var import_source_health = require("./source-health");
var import_reporting_identity = require("./reporting-identity");
var import_current_insight_findings = require("./current-insight-findings");
var import_current_grc_findings = require("./current-grc-findings");
var import_feed_content_policy = require("./feed-content-policy");
var import_effect_runtime = require("./effect-runtime");
function escapeHtml(value) {
  return String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function escapeAttribute(value) {
  return escapeHtml(value).replace(/`/g, "&#96;");
}
function safeArticleLink(value) {
  try {
    const url = new URL(String(value));
    if (url.protocol === "http:" || url.protocol === "https:") {
      return url.toString();
    }
  } catch {
  }
  return "#";
}
var TOPIC_RULES = [
  { label: "Ransomware", pattern: /\b(ransomware|extortion|encryptor)\b/i },
  { label: "Vulnerability", pattern: /\b(cve-\d{4}-\d+|vulnerabilities|vulnerability|zero-day|0-day|flaw|patch|patched|critical bug)\b/i },
  { label: "Exploitation", pattern: /\b(exploit|exploited|exploiting|exploitation|in the wild|active attacks?)\b/i },
  { label: "Data Breach", pattern: /\b(data breach|data[- ]theft|breach|leaks?|leaked data|stolen (?:customer )?(?:data|records|credentials?)|steal credentials?|stealing credentials?|exposed data|credential theft)\b/i },
  { label: "Identity", pattern: /\b(identity|credentials?|passwords?|oauth|sso|mfa|phishing)\b/i },
  { label: "Cloud", pattern: /\b(cloud|aws|azure|gcp|kubernetes|container)\b/i },
  { label: "Malware", pattern: /\b(malware|trojan|backdoor|loader|spyware|botnet)\b/i },
  { label: "Supply Chain", pattern: /\b(supply chain|dependency confusion|dependency hijacking|dependency attack|dependency compromise|malicious packages?|backdoored packages?|compromised packages?|tampered packages?|npm|pypi|github actions?)\b/i },
  { label: "Compliance", pattern: /\b(compliance|regulator|regulation|privacy|gdpr|sec\b|audit)\b/i },
  { label: "AI Security", pattern: /\b(ai|llm|machine learning|prompt injection|model)\b/i },
  { label: "Cryptography", pattern: /\b(post-quantum|pqc|cnsa|ml-kem|ml-dsa|ecdsa|certificate authority|root store|tls\b|pki\b)\b/i }
];
var VENDOR_RULES = [
  { label: "Microsoft", pattern: /\b(microsoft|windows|microsoft exchange|azure|entra|office 365|m365)\b/i },
  { label: "Google", pattern: /\b(google|android|chrome|gmail|workspace|gcp)\b/i },
  { label: "Apple", pattern: /\b(apple|macos|safari|iphone|ipad)\b/i },
  { label: "Cisco", pattern: /\b(cisco|ios xe|asa|ftd|duo)\b/i },
  { label: "Fortinet", pattern: /\b(fortinet|fortigate|fortios)\b/i },
  { label: "Palo Alto", pattern: /\b(palo alto|pan-os|globalprotect)\b/i },
  { label: "Okta", pattern: /\b(okta|auth0)\b/i },
  { label: "AWS", pattern: /\b(aws|amazon web services)\b/i },
  { label: "Kubernetes", pattern: /\b(kubernetes|k8s)\b/i },
  { label: "VMware", pattern: /\b(vmware|vcenter|esxi)\b/i },
  { label: "Ivanti", pattern: /\b(ivanti|connect secure|pulse secure)\b/i },
  { label: "Atlassian", pattern: /\b(atlassian|confluence|jira|bitbucket)\b/i },
  { label: "GitHub", pattern: /\b(github|gitlab actions?)\b/i },
  { label: "OpenAI", pattern: /\b(openai|chatgpt)\b/i }
];
var SOURCE_SIGNAL_RULES = [
  { label: "Vendor advisory", pattern: /\b(microsoft|google|apple|cisco|fortinet|palo alto|okta|aws|amazon|github|atlassian|vmware|ivanti|openai|cloudflare)\b/i },
  { label: "Research team", pattern: /\b(unit 42|talos|mandiant|trail of bits|sans internet storm center|isc\.sans\.edu|threat intelligence|research|labs|team)\b/i },
  { label: "Industry media", pattern: /\b(securityweek|bleepingcomputer|the hacker news|dark reading|krebsonsecurity|threatpost|wired|therecord)\b/i }
];
var SOURCE_SIGNAL_DETAILS = import_generated_artifact_contracts.DIGEST_LEGEND_CONTRACT.sourceSignalDetails;
var HANDOFF_CUE_RULES = [
  {
    label: "SentryInsight: incident watch",
    matches: ({ facets, text }) => facets.severity === "Critical" || facets.tags.some((tag) => ["Ransomware", "Data Breach", "Identity"].includes(tag)) || /\b(incident response|intrusion|compromise|stolen credentials?|credential theft)\b/i.test(text)
  },
  {
    label: "SentryInsight: vuln triage",
    matches: ({ facets, text }) => facets.tags.some((tag) => ["Vulnerability", "Exploitation"].includes(tag)) || /\bcve-\d{4}-\d+\b/i.test(text)
  },
  {
    label: "SentryInsight: vendor watch",
    matches: ({ facets }) => facets.vendors.length > 0 || facets.sourceSignal === "Vendor advisory"
  },
  {
    label: "GRCInsight: governance watch",
    matches: ({ facets, text }) => facets.tags.includes("Compliance") || /\b(grc|governance|compliance|regulator|regulatory|privacy|gdpr|sec\b|filings?|audit)\b/i.test(text)
  }
];
var AGE_BUCKET_ORDER = ["Fresh", "Recent", "Older", "Undated"];
var HANDOFF_CUE_ORDER = HANDOFF_CUE_RULES.map((rule) => rule.label).concat("SentryInsight: monitor");
var HANDOFF_CUE_DETAILS = import_generated_artifact_contracts.DIGEST_LEGEND_CONTRACT.handoffCueDetails;
var INVALID_FEED_DATE_FALLBACK_TIME = (/* @__PURE__ */ new Date("1970-01-01T00:00:00.000Z")).getTime();
var OPERATOR_LANE_RULES = import_generated_artifact_contracts.OPERATOR_LANE_CONTRACT.lanes;
function matchesRule(text, rule) {
  return rule.pattern.test(text);
}
function deriveSeverity(text, tags) {
  const criticalPattern = /\b(ransomware|zero-day|0-day|actively exploited|active exploitation|in the wild|critical bug|critical vulnerability|critical vulnerabilities|data breach|data[- ]theft|mass compromise|breach)\b/i;
  if (criticalPattern.test(text) || tags.includes("Ransomware") || tags.includes("Data Breach")) {
    return "Critical";
  }
  const elevatedTags = ["Vulnerability", "Exploitation", "Identity", "Malware", "Supply Chain"];
  if (tags.some((tag) => elevatedTags.includes(tag))) {
    return "Elevated";
  }
  return "Monitor";
}
function deriveArticleFacets(article) {
  const safeLink = safeArticleLink(article.link);
  const host = safeLink === "#" ? "" : new URL(safeLink).hostname.replace(/^www\./, "");
  const text = `${article.title || ""} ${article.summary || ""} ${article.source || ""} ${host}`;
  const tags = TOPIC_RULES.filter((rule) => matchesRule(text, rule)).map((rule) => rule.label).slice(0, 4);
  const vendors = VENDOR_RULES.filter((rule) => matchesRule(text, rule)).map((rule) => rule.label).slice(0, 3);
  const sourceSignal = SOURCE_SIGNAL_RULES.find((rule) => matchesRule(`${article.source || ""} ${host}`, rule))?.label || "General source";
  const severity = deriveSeverity(text, tags);
  return {
    severity,
    tags,
    vendors,
    sourceSignal
  };
}
var GRC_HANDOFF_CUE = "GRCInsight: governance watch";
var GRC_CITED_DESTINATION_LABEL = "cited in current report";
function toFragmentSet(fragments) {
  if (fragments === null || fragments === void 0) {
    return null;
  }
  return fragments instanceof Set ? fragments : new Set(fragments);
}
function isGrcCitedArticle(article, currentGrcFragments = null) {
  const knownFragments = toFragmentSet(currentGrcFragments);
  if (!knownFragments || knownFragments.size === 0 || !article?.link) {
    return false;
  }
  const safeLink = safeArticleLink(article.link);
  if (safeLink === "#") {
    return false;
  }
  try {
    return knownFragments.has((0, import_reporting_identity.articleFragment)(safeLink));
  } catch {
    return false;
  }
}
function deriveHandoffCues(article, currentGrcFragments = null) {
  const safeLink = safeArticleLink(article.link);
  const host = safeLink === "#" ? "" : new URL(safeLink).hostname.replace(/^www\./, "");
  const text = `${article.title || ""} ${article.summary || ""} ${article.source || ""} ${host}`;
  const facets = deriveArticleFacets(article);
  const groundedGrc = isGrcCitedArticle(article, currentGrcFragments);
  const cues = HANDOFF_CUE_RULES.filter(
    (rule) => rule.matches({ article, facets, text }) || groundedGrc && rule.label === GRC_HANDOFF_CUE
  ).map((rule) => rule.label);
  return cues.length > 0 ? cues : ["SentryInsight: monitor"];
}
function extractArticleCves(article) {
  const text = `${article?.title || ""} ${article?.summary || ""} ${article?.link || ""}`;
  return Array.from(new Set(
    (text.match(/\bCVE-\d{4}-\d{4,}\b/gi) || []).map((cve) => cve.toUpperCase())
  ));
}
function getHandoffDestination(cue, article, currentInsightCves = null) {
  if (cue === GRC_HANDOFF_CUE) {
    return import_current_grc_findings.GRC_REPORT_URL;
  }
  const destination = import_generated_artifact_contracts.HANDOFF_DESTINATION_CONTRACT.destinations[cue];
  if (!destination || cue !== import_generated_artifact_contracts.HANDOFF_DESTINATION_CONTRACT.cveContextCue) {
    return destination;
  }
  const cves = extractArticleCves(article);
  const knownCves = currentInsightCves === null || currentInsightCves === void 0 ? null : currentInsightCves instanceof Set ? currentInsightCves : new Set(currentInsightCves);
  const cve = knownCves === null ? cves[0] : cves.find((candidate) => knownCves.has(candidate));
  return cve ? `${destination}#${cve.toLowerCase()}` : destination;
}
function describeHandoffDestination(destination, currentInsightCves = null, options = {}) {
  if (options.cue === GRC_HANDOFF_CUE && isGrcCitedArticle(options.article, options.currentGrcFragments)) {
    return GRC_CITED_DESTINATION_LABEL;
  }
  const fragment = destination && new URL(destination).hash;
  if (!fragment) return "general report";
  const cve = fragment.slice(1).toUpperCase();
  return currentInsightCves == null ? `CVE reference: ${cve}` : `CVE analysis: ${cve}`;
}
function getArticleTime(articleDate) {
  return new Date(articleDate).getTime();
}
function getSortableArticleTime(articleDate) {
  const articleTime = getArticleTime(articleDate);
  if (!Number.isFinite(articleTime) || articleTime === INVALID_FEED_DATE_FALLBACK_TIME) {
    return Number.NEGATIVE_INFINITY;
  }
  return articleTime;
}
function deriveAgeBucket(articleDate, generatedAt = /* @__PURE__ */ new Date()) {
  const now = new Date(generatedAt);
  const dateTime = getArticleTime(articleDate);
  if (!Number.isFinite(dateTime) || dateTime === INVALID_FEED_DATE_FALLBACK_TIME || !Number.isFinite(now.getTime())) {
    return {
      label: "Undated",
      detail: "date unavailable"
    };
  }
  const ageMs = Math.max(0, now.getTime() - dateTime);
  const ageMinutes = Math.floor(ageMs / (60 * 1e3));
  const ageHours = Math.floor(ageMs / (60 * 60 * 1e3));
  const ageDays = Math.floor(ageMs / (24 * 60 * 60 * 1e3));
  const detail = ageHours < 1 ? `${ageMinutes}m old` : ageHours < 24 ? `${ageHours}h old` : `${ageDays}d old`;
  if (ageHours < 6) {
    return { label: "Fresh", detail };
  }
  if (ageDays < 4) {
    return { label: "Recent", detail };
  }
  return { label: "Older", detail };
}
function collectFacetFilterOptions(newsItems, generatedAt = /* @__PURE__ */ new Date()) {
  const severities = /* @__PURE__ */ new Set();
  const tags = /* @__PURE__ */ new Set();
  const vendors = /* @__PURE__ */ new Set();
  const ageBuckets = /* @__PURE__ */ new Set();
  newsItems.forEach((article) => {
    const facets = deriveArticleFacets(article);
    severities.add(facets.severity);
    facets.tags.forEach((tag) => tags.add(tag));
    facets.vendors.forEach((vendor) => vendors.add(vendor));
    ageBuckets.add(deriveAgeBucket(article.date, generatedAt).label);
  });
  const severityOrder = ["Critical", "Elevated", "Monitor"];
  return {
    severities: severityOrder.filter((severity) => severities.has(severity)),
    tags: Array.from(tags).sort((left, right) => left.localeCompare(right)),
    vendors: Array.from(vendors).sort((left, right) => left.localeCompare(right)),
    ageBuckets: AGE_BUCKET_ORDER.filter((bucket) => ageBuckets.has(bucket)),
    handoffCues: HANDOFF_CUE_ORDER
  };
}
function collectSourceCoverage(newsItems, sourceNames = []) {
  const counts = /* @__PURE__ */ new Map();
  sourceNames.forEach((source) => {
    if (source) {
      counts.set(source, 0);
    }
  });
  newsItems.forEach((article) => {
    if (!(0, import_effect_runtime.isPlainObject)(article)) {
      return;
    }
    const source = import_effect_runtime.Predicate.isString(article.source) && article.source ? article.source : "Unknown source";
    counts.set(source, (counts.get(source) || 0) + 1);
  });
  return Array.from(counts.entries()).map(([source, count]) => ({ source, count })).sort((left, right) => right.count - left.count || left.source.localeCompare(right.source));
}
function collectSourceSignalLegend(newsItems) {
  const presentSignals = new Set(newsItems.map((article) => deriveArticleFacets(article).sourceSignal));
  const signalOrder = SOURCE_SIGNAL_RULES.map((rule) => rule.label).concat("General source");
  return signalOrder.filter((label) => presentSignals.has(label)).map((label) => ({
    label,
    detail: SOURCE_SIGNAL_DETAILS[label]
  }));
}
function collectHandoffCueLegend() {
  return HANDOFF_CUE_ORDER.map((label) => ({
    label,
    detail: HANDOFF_CUE_DETAILS[label]
  }));
}
function collectOperatorLanes(newsItems, currentInsightCves = null, currentGrcFragments = null) {
  return OPERATOR_LANE_RULES.map((lane) => {
    const matchingArticles = newsItems.filter((article) => deriveHandoffCues(article, currentGrcFragments).includes(lane.cue)).sort((left, right) => getSortableArticleTime(right.date) - getSortableArticleTime(left.date));
    const latestArticle = matchingArticles[0];
    const destination = getHandoffDestination(lane.cue, latestArticle, currentInsightCves) || "";
    return {
      cue: lane.cue,
      label: lane.label,
      count: matchingArticles.length,
      latestTitle: latestArticle ? latestArticle.title || "" : "",
      latestLink: latestArticle ? safeArticleLink(latestArticle.link) : "#",
      destination,
      destinationLabel: describeHandoffDestination(destination, currentInsightCves, {
        cue: lane.cue,
        article: latestArticle,
        currentGrcFragments
      })
    };
  }).filter((lane) => lane.count > 0);
}
function renderSelectOptions(values) {
  return values.map((value) => `<option value="${escapeAttribute(value)}">${escapeHtml(value)}</option>`).join("");
}
function renderSourceCoverage(newsItems, sourceHealth = [], digestLegend = "", generatedAt = /* @__PURE__ */ new Date()) {
  const describedSourceHealth = (0, import_source_health.describeSourceHealth)(sourceHealth, generatedAt);
  const activeSources = describedSourceHealth.filter(({ status }) => status === "active");
  const quietSources = describedSourceHealth.filter(({ status }) => status !== "active");
  if (activeSources.length === 0 && quietSources.length === 0) {
    return "";
  }
  const feedItemLabel = newsItems.length === 1 ? "1 item" : `${newsItems.length} items`;
  const feedArticleLabel = newsItems.length === 1 ? "1 latest article" : `${newsItems.length} latest articles`;
  const activeSourceCount = activeSources.length;
  const quietSourceCount = quietSources.length;
  const staleSourceCount = quietSources.filter(({ status }) => status === "stale").length;
  const activeFeedLabel = activeSourceCount === 1 ? "active feed" : "active feeds";
  const quietFeedLabel = quietSourceCount === 1 ? "quiet feed" : "quiet feeds";
  const quietSummary = quietSourceCount > 0 ? ` · ${quietSourceCount} quiet${staleSourceCount > 0 ? ` (${staleSourceCount} stale)` : ""}` : "";
  const sourceCountItems = activeSources.map(({ name: source, itemCount: count }) => {
    const articleLabel = count === 1 ? "article" : "articles";
    const sourceLabel = `Filter to ${source} source, ${count} ${articleLabel}`;
    return `<button class="source-count" type="button" ${import_generated_artifact_contracts.SOURCE_COVERAGE_CONTRACT.buttonDataAttribute}="${escapeAttribute(source)}" aria-label="${escapeAttribute(sourceLabel)}" aria-pressed="false">${escapeHtml(source)} <strong>${count}</strong></button>`;
  }).join("");
  const quietSourceItems = quietSources.map(({ name, lastContributedAt, status, quietForDays }) => {
    const safeName = escapeHtml(name);
    const safeNameAttr = escapeAttribute(name);
    const safeLastContributedAt = lastContributedAt ? escapeAttribute(lastContributedAt) : "";
    const contributionLabel = status === "stale" ? `no items in ${quietForDays} days; feed may have moved · last contribution <time datetime="${safeLastContributedAt}">${escapeHtml(formatArticleDate(lastContributedAt))}</time>` : lastContributedAt ? `quiet since <time datetime="${safeLastContributedAt}">${escapeHtml(formatArticleDate(lastContributedAt))}</time>` : "quiet · no contribution recorded; feed status unknown";
    const safeQuietForDays = quietForDays === null ? "" : String(quietForDays);
    return `<span class="${import_generated_artifact_contracts.SOURCE_COVERAGE_CONTRACT.healthNoteSelector.slice(1)}" ${import_generated_artifact_contracts.SOURCE_COVERAGE_CONTRACT.quietSourceAttribute}="${safeNameAttr}" ${import_generated_artifact_contracts.SOURCE_COVERAGE_CONTRACT.quietSourceLastContributedAttribute}="${safeLastContributedAt}" ${import_generated_artifact_contracts.SOURCE_COVERAGE_CONTRACT.healthStatusAttribute}="${status}" ${import_generated_artifact_contracts.SOURCE_COVERAGE_CONTRACT.quietSourceDaysAttribute}="${safeQuietForDays}">${safeName} ${contributionLabel}</span>`;
  }).join("");
  const defaultStatus = (0, import_generated_artifact_contracts.formatSourceShortcutStatus)(import_generated_artifact_contracts.SOURCE_COVERAGE_CONTRACT.statusAllSourcesText, newsItems.length);
  return `<section class="${import_generated_artifact_contracts.SOURCE_COVERAGE_CONTRACT.sectionClass}" aria-label="RSS source coverage">
      <details class="source-coverage-details">
        <summary class="source-coverage-summary">Source coverage <span>${activeSourceCount} ${activeFeedLabel}${quietSummary} · ${newsItems.length} ${newsItems.length === 1 ? "article" : "articles"}</span></summary>
        <div class="source-coverage-body">
          <div class="source-counts">${sourceCountItems}</div>
          <div class="source-health-summary" ${import_generated_artifact_contracts.SOURCE_COVERAGE_CONTRACT.activeSourcesAttribute}="${activeSourceCount}" ${import_generated_artifact_contracts.SOURCE_COVERAGE_CONTRACT.quietSourcesAttribute}="${quietSourceCount}">
            <span><strong>${activeSourceCount}</strong> ${activeFeedLabel}</span>
            <span><strong>${quietSourceCount}</strong> ${quietFeedLabel}</span>
          </div>
          <div class="source-quiet-feeds" aria-label="Quiet RSS sources">${quietSourceItems}</div>
          <div class="source-filter-status" data-source-filter-status role="status" aria-live="polite" aria-atomic="true">${defaultStatus}</div>
          <div class="source-coverage-actions">
            <a class="feed-link" href="${import_generated_artifact_contracts.DASHBOARD_RSS_LINK_CONTRACT.feedHref}" aria-label="Open RSS feed with ${feedArticleLabel}">RSS feed <span class="feed-link-count">${feedItemLabel}</span></a>
            <a class="newsletter-link" href="${import_generated_artifact_contracts.NEWSLETTER_URL}" target="_blank" rel="noopener noreferrer" aria-label="Subscribe to Security &amp; GRC Notes email briefings">Security &amp; GRC Notes</a>
            ${digestLegend}
          </div>
        </div>
      </details>
    </section>`;
}
function renderSourceSignalLegend(newsItems) {
  const signalItems = collectSourceSignalLegend(newsItems);
  if (signalItems.length === 0) {
    return "";
  }
  const signalChips = signalItems.map(({ label, detail }) => `<span class="source-signal-chip"><span class="source-signal-name">${escapeHtml(label)}</span><span class="source-signal-detail">${escapeHtml(detail)}</span></span>`).join("");
  return `<div class="digest-legend-group source-signal-legend" aria-label="Source signal legend">
      <div class="digest-legend-heading">Source signals</div>
      <div class="source-signal-items">${signalChips}</div>
    </div>`;
}
function renderHandoffCueLegend() {
  const cueItems = collectHandoffCueLegend();
  if (cueItems.length === 0) {
    return "";
  }
  const cueChips = cueItems.map(({ label, detail }) => `<a class="handoff-cue-legend-chip" href="${escapeAttribute(import_generated_artifact_contracts.HANDOFF_DESTINATION_CONTRACT.destinations[label])}" target="_blank" rel="noopener noreferrer" aria-label="Open ${escapeAttribute(label.split(":")[0])} general report"><span class="handoff-cue-name">${escapeHtml(label)}</span><span class="handoff-destination-label"> · general report</span><span class="handoff-cue-detail">${escapeHtml(detail)}</span></a>`).join("");
  return `<div class="digest-legend-group handoff-cue-legend" aria-label="Handoff cue legend">
      <div class="digest-legend-heading">Handoff cues</div>
      <div class="handoff-cue-legend-items">${cueChips}</div>
    </div>`;
}
function renderDigestLegend(newsItems) {
  const sourceSignalLegend = renderSourceSignalLegend(newsItems);
  const handoffCueLegend = renderHandoffCueLegend();
  const groups = [sourceSignalLegend, handoffCueLegend].filter(Boolean).join("");
  if (!groups) {
    return "";
  }
  return `<details class="digest-legend" aria-label="Digest legend">
      <summary class="digest-legend-summary">Digest legend: source signals and handoff cues</summary>
      <div class="digest-legend-body">
        ${groups}
      </div>
    </details>`;
}
function renderOperatorLanes(newsItems, currentInsightCves = null, currentGrcFragments = null, options = {}) {
  const lanes = collectOperatorLanes(newsItems, currentInsightCves, currentGrcFragments);
  if (lanes.length === 0) {
    return "";
  }
  const laneCards = lanes.map((lane) => {
    const safeLabel = escapeHtml(lane.label);
    const safeLabelAttr = escapeAttribute(lane.label);
    const safeCueAttr = escapeAttribute(lane.cue);
    const safeLatestTitle = escapeHtml(lane.latestTitle);
    const safeLatestLink = escapeAttribute(lane.latestLink);
    const safeDestination = escapeAttribute(lane.destination);
    const itemLabel = lane.count === 1 ? "item" : "items";
    const latestStory = lane.latestLink === "#" ? `<span class="operator-lane-story">${safeLatestTitle}</span>` : `<a href="${safeLatestLink}" class="operator-lane-link" data-lane-link>${safeLatestTitle}</a>`;
    return `<article class="operator-lane" data-lane="${safeLabelAttr}" data-lane-cue="${safeCueAttr}">
        <a class="operator-lane-heading" data-lane-destination href="${safeDestination}" target="_blank" rel="noopener noreferrer">${safeLabel} <span data-lane-destination-label>· ${escapeHtml(lane.destinationLabel)}</span></a>
        <span class="operator-lane-count" data-lane-count><strong>${lane.count}</strong> ${itemLabel}</span>
        ${latestStory}
        <span class="operator-lane-empty" data-lane-empty hidden>No current match</span>
      </article>`;
  }).join("");
  const openAttr = options.openByDefault ? " open" : "";
  return `<details id="operatorScan" class="operator-scan"${openAttr}>
      <summary class="operator-scan-summary">Operator scan lanes</summary>
      <section class="operator-lanes" aria-label="Operator scan lanes">
      ${laneCards}
      </section>
    </details>`;
}
var SUMMARY_PREVIEW_LENGTH = 160;
var SUMMARY_WORD_BOUNDARY_MIN = 120;
var SUMMARY_REMAINDER_MIN_LENGTH = 48;
var SUMMARY_REMAINDER_MIN_WORDS = 6;
var COMPLETE_SUMMARY_ENDING_PATTERN = /[.!?](?:["'’”)\]}]*)$/;
function getSummaryParts(summary) {
  if (summary.length <= SUMMARY_PREVIEW_LENGTH || !COMPLETE_SUMMARY_ENDING_PATTERN.test(summary.trim())) {
    return null;
  }
  const preview = summary.slice(0, SUMMARY_PREVIEW_LENGTH);
  const lastSpace = preview.lastIndexOf(" ");
  const previewEnd = lastSpace > SUMMARY_WORD_BOUNDARY_MIN ? lastSpace : SUMMARY_PREVIEW_LENGTH;
  const previewText = preview.slice(0, previewEnd).trim();
  const remainder = summary.slice(previewText.length).trimStart();
  if (remainder.length < SUMMARY_REMAINDER_MIN_LENGTH || remainder.split(/\s+/).filter(Boolean).length < SUMMARY_REMAINDER_MIN_WORDS || /^(?:hacked\s*)?(?:\[(?:\.{3}|…)]|\.{3}|…)+[.!?]*$/i.test(remainder)) {
    return null;
  }
  return {
    preview: previewText,
    remainder
  };
}
function getSummaryPreview(summary) {
  const parts = getSummaryParts(summary);
  return parts ? `${parts.preview}...` : summary;
}
function formatArticleDate(value) {
  const formatted = new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC"
  }).format(new Date(value));
  return `${formatted} UTC`;
}
function renderSummary(summary, index, options = {}) {
  if (!summary) {
    return "";
  }
  const summaryParts = getSummaryParts(summary);
  if (!summaryParts) {
    const visibleSummary = summary.length > SUMMARY_PREVIEW_LENGTH && !/[.!?…](?:["'’”)\]}]*)$/.test(summary.trim()) ? `${summary.trim().replace(/[.,;:!?]+$/g, "")}…` : summary;
    const isTruncated = visibleSummary.trim().endsWith("…");
    const continuation = isTruncated && options.articleLink && options.articleLink !== "#" ? `<a class="summary-continuation" href="${escapeAttribute(options.articleLink)}" target="_blank" rel="noopener noreferrer" aria-label="Continue reading at ${escapeAttribute(options.source)}">Continues at ${escapeHtml(options.source)} <span aria-hidden="true">→</span></a>` : "";
    return `<p class="news-summary">${escapeHtml(visibleSummary)}</p>${continuation}`;
  }
  const safePreview = escapeHtml(summaryParts.preview);
  const safeRemainder = escapeHtml(summaryParts.remainder);
  return `<details class="summary-disclosure">
            <summary class="summary-toggle" aria-controls="summary-full-${index}">
              <span class="summary-preview-text">${safePreview}</span><span class="summary-ellipsis" aria-hidden="true">...</span>
              <span class="summary-action">Show full summary</span>
            </summary>
            <p class="news-summary summary-full" id="summary-full-${index}">${safeRemainder}</p>
          </details>`;
}
function renderPriorCoverage(connections) {
  if (!connections || connections.length === 0) {
    return "";
  }
  const items = connections.map((connection) => {
    const href = `./archive/${connection.target_issue_date}/${connection.target_reporting_fragment}`;
    const meta = (0, import_reporting_connections.formatConnectionBasisSummary)(connection);
    return `<li class="prior-coverage-item" ${import_generated_artifact_contracts.PRIOR_COVERAGE_CONTRACT.basisAttribute}="${escapeAttribute(connection.basis)}" ${import_generated_artifact_contracts.PRIOR_COVERAGE_CONTRACT.daysApartAttribute}="${connection.days_apart}" ${import_generated_artifact_contracts.PRIOR_COVERAGE_CONTRACT.targetIssueAttribute}="${escapeAttribute(connection.target_issue_date)}"><a class="prior-coverage-link" href="${escapeAttribute(href)}">${escapeHtml(connection.target_title)}</a><span class="prior-coverage-meta">${escapeHtml(meta)}</span></li>`;
  }).join("");
  return `
            <section class="prior-coverage" aria-label="${escapeAttribute(import_generated_artifact_contracts.PRIOR_COVERAGE_CONTRACT.ariaLabel)}">
              <div class="prior-coverage-heading">${escapeHtml(import_generated_artifact_contracts.PRIOR_COVERAGE_CONTRACT.headingText)}</div>
              <ul class="prior-coverage-list">${items}</ul>
            </section>`;
}
function formatSignalAttestedPills(signal) {
  const pills = [];
  const rv = signal.reporting_velocity;
  const pubCount = rv.distinct_publishers_7d;
  pills.push(`${pubCount} ${pubCount === 1 ? "publisher" : "publishers"} (7d)`);
  if (rv.distinct_publishers_24h >= 2) {
    pills.push(`${rv.distinct_publishers_24h} in 24h`);
  }
  if (rv.frontline_mdr_publishers.length > 0) {
    pills.push(`MDR: ${rv.frontline_mdr_publishers.join(", ")}`);
  }
  if (signal.cisa_kev.listed) {
    pills.push(
      signal.cisa_kev.ransomware_campaign_use === "Known" ? "CISA KEV · Ransomware" : "CISA KEV"
    );
  }
  if (signal.enisa_euvd.exploited) {
    pills.push("ENISA EUVD Exploited");
  }
  if (signal.epss.percentile !== null) {
    pills.push(`EPSS ${(signal.epss.percentile * 100).toFixed(1)}%`);
  }
  if (signal.enisa_euvd.cvss_base_score !== null) {
    pills.push(
      `CVSS ${signal.enisa_euvd.cvss_base_score.toFixed(1)}${signal.enisa_euvd.pre_auth_network ? " Pre-Auth" : ""}`
    );
  }
  if (rv.in_the_wild_claim) {
    pills.push("Active exploitation reported");
  }
  if (rv.waf_or_emergency_mitigation_cue) {
    pills.push("Emergency mitigation");
  }
  if (rv.poc_or_weaponization_cue) {
    pills.push("PoC / Weaponization");
  }
  return pills;
}
function formatDiscoveryLeadKindLabel(kind) {
  if (kind === "public_poc_or_repo") return "public PoC/repo";
  if (kind === "vendor_advisory_or_waf") return "vendor advisory/WAF";
  return "primary research";
}
function renderExploitationSignals(snapshot, currentFragments, discoveryLeads) {
  const active = (0, import_exploitation_signals.getActiveExploitationSignals)(snapshot);
  if (!snapshot || active.length === 0) {
    return "";
  }
  const leadsByCve = /* @__PURE__ */ new Map();
  if (discoveryLeads && Array.isArray(discoveryLeads.cve_leads)) {
    for (const group of discoveryLeads.cve_leads) {
      if (group.leads.length > 0) {
        leadsByCve.set(group.cve_id, group.leads);
      }
    }
  }
  const items = active.map((signal) => {
    const tierClass = escapeAttribute(signal.tier.replace(/_/g, "-"));
    const pillsHtml = formatSignalAttestedPills(signal).map((pill) => `<span class="exploitation-signal-pill">${escapeHtml(pill)}</span>`).join("");
    const jumpLinks = signal.supporting_items.filter((item) => currentFragments.has(item.reporting_fragment)).map(
      (item) => `<a class="exploitation-signal-jump" href="${escapeAttribute(item.reporting_fragment)}" aria-label="Jump to ${escapeAttribute(`${item.source_name}: ${item.title}`)}">${escapeHtml(item.source_name)}</a>`
    ).join("");
    const jumpsHtml = jumpLinks ? `<div class="exploitation-signal-jumps" aria-label="Supporting briefing items"><span class="exploitation-signal-jumps-label">Sources:</span>${jumpLinks}</div>` : "";
    const cveLeads = leadsByCve.get(signal.cve_id) || [];
    const leadLinks = cveLeads.map((lead) => {
      const href = safeArticleLink(lead.url);
      if (href === "#") return "";
      const detail = `${lead.label} (${formatDiscoveryLeadKindLabel(lead.lead_kind)})`;
      return `<a href="${escapeAttribute(href)}" target="_blank" rel="noopener noreferrer" class="exploitation-signal-lead" title="${escapeAttribute(detail)}" aria-label="${escapeAttribute(detail)}">${escapeHtml(lead.domain)}</a>`;
    }).filter(Boolean).join(" ");
    const leadsHtml = leadLinks ? `<div class="exploitation-signal-leads" aria-label="External discovery leads"><span class="exploitation-signal-jumps-label">Discovery leads (unverified):</span> ${leadLinks}</div>` : "";
    return `<li class="exploitation-signal-item" ${import_generated_artifact_contracts.EXPLOITATION_SIGNALS_CONTRACT.cveAttribute}="${escapeAttribute(signal.cve_id)}" ${import_generated_artifact_contracts.EXPLOITATION_SIGNALS_CONTRACT.tierAttribute}="${escapeAttribute(signal.tier)}">
          <div class="exploitation-signal-row">
            <strong class="exploitation-signal-cve">${escapeHtml(signal.cve_id)}</strong>
            <span class="exploitation-tier exploitation-tier-${tierClass}">${escapeHtml(signal.tier_label)}</span>
            <div class="exploitation-signal-pills">${pillsHtml}</div>
          </div>
          ${jumpsHtml}${leadsHtml}
        </li>`;
  }).join("");
  const countLabel = active.length === 1 ? "active CVE" : "active CVEs";
  return `<section class="exploitation-signals" ${import_generated_artifact_contracts.EXPLOITATION_SIGNALS_CONTRACT.surfaceAttribute}="${import_generated_artifact_contracts.EXPLOITATION_SIGNALS_CONTRACT.surfaceValue}" aria-label="${escapeAttribute(import_generated_artifact_contracts.EXPLOITATION_SIGNALS_CONTRACT.ariaLabel)}">
      <details id="exploitationSignalsPanel" class="exploitation-signals-details">
        <summary class="exploitation-signals-summary"><span class="exploitation-signals-heading">${escapeHtml(import_generated_artifact_contracts.EXPLOITATION_SIGNALS_CONTRACT.headingText)}</span> <span class="exploitation-signals-count"><strong>${active.length}</strong> ${countLabel}</span></summary>
        <div class="exploitation-signals-body">
          <ul class="exploitation-signals-list">${items}</ul>
          <p class="exploitation-signals-disclosure">${escapeHtml(snapshot.epistemic_disclosure)}</p>
        </div>
      </details>
    </section>`;
}
function renderArticleCard(article, index = 0, generatedAt = /* @__PURE__ */ new Date(), options = {}) {
  const articleLink = safeArticleLink(article.link);
  const stableFragment = articleLink === "#" ? `article-${index}` : (0, import_reporting_identity.articleFragment)(articleLink);
  const facets = deriveArticleFacets(article);
  const handoffCues = deriveHandoffCues(article, options.currentGrcFragments);
  const ageBucket = deriveAgeBucket(article.date, generatedAt);
  const hostname = (() => {
    try {
      return new URL(articleLink).hostname.replace(/^www\./, "");
    } catch {
      return "";
    }
  })();
  const firstSeenTime = getArticleTime(article.firstSeen);
  const generatedAtTime = getArticleTime(generatedAt);
  const ageFromGeneratedAt = generatedAtTime - firstSeenTime;
  const isNew = !options.retained && Number.isFinite(firstSeenTime) && Number.isFinite(generatedAtTime) && ageFromGeneratedAt >= 0 && ageFromGeneratedAt < 5 * 60 * 1e3;
  const dateText = formatArticleDate(article.date);
  const dateIso = new Date(article.date).toISOString();
  const safeSource = escapeHtml(article.source);
  const safeSourceAttr = escapeAttribute(article.source);
  const safeHostAttr = escapeAttribute(hostname);
  const safeTitle = escapeHtml(article.title);
  const safeTitleAttr = escapeAttribute(article.title);
  const safeSummaryAttr = escapeAttribute(article.summary);
  const safeLink = escapeAttribute(articleLink);
  const safeSeverity = escapeHtml(facets.severity);
  const safeSeverityAttr = escapeAttribute(facets.severity);
  const safeSeverityClass = escapeAttribute(facets.severity.toLowerCase());
  const safeSourceSignal = escapeHtml(facets.sourceSignal);
  const safeSourceSignalAttr = escapeAttribute(facets.sourceSignal);
  const safeTagsAttr = escapeAttribute(facets.tags.join(","));
  const safeVendorsAttr = escapeAttribute(facets.vendors.join(","));
  const safeHandoffCuesAttr = escapeAttribute(handoffCues.join(","));
  const safeAgeBucket = escapeHtml(ageBucket.label);
  const safeAgeBucketAttr = escapeAttribute(ageBucket.label);
  const safeAgeDetail = escapeHtml(ageBucket.detail);
  const vendorChips = facets.vendors.map((vendor) => `<span class="chip">${escapeHtml(vendor)}</span>`).join("");
  const tagChips = facets.tags.map((tag) => `<span class="chip">${escapeHtml(tag)}</span>`).join("");
  const handoffCueChips = handoffCues.map((cue) => {
    const destination = getHandoffDestination(cue, article, options.currentInsightCves);
    const label = describeHandoffDestination(destination, options.currentInsightCves, {
      cue,
      article,
      currentGrcFragments: options.currentGrcFragments
    });
    const grcCited = cue === GRC_HANDOFF_CUE && isGrcCitedArticle(article, options.currentGrcFragments);
    const ariaAttr = grcCited ? ` aria-label="${escapeAttribute(`${cue} · ${label} - open current GRCInsight report`)}"` : "";
    return `<a class="handoff-cue" href="${escapeAttribute(destination)}" target="_blank" rel="noopener noreferrer" data-handoff-cue="${escapeAttribute(cue)}" data-destination-label="${escapeAttribute(label)}"${ariaAttr}>${escapeHtml(cue)} · ${escapeHtml(label)}</a>`;
  }).join("");
  const sourceSignalChip = options.showSourceSignal ? `
            <span class="chip">${safeSourceSignal}</span>` : "";
  const newBadge = isNew ? `
            <span class="badge-new">NEW</span>` : "";
  const priorCoverageSection = !options.retained ? renderPriorCoverage(options.priorConnections) : "";
  const facetRow = vendorChips || tagChips ? `
            <div class="facet-row">${vendorChips}${tagChips}</div>` : "";
  const handoffRow = `
            <div class="handoff-row" aria-label="Downstream handoff cues">${handoffCueChips}</div>`;
  const cardFooter = priorCoverageSection || facetRow || handoffRow ? `
          <div class="card-footer">${priorCoverageSection}${facetRow}${handoffRow}
          </div>` : "";
  const summary = renderSummary(article.summary, index, {
    articleLink,
    source: article.source
  });
  const renderedTitle = articleLink === "#" ? `<span>${safeTitle}</span>` : `<a href="${safeLink}" target="_blank" rel="noopener noreferrer">${safeTitle}</a>`;
  const permalink = `<a class="item-permalink" href="#${stableFragment}" aria-label="Permalink to this reporting item">Permalink</a>`;
  return `
        <article class="news-item${options.retained ? " reporting-item" : ""}" id="${stableFragment}" data-source="${safeSourceAttr}" data-host="${safeHostAttr}" data-title="${safeTitleAttr}" data-summary="${safeSummaryAttr}" data-severity="${safeSeverityAttr}" data-tags="${safeTagsAttr}" data-vendors="${safeVendorsAttr}" data-source-signal="${safeSourceSignalAttr}" data-handoff-cues="${safeHandoffCuesAttr}" data-age-bucket="${safeAgeBucketAttr}" data-published-at="${dateIso}">
          <div class="chips">
            <span class="severity severity-${safeSeverityClass}">${safeSeverity}</span>
            <span class="chip source-chip">${safeSource}</span>${sourceSignalChip}
            <span class="chip age-chip"><span data-age-label>${safeAgeBucket}</span> · <span data-age-detail>${safeAgeDetail}</span></span>
          </div>
          <h2 class="news-title">${renderedTitle}</h2>
          <div class="news-meta">
            <time datetime="${dateIso}">${dateText}</time>${newBadge}${permalink}
          </div>
          ${summary}${cardFooter}
        </article>`;
}
function renderEmptyState() {
  return `
        <div class="news-item" style="grid-column: 1 / -1; text-align: center;">
          <h2>No news items found</h2>
          <p>No news could be fetched from the configured sources. This could be due to temporary feed issues or network problems. The site will try again on the next update cycle.</p>
        </div>
      `;
}
function formatIssueDate(date) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC"
  }).format(new Date(date));
}
function formatUtcTime(date) {
  const value = new Date(date);
  const hours = String(value.getUTCHours()).padStart(2, "0");
  const minutes = String(value.getUTCMinutes()).padStart(2, "0");
  const issueDay = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC"
  }).format(value);
  return `${hours}:${minutes} UTC · ${issueDay}`;
}
function formatIssueShortDate(issueDate) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC"
  }).format(/* @__PURE__ */ new Date(`${issueDate}T00:00:00.000Z`));
}
function renderIssueStrip(totalItems, sourceCount, generatedAt, retained = false) {
  const issueDate = new Date(generatedAt);
  const articleLabel = totalItems === 1 ? "article" : "articles";
  const sourceLabel = sourceCount === 1 ? "source" : "sources";
  return `<section class="issue-strip" aria-label="Digest issue metadata">
      <span class="issue-label">${retained ? "Retained issue" : "Current issue"}</span>
      <time datetime="${issueDate.toISOString()}">${formatIssueDate(issueDate)}</time>
      <span class="issue-stat"><strong>${totalItems}</strong> ${articleLabel}</span>
      <span class="issue-stat"><strong>${sourceCount}</strong> ${sourceLabel}</span>
      <a class="issue-link" href="${import_generated_artifact_contracts.DASHBOARD_RSS_LINK_CONTRACT.feedHref}" aria-label="Open rolling RSS feed">Rolling RSS feed</a>
    </section>`;
}
function renderIssueTrail(generatedAt, retainedIssueDates = []) {
  const issueDate = new Date(generatedAt);
  const currentIssueDate = issueDate.toISOString().slice(0, 10);
  const previousIssueDate = retainedIssueDates.filter((value) => /^\d{4}-\d{2}-\d{2}$/.test(value) && value < currentIssueDate).sort().at(-1);
  const archiveLinks = previousIssueDate ? `
      <a class="previous-issues" href="${import_generated_artifact_contracts.ISSUE_TRAIL_CONTRACT.archiveHref}" aria-label="Open previous digest issues">Previous issues</a>
      <a class="previous-issue" href="./archive/${previousIssueDate}/" aria-label="Open digest issue for ${formatIssueDate(/* @__PURE__ */ new Date(`${previousIssueDate}T00:00:00.000Z`))}"><time datetime="${previousIssueDate}T00:00:00.000Z">${formatIssueShortDate(previousIssueDate)}</time></a>` : "";
  return `<nav class="${import_generated_artifact_contracts.ISSUE_TRAIL_CONTRACT.navClass}" aria-label="Digest navigation">
      <span class="issue-trail-current" aria-current="page">Current digest</span>${archiveLinks}
      <a href="${import_generated_artifact_contracts.ISSUE_TRAIL_CONTRACT.feedHref}" aria-label="Open generated RSS feed">RSS feed</a>
      <a href="${import_generated_artifact_contracts.ISSUE_TRAIL_CONTRACT.sourceCoverageHref}">Source coverage</a>
      <span class="issue-trail-meta">Updated <time class="issue-trail-updated" datetime="${issueDate.toISOString()}">${formatUtcTime(issueDate)}</time></span>
      <span class="issue-trail-meta issue-trail-cadence" data-cadence-hours="${import_generated_artifact_contracts.ISSUE_TRAIL_CONTRACT.cadenceHours}" data-cadence-state="${import_generated_artifact_contracts.ISSUE_TRAIL_CONTRACT.cadenceScheduledState}" role="status" aria-live="polite" aria-atomic="true"><span data-cadence-label>${import_generated_artifact_contracts.ISSUE_TRAIL_CONTRACT.cadenceText}</span></span>
    </nav>`;
}
function renderRetainedNavigation(issueDate, retainedIssueDates = []) {
  const dates = retainedIssueDates.filter((date) => /^\d{4}-\d{2}-\d{2}$/.test(date)).sort();
  const previous = dates.filter((date) => date < issueDate).at(-1);
  const next = dates.find((date) => date > issueDate);
  return `<nav class="issue-trail" aria-label="Digest navigation">
    <a href="../../">Current digest</a>
    <a class="previous-issues" href="../">Previous issues</a>
    ${previous ? `<a rel="prev" href="../${previous}/">Previous issue · ${formatIssueShortDate(previous)}</a>` : ""}
    <span aria-current="page">${formatIssueShortDate(issueDate)}</span>
    ${next ? `<a rel="next" href="../${next}/">Next issue · ${formatIssueShortDate(next)}</a>` : ""}
  </nav>`;
}
function renderInsightContext(context) {
  if (!context || context.mode === "current") {
    return "";
  }
  const reference = context.manifest_generated_at || context.checked_at;
  const safeMode = escapeAttribute(context.mode);
  const reportUrl = escapeAttribute(import_current_insight_findings.INSIGHT_REPORT_URL);
  const contextLink = `<a class="insight-context-link" href="${reportUrl}" target="_blank" rel="noopener noreferrer">SentryInsight context</a>`;
  const renderedTime = `<time datetime="${escapeAttribute(reference)}">${escapeHtml(formatArticleDate(reference))}</time>`;
  const message = context.mode === "retained" ? `${contextLink} retained as of ${renderedTime}.` : context.mode === "stale" ? `${contextLink} as of ${renderedTime} is stale; CVE handoffs use the first-mentioned CVE.` : `${contextLink} unavailable as of ${renderedTime}; CVE handoffs use the first-mentioned CVE.`;
  return `<p class="insight-context" data-context-mode="${safeMode}" role="status">${message}</p>`;
}
function generateHTML(newsItems, options = {}) {
  (0, import_feed_content_policy.assertNoVirtualEventPromotions)(newsItems);
  const view = options.view || { kind: "current" };
  const retained = view.kind === "issue";
  const archiveIndex = view.kind === "archive";
  const rootPrefix = retained ? "../../" : archiveIndex ? "../" : "./";
  const generatedAt = options.generatedAt || (archiveIndex ? /* @__PURE__ */ new Date(0) : /* @__PURE__ */ new Date());
  const pageTitle = retained ? `SentryDigest for ${formatIssueDate(/* @__PURE__ */ new Date(`${view.issueDate}T00:00:00Z`))}` : archiveIndex ? "Previous Issues | SentryDigest" : import_generated_artifact_contracts.SITE_METADATA_CONTRACT.title;
  const canonical = import_generated_artifact_contracts.SITE_METADATA_CONTRACT.publicSiteUrl + (retained ? `archive/${view.issueDate}/` : archiveIndex ? "archive/" : "");
  const description = retained ? `Reporting retained by SentryDigest on ${formatIssueDate(/* @__PURE__ */ new Date(`${view.issueDate}T00:00:00Z`))}.` : archiveIndex ? "Dated SentryDigest issues retained for reader and downstream context." : import_generated_artifact_contracts.SITE_METADATA_CONTRACT.description;
  const subtitle = retained ? `Digest for ${formatIssueDate(/* @__PURE__ */ new Date(`${view.issueDate}T00:00:00Z`))}` : archiveIndex ? "SentryDigest · retained daily context" : `${import_generated_artifact_contracts.ISSUE_TRAIL_CONTRACT.cadenceHours}-hour security feed triage · source health & report handoffs`;
  const issueList = archiveIndex ? `<nav class="issue-trail" aria-label="Digest navigation"><a href="../">Current digest</a></nav>
    <ol class="archive-issues">${view.issues.slice().reverse().map((issue) => `<li><a href="./${escapeAttribute(issue.issue_date)}/">${formatIssueDate(/* @__PURE__ */ new Date(`${issue.issue_date}T00:00:00Z`))}</a> <span>${issue.article_count} reporting item${issue.article_count === 1 ? "" : "s"}</span></li>`).join("")}</ol>` : "";
  const sourceNames = Array.isArray(options.sourceNames) ? options.sourceNames : [];
  const uniqueSources = Array.from(
    new Set(newsItems.map((article) => article.source || "").filter(Boolean))
  );
  const sourceHealth = Array.isArray(options.sourceHealth) ? options.sourceHealth : (0, import_source_health.collectSourceHealth)(
    newsItems,
    sourceNames.length > 0 ? sourceNames : uniqueSources
  );
  const totalItems = newsItems.length;
  const filterOptions = collectFacetFilterOptions(newsItems, generatedAt);
  const sourceOptions = renderSelectOptions(uniqueSources);
  const severityOptions = renderSelectOptions(filterOptions.severities);
  const tagOptions = renderSelectOptions(filterOptions.tags);
  const vendorOptions = renderSelectOptions(filterOptions.vendors);
  const ageOptions = renderSelectOptions(filterOptions.ageBuckets);
  const handoffOptions = renderSelectOptions(filterOptions.handoffCues);
  const totalArticleLabel = totalItems === 1 ? "article" : "articles";
  const digestLegend = renderDigestLegend(newsItems);
  const sourceCoverage = renderSourceCoverage(newsItems, sourceHealth, digestLegend, generatedAt);
  const currentInsightCves = options.currentInsightCves === null || options.currentInsightCves === void 0 ? null : new Set(options.currentInsightCves);
  const grcSyncInactive = options.grcSyncContext?.mode === "unavailable" || options.grcSyncContext?.mode === "stale";
  const currentGrcFragments = grcSyncInactive ? null : options.currentGrcFragments !== void 0 ? toFragmentSet(options.currentGrcFragments) : options.currentGrcFindings ? (0, import_current_grc_findings.getCurrentGrcFragments)(options.currentGrcFindings, generatedAt) : null;
  const operatorLanes = renderOperatorLanes(
    newsItems,
    currentInsightCves,
    currentGrcFragments,
    { openByDefault: view.kind === "current" }
  );
  const issueStrip = renderIssueStrip(totalItems, uniqueSources.length, generatedAt, retained);
  const issueTrail = retained ? renderRetainedNavigation(view.issueDate, options.retainedIssueDates) : renderIssueTrail(generatedAt, options.retainedIssueDates);
  const insightContext = renderInsightContext(options.insightContext);
  const structuredData = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "SentryDigest",
    url: import_generated_artifact_contracts.SITE_METADATA_CONTRACT.publicSiteUrl,
    description: import_generated_artifact_contracts.SITE_METADATA_CONTRACT.description,
    author: {
      "@type": "Person",
      name: import_generated_artifact_contracts.SITE_METADATA_CONTRACT.authorName,
      url: import_generated_artifact_contracts.SITE_METADATA_CONTRACT.authorUrl
    },
    publisher: {
      "@type": "Organization",
      name: "Rico Manifesto",
      url: import_generated_artifact_contracts.SITE_METADATA_CONTRACT.authorUrl
    },
    sameAs: import_generated_artifact_contracts.SITE_METADATA_CONTRACT.githubUrl
  }).replace(/</g, "\\u003c");
  const sourceSignals = new Set(newsItems.map((article) => deriveArticleFacets(article).sourceSignal));
  const showSourceSignal = sourceSignals.size > 1;
  const priorConnectionsByFragment = view.kind === "current" ? options.priorConnectionsByFragment ?? null : null;
  const hasRenderedPriorCoverage = Boolean(
    priorConnectionsByFragment && priorConnectionsByFragment.size > 0
  );
  const articleCards = newsItems.length > 0 ? newsItems.map((article, index) => {
    const safeLink = safeArticleLink(article.link);
    const fragment = safeLink === "#" ? "" : (0, import_reporting_identity.articleFragment)(safeLink);
    const priorConnections = priorConnectionsByFragment && fragment ? priorConnectionsByFragment.get(fragment) : void 0;
    return renderArticleCard(article, index, generatedAt, {
      currentInsightCves,
      currentGrcFragments,
      showSourceSignal,
      retained,
      priorConnections
    });
  }).join("") : renderEmptyState();
  const currentFragments = /* @__PURE__ */ new Set();
  for (const article of newsItems) {
    const safeLink = safeArticleLink(article.link);
    if (safeLink !== "#") {
      currentFragments.add(`#${(0, import_reporting_identity.articleFragment)(safeLink)}`);
    }
  }
  const exploitationSignalsSection = view.kind === "current" ? renderExploitationSignals(options.exploitationSignals, currentFragments, options.cveDiscoveryLeads) : "";
  const exploitationSignalsCss = exploitationSignalsSection ? `
    .exploitation-signals { margin-top: 12px; }
    .exploitation-signals-summary { color: var(--fg); cursor: pointer; font-size: var(--text-small); font-weight: 700; max-width: 100%; min-height: 32px; padding: 6px 0; width: fit-content; }
    .exploitation-signals-summary:hover { color: var(--accent); }
    .exploitation-signals-summary:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
    .exploitation-signals-count { color: var(--muted); font-weight: 500; margin-left: 6px; }
    .exploitation-signals-count strong { color: var(--accent); }
    .exploitation-signals-body { background: var(--card); border: 1px solid var(--card-border); border-left: 4px solid #991b1b; border-radius: 8px; margin-top: 8px; min-width: 0; overflow-wrap: anywhere; padding: 10px 12px; }
    [data-theme="dark"] .exploitation-signals-body { border-left-color: #f87171; }
    .exploitation-signals-list { display: flex; flex-direction: column; gap: 6px; list-style: none; margin: 0; padding: 0; }
    .exploitation-signal-item { border-top: 1px solid var(--card-border); display: flex; flex-direction: column; gap: 4px; min-width: 0; padding-top: 6px; }
    .exploitation-signal-item:first-child { border-top: 0; padding-top: 0; }
    .exploitation-signal-row { align-items: center; display: flex; flex-wrap: wrap; gap: 5px 8px; }
    .exploitation-signal-cve { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: var(--text-small); }
    .exploitation-tier { align-items: center; border-radius: 999px; display: inline-flex; font-size: var(--text-small); font-weight: 700; padding: 2px 8px; }
    .exploitation-tier-going-wild { background: #fee2e2; color: #991b1b; }
    .exploitation-tier-confirmed-exploited { background: #fef3c7; color: #92400e; }
    [data-theme="dark"] .exploitation-tier-going-wild { background: rgba(239,68,68,0.18); color: #fecaca; }
    [data-theme="dark"] .exploitation-tier-confirmed-exploited { background: rgba(245,158,11,0.18); color: #fde68a; }
    .exploitation-signal-pills { display: flex; flex-wrap: wrap; gap: 4px; }
    .exploitation-signal-pill { background: var(--chip); border-radius: 999px; color: var(--fg); font-size: var(--text-small); padding: 1px 8px; }
    .exploitation-signal-jumps, .exploitation-signal-leads { align-items: center; display: flex; flex-wrap: wrap; gap: 4px 8px; font-size: var(--text-small); }
    .exploitation-signal-jumps-label { color: var(--muted); font-weight: 600; }
    .exploitation-signal-jump { color: var(--accent); font-weight: 600; text-decoration: none; }
    .exploitation-signal-jump:hover, .exploitation-signal-jump:focus-visible { text-decoration: underline; }
    .exploitation-signal-lead { background: var(--chip); border-radius: 999px; color: var(--accent); font-weight: 600; padding: 1px 8px; text-decoration: none; }
    .exploitation-signal-lead:hover, .exploitation-signal-lead:focus-visible { text-decoration: underline; }
    .exploitation-signals-disclosure { color: var(--muted); font-size: 0.8125rem; line-height: 1.35; margin: 6px 0 0; }` : "";
  const exploitationSignalsMobileCss = exploitationSignalsSection ? `
      .exploitation-signals { margin-top: 2px; }
      .exploitation-signals-summary { min-height: 28px; padding: 3px 0; }` : "";
  const exploitationSignalsScript = exploitationSignalsSection ? `
      const expPanel = q('#exploitationSignalsPanel');
      if (expPanel && window.matchMedia && window.matchMedia('(min-width: 641px)').matches) expPanel.open = true;` : "";
  const priorCoverageCss = hasRenderedPriorCoverage ? `
    .prior-coverage { border-bottom: 1px solid var(--card-border); margin-bottom: 2px; min-width: 0; padding-bottom: 8px; }
    .prior-coverage-heading { color: var(--fg); font-size: var(--text-small); font-weight: 700; margin-bottom: 4px; }
    .prior-coverage-list { display: flex; flex-direction: column; gap: 4px; list-style: none; margin: 0; padding: 0; }
    .prior-coverage-item { display: flex; flex-direction: column; gap: 1px; min-width: 0; overflow-wrap: anywhere; }
    .prior-coverage-link { color: var(--accent); font-size: var(--text-small); font-weight: 600; line-height: 1.35; overflow-wrap: anywhere; text-decoration: none; }
    .prior-coverage-link:hover, .prior-coverage-link:focus-visible { text-decoration: underline; }
    .prior-coverage-meta { color: var(--muted); font-size: var(--text-small); line-height: 1.35; }` : "";
  const rootAlternateLinks = view.kind === "current" ? `
  <link rel="alternate" type="text/markdown" href="/index.md" title="Markdown Twin">
  <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM Context Index">
  <link rel="alternate" type="application/json" href="${import_generated_artifact_contracts.EXPLOITATION_SIGNALS_CONTRACT.alternateHref}" title="${import_generated_artifact_contracts.EXPLOITATION_SIGNALS_CONTRACT.alternateTitle}">` : "";
  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(pageTitle)}</title>
  <meta name="description" content="${escapeAttribute(description)}">
  <link rel="canonical" href="${escapeAttribute(canonical)}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escapeHtml(pageTitle)}">
  <meta property="og:description" content="${escapeAttribute(description)}">
  <meta property="og:url" content="${escapeAttribute(canonical)}">
  <meta property="og:image" content="${import_generated_artifact_contracts.SITE_METADATA_CONTRACT.imageUrl}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(pageTitle)}">
  <meta name="twitter:description" content="${escapeAttribute(description)}">
  <meta name="twitter:image" content="${import_generated_artifact_contracts.SITE_METADATA_CONTRACT.imageUrl}">
  <script type="application/ld+json">${structuredData}</script>
  <link rel="alternate" type="application/rss+xml" title="${import_generated_artifact_contracts.FEED_INFO_CONTRACT.title}" href="${import_generated_artifact_contracts.DASHBOARD_RSS_LINK_CONTRACT.feedHref}" />${rootAlternateLinks}
  <link rel="icon" href="./assets/favicon.ico" sizes="48x48">
  <link rel="icon" type="image/svg+xml" href="./assets/icon.svg">
  <link rel="apple-touch-icon" href="./assets/apple-touch-icon.png">
  <link rel="manifest" href="./site.webmanifest">
  <meta name="theme-color" content="#2563eb">
  <style>
    :root {
      --bg: #f7f8fa;
      --fg: #1f2937;
      --muted: #4b5563;
      --card: #ffffff;
      --card-border: #e5e7eb;
      --accent: #1d4ed8;
      --accent-contrast: #ffffff;
      --chip: #e5e7eb;
      --text-small: 0.875rem;
      --text-body: 1rem;
      --text-title: 1.125rem;
    }
    [data-theme="dark"] {
      --bg: #0b1020;
      --fg: #e5e7eb;
      --muted: #9ca3af;
      --card: #141b2f;
      --card-border: #26304a;
      --accent: #60a5fa;
      --accent-contrast: #0b1020;
      --chip: #1f2937;
    }
    * { box-sizing: border-box; }
    body { background: var(--bg); color: var(--fg); font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; font-size: var(--text-body); line-height: 1.55; margin: 0; }
    .container { max-width: 1100px; margin: 0 auto; padding: 24px; }
    header.site-header { background: var(--bg); border-bottom: 1px solid var(--card-border); position: sticky; top: 0; z-index: 10; }
    .masthead { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 0; }
    .brand { display: flex; align-items: center; gap: 10px; }
    .brand img { width: 28px; height: 28px; border-radius: 6px; }
    .brand .title { font-size: var(--text-title); font-weight: 700; letter-spacing: -0.01em; margin: 0; }
    .brand .subtitle { color: var(--muted); font-size: var(--text-small); }
    .controls { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
    .advanced-filters { margin-top: 12px; }
    .advanced-filters-summary, .source-coverage-summary, .operator-scan-summary { color: var(--fg); cursor: pointer; font-size: var(--text-small); font-weight: 700; min-height: 32px; padding: 6px 0; width: fit-content; }
    .advanced-filters-summary:hover, .source-coverage-summary:hover, .operator-scan-summary:hover { color: var(--accent); }
    .advanced-filters-summary:focus-visible, .source-coverage-summary:focus-visible, .operator-scan-summary:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
    .filter-row { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 10px; }
    .filter-status { align-items: center; display: flex; flex-wrap: wrap; gap: 8px; }
    .sr-only { clip: rect(0 0 0 0); border: 0; height: 1px; margin: -1px; overflow: hidden; padding: 0; position: absolute; white-space: nowrap; width: 1px; }
    .active-filters { display: flex; flex-wrap: wrap; gap: 8px; }
    .active-filters[hidden] { display: none; }
    .active-filter-chip { align-items: center; background: var(--chip); border-radius: 999px; color: var(--fg); display: inline-flex; font-size: var(--text-small); gap: 4px; min-height: 32px; padding: 2px 4px 2px 10px; }
    .active-filter-clear { align-items: center; background: transparent; border: 0; border-radius: 999px; color: var(--muted); cursor: pointer; display: inline-flex; font: inherit; justify-content: center; line-height: 1; min-height: 28px; min-width: 28px; padding: 0; position: relative; }
    .active-filter-clear::after { content: ""; inset: -4px; position: absolute; }
    .active-filter-clear:hover, .active-filter-clear:focus-visible { background: var(--chip); color: var(--accent); outline: 2px solid var(--accent); outline-offset: 1px; }
    .search { display: flex; align-items: center; gap: 8px; background: var(--card); border: 1px solid var(--card-border); padding: 8px 10px; border-radius: 10px; }
    .search:focus-within { border-color: var(--accent); outline: 2px solid var(--accent); outline-offset: 2px; }
    .search input { background: transparent; border: none; color: var(--fg); font: inherit; font-size: var(--text-small); min-width: 220px; outline: none; }
    .select { background: var(--card); border: 1px solid var(--card-border); border-radius: 8px; color: var(--fg); font: inherit; font-size: var(--text-small); padding: 8px 10px; }
    .btn { align-items: center; background: var(--card); border: 1px solid var(--card-border); border-radius: 8px; color: var(--fg); cursor: pointer; display: inline-flex; font: inherit; font-size: var(--text-small); justify-content: center; min-height: 38px; padding: 8px 10px; text-align: center; text-decoration: none; }
    .btn[hidden] { display: none; }
    .btn:hover { border-color: var(--accent); }
    .select:focus-visible, .btn:focus-visible { border-color: var(--accent); outline: 2px solid var(--accent); outline-offset: 2px; }
    .stats { color: var(--muted); font-size: var(--text-small); margin-top: 8px; }
    .stats[hidden] { display: none; }
    .issue-strip { align-items: center; color: var(--muted); display: flex; flex-wrap: wrap; gap: 8px 10px; }
    .issue-label { color: var(--fg); font-size: var(--text-small); font-weight: 700; }
    .issue-stat { background: var(--chip); border-radius: 999px; color: var(--fg); font-size: var(--text-small); padding: 3px 8px; }
    .issue-stat strong { color: var(--accent); }
    .issue-link { color: var(--accent); font-size: var(--text-small); font-weight: 600; text-decoration: none; }
    .issue-link:hover { text-decoration: underline; }
    .issue-trail { align-items: center; color: var(--muted); display: flex; flex-wrap: wrap; font-size: var(--text-small); gap: 6px 10px; margin-top: 6px; }
    .issue-trail-current { color: var(--fg); font-weight: 600; }
    .issue-trail a { color: var(--accent); font-weight: 600; text-decoration: none; }
    .issue-trail a:hover { text-decoration: underline; }
    .issue-trail a::before, .issue-trail-meta::before { color: var(--muted); content: "›"; font-weight: 400; margin-right: 10px; }
    .issue-trail-meta { color: var(--muted); font-weight: 500; }
    .issue-trail-cadence[data-cadence-state="overdue"] { color: var(--fg); font-weight: 650; }
    .anchor-target { display: block; scroll-margin-top: 96px; }
    .filter-insights { align-items: center; background: var(--card); border-radius: 8px; display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; padding: 10px 12px; }
    .filter-insights[hidden] { display: none; }
    .filter-insights-label { color: var(--muted); font-size: var(--text-small); font-weight: 700; }
    .filter-insight-chip { background: var(--chip); border-radius: 999px; color: var(--fg); font-size: var(--text-small); padding: 4px 10px; }
    .source-coverage { margin-top: 12px; }
    .source-coverage-summary span { color: var(--muted); font-weight: 500; margin-left: 6px; }
    .source-coverage-body { align-items: center; background: var(--card); border-radius: 8px; display: flex; flex-wrap: wrap; gap: 10px 12px; margin-top: 10px; padding: 12px; }
    .source-counts { display: flex; flex: 1 1 260px; flex-wrap: wrap; gap: 8px; }
    .source-coverage-actions { align-items: center; display: flex; flex: 1 1 280px; flex-wrap: wrap; gap: 8px 12px; justify-content: flex-end; min-width: 0; }
    .source-count { background: var(--chip); border: 0; border-radius: 999px; color: var(--fg); cursor: pointer; font: inherit; font-size: var(--text-small); padding: 4px 10px; }
    .source-count:hover, .source-count[aria-pressed="true"] { color: var(--accent); }
    .source-count:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
    .source-count strong { color: var(--accent); margin-left: 4px; }
    .source-health-summary { align-items: center; color: var(--muted); display: flex; flex: 0 1 auto; flex-wrap: wrap; font-size: var(--text-small); gap: 6px; }
    .source-health-summary span { background: var(--chip); border-radius: 999px; padding: 3px 8px; }
    .source-health-summary strong { color: var(--fg); }
    .source-quiet-feeds { color: var(--muted); display: flex; flex: 1 1 100%; flex-wrap: wrap; font-size: var(--text-small); gap: 6px 12px; }
    .source-health-note { display: inline-flex; gap: 4px; }
    .source-health-note[data-health-status="stale"] { color: var(--fg); font-weight: 650; }
    .insight-context { color: var(--muted); font-size: var(--text-small); margin: 8px 0 0; }
    .insight-context-link { color: var(--accent); font-weight: 650; }
    .source-filter-status { color: var(--muted); flex: 0 1 auto; font-size: var(--text-small); font-weight: 700; }
    .source-coverage a { color: var(--accent); font-size: var(--text-small); font-weight: 600; text-decoration: none; }
    .source-coverage a:hover { text-decoration: underline; }
    .source-coverage a:focus-visible, footer a:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
    .feed-link { align-items: center; display: inline-flex; gap: 6px; }
    .newsletter-link { align-items: center; display: inline-flex; min-height: 32px; }
    .feed-link-count { background: var(--chip); border-radius: 999px; color: var(--muted); font-size: var(--text-small); padding: 2px 8px; }
    .digest-legend { background: var(--card); border: 0; margin-top: 12px; padding: 0; }
    .digest-legend-summary { color: var(--fg); cursor: pointer; font-size: var(--text-small); font-weight: 700; min-height: 32px; padding: 6px 0; }
    .digest-legend-summary:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
    .digest-legend-body { display: grid; gap: 10px; grid-template-columns: minmax(180px, 0.6fr) minmax(0, 1.4fr); margin-top: 10px; }
    .source-coverage .digest-legend { background: transparent; border: 0; flex: 1 1 260px; margin-top: 0; padding: 0; }
    .digest-legend-group { align-content: start; display: grid; gap: 8px; min-width: 0; }
    .digest-legend-heading { color: var(--muted); font-size: var(--text-small); font-weight: 700; }
    .source-signal-items { display: flex; flex: 1 1 260px; flex-wrap: wrap; gap: 8px; }
    .source-signal-chip { align-items: baseline; background: var(--chip); border-radius: 999px; display: inline-flex; gap: 6px; padding: 4px 10px; }
    .source-signal-name { color: var(--fg); font-size: var(--text-small); font-weight: 700; }
    .source-signal-detail { color: var(--muted); font-size: var(--text-small); }
    .handoff-cue-legend-items { display: flex; flex: 1 1 260px; flex-wrap: wrap; gap: 8px; }
    .handoff-cue-legend-chip { align-items: baseline; background: var(--chip); border-radius: 999px; display: inline-flex; gap: 6px; padding: 4px 10px; text-decoration: none; }
    .handoff-cue-legend-chip:hover, .handoff-cue-legend-chip:focus-visible { outline: 2px solid var(--accent); outline-offset: 1px; text-decoration: none; }
    .handoff-cue-name { color: var(--fg); font-size: var(--text-small); font-weight: 700; }
    .handoff-cue-detail { color: var(--muted); font-size: var(--text-small); }
    .operator-scan { margin-top: 14px; }
    .operator-lanes { display: grid; gap: 12px; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); margin-top: 10px; }
    .operator-lane, .news-item { overflow-wrap: anywhere; }
    .operator-lane { background: var(--card); border-radius: 8px; display: grid; gap: 6px; padding: 12px; }
    .operator-lane-heading { color: var(--accent); font-size: var(--text-small); font-weight: 700; text-decoration: none; }
    .operator-lane-heading:hover { text-decoration: underline; }
    .operator-lane-count { color: var(--muted); font-size: var(--text-small); }
    .operator-lane-count strong { color: var(--accent); }
    .operator-lane-link { color: var(--fg); font-size: var(--text-small); line-height: 1.4; text-decoration: none; }
    .operator-lane-link:hover { color: var(--accent); text-decoration: underline; }
    .empty-filtered { background: var(--card); border-radius: 8px; color: var(--muted); margin-top: 18px; padding: 18px; text-align: center; }
    .empty-filtered[hidden] { display: none; }
    .empty-filtered-message { margin: 0 0 12px; }
    .empty-reset-filters { background: var(--accent); color: var(--accent-contrast); }
    .news-container { display: grid; grid-template-columns: repeat(auto-fill, minmax(420px, 1fr)); gap: 16px; margin-top: 14px; }
    .news-item { background: var(--card); border-radius: 8px; padding: 16px; }
    article.news-item { display: flex; flex-direction: column; }
    article.news-item > :not(.card-footer):nth-last-child(2) { margin-bottom: 12px; }
    .chips { align-items: center; display: flex; flex-wrap: wrap; gap: 4px 12px; margin-bottom: 8px; }
    .chip { align-items: center; background: var(--chip); border-radius: 999px; color: var(--fg); display: inline-flex; font-size: var(--text-small); gap: 6px; padding: 4px 10px; }
    .chips .chip, .source-chip, .age-chip { background: transparent; border-radius: 0; color: var(--muted); font-weight: 500; gap: 4px; padding: 0; }
    .severity { align-items: center; border-radius: 999px; display: inline-flex; font-size: var(--text-small); font-weight: 700; padding: 3px 10px; text-transform: uppercase; }
    .severity-critical { background: #fee2e2; color: #991b1b; }
    .severity-elevated { background: #fef3c7; color: #92400e; }
    .severity-monitor { background: #e0f2fe; color: #075985; }
    [data-theme="dark"] .severity-critical { background: rgba(239,68,68,0.18); color: #fecaca; }
    [data-theme="dark"] .severity-elevated { background: rgba(245,158,11,0.18); color: #fde68a; }
    [data-theme="dark"] .severity-monitor { background: rgba(14,165,233,0.18); color: #bae6fd; }
    .card-footer { border-top: 1px solid var(--card-border); display: flex; flex-direction: column; gap: 6px; margin-top: auto; padding-top: 10px; }
    .facet-row { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 0; }
    .facet-row .chip { padding: 2px 9px; }
    .handoff-row { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 0; }
    .handoff-cue { background: var(--chip); border-radius: 4px; color: var(--muted); display: inline-flex; font-size: var(--text-small); max-width: 100%; padding: 3px 8px; text-decoration: none; }
    .handoff-cue:hover, .handoff-cue:focus-visible { color: var(--accent); outline: 2px solid var(--accent); outline-offset: 1px; text-decoration: none; }${priorCoverageCss}${exploitationSignalsCss}
    .news-title { font-size: var(--text-title); line-height: 1.35; margin: 6px 0 8px; }
    .news-title a { color: var(--fg); text-decoration: none; }
    .news-title a:hover { text-decoration: underline; }
    .news-meta { align-items: baseline; color: var(--muted); display: flex; flex-wrap: wrap; font-size: var(--text-small); gap: 8px; }
    .archive-issues { list-style: none; padding: 0; }
    .archive-issues li { display: flex; flex-wrap: wrap; gap: .5rem 2rem; padding: 1rem 0; border-bottom: 1px solid var(--card-border); }
    .archive-issues a { color: var(--accent); font-weight: 600; }
    .archive-issues span { color: var(--muted); }
    .item-permalink { color: var(--accent); font-weight: 600; text-decoration: none; }
    .item-permalink:hover, .item-permalink:focus-visible { text-decoration: underline; }
    .badge-new { color: #15803d; font-size: var(--text-small); font-weight: 600; }
    [data-theme="dark"] .badge-new { color: #4ade80; }
    .news-summary { margin: 8px 0 0; color: var(--fg); opacity: 0.9; }
    .summary-disclosure { margin-top: 8px; }
    .summary-toggle { color: var(--fg); cursor: pointer; font: inherit; font-size: var(--text-body); opacity: 0.9; }
    .summary-action { color: var(--accent); font-size: var(--text-small); margin-left: 6px; white-space: nowrap; }
    details[open] .summary-ellipsis { display: none; }
    details[open] .summary-action { display: none; }
    .summary-toggle:hover .summary-action { text-decoration: underline; }
    .summary-toggle:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
    .summary-continuation { align-items: center; align-self: flex-start; color: var(--accent); display: inline-flex; font-size: var(--text-small); font-weight: 650; gap: 4px; margin-top: 4px; text-decoration: none; }
    .summary-continuation:hover { text-decoration: underline; }
    .summary-continuation:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
    footer { border-top: 1px solid var(--card-border); color: var(--muted); font-size: var(--text-small); padding: 18px 0; margin-top: 22px; }
    footer a { color: var(--accent); }
    @media (prefers-reduced-motion: no-preference) {
      .btn { transition: transform 120ms ease-out; }
      .btn:active { transform: translateY(1px); transition-duration: 0ms; }
    }
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after {
        animation-duration: 0.01ms !important;
        scroll-behavior: auto !important;
        transition-duration: 0.01ms !important;
      }
    }
    @media (max-width: 640px) {
      header.site-header { position: static; }
      .anchor-target { scroll-margin-top: 16px; }
      .container { padding: 16px; }
      .masthead { align-items: stretch; flex-direction: column; gap: 8px; padding: 10px 16px; }
      .controls { align-items: stretch; }
      .filter-row { align-items: stretch; flex-direction: column; }
      .filter-status { align-items: stretch; flex-direction: column; }
      .search { width: 100%; }
      .search input { min-width: 0; width: 100%; }
      .select, .btn { flex: 1 1 auto; }
      .digest-legend-body { grid-template-columns: minmax(0, 1fr); }
      .advanced-filters, .source-coverage, .operator-scan { margin-top: 2px; }${exploitationSignalsMobileCss}
      .operator-lanes { gap: 8px; grid-template-columns: minmax(0, 1fr); margin-top: 2px; }
      .operator-lane { align-items: baseline; column-gap: 8px; grid-template-columns: minmax(0, 1fr) auto; min-width: 0; padding: 7px 10px; row-gap: 2px; }
      .operator-lane-heading { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .operator-lane-count { white-space: nowrap; }
      .operator-lane-link, .operator-lane-story, .operator-lane-empty { grid-column: 1 / -1; min-width: 0; }
      .operator-lane-link, .operator-lane-story { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .news-container { grid-template-columns: minmax(0, 1fr); }
      .news-item { border-radius: 6px; }
    }
  </style>
</head>
<body>
  <header class="site-header">
    <div class="container masthead">
      <div class="brand">
        <img src="./assets/icon.svg" alt="SentryDigest" />
        <div>
          <h1 class="title">${archiveIndex ? "Previous issues" : "SentryDigest"}</h1>
          <div class="subtitle">${escapeHtml(subtitle)}</div>
        </div>
      </div>
      <div class="controls">
        ${archiveIndex ? "" : `<div class="search">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M21 21l-4.35-4.35" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="10.5" cy="10.5" r="7.5" stroke="currentColor" stroke-width="2"/></svg>
          <input id="search" type="text" placeholder="Search title or summary..." aria-label="Search" />
        </div>
        <select id="sourceFilter" class="select" aria-label="Filter by source">
          <option value="">All sources</option>
          ${sourceOptions}
        </select>`}
        <a class="btn" href="${import_generated_artifact_contracts.DASHBOARD_RSS_LINK_CONTRACT.feedHref}" aria-label="Open generated RSS feed">RSS</a>
        <button id="themeToggle" class="btn" aria-label="Toggle theme">Theme</button>
      </div>
    </div>
  </header>

  <main class="container">
    ${archiveIndex ? issueList : `${issueStrip}
    ${issueTrail}${insightContext ? `
    ${insightContext}` : ""}
    <details id="advancedFilters" class="advanced-filters">
      <summary class="advanced-filters-summary">Refine digest</summary>
      <div class="filter-row" aria-label="Article filters">
        <select id="severityFilter" class="select" aria-label="Filter by severity">
          <option value="">All severities</option>
          ${severityOptions}
        </select>
        <select id="tagFilter" class="select" aria-label="Filter by topic tag">
          <option value="">All topics</option>
          ${tagOptions}
        </select>
        <select id="vendorFilter" class="select" aria-label="Filter by affected vendor">
          <option value="">All vendors</option>
          ${vendorOptions}
        </select>
        <select id="ageFilter" class="select" aria-label="Filter by article age">
          <option value="">Any age</option>
          ${ageOptions}
        </select>
        <select id="handoffFilter" class="select" aria-label="Filter by downstream handoff cue">
          <option value="">All handoff cues</option>
          ${handoffOptions}
        </select>
      </div>
    </details>
    <div class="filter-status" aria-label="Active filters">
      <div id="activeFilters" class="active-filters" role="list" aria-label="Active filter chips" hidden></div>
      <div id="filterStatusAnnouncement" class="sr-only" role="status" aria-live="polite" aria-atomic="true">Showing ${totalItems} of ${totalItems} ${totalArticleLabel}.</div>
      <button id="resetFilters" class="btn reset-filters" type="button" hidden>Reset filters</button>
    </div>
    <div class="stats" id="stats" hidden>Showing ${totalItems} of ${totalItems} articles from ${uniqueSources.length} sources</div>
    <div id="filterInsights" class="filter-insights" role="status" aria-live="polite" aria-atomic="true" hidden></div>
    <span id="${import_generated_artifact_contracts.ISSUE_TRAIL_CONTRACT.sourceCoverageAnchorId}" class="anchor-target" aria-hidden="true"></span>
    ${sourceCoverage}
    ${operatorLanes}${exploitationSignalsSection ? `
    ${exploitationSignalsSection}` : ""}
    <div id="emptyFilteredState" class="empty-filtered" hidden>
      <p id="emptyFilteredMessage" class="empty-filtered-message">No articles match the current filters.</p>
      <button id="emptyResetFilters" class="btn empty-reset-filters" type="button">Reset filters</button>
    </div>

    <div class="news-container" id="newsContainer">
      ${articleCards}
    </div>`}
  </main>

  <footer>
    <div class="container">
      A Rico Manifesto project by <a href="${import_generated_artifact_contracts.SITE_METADATA_CONTRACT.authorUrl}">${import_generated_artifact_contracts.SITE_METADATA_CONTRACT.authorName}</a> • ${retained ? 'Retained issue · ages at retention · <a href="index.json">Issue data</a>' : archiveIndex ? "Retained daily issues" : `Powered by GitHub Actions • Scheduled every ${import_generated_artifact_contracts.ISSUE_TRAIL_CONTRACT.cadenceHours} hours`} • <a data-rss-link href="${import_generated_artifact_contracts.DASHBOARD_RSS_LINK_CONTRACT.feedHref}" aria-label="Open generated RSS feed">RSS Feed</a> • <a data-newsletter-link href="${import_generated_artifact_contracts.NEWSLETTER_URL}" target="_blank" rel="noopener noreferrer" aria-label="Read Security &amp; GRC Notes email briefings">Security &amp; GRC Notes</a>
    </div>
  </footer>

  <script>
    (function(){
      const root = document.documentElement;
      const themeKey = 'sentrydigest:theme';
      const saved = localStorage.getItem(themeKey);
      root.setAttribute('data-theme', saved === 'dark' ? 'dark' : 'light');
      const btn = document.getElementById('themeToggle');
      btn && btn.addEventListener('click', function(){
        const dark = root.getAttribute('data-theme') === 'dark';
        root.setAttribute('data-theme', dark ? 'light' : 'dark');
        localStorage.setItem(themeKey, dark ? 'light' : 'dark');
      });

      ${archiveIndex ? "return;" : ""}
      const q = (sel) => document.querySelector(sel);
      const qa = (sel) => Array.prototype.slice.call(document.querySelectorAll(sel));
      const search = q('#search');
      const sourceFilter = q('#sourceFilter');
      const severityFilter = q('#severityFilter');
      const tagFilter = q('#tagFilter');
      const vendorFilter = q('#vendorFilter');
      const ageFilter = q('#ageFilter');
      const handoffFilter = q('#handoffFilter');
      const emptyFilteredState = q('#emptyFilteredState');
      const emptyFilteredMessage = q('#emptyFilteredMessage');
      const activeFilters = q('#activeFilters');
      const filterStatusAnnouncement = q('#filterStatusAnnouncement');
      const resetFilters = q('#resetFilters');
      const emptyResetFilters = q('#emptyResetFilters');
      const advancedFilters = q('#advancedFilters');${exploitationSignalsScript}
      const filterInsights = q('#filterInsights');
      const sourceFilterStatus = q('${import_generated_artifact_contracts.SOURCE_COVERAGE_CONTRACT.statusSelector}');
      const operatorLanes = qa('.operator-lane');
      const sourceCoverageButtons = qa('${import_generated_artifact_contracts.SOURCE_COVERAGE_CONTRACT.buttonSelector}');
      const stats = q('#stats');
      const cards = qa('article.news-item');
      const cadenceStatus = q('${import_generated_artifact_contracts.ISSUE_TRAIL_CONTRACT.cadenceSelector}');
      const cadenceLabel = cadenceStatus && cadenceStatus.querySelector('${import_generated_artifact_contracts.ISSUE_TRAIL_CONTRACT.cadenceLabelSelector}');
      const digestUpdatedTime = q('${import_generated_artifact_contracts.ISSUE_TRAIL_CONTRACT.updatedTimeSelector}');
      const filterParams = {
        search: 'q',
        sourceFilter: 'source',
        severityFilter: 'severity',
        tagFilter: 'tag',
        vendorFilter: 'vendor',
        ageFilter: 'age',
        handoffFilter: 'handoff',
      };
      const filterControls = {
        search,
        sourceFilter,
        severityFilter,
        tagFilter,
        vendorFilter,
        ageFilter,
        handoffFilter,
      };
      const filterLabels = {
        search: 'Search',
        sourceFilter: 'Source',
        severityFilter: 'Severity',
        tagFilter: 'Topic',
        vendorFilter: 'Vendor',
        ageFilter: 'Age',
        handoffFilter: 'Handoff',
      };

      function applyQueryState(){
        const params = new URLSearchParams(window.location.search);
        Object.keys(filterParams).forEach(function(key){
          const control = filterControls[key];
          if (!control) return;
          const value = params.get(filterParams[key]);
          if (value !== null) control.value = value;
        });
      }

      function syncQueryState(){
        if (!window.history || !window.history.replaceState) return;
        const params = new URLSearchParams(window.location.search);
        Object.keys(filterParams).forEach(function(key){
          const control = filterControls[key];
          const value = control && control.value || '';
          if (value) {
            params.set(filterParams[key], value);
          } else {
            params.delete(filterParams[key]);
          }
        });
        const nextSearch = params.toString();
        const nextUrl = window.location.pathname + (nextSearch ? '?' + nextSearch : '') + window.location.hash;
        window.history.replaceState(null, '', nextUrl);
      }

      function getControlLabel(control){
        if (!control) return '';
        if (control.tagName === 'SELECT' && control.selectedOptions && control.selectedOptions.length > 0) {
          return control.selectedOptions[0].textContent || control.value;
        }
        return control.value || '';
      }

      function renderActiveFilters(){
        if (!activeFilters) return;
        const activeFiltersList = Object.keys(filterControls)
          .map(function(key){
            const control = filterControls[key];
            const value = control && control.value || '';
            const label = getControlLabel(control);
            return value ? { key, label } : null;
          })
          .filter(Boolean);
        activeFilters.textContent = '';
        activeFilters.hidden = activeFiltersList.length === 0;
        if (resetFilters) resetFilters.hidden = activeFiltersList.length === 0;
        activeFiltersList.forEach(function(activeFilter){
          const key = activeFilter.key;
          const label = activeFilter.label;
          const chip = document.createElement('span');
          chip.className = 'active-filter-chip';
          chip.setAttribute('role', 'listitem');
          const chipText = document.createElement('span');
          chipText.textContent = filterLabels[key] + ': ' + label;
          const clearButton = document.createElement('button');
          clearButton.className = 'active-filter-clear';
          clearButton.type = 'button';
          clearButton.setAttribute('data-filter-key', key);
          clearButton.setAttribute('aria-label', 'Clear ' + filterLabels[key] + ': ' + label + ' filter');
          clearButton.textContent = '×';
          chip.appendChild(chipText);
          chip.appendChild(clearButton);
          activeFilters.appendChild(chip);
        });
      }

      function incrementCount(counts, value){
        if (!value) return;
        counts[value] = (counts[value] || 0) + 1;
      }

      function collectListCounts(counts, rawValue){
        (rawValue || '').split(',').filter(Boolean).forEach(function(value){
          incrementCount(counts, value);
        });
      }

      function appendInsightGroup(label, counts, limit){
        const entries = Object.keys(counts)
          .map(function(value){ return { value, count: counts[value] }; })
          .sort(function(a, b){ return b.count - a.count || a.value.localeCompare(b.value); })
          .slice(0, limit);
        entries.forEach(function(entry){
          const chip = document.createElement('span');
          chip.className = 'filter-insight-chip';
          chip.textContent = label + ': ' + entry.value + ' ' + entry.count;
          filterInsights.appendChild(chip);
        });
      }

      function renderFilterInsights(visibleCards, hasAnyFilter){
        if (!filterInsights) return;
        filterInsights.textContent = '';
        filterInsights.hidden = visibleCards.length === 0 || !hasAnyFilter;
        if (visibleCards.length === 0 || !hasAnyFilter) return;
        const label = document.createElement('span');
        label.className = 'filter-insights-label';
        label.textContent = 'Current results';
        filterInsights.appendChild(label);
        const severityCounts = {};
        const topicCounts = {};
        const vendorCounts = {};
        const handoffCounts = {};
        visibleCards.forEach(function(card){
          incrementCount(severityCounts, card.getAttribute('data-severity'));
          collectListCounts(topicCounts, card.getAttribute('data-tags'));
          collectListCounts(vendorCounts, card.getAttribute('data-vendors'));
          collectListCounts(handoffCounts, card.getAttribute('data-handoff-cues'));
        });
        appendInsightGroup('Severity', severityCounts, 3);
        appendInsightGroup('Topic', topicCounts, 3);
        appendInsightGroup('Vendor', vendorCounts, 3);
        appendInsightGroup('Handoff', handoffCounts, 2);
      }

      function getEmptyFilteredMessage(src, hasComposedFilters){
        const sourceLabel = src ? getControlLabel(sourceFilter) : '';
        return sourceLabel && hasComposedFilters ? 'No ' + sourceLabel + ' articles match the current filters.' : 'No articles match the current filters.';
      }

      function renderEmptyFilteredState(visible, src, hasComposedFilters){
        if (!emptyFilteredState) return;
        emptyFilteredState.hidden = visible !== 0;
        if (visible !== 0) return;
        const messageTarget = emptyFilteredMessage || emptyFilteredState;
        messageTarget.textContent = getEmptyFilteredMessage(src, hasComposedFilters);
      }

      function getFilterStatusText(visible, total, actionLabel, emptyFilteredStatusText){
        const totalArticleLabel = total === 1 ? 'article' : 'articles';
        const resultText = emptyFilteredStatusText ? emptyFilteredStatusText + ' Showing ' + visible + ' of ' + total + ' ' + totalArticleLabel + '.' : 'Showing ' + visible + ' of ' + total + ' ' + totalArticleLabel + '.';
        return actionLabel ? actionLabel + ' ' + resultText : resultText;
      }

      function focusFilterRecoveryTarget(){
        if (search && typeof search.focus === 'function') search.focus();
      }

      function focusActiveFilterRecoveryTarget(preferredIndex){
        const remainingClearButtons = activeFilters ? Array.from(activeFilters.querySelectorAll('.active-filter-clear')) : [];
        const nextClearButton = remainingClearButtons[Math.min(preferredIndex, remainingClearButtons.length - 1)];
        if (nextClearButton && typeof nextClearButton.focus === 'function') {
          nextClearButton.focus();
          return;
        }
        focusFilterRecoveryTarget();
      }

      function focusSourceShortcutRecoveryTarget(source){
        const targetButton = sourceCoverageButtons.find(function(button){
          return button.getAttribute('${import_generated_artifact_contracts.SOURCE_COVERAGE_CONTRACT.buttonDataAttribute}') === source;
        });
        if (targetButton && typeof targetButton.focus === 'function') {
          targetButton.focus();
          return;
        }
        focusFilterRecoveryTarget();
      }

      function updateOperatorLanes(visibleCards){
        operatorLanes.forEach(function(lane){
          const cue = lane.getAttribute('data-lane-cue');
          const countTarget = lane.querySelector('[data-lane-count]');
          const linkTarget = lane.querySelector('[data-lane-link]');
          const emptyTarget = lane.querySelector('[data-lane-empty]');
          const destinationTarget = lane.querySelector('[data-lane-destination]');
          const destinationLabel = lane.querySelector('[data-lane-destination-label]');
          const matchingCards = visibleCards.filter(function(card){
            return card.getAttribute('data-handoff-cues').split(',').filter(Boolean).includes(cue);
          });
          const itemLabel = matchingCards.length === 1 ? 'item' : 'items';
          const latestLink = matchingCards[0] && matchingCards[0].querySelector('.news-title a');
          if (countTarget) {
            const strongCount = document.createElement('strong');
            strongCount.textContent = matchingCards.length;
            countTarget.textContent = '';
            countTarget.appendChild(strongCount);
            countTarget.appendChild(document.createTextNode(' ' + itemLabel));
          }
          if (linkTarget) {
            linkTarget.hidden = !latestLink;
            linkTarget.textContent = latestLink ? latestLink.textContent : '';
            if (latestLink) {
              linkTarget.setAttribute('href', latestLink.getAttribute('href'));
            } else {
              linkTarget.removeAttribute('href');
            }
          }
          const handoff = matchingCards[0] && Array.from(matchingCards[0].querySelectorAll('[data-handoff-cue]'))
            .find(function(link){ return link.getAttribute('data-handoff-cue') === cue; });
          if (destinationTarget) {
            if (handoff) {
              destinationTarget.setAttribute('href', handoff.getAttribute('href'));
              if (destinationLabel) destinationLabel.textContent = '· ' + handoff.getAttribute('data-destination-label');
            } else {
              destinationTarget.removeAttribute('href');
              if (destinationLabel) destinationLabel.textContent = '';
            }
          }
          if (emptyTarget) emptyTarget.hidden = Boolean(latestLink);
        });
      }

      const freshHours = 6;

      function updateCadenceHealth(){
        if (!cadenceStatus || !cadenceLabel || !digestUpdatedTime) return;
        const updatedAt = Date.parse(digestUpdatedTime.getAttribute('datetime') || '');
        const cadenceHours = Number(cadenceStatus.getAttribute('${import_generated_artifact_contracts.ISSUE_TRAIL_CONTRACT.cadenceHoursAttribute}'));
        if (!Number.isFinite(updatedAt) || !Number.isFinite(cadenceHours) || cadenceHours <= 0) return;
        const cadenceDeadlineMs = cadenceHours * 60 * 60 * 1000;
        const isOverdue = Date.now() - updatedAt > cadenceDeadlineMs;
        cadenceStatus.setAttribute('${import_generated_artifact_contracts.ISSUE_TRAIL_CONTRACT.cadenceStateAttribute}', isOverdue ? '${import_generated_artifact_contracts.ISSUE_TRAIL_CONTRACT.cadenceOverdueState}' : '${import_generated_artifact_contracts.ISSUE_TRAIL_CONTRACT.cadenceCurrentState}');
        cadenceLabel.textContent = isOverdue ? '${import_generated_artifact_contracts.ISSUE_TRAIL_CONTRACT.cadenceOverdueText}' : '${import_generated_artifact_contracts.ISSUE_TRAIL_CONTRACT.cadenceText}';
      }

      function getAgeState(publishedAt){
        const publishedTime = new Date(publishedAt).getTime();
        if (!Number.isFinite(publishedTime) || publishedTime === ${INVALID_FEED_DATE_FALLBACK_TIME}) {
          return { label: 'Undated', detail: 'date unavailable' };
        }
        const ageMs = Math.max(0, ${retained ? new Date(generatedAt).getTime() : "Date.now()"} - publishedTime);
        const ageMinutes = Math.floor(ageMs / (60 * 1000));
        const ageHours = Math.floor(ageMs / (60 * 60 * 1000));
        const ageDays = Math.floor(ageMs / (24 * 60 * 60 * 1000));
        const detail = ageHours < 1 ? ageMinutes + 'm old' : ageHours < 24 ? ageHours + 'h old' : ageDays + 'd old';
        const label = ageHours < freshHours ? 'Fresh' : ageDays < 4 ? 'Recent' : 'Older';
        return { label, detail };
      }

      function updateFreshness(){
        cards.forEach(function(card){
          const age = getAgeState(card.getAttribute('data-published-at'));
          const labelTarget = card.querySelector('[data-age-label]');
          const detailTarget = card.querySelector('[data-age-detail]');
          card.setAttribute('data-age-bucket', age.label);
          if (labelTarget) labelTarget.textContent = age.label;
          if (detailTarget) detailTarget.textContent = age.detail;
        });
      }

      function update(statusActionLabel){
        const term = (search && search.value || '').toLowerCase().trim();
        const src = sourceFilter && sourceFilter.value || '';
        const severity = severityFilter && severityFilter.value || '';
        const tag = tagFilter && tagFilter.value || '';
        const vendor = vendorFilter && vendorFilter.value || '';
        const age = ageFilter && ageFilter.value || '';
        const handoff = handoffFilter && handoffFilter.value || '';
        let visible = 0;
        const visibleCards = [];
        cards.forEach(card => {
          const matchesText = !term || (card.getAttribute('data-title').toLowerCase().includes(term) || card.getAttribute('data-summary').toLowerCase().includes(term));
          const matchesSource = !src || card.getAttribute('data-source') === src;
          const matchesSeverity = !severity || card.getAttribute('data-severity') === severity;
          const matchesTag = !tag || card.getAttribute('data-tags').split(',').filter(Boolean).includes(tag);
          const matchesVendor = !vendor || card.getAttribute('data-vendors').split(',').filter(Boolean).includes(vendor);
          const matchesAge = !age || card.getAttribute('data-age-bucket') === age;
          const matchesHandoff = !handoff || card.getAttribute('data-handoff-cues').split(',').filter(Boolean).includes(handoff);
          const show = matchesText && matchesSource && matchesSeverity && matchesTag && matchesVendor && matchesAge && matchesHandoff;
          card.style.display = show ? '' : 'none';
          if (show) {
            visible++;
            visibleCards.push(card);
          }
        });
        const total = ${totalItems};
        const srcCount = ${uniqueSources.length};
        const articleLabel = visible === 1 ? 'article' : 'articles';
        const hasComposedFilters = Boolean(term || severity || tag || vendor || age || handoff);
        const hasAdvancedFilters = Boolean(severity || tag || vendor || age || handoff);
        const hasAnyFilter = Boolean(term || src || hasAdvancedFilters);
        const safeStatusActionLabel = typeof statusActionLabel === 'string' ? statusActionLabel : '';
        const emptyFilteredStatusText = visible === 0 ? getEmptyFilteredMessage(src, hasComposedFilters) : '';
        if (stats) {
          stats.hidden = !hasAnyFilter;
          stats.textContent = 'Showing ' + visible + ' of ' + total + ' articles from ' + srcCount + ' sources';
        }
        if (advancedFilters && hasAdvancedFilters) advancedFilters.open = true;
        if (filterStatusAnnouncement) filterStatusAnnouncement.textContent = getFilterStatusText(visible, total, safeStatusActionLabel, emptyFilteredStatusText);
        renderEmptyFilteredState(visible, src, hasComposedFilters);
        sourceCoverageButtons.forEach(function(button){
          button.setAttribute('aria-pressed', button.getAttribute('${import_generated_artifact_contracts.SOURCE_COVERAGE_CONTRACT.buttonDataAttribute}') === src ? 'true' : 'false');
        });
        if (sourceFilterStatus) {
          const countLabel = hasComposedFilters ? (articleLabel === 'article' ? 'filtered article' : 'filtered articles') : articleLabel;
          sourceFilterStatus.textContent = (src ? '${import_generated_artifact_contracts.SOURCE_COVERAGE_CONTRACT.statusTextPrefix}' + getControlLabel(sourceFilter) : '${import_generated_artifact_contracts.SOURCE_COVERAGE_CONTRACT.statusAllSourcesText}') + ' (' + visible + ' ' + countLabel + ')';
        }
        renderActiveFilters();
        renderFilterInsights(visibleCards, hasAnyFilter);
        updateOperatorLanes(visibleCards);
        syncQueryState();
      }
      if (search) search.addEventListener('input', debounce(update, 120));
      [sourceFilter, severityFilter, tagFilter, vendorFilter, ageFilter, handoffFilter].forEach(function(filter){
        if (filter) filter.addEventListener('change', update);
      });
      sourceCoverageButtons.forEach(function(button){
        button.addEventListener('click', function(){
          if (!sourceFilter) return;
          const source = button.getAttribute('${import_generated_artifact_contracts.SOURCE_COVERAGE_CONTRACT.buttonDataAttribute}') || '';
          const nextSource = sourceFilter.value === source ? '' : source;
          sourceFilter.value = nextSource;
          const sourceFilterAction = nextSource ? 'Source filter: ' + getControlLabel(sourceFilter) + '.' : 'Source filter cleared.';
          update(sourceFilterAction);
          focusSourceShortcutRecoveryTarget(source);
        });
      });
      function clearFilters(options){
        Object.keys(filterControls).forEach(function(key){
          const control = filterControls[key];
          if (control) control.value = '';
        });
        const shouldFocusRecoveryTarget = options && options.focusRecoveryTarget;
        update('Filters reset.');
        if (shouldFocusRecoveryTarget) focusFilterRecoveryTarget();
      }
      if (activeFilters) activeFilters.addEventListener('click', function(event){
        const target = event.target;
        if (!target || !target.matches || !target.matches('.active-filter-clear')) return;
        const key = target.getAttribute('data-filter-key');
        const clearButtonsBefore = activeFilters ? Array.from(activeFilters.querySelectorAll('.active-filter-clear')) : [];
        const clearedIndex = clearButtonsBefore.indexOf(target);
        const hasRemainingActiveFilters = clearButtonsBefore.length > 1;
        const clearedLabel = filterLabels[key] || 'Selected';
        const clearedValue = filterControls[key] ? getControlLabel(filterControls[key]) : '';
        const clearedStatus = clearedValue ? 'Cleared ' + clearedLabel + ': ' + clearedValue + ' filter.' : 'Cleared ' + clearedLabel + ' filter.';
        if (filterControls[key]) filterControls[key].value = '';
        update(clearedStatus);
        hasRemainingActiveFilters ? focusActiveFilterRecoveryTarget(clearedIndex) : focusFilterRecoveryTarget();
      });
      if (resetFilters) resetFilters.addEventListener('click', function(){ clearFilters({ focusRecoveryTarget: true }); });
      if (emptyResetFilters) emptyResetFilters.addEventListener('click', function(){ clearFilters({ focusRecoveryTarget: true }); });

      window.addEventListener('pageshow', function(){ applyQueryState(); update(); });
      window.addEventListener('popstate', function(){ applyQueryState(); update(); });
      applyQueryState();
      updateCadenceHealth();
      updateFreshness();
      update();
      window.setInterval(function(){
        updateCadenceHealth();
        updateFreshness();
        if (ageFilter && ageFilter.value) update();
      }, 60 * 1000);

      function debounce(fn, wait){ let t; return function(){ clearTimeout(t); t=setTimeout(fn, wait); } }
    })();
  </script>
</body>
</html>
`;
  return html.replace(/[ \t]+$/gm, "").replace(
    /(href|src)="\.\/(assets\/[^"]+|site\.webmanifest|feed\.xml)"/g,
    (_, attribute, target) => `${attribute}="${rootPrefix}${target}"`
  );
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  collectFacetFilterOptions,
  collectOperatorLanes,
  collectSourceCoverage,
  deriveAgeBucket,
  deriveArticleFacets,
  deriveHandoffCues,
  describeHandoffDestination,
  escapeHtml,
  extractArticleCves,
  formatArticleDate,
  generateHTML,
  getHandoffDestination,
  getSummaryPreview,
  isGrcCitedArticle,
  renderArticleCard,
  renderInsightContext,
  safeArticleLink
});
