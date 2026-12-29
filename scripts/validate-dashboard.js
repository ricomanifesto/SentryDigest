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

// src/validate-dashboard.ts
var validate_dashboard_exports = {};
__export(validate_dashboard_exports, {
  validateDashboardRssLinkContract: () => validateDashboardRssLinkContract,
  validateDigestLegendContract: () => validateDigestLegendContract,
  validateFilterInsightsContract: () => validateFilterInsightsContract,
  validateInsightContextContract: () => validateInsightContextContract,
  validateIssueTrailContract: () => validateIssueTrailContract,
  validateOperatorLaneContract: () => validateOperatorLaneContract,
  validateReaderExperience: () => validateReaderExperience,
  validateRenderedDiscoveryLeads: () => validateRenderedDiscoveryLeads,
  validateRenderedExploitationSignals: () => validateRenderedExploitationSignals,
  validateRenderedPriorCoverage: () => validateRenderedPriorCoverage,
  validateRollingPermalinks: () => validateRollingPermalinks,
  validateSourceCoverageContract: () => validateSourceCoverageContract
});
module.exports = __toCommonJS(validate_dashboard_exports);
var cheerio = __toESM(require("cheerio"));
var import_effect_runtime = require("./effect-runtime");
var import_generated_artifact_contracts = require("./generated-artifact-contracts");
var import_render_news_html = require("./render-news-html");
var import_news_data_contract = require("./news-data-contract");
var import_source_health = require("./source-health");
var import_reporting_identity = require("./reporting-identity");
var import_current_insight_findings = require("./current-insight-findings");
var import_insight_sync_context = require("./insight-sync-context");
var import_reporting_connections = require("./reporting-connections");
var import_exploitation_signals = require("./exploitation-signals");
var import_artifact_inspection = require("./artifact-inspection");
function validateIssueTrailContract(indexHtml, failures, issueDates = [], generatedAt = null) {
  const $ = (0, import_artifact_inspection.loadPage)(indexHtml);
  const trail = $(import_generated_artifact_contracts.ISSUE_TRAIL_CONTRACT.navSelector);
  const sourceCoverageAnchor = $(`#${import_generated_artifact_contracts.ISSUE_TRAIL_CONTRACT.sourceCoverageAnchorId}`);
  const feedLink = trail.find(`a[href="${import_generated_artifact_contracts.ISSUE_TRAIL_CONTRACT.feedHref}"]`);
  const sourceCoverageLink = trail.find(`a[href="${import_generated_artifact_contracts.ISSUE_TRAIL_CONTRACT.sourceCoverageHref}"]`);
  const updatedTime = trail.find(import_generated_artifact_contracts.ISSUE_TRAIL_CONTRACT.updatedTimeSelector);
  const cadenceStatus = trail.find(import_generated_artifact_contracts.ISSUE_TRAIL_CONTRACT.cadenceSelector);
  const cadenceLabel = cadenceStatus.find(import_generated_artifact_contracts.ISSUE_TRAIL_CONTRACT.cadenceLabelSelector);
  const trailText = trail.text().replace(/\s+/g, " ").trim();
  const currentIssueDate = (0, import_news_data_contract.isValidDate)(generatedAt) ? new Date(generatedAt).toISOString().slice(0, 10) : "";
  const previousIssueDate = issueDates.filter((value) => value < currentIssueDate).at(-1);
  const previousIssues = trail.find(`a[href="${import_generated_artifact_contracts.ISSUE_TRAIL_CONTRACT.archiveHref}"]`);
  const previousIssue = previousIssueDate ? trail.find(`a[href="./archive/${previousIssueDate}/"]`) : cheerio.load("<span></span>")("missing");
  if (trail.length === 0 || feedLink.length === 0 || sourceCoverageLink.length === 0 || sourceCoverageAnchor.length === 0 || updatedTime.length !== 1 || !(0, import_news_data_contract.isValidDate)(updatedTime.attr("datetime")) || cadenceStatus.length !== 1 || cadenceStatus.attr(import_generated_artifact_contracts.ISSUE_TRAIL_CONTRACT.cadenceHoursAttribute) !== String(import_generated_artifact_contracts.ISSUE_TRAIL_CONTRACT.cadenceHours) || cadenceStatus.attr(import_generated_artifact_contracts.ISSUE_TRAIL_CONTRACT.cadenceStateAttribute) !== import_generated_artifact_contracts.ISSUE_TRAIL_CONTRACT.cadenceScheduledState || cadenceStatus.attr("role") !== "status" || cadenceStatus.attr("aria-live") !== "polite" || cadenceStatus.attr("aria-atomic") !== "true" || cadenceLabel.length !== 1 || cadenceLabel.text().trim() !== import_generated_artifact_contracts.ISSUE_TRAIL_CONTRACT.cadenceText || !trailText.includes(import_generated_artifact_contracts.ISSUE_TRAIL_CONTRACT.cadenceText) || Boolean(previousIssueDate && (previousIssues.length !== 1 || previousIssue.length !== 1))) {
    (0, import_artifact_inspection.fail)(failures, "index.html must render the digest archive trail contract");
  }
}
function isDashboardRssLink($, element) {
  if ("tagName" in element && element.tagName === "link") {
    return true;
  }
  return /\b(rss|feed)\b/i.test($(element).text());
}
function validateDashboardRssLinkContract(indexHtml, failures) {
  const $ = (0, import_artifact_inspection.loadPage)(indexHtml);
  import_generated_artifact_contracts.DASHBOARD_RSS_LINK_CONTRACT.linkSelectors.forEach((selector) => {
    let rssLinkCount = 0;
    $(selector).each((_, element) => {
      if (!isDashboardRssLink($, element)) {
        return;
      }
      rssLinkCount += 1;
      const href = $(element).attr("href") || "";
      if (href !== import_generated_artifact_contracts.DASHBOARD_RSS_LINK_CONTRACT.feedHref) {
        (0, import_artifact_inspection.fail)(
          failures,
          `index.html RSS link ${selector} href ${href || "missing"} must match the dashboard RSS link contract`
        );
      }
      const expectedLabel = import_generated_artifact_contracts.DASHBOARD_RSS_LINK_CONTRACT.linkLabels[selector];
      if (expectedLabel) {
        const label = $(element).attr("aria-label") || "";
        if (label !== expectedLabel) {
          (0, import_artifact_inspection.fail)(failures, `index.html RSS link ${selector} label ${label || "missing"} must match ${expectedLabel}`);
        }
      }
    });
    if (rssLinkCount === 0) {
      (0, import_artifact_inspection.fail)(failures, `index.html must render RSS link ${selector} for the dashboard RSS link contract`);
    }
  });
}
function validateFilterInsightsContract(indexHtml, failures) {
  const $ = (0, import_artifact_inspection.loadPage)(indexHtml);
  const filterInsights = $("#filterInsights").first();
  if (filterInsights.length === 0) {
    (0, import_artifact_inspection.fail)(failures, "index.html must render the filter insights region");
    return;
  }
  if (filterInsights.attr("hidden") === void 0) {
    (0, import_artifact_inspection.fail)(failures, "index.html filter insights region must render hidden by default");
  }
}
function getExpectedDigestLegendEntries(newsData) {
  const sourceSignals = /* @__PURE__ */ new Map();
  const handoffCues = new Map(Object.entries(import_generated_artifact_contracts.DIGEST_LEGEND_CONTRACT.handoffCueDetails));
  newsData.forEach((article) => {
    if (!(0, import_effect_runtime.isPlainObject)(article)) {
      return;
    }
    const sourceSignal = (0, import_render_news_html.deriveArticleFacets)(article).sourceSignal;
    const sourceSignalDetail = import_generated_artifact_contracts.DIGEST_LEGEND_CONTRACT.sourceSignalDetails[sourceSignal];
    if (sourceSignalDetail) {
      sourceSignals.set(sourceSignal, sourceSignalDetail);
    }
  });
  return { handoffCues, sourceSignals };
}
function validateDigestLegendGroup($, legend, expectedEntries, options, failures) {
  if (expectedEntries.size === 0) {
    return;
  }
  const group = legend.find(options.groupSelector).first();
  if (group.length === 0) {
    (0, import_artifact_inspection.fail)(failures, `index.html must render the ${options.label} legend`);
    return;
  }
  const seenEntries = /* @__PURE__ */ new Set();
  group.find(options.itemSelector).each((_, element) => {
    const item = $(element);
    const name = item.find(options.nameSelector).first().text().trim();
    const detail = item.find(options.detailSelector).first().text().trim();
    if (seenEntries.has(name)) {
      (0, import_artifact_inspection.fail)(failures, `index.html ${options.label} legend duplicates ${name}`);
      return;
    }
    seenEntries.add(name);
    if (!expectedEntries.has(name)) {
      (0, import_artifact_inspection.fail)(failures, `index.html ${options.label} legend includes unexpected ${name || "missing"}`);
      return;
    }
    const expectedDetail = expectedEntries.get(name);
    if (detail !== expectedDetail) {
      (0, import_artifact_inspection.fail)(failures, `index.html ${options.label} legend detail for ${name} ${detail || "missing"} does not match expected ${expectedDetail}`);
    }
  });
  expectedEntries.forEach((_, name) => {
    if (!seenEntries.has(name)) {
      (0, import_artifact_inspection.fail)(failures, `index.html ${options.label} legend is missing ${name}`);
    }
  });
}
function validateDigestLegendContract(indexHtml, newsData, failures) {
  const expectedEntries = getExpectedDigestLegendEntries(newsData);
  if (expectedEntries.sourceSignals.size === 0 && expectedEntries.handoffCues.size === 0) {
    return;
  }
  const $ = (0, import_artifact_inspection.loadPage)(indexHtml);
  const legend = $(import_generated_artifact_contracts.DIGEST_LEGEND_CONTRACT.selector).first();
  if (legend.length === 0) {
    (0, import_artifact_inspection.fail)(failures, "index.html must render the digest legend contract");
    return;
  }
  validateDigestLegendGroup($, legend, expectedEntries.sourceSignals, {
    detailSelector: import_generated_artifact_contracts.DIGEST_LEGEND_CONTRACT.sourceSignalDetailSelector,
    groupSelector: import_generated_artifact_contracts.DIGEST_LEGEND_CONTRACT.sourceSignalGroupSelector,
    itemSelector: import_generated_artifact_contracts.DIGEST_LEGEND_CONTRACT.sourceSignalSelector,
    label: "source signal",
    nameSelector: import_generated_artifact_contracts.DIGEST_LEGEND_CONTRACT.sourceSignalNameSelector
  }, failures);
  validateDigestLegendGroup($, legend, expectedEntries.handoffCues, {
    detailSelector: import_generated_artifact_contracts.DIGEST_LEGEND_CONTRACT.handoffCueDetailSelector,
    groupSelector: import_generated_artifact_contracts.DIGEST_LEGEND_CONTRACT.handoffCueGroupSelector,
    itemSelector: import_generated_artifact_contracts.DIGEST_LEGEND_CONTRACT.handoffCueSelector,
    label: "handoff cue",
    nameSelector: import_generated_artifact_contracts.DIGEST_LEGEND_CONTRACT.handoffCueNameSelector
  }, failures);
}
function validateOperatorLaneContract(indexHtml, newsData, failures, currentInsightCves = null, currentGrcFragments = null) {
  const validArticles = newsData.filter(
    (article) => (0, import_effect_runtime.isPlainObject)(article)
  );
  const expectedLanes = (0, import_render_news_html.collectOperatorLanes)(validArticles, currentInsightCves, currentGrcFragments);
  const shouldRenderLanes = expectedLanes.length > 0;
  const $ = (0, import_artifact_inspection.loadPage)(indexHtml);
  const section = $(import_generated_artifact_contracts.OPERATOR_LANE_CONTRACT.sectionSelector).first();
  if (!shouldRenderLanes) {
    if (section.length > 0) {
      (0, import_artifact_inspection.fail)(failures, "index.html must omit operator scan lanes when no lane has matching articles");
    }
    return;
  }
  if (section.length === 0) {
    (0, import_artifact_inspection.fail)(failures, "index.html must render the operator scan lanes contract");
    return;
  }
  const expectedByLabel = new Map(expectedLanes.map((lane) => [lane.label, { ...lane }]));
  const seenLanes = /* @__PURE__ */ new Set();
  section.find(import_generated_artifact_contracts.OPERATOR_LANE_CONTRACT.laneSelector).each((_, element) => {
    const lane = $(element);
    const label = lane.attr(import_generated_artifact_contracts.OPERATOR_LANE_CONTRACT.labelAttribute) || "";
    const heading = lane.find(import_generated_artifact_contracts.OPERATOR_LANE_CONTRACT.headingSelector).first().clone().children("[data-lane-destination-label]").remove().end().text().trim();
    const cue = lane.attr(import_generated_artifact_contracts.OPERATOR_LANE_CONTRACT.cueAttribute) || "";
    const countText = lane.find(`${import_generated_artifact_contracts.OPERATOR_LANE_CONTRACT.countSelector} strong`).first().text().trim();
    const count = (0, import_artifact_inspection.parseArtifactCount)(countText);
    const latestLink = lane.find(import_generated_artifact_contracts.OPERATOR_LANE_CONTRACT.latestLinkSelector).first();
    const latestHref = latestLink.attr("href") || "";
    const latestTitle = latestLink.text().trim();
    if (seenLanes.has(label)) {
      (0, import_artifact_inspection.fail)(failures, `index.html operator lane duplicates ${label}`);
      return;
    }
    seenLanes.add(label);
    const expected = expectedByLabel.get(label);
    if (!expected) {
      (0, import_artifact_inspection.fail)(failures, `index.html operator lane includes unexpected ${label || "missing"}`);
      return;
    }
    if (heading !== expected.label) {
      (0, import_artifact_inspection.fail)(failures, `index.html operator lane ${label} heading ${heading || "missing"} does not match expected ${expected.label}`);
    }
    if (cue !== expected.cue) {
      (0, import_artifact_inspection.fail)(failures, `index.html operator lane ${label} cue ${cue || "missing"} does not match expected ${expected.cue}`);
    }
    if (count !== expected.count) {
      (0, import_artifact_inspection.fail)(failures, `index.html operator lane ${label} count ${countText || "missing"} does not match expected ${expected.count}`);
    }
    if (latestHref !== expected.latestLink) {
      (0, import_artifact_inspection.fail)(failures, `index.html operator lane ${label} latest link ${latestHref || "missing"} does not match expected ${expected.latestLink}`);
    }
    const expectedTitle = expected.latestTitle || "No current match";
    if (latestTitle !== expectedTitle) {
      (0, import_artifact_inspection.fail)(failures, `index.html operator lane ${label} latest title ${latestTitle || "missing"} does not match expected ${expectedTitle}`);
    }
  });
  expectedByLabel.forEach((_, label) => {
    if (!seenLanes.has(label)) {
      (0, import_artifact_inspection.fail)(failures, `index.html operator lane is missing ${label}`);
    }
  });
}
function validateSourceCoverageContract(indexHtml, newsData, enabledSources, failures) {
  const $ = (0, import_artifact_inspection.loadPage)(indexHtml);
  const section = $(import_generated_artifact_contracts.SOURCE_COVERAGE_CONTRACT.sectionSelector);
  if (section.length === 0) {
    (0, import_artifact_inspection.fail)(failures, "index.html must render the source coverage contract");
    return;
  }
  const generatedAt = $(import_generated_artifact_contracts.FEED_METADATA_CONTRACT.issueStripTimeSelector).first().attr("datetime");
  const sourceHealth = (0, import_source_health.describeSourceHealth)(
    (0, import_source_health.collectSourceHealth)(newsData, enabledSources),
    generatedAt && (0, import_news_data_contract.isValidDate)(generatedAt) ? generatedAt : /* @__PURE__ */ new Date(0)
  );
  const expectedCounts = new Map(sourceHealth.map(({ name, itemCount }) => [name, itemCount]));
  const expectedActiveSources = Array.from(expectedCounts.values()).filter((count) => count > 0).length;
  const expectedQuietSources = Array.from(expectedCounts.values()).filter((count) => count === 0).length;
  const sourceHealthSummary = section.find(import_generated_artifact_contracts.SOURCE_COVERAGE_CONTRACT.healthSelector).first();
  const sourceFilterStatus = section.find(import_generated_artifact_contracts.SOURCE_COVERAGE_CONTRACT.statusSelector).first();
  const seenSources = /* @__PURE__ */ new Set();
  if (sourceHealthSummary.length === 0) {
    (0, import_artifact_inspection.fail)(failures, "index.html must render the source health summary");
  } else {
    const activeCountText = sourceHealthSummary.attr(import_generated_artifact_contracts.SOURCE_COVERAGE_CONTRACT.activeSourcesAttribute) || "";
    const quietCountText = sourceHealthSummary.attr(import_generated_artifact_contracts.SOURCE_COVERAGE_CONTRACT.quietSourcesAttribute) || "";
    const activeCount = (0, import_artifact_inspection.parseArtifactCount)(activeCountText);
    const quietCount = (0, import_artifact_inspection.parseArtifactCount)(quietCountText);
    const visibleCounts = sourceHealthSummary.find("strong").map((_, element) => $(element).text().trim()).get();
    const visibleActiveCount = (0, import_artifact_inspection.parseArtifactCount)(visibleCounts[0] || "");
    const visibleQuietCount = (0, import_artifact_inspection.parseArtifactCount)(visibleCounts[1] || "");
    if (activeCount !== expectedActiveSources) {
      (0, import_artifact_inspection.fail)(failures, `index.html source health active count ${activeCountText || "missing"} does not match expected ${expectedActiveSources}`);
    }
    if (quietCount !== expectedQuietSources) {
      (0, import_artifact_inspection.fail)(failures, `index.html source health quiet count ${quietCountText || "missing"} does not match expected ${expectedQuietSources}`);
    }
    if (visibleActiveCount !== expectedActiveSources) {
      (0, import_artifact_inspection.fail)(failures, `index.html source health visible active count ${visibleCounts[0] || "missing"} does not match expected ${expectedActiveSources}`);
    }
    if (visibleQuietCount !== expectedQuietSources) {
      (0, import_artifact_inspection.fail)(failures, `index.html source health visible quiet count ${visibleCounts[1] || "missing"} does not match expected ${expectedQuietSources}`);
    }
  }
  const sourceFilterStatusText = sourceFilterStatus.text().trim();
  const expectedSourceFilterStatus = (0, import_generated_artifact_contracts.formatSourceShortcutStatus)(
    import_generated_artifact_contracts.SOURCE_COVERAGE_CONTRACT.statusAllSourcesText,
    newsData.length
  );
  if (sourceFilterStatusText !== expectedSourceFilterStatus) {
    (0, import_artifact_inspection.fail)(failures, `index.html source filter status ${sourceFilterStatusText || "missing"} does not match expected ${expectedSourceFilterStatus}`);
  }
  section.find(import_generated_artifact_contracts.SOURCE_COVERAGE_CONTRACT.buttonSelector).each((_, element) => {
    const button = $(element);
    const source = button.attr(import_generated_artifact_contracts.SOURCE_COVERAGE_CONTRACT.buttonDataAttribute) || "";
    const countText = button.find("strong").first().text().trim();
    const count = (0, import_artifact_inspection.parseArtifactCount)(countText);
    if (seenSources.has(source)) {
      (0, import_artifact_inspection.fail)(failures, `index.html source coverage duplicates source ${source}`);
      return;
    }
    seenSources.add(source);
    const expectedCount = expectedCounts.get(source);
    if (expectedCount === void 0 || expectedCount === 0) {
      (0, import_artifact_inspection.fail)(failures, `index.html source coverage includes unexpected source ${source}`);
      return;
    }
    if (count !== expectedCount) {
      (0, import_artifact_inspection.fail)(failures, `index.html source coverage count for ${source} ${countText || "missing"} does not match news-data.json count ${expectedCount}`);
    }
    const expectedArticleLabel = expectedCount === 1 ? "article" : "articles";
    const expectedSourceLabel = `Filter to ${source} source, ${expectedCount} ${expectedArticleLabel}`;
    const sourceLabel = button.attr("aria-label") || "";
    if (sourceLabel !== expectedSourceLabel) {
      (0, import_artifact_inspection.fail)(failures, `index.html source coverage label for ${source} ${sourceLabel || "missing"} does not match expected ${expectedSourceLabel}`);
    }
    const filterOption = $(`${import_generated_artifact_contracts.SOURCE_COVERAGE_CONTRACT.sourceFilterSelector} option`).filter(
      (_2, option) => $(option).attr("value") === source
    );
    if (filterOption.length === 0) {
      (0, import_artifact_inspection.fail)(failures, `index.html source coverage source ${source} is not available in the source filter`);
    }
  });
  expectedCounts.forEach((count, source) => {
    if (count > 0 && !seenSources.has(source)) {
      (0, import_artifact_inspection.fail)(failures, `index.html source coverage is missing source ${source}`);
    }
  });
  const expectedHealth = new Map(
    sourceHealth.filter(({ itemCount }) => itemCount === 0).map((health) => [health.name, health])
  );
  const seenQuietSources = /* @__PURE__ */ new Set();
  section.find(import_generated_artifact_contracts.SOURCE_COVERAGE_CONTRACT.quietSourceSelector).each((_, element) => {
    const quietSource = $(element);
    const source = quietSource.attr(import_generated_artifact_contracts.SOURCE_COVERAGE_CONTRACT.quietSourceAttribute) || "";
    const lastContributedAt = quietSource.attr(import_generated_artifact_contracts.SOURCE_COVERAGE_CONTRACT.quietSourceLastContributedAttribute) || null;
    const status = quietSource.attr(import_generated_artifact_contracts.SOURCE_COVERAGE_CONTRACT.healthStatusAttribute) || "";
    const quietForDaysText = quietSource.attr(import_generated_artifact_contracts.SOURCE_COVERAGE_CONTRACT.quietSourceDaysAttribute) ?? "";
    seenQuietSources.add(source);
    const expected = expectedHealth.get(source);
    if (!expected) {
      (0, import_artifact_inspection.fail)(failures, `index.html source health includes unexpected quiet source ${source || "missing"}`);
      return;
    }
    if (lastContributedAt !== expected.lastContributedAt) {
      (0, import_artifact_inspection.fail)(failures, `index.html quiet source ${source} last contribution ${lastContributedAt || "missing"} does not match config ${expected.lastContributedAt || "missing"}`);
    }
    if (status !== expected.status) {
      (0, import_artifact_inspection.fail)(failures, `index.html quiet source ${source} health status ${status || "missing"} does not match expected ${expected.status}`);
    }
    if (quietForDaysText !== (expected.quietForDays === null ? "" : String(expected.quietForDays))) {
      (0, import_artifact_inspection.fail)(failures, `index.html quiet source ${source} quiet days ${quietForDaysText || "missing"} does not match expected ${expected.quietForDays}`);
    }
    if (expected.status === "quiet" && !/\bquiet since\b/i.test(quietSource.text())) {
      (0, import_artifact_inspection.fail)(failures, `index.html quiet source ${source} must say when it became quiet`);
    }
    if (expected.status === "stale" && !/\bfeed may have moved\b/i.test(quietSource.text())) {
      (0, import_artifact_inspection.fail)(failures, `index.html stale source ${source} must warn that the feed may have moved`);
    }
    if (expected.status === "unobserved" && !/\bno contribution recorded\b/i.test(quietSource.text())) {
      (0, import_artifact_inspection.fail)(failures, `index.html unobserved source ${source} must say no contribution is recorded`);
    }
  });
  expectedHealth.forEach((_, source) => {
    if (!seenQuietSources.has(source)) {
      (0, import_artifact_inspection.fail)(failures, `index.html source health is missing quiet source ${source}`);
    }
  });
}
function validateInsightContextContract(indexHtml, context, findings, failures) {
  if (!context || !indexHtml) {
    return;
  }
  try {
    const validated = (0, import_insight_sync_context.assertInsightSyncContext)(context);
    const findingRecord = (0, import_effect_runtime.isPlainObject)(findings) ? findings : null;
    if (validated.mode !== "unavailable" && (validated.report_date !== findingRecord?.report_date || validated.manifest_generated_at !== findingRecord?.generated_at || validated.report_url !== findingRecord?.report_url)) {
      (0, import_artifact_inspection.fail)(failures, "sentryinsight-context.json provenance must match the retained findings snapshot");
    }
    const expected = (0, import_render_news_html.renderInsightContext)(validated);
    const hasContextLine = indexHtml.includes('class="insight-context"');
    if (validated.mode === "current" ? hasContextLine : !indexHtml.includes(expected)) {
      (0, import_artifact_inspection.fail)(failures, "index.html must name non-current SentryInsight context and hide current mode");
    }
  } catch (error) {
    (0, import_artifact_inspection.fail)(failures, `sentryinsight-context.json is invalid: ${error instanceof Error ? error.message : String(error)}`);
  }
}
var ENCODED_HTML_ENTITY_PATTERN = /&(?:amp|quot|apos|lt|gt|#\d+|#x[0-9a-f]+);/i;
var FEED_TRUNCATION_PATTERN = /\[(?:\.{3}|…)]/;
function validateReaderExperience(indexHtml, newsData = [], failures = [], options = {}) {
  const effectiveGrcFragments = options.grcSyncContext?.mode === "unavailable" || options.grcSyncContext?.mode === "stale" ? null : options.currentGrcFragments ?? null;
  if (indexHtml) {
    (0, import_artifact_inspection.validateHtmlPromotionExclusions)((0, import_artifact_inspection.loadPage)(indexHtml), "index.html", failures);
  }
  newsData.forEach((article, index) => {
    if (!(0, import_effect_runtime.isPlainObject)(article)) {
      return;
    }
    if (import_effect_runtime.Predicate.isString(article.title) && ENCODED_HTML_ENTITY_PATTERN.test(article.title)) {
      (0, import_artifact_inspection.fail)(failures, `news-data.json item ${index + 1} title contains an encoded HTML entity`);
    }
    if (import_effect_runtime.Predicate.isString(article.summary)) {
      if (ENCODED_HTML_ENTITY_PATTERN.test(article.summary)) {
        (0, import_artifact_inspection.fail)(failures, `news-data.json item ${index + 1} summary contains an encoded HTML entity`);
      }
      if (FEED_TRUNCATION_PATTERN.test(article.summary)) {
        (0, import_artifact_inspection.fail)(failures, `news-data.json item ${index + 1} summary contains a feed truncation artifact`);
      }
      if (/[.,;:!?]+…$/u.test(article.summary.trim())) {
        (0, import_artifact_inspection.fail)(failures, `news-data.json item ${index + 1} summary has redundant punctuation before a truncation ellipsis`);
      }
    }
  });
  if (!indexHtml) {
    return failures;
  }
  const $ = (0, import_artifact_inspection.loadPage)(indexHtml);
  if ($('a[href="#"]').length > 0) {
    (0, import_artifact_inspection.fail)(failures, "index.html contains a hash-only link control");
  }
  $(".news-title").each((index, element) => {
    if (ENCODED_HTML_ENTITY_PATTERN.test($(element).text())) {
      (0, import_artifact_inspection.fail)(failures, `index.html article title ${index + 1} exposes an encoded HTML entity`);
    }
  });
  $(".summary-disclosure .summary-full").each((index, element) => {
    const remainder = $(element).text().replace(/\s+/g, " ").trim();
    const wordCount = remainder.split(/\s+/).filter(Boolean).length;
    if (remainder.length < 48 || wordCount < 6 || FEED_TRUNCATION_PATTERN.test(remainder)) {
      (0, import_artifact_inspection.fail)(failures, `index.html summary disclosure ${index + 1} has no meaningful remainder`);
    }
  });
  $(".news-summary").each((index, element) => {
    if (/[.,;:!?]+…$/u.test($(element).text().trim())) {
      (0, import_artifact_inspection.fail)(failures, `index.html summary ${index + 1} has redundant punctuation before a truncation ellipsis`);
    }
  });
  const editions = (0, import_insight_sync_context.currentInsightEditions)(options.insightContext, options.currentInsightCves);
  const validateHandoffLink = (element, cue, location, expectedHref = import_generated_artifact_contracts.HANDOFF_DESTINATION_CONTRACT.destinations[cue]) => {
    const link = $(element);
    if (!("tagName" in element) || element.tagName !== "a") {
      (0, import_artifact_inspection.fail)(failures, `index.html ${location} ${cue || "missing"} must be a link`);
      return;
    }
    if (!expectedHref || link.attr("href") !== (0, import_current_insight_findings.insightEditionHref)(expectedHref, editions)) {
      (0, import_artifact_inspection.fail)(failures, `index.html ${location} ${cue || "missing"} must link to its downstream product`);
    }
  };
  $("article.news-item").each((cardIndex, cardElement) => {
    const card = $(cardElement);
    const article = newsData[cardIndex];
    const plainSummary = card.children("p.news-summary").first();
    const continuation = card.find(import_generated_artifact_contracts.SUMMARY_CONTINUATION_CONTRACT.selector);
    const summaryIsTruncated = plainSummary.length > 0 && plainSummary.text().trim().endsWith("…");
    if (summaryIsTruncated) {
      if (continuation.length !== 1) {
        (0, import_artifact_inspection.fail)(failures, `index.html truncated summary ${cardIndex + 1} must have one continuation link`);
      } else if ((0, import_effect_runtime.isPlainObject)(article)) {
        const expectedArticleHref = (0, import_artifact_inspection.normalizeGeneratedArticleLink)(String(article.link || ""));
        const actualArticleHref = (0, import_artifact_inspection.normalizeGeneratedArticleLink)(continuation.attr("href") || "");
        if (actualArticleHref !== expectedArticleHref) {
          (0, import_artifact_inspection.fail)(failures, `index.html truncated summary ${cardIndex + 1} continuation must link to its article`);
        }
        const expectedAriaLabel = `${import_generated_artifact_contracts.SUMMARY_CONTINUATION_CONTRACT.ariaLabelPrefix}${String(article.source || "")}`;
        if (continuation.attr("aria-label") !== expectedAriaLabel) {
          (0, import_artifact_inspection.fail)(failures, `index.html truncated summary ${cardIndex + 1} continuation must name its source`);
        }
        if (!continuation.text().trim().startsWith(`${import_generated_artifact_contracts.SUMMARY_CONTINUATION_CONTRACT.visibleTextPrefix}${String(article.source || "")}`)) {
          (0, import_artifact_inspection.fail)(failures, `index.html truncated summary ${cardIndex + 1} continuation must visibly name its source`);
        }
      }
    } else if (continuation.length > 0) {
      (0, import_artifact_inspection.fail)(failures, `index.html complete summary ${cardIndex + 1} must not render a continuation link`);
    }
    const articleRecord = (0, import_effect_runtime.isPlainObject)(article) ? article : void 0;
    const cardCues = /* @__PURE__ */ new Set();
    card.find(".handoff-cue").each((cueIndex, element) => {
      const cue = $(element).attr("data-handoff-cue") || $(element).text().trim();
      cardCues.add(cue);
      const destination = (0, import_render_news_html.getHandoffDestination)(
        cue,
        articleRecord,
        options.currentInsightCves
      );
      const expectedLabel = `${cue} · ${(0, import_render_news_html.describeHandoffDestination)(destination, options.currentInsightCves, {
        cue,
        article: articleRecord,
        currentGrcFragments: effectiveGrcFragments
      })}`;
      if ($(element).text().trim() !== expectedLabel) {
        (0, import_artifact_inspection.fail)(failures, `card ${cardIndex + 1} handoff label must distinguish general reports and CVE destinations`);
      }
      validateHandoffLink(
        element,
        cue,
        `card ${cardIndex + 1} handoff cue ${cueIndex + 1}`,
        destination
      );
    });
    if ((0, import_render_news_html.isGrcCitedArticle)(articleRecord, effectiveGrcFragments) && !cardCues.has("GRCInsight: governance watch")) {
      (0, import_artifact_inspection.fail)(failures, `card ${cardIndex + 1} cited in current GRCInsight findings must include the GRCInsight governance handoff cue`);
    }
  });
  $(".handoff-cue-legend-chip").each((index, element) => {
    const cue = $(element).find(".handoff-cue-name").first().text().trim();
    validateHandoffLink(element, cue, `legend handoff cue ${index + 1}`);
  });
  const expectedLaneDestinations = new Map(
    (0, import_render_news_html.collectOperatorLanes)(
      newsData.filter((article) => (0, import_effect_runtime.isPlainObject)(article)),
      options.currentInsightCves,
      effectiveGrcFragments
    ).map((lane) => [lane.cue, lane.destination])
  );
  $(".operator-lane-heading").each((index, element) => {
    const cue = $(element).closest(".operator-lane").attr(import_generated_artifact_contracts.OPERATOR_LANE_CONTRACT.cueAttribute) || "";
    validateHandoffLink(element, cue, `operator lane ${index + 1}`, expectedLaneDestinations.get(cue));
  });
  $("time[datetime]").each((index, element) => {
    const label = $(element).text().replace(/\s+/g, " ").trim();
    if (/\b\d{1,2}:\d{2}\b/.test(label) && !/\bUTC\b/.test(label)) {
      (0, import_artifact_inspection.fail)(failures, `index.html visible timestamp ${index + 1} must include a UTC timezone label`);
    }
  });
  $('a[href="./feed.xml"]').each((index, element) => {
    if (/archive/i.test($(element).text())) {
      (0, import_artifact_inspection.fail)(failures, `index.html rolling feed link ${index + 1} must not promise an archive`);
    }
  });
  if (/\.toLocaleString\s*\(/.test(indexHtml)) {
    (0, import_artifact_inspection.fail)(failures, "index.html must not contain locale-dependent generated timestamp rendering");
  }
  return failures;
}
function validateRollingPermalinks(indexHtml, newsData, failures) {
  const $ = (0, import_artifact_inspection.loadPage)(indexHtml);
  const cards = $("article.news-item");
  cards.each((index, element) => {
    const article = newsData[index];
    if (!(0, import_effect_runtime.isPlainObject)(article) || !import_effect_runtime.Predicate.isString(article.link)) {
      return;
    }
    let expectedId;
    try {
      expectedId = (0, import_reporting_identity.articleFragment)(article.link);
    } catch {
      expectedId = `article-${index}`;
    }
    const card = $(element);
    const permalink = card.find("a.item-permalink");
    if (card.attr("id") !== expectedId) {
      (0, import_artifact_inspection.fail)(failures, `index.html article ${index + 1} must expose stable id ${expectedId}`);
    }
    if (permalink.length !== 1 || permalink.attr("href") !== `#${expectedId}` || permalink.attr("aria-label") !== "Permalink to this reporting item" || permalink.text().trim() !== "Permalink" || permalink.attr("target")) {
      (0, import_artifact_inspection.fail)(failures, `index.html article ${index + 1} must expose one same-page reporting permalink`);
    }
  });
}
function validateRenderedPriorCoverage(indexHtml, indexMd, connectionsSnapshot, failures) {
  const byFragment = (0, import_reporting_connections.groupConnectionsBySourceFragment)(connectionsSnapshot);
  if (indexHtml) {
    const $ = (0, import_artifact_inspection.loadPage)(indexHtml);
    $("article.news-item").each((_, element) => {
      const card = $(element);
      const fragment = card.attr("id") || "";
      const expected = byFragment.get(fragment) || [];
      const renderedSection = card.find(import_generated_artifact_contracts.PRIOR_COVERAGE_CONTRACT.sectionSelector);
      if (expected.length === 0) {
        if (renderedSection.length > 0) {
          (0, import_artifact_inspection.fail)(failures, `index.html card ${fragment} rendered unexpected prior-coverage links`);
        }
        return;
      }
      if (renderedSection.length !== 1) {
        (0, import_artifact_inspection.fail)(failures, `index.html card ${fragment} is missing its Earlier related coverage (30d) section`);
        return;
      }
      if (renderedSection.attr("aria-label") !== import_generated_artifact_contracts.PRIOR_COVERAGE_CONTRACT.ariaLabel) {
        (0, import_artifact_inspection.fail)(failures, `index.html card ${fragment} prior-coverage section must declare aria-label "${import_generated_artifact_contracts.PRIOR_COVERAGE_CONTRACT.ariaLabel}"`);
      }
      const renderedLinks = renderedSection.find(import_generated_artifact_contracts.PRIOR_COVERAGE_CONTRACT.linkSelector);
      if (renderedLinks.length !== expected.length) {
        (0, import_artifact_inspection.fail)(
          failures,
          `index.html card ${fragment} rendered ${renderedLinks.length} prior-coverage links, expected ${expected.length}`
        );
        return;
      }
      expected.forEach((connection, index) => {
        const expectedHref = `./archive/${connection.target_issue_date}/${connection.target_reporting_fragment}`;
        const actualHref = renderedLinks.eq(index).attr("href") || "";
        if (actualHref !== expectedHref) {
          (0, import_artifact_inspection.fail)(
            failures,
            `index.html card ${fragment} prior-coverage link ${index + 1} href ${actualHref} must match ${expectedHref}`
          );
        }
      });
    });
  }
  if (indexMd) {
    for (const connection of connectionsSnapshot.connections) {
      if (!indexMd.includes(connection.target_digest_item_url)) {
        (0, import_artifact_inspection.fail)(
          failures,
          `index.md is missing prior-coverage link ${connection.target_digest_item_url} for ${connection.source_reporting_fragment}`
        );
      }
    }
  }
}
function validateRenderedExploitationSignals(indexHtml, indexMd, signalsSnapshot, failures) {
  const activeSignals = (0, import_exploitation_signals.getActiveExploitationSignals)(signalsSnapshot);
  const currentIssuePrefix = `${import_generated_artifact_contracts.SITE_METADATA_CONTRACT.publicSiteUrl}archive/${signalsSnapshot.issue_date}/`;
  if (indexHtml) {
    const $ = (0, import_artifact_inspection.loadPage)(indexHtml);
    const section = $(import_generated_artifact_contracts.EXPLOITATION_SIGNALS_CONTRACT.sectionSelector);
    if (activeSignals.length === 0) {
      if (section.length > 0) {
        (0, import_artifact_inspection.fail)(failures, "index.html must omit Active Exploitation Signals when no active signals exist");
      }
    } else if (section.length !== 1) {
      (0, import_artifact_inspection.fail)(failures, "index.html must render one Active Exploitation Signals section when active signals exist");
    } else {
      if (section.attr("aria-label") !== import_generated_artifact_contracts.EXPLOITATION_SIGNALS_CONTRACT.ariaLabel) {
        (0, import_artifact_inspection.fail)(
          failures,
          `index.html exploitation-signals section must declare aria-label "${import_generated_artifact_contracts.EXPLOITATION_SIGNALS_CONTRACT.ariaLabel}"`
        );
      }
      const panel = section.find("#exploitationSignalsPanel");
      if (panel.length !== 1 || panel.attr("open") === void 0) {
        (0, import_artifact_inspection.fail)(
          failures,
          "index.html Active Exploitation Signals panel must render open by default when active signals exist"
        );
      }
      if ($("#operatorScan").length > 0) {
        const orderedIds = $("#exploitationSignalsPanel, #operatorScan").map((_, el) => $(el).attr("id") || "").get();
        if (orderedIds[0] !== "exploitationSignalsPanel") {
          (0, import_artifact_inspection.fail)(
            failures,
            "index.html Active Exploitation Signals panel must precede #operatorScan in DOM order"
          );
        }
      }
      const disclosure = section.find(import_generated_artifact_contracts.EXPLOITATION_SIGNALS_CONTRACT.disclosureSelector).text().replace(/\s+/g, " ").trim();
      if (disclosure !== signalsSnapshot.epistemic_disclosure) {
        (0, import_artifact_inspection.fail)(failures, "index.html exploitation-signals epistemic disclosure must match cve-signals.json");
      }
      const renderedItems = section.find(import_generated_artifact_contracts.EXPLOITATION_SIGNALS_CONTRACT.itemSelector);
      if (renderedItems.length !== activeSignals.length) {
        (0, import_artifact_inspection.fail)(
          failures,
          `index.html rendered ${renderedItems.length} active exploitation signals, expected ${activeSignals.length}`
        );
      } else {
        activeSignals.forEach((signal, index) => {
          const item = renderedItems.eq(index);
          if (item.attr(import_generated_artifact_contracts.EXPLOITATION_SIGNALS_CONTRACT.cveAttribute) !== signal.cve_id) {
            (0, import_artifact_inspection.fail)(
              failures,
              `index.html exploitation signal ${index + 1} cve_id must match ${signal.cve_id}`
            );
          }
          if (item.attr(import_generated_artifact_contracts.EXPLOITATION_SIGNALS_CONTRACT.tierAttribute) !== signal.tier) {
            (0, import_artifact_inspection.fail)(
              failures,
              `index.html exploitation signal ${signal.cve_id} tier must match ${signal.tier}`
            );
          }
          const expectedJumpHrefs = signal.supporting_items.filter((support) => support.digest_item_url.startsWith(currentIssuePrefix)).map((support) => support.reporting_fragment);
          const actualJumpHrefs = item.find(import_generated_artifact_contracts.EXPLOITATION_SIGNALS_CONTRACT.jumpLinkSelector).map((_, el) => $(el).attr("href") || "").get();
          if (JSON.stringify(actualJumpHrefs) !== JSON.stringify(expectedJumpHrefs)) {
            (0, import_artifact_inspection.fail)(
              failures,
              `index.html exploitation signal ${signal.cve_id} jump links ${JSON.stringify(actualJumpHrefs)} must match ${JSON.stringify(expectedJumpHrefs)}`
            );
          }
        });
      }
    }
  }
  if (indexMd) {
    if (activeSignals.length === 0) {
      if (indexMd.includes("## Active Exploitation Signals")) {
        (0, import_artifact_inspection.fail)(failures, "index.md must omit Active Exploitation Signals when no active signals exist");
      }
    } else {
      const sectionIndex = indexMd.indexOf("## Active Exploitation Signals");
      const briefingIndex = indexMd.indexOf("## Briefing Items");
      if (sectionIndex === -1 || briefingIndex !== -1 && sectionIndex > briefingIndex) {
        (0, import_artifact_inspection.fail)(failures, "index.md must render ## Active Exploitation Signals above ## Briefing Items");
      }
      if (!indexMd.includes(signalsSnapshot.epistemic_disclosure)) {
        (0, import_artifact_inspection.fail)(failures, "index.md must include cve-signals.json epistemic disclosure");
      }
      for (const signal of activeSignals) {
        if (!indexMd.includes(signal.cve_id)) {
          (0, import_artifact_inspection.fail)(failures, `index.md Active Exploitation Signals is missing ${signal.cve_id}`);
        }
        if (!indexMd.includes(signal.tier_label)) {
          (0, import_artifact_inspection.fail)(failures, `index.md Active Exploitation Signals is missing tier label for ${signal.cve_id}`);
        }
        for (const support of signal.supporting_items) {
          if (!indexMd.includes(support.digest_item_url)) {
            (0, import_artifact_inspection.fail)(
              failures,
              `index.md Active Exploitation Signals is missing supporting link ${support.digest_item_url} for ${signal.cve_id}`
            );
          }
        }
      }
    }
  }
}
function validateRenderedDiscoveryLeads(indexHtml, indexMd, signalsSnapshot, leadsSnapshot, failures) {
  const activeSignals = (0, import_exploitation_signals.getActiveExploitationSignals)(signalsSnapshot);
  const leadsByCve = new Map(leadsSnapshot.cve_leads.map((group) => [group.cve_id, group.leads]));
  if (indexHtml && activeSignals.length > 0) {
    const $ = (0, import_artifact_inspection.loadPage)(indexHtml);
    const section = $(import_generated_artifact_contracts.EXPLOITATION_SIGNALS_CONTRACT.sectionSelector);
    if (section.length === 1) {
      activeSignals.forEach((signal) => {
        const expectedLeads = leadsByCve.get(signal.cve_id) || [];
        const item = section.find(`${import_generated_artifact_contracts.EXPLOITATION_SIGNALS_CONTRACT.itemSelector}[${import_generated_artifact_contracts.EXPLOITATION_SIGNALS_CONTRACT.cveAttribute}="${signal.cve_id}"]`).first();
        if (item.length === 0) return;
        const leadsBlock = item.find(".exploitation-signal-leads");
        if (expectedLeads.length === 0) {
          if (leadsBlock.length > 0) {
            (0, import_artifact_inspection.fail)(
              failures,
              `index.html exploitation signal ${signal.cve_id} rendered unexpected discovery leads`
            );
          }
          return;
        }
        if (leadsBlock.length !== 1) {
          (0, import_artifact_inspection.fail)(
            failures,
            `index.html exploitation signal ${signal.cve_id} is missing discovery leads block`
          );
          return;
        }
        const actualHrefs = leadsBlock.find("a.exploitation-signal-lead").map((_, el) => $(el).attr("href") || "").get();
        const expectedHrefs = expectedLeads.map((lead) => lead.url);
        if (JSON.stringify(actualHrefs) !== JSON.stringify(expectedHrefs)) {
          (0, import_artifact_inspection.fail)(
            failures,
            `index.html exploitation signal ${signal.cve_id} discovery lead hrefs ${JSON.stringify(actualHrefs)} must match ${JSON.stringify(expectedHrefs)}`
          );
        }
      });
    }
  }
  if (indexMd && activeSignals.length > 0) {
    for (const signal of activeSignals) {
      const expectedLeads = leadsByCve.get(signal.cve_id) || [];
      for (const lead of expectedLeads) {
        if (!indexMd.includes(lead.url)) {
          (0, import_artifact_inspection.fail)(
            failures,
            `index.md Active Exploitation Signals is missing discovery lead ${lead.url} for ${signal.cve_id}`
          );
        }
      }
    }
  }
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  validateDashboardRssLinkContract,
  validateDigestLegendContract,
  validateFilterInsightsContract,
  validateInsightContextContract,
  validateIssueTrailContract,
  validateOperatorLaneContract,
  validateReaderExperience,
  validateRenderedDiscoveryLeads,
  validateRenderedExploitationSignals,
  validateRenderedPriorCoverage,
  validateRollingPermalinks,
  validateSourceCoverageContract
});
