import * as cheerio from "cheerio";
import { Predicate, isPlainObject } from "./effect-runtime";
import {
  DASHBOARD_RSS_LINK_CONTRACT,
  DIGEST_LEGEND_CONTRACT,
  EXPLOITATION_SIGNALS_CONTRACT,
  FEED_METADATA_CONTRACT,
  formatSourceShortcutStatus,
  HANDOFF_DESTINATION_CONTRACT,
  ISSUE_TRAIL_CONTRACT,
  OPERATOR_LANE_CONTRACT,
  PRIOR_COVERAGE_CONTRACT,
  SITE_METADATA_CONTRACT,
  SOURCE_COVERAGE_CONTRACT,
  SUMMARY_CONTINUATION_CONTRACT,
} from "./generated-artifact-contracts";
import {
  collectOperatorLanes,
  deriveArticleFacets,
  getHandoffDestination,
  describeHandoffDestination,
  isGrcCitedArticle,
  type RenderableArticle,
} from "./article-facets";
import { renderInsightContext } from "./render-news-html";
import { type EnabledRssSource } from "./source-config-contract";
import { isValidDate } from "./news-data-contract";
import { collectSourceHealth, describeSourceHealth } from "./source-health";
import { articleFragment } from "./reporting-identity";
import { insightEditionHref } from "./current-insight-findings";
import { assertInsightSyncContext, currentInsightEditions, type InsightSyncContext } from "./insight-sync-context";
import { type GrcSyncContext } from "./grc-sync-context";
import { groupConnectionsBySourceFragment, type Connections30dV1 } from "./reporting-connections";
import { getActiveExploitationSignals, type ExploitationSignalsV1 } from "./exploitation-signals";
import { type CveDiscoveryLeadsV1 } from "./cve-discovery-leads";
import {
  type CheerioApi,
  type CheerioSelection,
  type CheerioElement,
  fail,
  validateHtmlPromotionExclusions,
  parseArtifactCount,
  normalizeGeneratedArticleLink,
} from "./artifact-inspection";

export function validateIssueTrailContract(
  indexHtml: string,
  failures: string[],
  issueDates: ReadonlyArray<string> = [],
  generatedAt: unknown = null,
): void {
  const $ = cheerio.load(indexHtml);
  const trail = $(ISSUE_TRAIL_CONTRACT.navSelector);
  const sourceCoverageAnchor = $(`#${ISSUE_TRAIL_CONTRACT.sourceCoverageAnchorId}`);
  const feedLink = trail.find(`a[href="${ISSUE_TRAIL_CONTRACT.feedHref}"]`);
  const sourceCoverageLink = trail.find(`a[href="${ISSUE_TRAIL_CONTRACT.sourceCoverageHref}"]`);
  const updatedTime = trail.find(ISSUE_TRAIL_CONTRACT.updatedTimeSelector);
  const cadenceStatus = trail.find(ISSUE_TRAIL_CONTRACT.cadenceSelector);
  const cadenceLabel = cadenceStatus.find(ISSUE_TRAIL_CONTRACT.cadenceLabelSelector);
  const trailText = trail.text().replace(/\s+/g, " ").trim();
  const currentIssueDate = isValidDate(generatedAt)
    ? new Date(generatedAt as string | number | Date).toISOString().slice(0, 10)
    : "";
  const previousIssueDate = issueDates.filter((value) => value < currentIssueDate).at(-1);
  const previousIssues = trail.find(`a[href="${ISSUE_TRAIL_CONTRACT.archiveHref}"]`);
  const previousIssue = previousIssueDate
    ? trail.find(`a[href="./archive/${previousIssueDate}/"]`)
    : cheerio.load("<span></span>")("missing");

  if (
    trail.length === 0
    || feedLink.length === 0
    || sourceCoverageLink.length === 0
    || sourceCoverageAnchor.length === 0
    || updatedTime.length !== 1
    || !isValidDate(updatedTime.attr("datetime"))
    || cadenceStatus.length !== 1
    || cadenceStatus.attr(ISSUE_TRAIL_CONTRACT.cadenceHoursAttribute) !== String(ISSUE_TRAIL_CONTRACT.cadenceHours)
    || cadenceStatus.attr(ISSUE_TRAIL_CONTRACT.cadenceStateAttribute) !== ISSUE_TRAIL_CONTRACT.cadenceScheduledState
    || cadenceStatus.attr("role") !== "status"
    || cadenceStatus.attr("aria-live") !== "polite"
    || cadenceStatus.attr("aria-atomic") !== "true"
    || cadenceLabel.length !== 1
    || cadenceLabel.text().trim() !== ISSUE_TRAIL_CONTRACT.cadenceText
    || !trailText.includes(ISSUE_TRAIL_CONTRACT.cadenceText)
    || Boolean(previousIssueDate && (previousIssues.length !== 1 || previousIssue.length !== 1))
  ) {
    fail(failures, "index.html must render the digest archive trail contract");
  }
}

function isDashboardRssLink($: CheerioApi, element: CheerioElement): boolean {
  if ("tagName" in element && element.tagName === "link") {
    return true;
  }

  return /\b(rss|feed)\b/i.test($(element).text());
}

export function validateDashboardRssLinkContract(indexHtml: string, failures: string[]): void {
  const $ = cheerio.load(indexHtml);

  DASHBOARD_RSS_LINK_CONTRACT.linkSelectors.forEach((selector) => {
    let rssLinkCount = 0;

    $(selector).each((_, element) => {
      if (!isDashboardRssLink($, element)) {
        return;
      }

      rssLinkCount += 1;
      const href = $(element).attr("href") || "";
      if (href !== DASHBOARD_RSS_LINK_CONTRACT.feedHref) {
        fail(
          failures,
          `index.html RSS link ${selector} href ${href || "missing"} must match the dashboard RSS link contract`,
        );
      }

      const expectedLabel = DASHBOARD_RSS_LINK_CONTRACT.linkLabels[selector];
      if (expectedLabel) {
        const label = $(element).attr("aria-label") || "";
        if (label !== expectedLabel) {
          fail(failures, `index.html RSS link ${selector} label ${label || "missing"} must match ${expectedLabel}`);
        }
      }
    });

    if (rssLinkCount === 0) {
      fail(failures, `index.html must render RSS link ${selector} for the dashboard RSS link contract`);
    }
  });
}

export function validateFilterInsightsContract(indexHtml: string, failures: string[]): void {
  const $ = cheerio.load(indexHtml);
  const filterInsights = $("#filterInsights").first();

  if (filterInsights.length === 0) {
    fail(failures, "index.html must render the filter insights region");
    return;
  }

  if (filterInsights.attr("hidden") === undefined) {
    fail(failures, "index.html filter insights region must render hidden by default");
  }
}

function getExpectedDigestLegendEntries(newsData: ReadonlyArray<unknown>) {
  const sourceSignals = new Map<string, string>();
  const handoffCues = new Map<string, string>(Object.entries(DIGEST_LEGEND_CONTRACT.handoffCueDetails));

  newsData.forEach((article) => {
    if (!isPlainObject(article)) {
      return;
    }

    const sourceSignal = deriveArticleFacets(article as RenderableArticle).sourceSignal;
    const sourceSignalDetail = DIGEST_LEGEND_CONTRACT.sourceSignalDetails[sourceSignal];
    if (sourceSignalDetail) {
      sourceSignals.set(sourceSignal, sourceSignalDetail);
    }
  });

  return { handoffCues, sourceSignals };
}

function validateDigestLegendGroup(
  $: CheerioApi,
  legend: CheerioSelection,
  expectedEntries: Map<string, string>,
  options: {
    readonly detailSelector: string;
    readonly groupSelector: string;
    readonly itemSelector: string;
    readonly label: string;
    readonly nameSelector: string;
  },
  failures: string[],
): void {
  if (expectedEntries.size === 0) {
    return;
  }

  const group = legend.find(options.groupSelector).first();
  if (group.length === 0) {
    fail(failures, `index.html must render the ${options.label} legend`);
    return;
  }

  const seenEntries = new Set<string>();
  group.find(options.itemSelector).each((_, element) => {
    const item = $(element);
    const name = item.find(options.nameSelector).first().text().trim();
    const detail = item.find(options.detailSelector).first().text().trim();

    if (seenEntries.has(name)) {
      fail(failures, `index.html ${options.label} legend duplicates ${name}`);
      return;
    }
    seenEntries.add(name);

    if (!expectedEntries.has(name)) {
      fail(failures, `index.html ${options.label} legend includes unexpected ${name || "missing"}`);
      return;
    }

    const expectedDetail = expectedEntries.get(name);
    if (detail !== expectedDetail) {
      fail(failures, `index.html ${options.label} legend detail for ${name} ${detail || "missing"} does not match expected ${expectedDetail}`);
    }
  });

  expectedEntries.forEach((_, name) => {
    if (!seenEntries.has(name)) {
      fail(failures, `index.html ${options.label} legend is missing ${name}`);
    }
  });
}

export function validateDigestLegendContract(
  indexHtml: string,
  newsData: ReadonlyArray<unknown>,
  failures: string[],
): void {
  const expectedEntries = getExpectedDigestLegendEntries(newsData);
  if (expectedEntries.sourceSignals.size === 0 && expectedEntries.handoffCues.size === 0) {
    return;
  }

  const $ = cheerio.load(indexHtml);
  const legend = $(DIGEST_LEGEND_CONTRACT.selector).first();
  if (legend.length === 0) {
    fail(failures, "index.html must render the digest legend contract");
    return;
  }

  validateDigestLegendGroup($, legend, expectedEntries.sourceSignals, {
    detailSelector: DIGEST_LEGEND_CONTRACT.sourceSignalDetailSelector,
    groupSelector: DIGEST_LEGEND_CONTRACT.sourceSignalGroupSelector,
    itemSelector: DIGEST_LEGEND_CONTRACT.sourceSignalSelector,
    label: "source signal",
    nameSelector: DIGEST_LEGEND_CONTRACT.sourceSignalNameSelector,
  }, failures);

  validateDigestLegendGroup($, legend, expectedEntries.handoffCues, {
    detailSelector: DIGEST_LEGEND_CONTRACT.handoffCueDetailSelector,
    groupSelector: DIGEST_LEGEND_CONTRACT.handoffCueGroupSelector,
    itemSelector: DIGEST_LEGEND_CONTRACT.handoffCueSelector,
    label: "handoff cue",
    nameSelector: DIGEST_LEGEND_CONTRACT.handoffCueNameSelector,
  }, failures);
}

export function validateOperatorLaneContract(
  indexHtml: string,
  newsData: ReadonlyArray<unknown>,
  failures: string[],
  currentInsightCves: Iterable<string> | null = null,
  currentGrcFragments: Iterable<string> | null = null,
): void {
  const validArticles = newsData.filter((article): article is RenderableArticle =>
    isPlainObject(article),
  );
  const expectedLanes = collectOperatorLanes(validArticles, currentInsightCves, currentGrcFragments);
  const shouldRenderLanes = expectedLanes.length > 0;
  const $ = cheerio.load(indexHtml);
  const section = $(OPERATOR_LANE_CONTRACT.sectionSelector).first();

  if (!shouldRenderLanes) {
    if (section.length > 0) {
      fail(failures, "index.html must omit operator scan lanes when no lane has matching articles");
    }
    return;
  }

  if (section.length === 0) {
    fail(failures, "index.html must render the operator scan lanes contract");
    return;
  }

  const expectedByLabel = new Map(expectedLanes.map((lane) => [lane.label, { ...lane }]));
  const seenLanes = new Set<string>();

  section.find(OPERATOR_LANE_CONTRACT.laneSelector).each((_, element) => {
    const lane = $(element);
    const label = lane.attr(OPERATOR_LANE_CONTRACT.labelAttribute) || "";
    const heading = lane
      .find(OPERATOR_LANE_CONTRACT.headingSelector)
      .first()
      .clone()
      .children("[data-lane-destination-label]")
      .remove()
      .end()
      .text()
      .trim();
    const cue = lane.attr(OPERATOR_LANE_CONTRACT.cueAttribute) || "";
    const countText = lane.find(`${OPERATOR_LANE_CONTRACT.countSelector} strong`).first().text().trim();
    const count = parseArtifactCount(countText);
    const latestLink = lane.find(OPERATOR_LANE_CONTRACT.latestLinkSelector).first();
    const latestHref = latestLink.attr("href") || "";
    const latestTitle = latestLink.text().trim();

    if (seenLanes.has(label)) {
      fail(failures, `index.html operator lane duplicates ${label}`);
      return;
    }
    seenLanes.add(label);

    const expected = expectedByLabel.get(label);
    if (!expected) {
      fail(failures, `index.html operator lane includes unexpected ${label || "missing"}`);
      return;
    }

    if (heading !== expected.label) {
      fail(failures, `index.html operator lane ${label} heading ${heading || "missing"} does not match expected ${expected.label}`);
    }

    if (cue !== expected.cue) {
      fail(failures, `index.html operator lane ${label} cue ${cue || "missing"} does not match expected ${expected.cue}`);
    }

    if (count !== expected.count) {
      fail(failures, `index.html operator lane ${label} count ${countText || "missing"} does not match expected ${expected.count}`);
    }

    if (latestHref !== expected.latestLink) {
      fail(failures, `index.html operator lane ${label} latest link ${latestHref || "missing"} does not match expected ${expected.latestLink}`);
    }

    const expectedTitle = expected.latestTitle || "No current match";
    if (latestTitle !== expectedTitle) {
      fail(failures, `index.html operator lane ${label} latest title ${latestTitle || "missing"} does not match expected ${expectedTitle}`);
    }
  });

  expectedByLabel.forEach((_, label) => {
    if (!seenLanes.has(label)) {
      fail(failures, `index.html operator lane is missing ${label}`);
    }
  });
}

export function validateSourceCoverageContract(
  indexHtml: string,
  newsData: ReadonlyArray<unknown>,
  enabledSources: ReadonlyArray<EnabledRssSource>,
  failures: string[],
): void {
  const $ = cheerio.load(indexHtml);
  const section = $(SOURCE_COVERAGE_CONTRACT.sectionSelector);
  if (section.length === 0) {
    fail(failures, "index.html must render the source coverage contract");
    return;
  }

  const generatedAt = $(FEED_METADATA_CONTRACT.issueStripTimeSelector).first().attr("datetime");
  const sourceHealth = describeSourceHealth(
    collectSourceHealth(newsData as Array<{ source?: unknown; date?: unknown }>, enabledSources),
    generatedAt && isValidDate(generatedAt) ? generatedAt : new Date(0),
  );
  const expectedCounts = new Map(sourceHealth.map(({ name, itemCount }) => [name, itemCount]));
  const expectedActiveSources = Array.from(expectedCounts.values()).filter((count) => count > 0).length;
  const expectedQuietSources = Array.from(expectedCounts.values()).filter((count) => count === 0).length;
  const sourceHealthSummary = section.find(SOURCE_COVERAGE_CONTRACT.healthSelector).first();
  const sourceFilterStatus = section.find(SOURCE_COVERAGE_CONTRACT.statusSelector).first();
  const seenSources = new Set<string>();

  if (sourceHealthSummary.length === 0) {
    fail(failures, "index.html must render the source health summary");
  } else {
    const activeCountText = sourceHealthSummary.attr(SOURCE_COVERAGE_CONTRACT.activeSourcesAttribute) || "";
    const quietCountText = sourceHealthSummary.attr(SOURCE_COVERAGE_CONTRACT.quietSourcesAttribute) || "";
    const activeCount = parseArtifactCount(activeCountText);
    const quietCount = parseArtifactCount(quietCountText);
    const visibleCounts = sourceHealthSummary
      .find("strong")
      .map((_, element) => $(element).text().trim())
      .get();
    const visibleActiveCount = parseArtifactCount(visibleCounts[0] || "");
    const visibleQuietCount = parseArtifactCount(visibleCounts[1] || "");

    if (activeCount !== expectedActiveSources) {
      fail(failures, `index.html source health active count ${activeCountText || "missing"} does not match expected ${expectedActiveSources}`);
    }

    if (quietCount !== expectedQuietSources) {
      fail(failures, `index.html source health quiet count ${quietCountText || "missing"} does not match expected ${expectedQuietSources}`);
    }

    if (visibleActiveCount !== expectedActiveSources) {
      fail(failures, `index.html source health visible active count ${visibleCounts[0] || "missing"} does not match expected ${expectedActiveSources}`);
    }

    if (visibleQuietCount !== expectedQuietSources) {
      fail(failures, `index.html source health visible quiet count ${visibleCounts[1] || "missing"} does not match expected ${expectedQuietSources}`);
    }
  }

  const sourceFilterStatusText = sourceFilterStatus.text().trim();
  const expectedSourceFilterStatus = formatSourceShortcutStatus(
    SOURCE_COVERAGE_CONTRACT.statusAllSourcesText,
    newsData.length,
  );
  if (sourceFilterStatusText !== expectedSourceFilterStatus) {
    fail(failures, `index.html source filter status ${sourceFilterStatusText || "missing"} does not match expected ${expectedSourceFilterStatus}`);
  }

  section.find(SOURCE_COVERAGE_CONTRACT.buttonSelector).each((_, element) => {
    const button = $(element);
    const source = button.attr(SOURCE_COVERAGE_CONTRACT.buttonDataAttribute) || "";
    const countText = button.find("strong").first().text().trim();
    const count = parseArtifactCount(countText);

    if (seenSources.has(source)) {
      fail(failures, `index.html source coverage duplicates source ${source}`);
      return;
    }
    seenSources.add(source);

    const expectedCount = expectedCounts.get(source);
    if (expectedCount === undefined || expectedCount === 0) {
      fail(failures, `index.html source coverage includes unexpected source ${source}`);
      return;
    }

    if (count !== expectedCount) {
      fail(failures, `index.html source coverage count for ${source} ${countText || "missing"} does not match news-data.json count ${expectedCount}`);
    }

    const expectedArticleLabel = expectedCount === 1 ? "article" : "articles";
    const expectedSourceLabel = `Filter to ${source} source, ${expectedCount} ${expectedArticleLabel}`;
    const sourceLabel = button.attr("aria-label") || "";
    if (sourceLabel !== expectedSourceLabel) {
      fail(failures, `index.html source coverage label for ${source} ${sourceLabel || "missing"} does not match expected ${expectedSourceLabel}`);
    }

    const filterOption = $(`${SOURCE_COVERAGE_CONTRACT.sourceFilterSelector} option`).filter(
      (_, option) => $(option).attr("value") === source,
    );
    if (filterOption.length === 0) {
      fail(failures, `index.html source coverage source ${source} is not available in the source filter`);
    }
  });

  expectedCounts.forEach((count, source) => {
    if (count > 0 && !seenSources.has(source)) {
      fail(failures, `index.html source coverage is missing source ${source}`);
    }
  });

  const expectedHealth = new Map(
    sourceHealth
      .filter(({ itemCount }) => itemCount === 0)
      .map((health) => [health.name, health]),
  );
  const seenQuietSources = new Set<string>();
  section.find(SOURCE_COVERAGE_CONTRACT.quietSourceSelector).each((_, element) => {
    const quietSource = $(element);
    const source = quietSource.attr(SOURCE_COVERAGE_CONTRACT.quietSourceAttribute) || "";
    const lastContributedAt = quietSource.attr(SOURCE_COVERAGE_CONTRACT.quietSourceLastContributedAttribute) || null;
    const status = quietSource.attr(SOURCE_COVERAGE_CONTRACT.healthStatusAttribute) || "";
    const quietForDaysText = quietSource.attr(SOURCE_COVERAGE_CONTRACT.quietSourceDaysAttribute) ?? "";
    seenQuietSources.add(source);

    const expected = expectedHealth.get(source);
    if (!expected) {
      fail(failures, `index.html source health includes unexpected quiet source ${source || "missing"}`);
      return;
    }

    if (lastContributedAt !== expected.lastContributedAt) {
      fail(failures, `index.html quiet source ${source} last contribution ${lastContributedAt || "missing"} does not match config ${expected.lastContributedAt || "missing"}`);
    }
    if (status !== expected.status) {
      fail(failures, `index.html quiet source ${source} health status ${status || "missing"} does not match expected ${expected.status}`);
    }
    if (quietForDaysText !== (expected.quietForDays === null ? "" : String(expected.quietForDays))) {
      fail(failures, `index.html quiet source ${source} quiet days ${quietForDaysText || "missing"} does not match expected ${expected.quietForDays}`);
    }
    if (expected.status === "quiet" && !/\bquiet since\b/i.test(quietSource.text())) {
      fail(failures, `index.html quiet source ${source} must say when it became quiet`);
    }
    if (expected.status === "stale" && !/\bfeed may have moved\b/i.test(quietSource.text())) {
      fail(failures, `index.html stale source ${source} must warn that the feed may have moved`);
    }
    if (expected.status === "unobserved" && !/\bno contribution recorded\b/i.test(quietSource.text())) {
      fail(failures, `index.html unobserved source ${source} must say no contribution is recorded`);
    }
  });

  expectedHealth.forEach((_, source) => {
    if (!seenQuietSources.has(source)) {
      fail(failures, `index.html source health is missing quiet source ${source}`);
    }
  });
}

export function validateInsightContextContract(
  indexHtml: string | null,
  context: unknown,
  findings: unknown,
  failures: string[],
): void {
  if (!context || !indexHtml) {
    return;
  }
  try {
    const validated = assertInsightSyncContext(context);
    const findingRecord = isPlainObject(findings) ? findings : null;
    if (
      validated.mode !== "unavailable"
      && (validated.report_date !== findingRecord?.report_date
        || validated.manifest_generated_at !== findingRecord?.generated_at
        || validated.report_url !== findingRecord?.report_url)
    ) {
      fail(failures, "sentryinsight-context.json provenance must match the retained findings snapshot");
    }
    const expected = renderInsightContext(validated);
    const hasContextLine = indexHtml.includes('class="insight-context"');
    if (validated.mode === "current" ? hasContextLine : !indexHtml.includes(expected)) {
      fail(failures, "index.html must name non-current SentryInsight context and hide current mode");
    }
  } catch (error) {
    fail(failures, `sentryinsight-context.json is invalid: ${error instanceof Error ? error.message : String(error)}`);
  }
}

const ENCODED_HTML_ENTITY_PATTERN = /&(?:amp|quot|apos|lt|gt|#\d+|#x[0-9a-f]+);/i;
const FEED_TRUNCATION_PATTERN = /\[(?:\.{3}|…)]/;

export function validateReaderExperience(
  indexHtml: string | null,
  newsData: ReadonlyArray<unknown> = [],
  failures: string[] = [],
  options: {
    readonly currentInsightCves?: Iterable<string> | null;
    readonly insightContext?: InsightSyncContext | null;
    readonly currentGrcFragments?: Iterable<string> | null;
    readonly grcSyncContext?: GrcSyncContext | null;
  } = {},
): string[] {
  const effectiveGrcFragments =
    options.grcSyncContext?.mode === "unavailable" || options.grcSyncContext?.mode === "stale"
      ? null
      : (options.currentGrcFragments ?? null);
  if (indexHtml) {
    validateHtmlPromotionExclusions(cheerio.load(indexHtml), "index.html", failures);
  }
  newsData.forEach((article, index) => {
    if (!isPlainObject(article)) {
      return;
    }

    if (Predicate.isString(article.title) && ENCODED_HTML_ENTITY_PATTERN.test(article.title)) {
      fail(failures, `news-data.json item ${index + 1} title contains an encoded HTML entity`);
    }
    if (Predicate.isString(article.summary)) {
      if (ENCODED_HTML_ENTITY_PATTERN.test(article.summary)) {
        fail(failures, `news-data.json item ${index + 1} summary contains an encoded HTML entity`);
      }
      if (FEED_TRUNCATION_PATTERN.test(article.summary)) {
        fail(failures, `news-data.json item ${index + 1} summary contains a feed truncation artifact`);
      }
      if (/[.,;:!?]+…$/u.test(article.summary.trim())) {
        fail(failures, `news-data.json item ${index + 1} summary has redundant punctuation before a truncation ellipsis`);
      }
    }
  });

  if (!indexHtml) {
    return failures;
  }

  const $ = cheerio.load(indexHtml);
  if ($('a[href="#"]').length > 0) {
    fail(failures, "index.html contains a hash-only link control");
  }

  $(".news-title").each((index, element) => {
    if (ENCODED_HTML_ENTITY_PATTERN.test($(element).text())) {
      fail(failures, `index.html article title ${index + 1} exposes an encoded HTML entity`);
    }
  });

  $(".summary-disclosure .summary-full").each((index, element) => {
    const remainder = $(element).text().replace(/\s+/g, " ").trim();
    const wordCount = remainder.split(/\s+/).filter(Boolean).length;
    if (remainder.length < 48 || wordCount < 6 || FEED_TRUNCATION_PATTERN.test(remainder)) {
      fail(failures, `index.html summary disclosure ${index + 1} has no meaningful remainder`);
    }
  });

  $(".news-summary").each((index, element) => {
    if (/[.,;:!?]+…$/u.test($(element).text().trim())) {
      fail(failures, `index.html summary ${index + 1} has redundant punctuation before a truncation ellipsis`);
    }
  });

  const editions = currentInsightEditions(options.insightContext, options.currentInsightCves);
  const validateHandoffLink = (
    element: CheerioElement,
    cue: string,
    location: string,
    expectedHref: string | undefined = HANDOFF_DESTINATION_CONTRACT.destinations[cue],
  ) => {
    const link = $(element);
    if (!("tagName" in element) || element.tagName !== "a") {
      fail(failures, `index.html ${location} ${cue || "missing"} must be a link`);
      return;
    }
    if (!expectedHref || link.attr("href") !== insightEditionHref(expectedHref, editions)) {
      fail(failures, `index.html ${location} ${cue || "missing"} must link to its downstream product`);
    }
  };

  $("article.news-item").each((cardIndex, cardElement) => {
    const card = $(cardElement);
    const article = newsData[cardIndex];
    const plainSummary = card.children("p.news-summary").first();
    const continuation = card.find(SUMMARY_CONTINUATION_CONTRACT.selector);
    const summaryIsTruncated = plainSummary.length > 0 && plainSummary.text().trim().endsWith("…");

    if (summaryIsTruncated) {
      if (continuation.length !== 1) {
        fail(failures, `index.html truncated summary ${cardIndex + 1} must have one continuation link`);
      } else if (isPlainObject(article)) {
        const expectedArticleHref = normalizeGeneratedArticleLink(String(article.link || ""));
        const actualArticleHref = normalizeGeneratedArticleLink(continuation.attr("href") || "");
        if (actualArticleHref !== expectedArticleHref) {
          fail(failures, `index.html truncated summary ${cardIndex + 1} continuation must link to its article`);
        }
        const expectedAriaLabel = `${SUMMARY_CONTINUATION_CONTRACT.ariaLabelPrefix}${String(article.source || "")}`;
        if (continuation.attr("aria-label") !== expectedAriaLabel) {
          fail(failures, `index.html truncated summary ${cardIndex + 1} continuation must name its source`);
        }
        if (!continuation.text().trim().startsWith(`${SUMMARY_CONTINUATION_CONTRACT.visibleTextPrefix}${String(article.source || "")}`)) {
          fail(failures, `index.html truncated summary ${cardIndex + 1} continuation must visibly name its source`);
        }
      }
    } else if (continuation.length > 0) {
      fail(failures, `index.html complete summary ${cardIndex + 1} must not render a continuation link`);
    }

    const articleRecord = isPlainObject(article) ? (article as RenderableArticle) : undefined;
    const cardCues = new Set<string>();
    card.find(".handoff-cue").each((cueIndex, element) => {
      const cue = $(element).attr("data-handoff-cue") || $(element).text().trim();
      cardCues.add(cue);
      const destination = getHandoffDestination(
        cue,
        articleRecord,
        options.currentInsightCves,
      );
      const expectedLabel = `${cue} · ${describeHandoffDestination(destination, options.currentInsightCves, {
        cue,
        article: articleRecord,
        currentGrcFragments: effectiveGrcFragments,
      })}`;
      if ($(element).text().trim() !== expectedLabel) {
        fail(failures, `card ${cardIndex + 1} handoff label must distinguish general reports and CVE destinations`);
      }
      validateHandoffLink(
        element,
        cue,
        `card ${cardIndex + 1} handoff cue ${cueIndex + 1}`,
        destination,
      );
    });
    if (
      isGrcCitedArticle(articleRecord, effectiveGrcFragments)
      && !cardCues.has("GRCInsight: governance watch")
    ) {
      fail(failures, `card ${cardIndex + 1} cited in current GRCInsight findings must include the GRCInsight governance handoff cue`);
    }
  });

  $(".handoff-cue-legend-chip").each((index, element) => {
    const cue = $(element).find(".handoff-cue-name").first().text().trim();
    validateHandoffLink(element, cue, `legend handoff cue ${index + 1}`);
  });

  const expectedLaneDestinations = new Map(
    collectOperatorLanes(
      newsData.filter((article): article is RenderableArticle => isPlainObject(article)),
      options.currentInsightCves,
      effectiveGrcFragments,
    ).map((lane) => [lane.cue, lane.destination]),
  );

  $(".operator-lane-heading").each((index, element) => {
    const cue = $(element).closest(".operator-lane").attr(OPERATOR_LANE_CONTRACT.cueAttribute) || "";
    validateHandoffLink(element, cue, `operator lane ${index + 1}`, expectedLaneDestinations.get(cue));
  });

  $("time[datetime]").each((index, element) => {
    const label = $(element).text().replace(/\s+/g, " ").trim();
    if (/\b\d{1,2}:\d{2}\b/.test(label) && !/\bUTC\b/.test(label)) {
      fail(failures, `index.html visible timestamp ${index + 1} must include a UTC timezone label`);
    }
  });

  $('a[href="./feed.xml"]').each((index, element) => {
    if (/archive/i.test($(element).text())) {
      fail(failures, `index.html rolling feed link ${index + 1} must not promise an archive`);
    }
  });

  if (/\.toLocaleString\s*\(/.test(indexHtml)) {
    fail(failures, "index.html must not contain locale-dependent generated timestamp rendering");
  }

  return failures;
}

export function validateRollingPermalinks(
  indexHtml: string,
  newsData: ReadonlyArray<unknown>,
  failures: string[],
): void {
  const $ = cheerio.load(indexHtml);
  const cards = $("article.news-item");
  cards.each((index, element) => {
    const article = newsData[index];
    if (!isPlainObject(article) || !Predicate.isString(article.link)) {
      return;
    }
    let expectedId: string;
    try {
      expectedId = articleFragment(article.link);
    } catch {
      expectedId = `article-${index}`;
    }
    const card = $(element);
    const permalink = card.find("a.item-permalink");
    if (card.attr("id") !== expectedId) {
      fail(failures, `index.html article ${index + 1} must expose stable id ${expectedId}`);
    }
    if (
      permalink.length !== 1
      || permalink.attr("href") !== `#${expectedId}`
      || permalink.attr("aria-label") !== "Permalink to this reporting item"
      || permalink.text().trim() !== "Permalink"
      || permalink.attr("target")
    ) {
      fail(failures, `index.html article ${index + 1} must expose one same-page reporting permalink`);
    }
  });
}

export function validateRenderedPriorCoverage(
  indexHtml: string | null,
  indexMd: string | null,
  connectionsSnapshot: Connections30dV1,
  failures: string[],
): void {
  const byFragment = groupConnectionsBySourceFragment(connectionsSnapshot);

  if (indexHtml) {
    const $ = cheerio.load(indexHtml);
    $("article.news-item").each((_, element) => {
      const card = $(element);
      const fragment = card.attr("id") || "";
      const expected = byFragment.get(fragment) || [];
      const renderedSection = card.find(PRIOR_COVERAGE_CONTRACT.sectionSelector);
      if (expected.length === 0) {
        if (renderedSection.length > 0) {
          fail(failures, `index.html card ${fragment} rendered unexpected prior-coverage links`);
        }
        return;
      }
      if (renderedSection.length !== 1) {
        fail(failures, `index.html card ${fragment} is missing its Earlier related coverage (30d) section`);
        return;
      }
      if (renderedSection.attr("aria-label") !== PRIOR_COVERAGE_CONTRACT.ariaLabel) {
        fail(failures, `index.html card ${fragment} prior-coverage section must declare aria-label "${PRIOR_COVERAGE_CONTRACT.ariaLabel}"`);
      }
      const renderedLinks = renderedSection.find(PRIOR_COVERAGE_CONTRACT.linkSelector);
      if (renderedLinks.length !== expected.length) {
        fail(
          failures,
          `index.html card ${fragment} rendered ${renderedLinks.length} prior-coverage links, expected ${expected.length}`,
        );
        return;
      }
      expected.forEach((connection, index) => {
        const expectedHref = `./archive/${connection.target_issue_date}/${connection.target_reporting_fragment}`;
        const actualHref = renderedLinks.eq(index).attr("href") || "";
        if (actualHref !== expectedHref) {
          fail(
            failures,
            `index.html card ${fragment} prior-coverage link ${index + 1} href ${actualHref} must match ${expectedHref}`,
          );
        }
      });
    });
  }

  if (indexMd) {
    for (const connection of connectionsSnapshot.connections) {
      if (!indexMd.includes(connection.target_digest_item_url)) {
        fail(
          failures,
          `index.md is missing prior-coverage link ${connection.target_digest_item_url} for ${connection.source_reporting_fragment}`,
        );
      }
    }
  }
}

export function validateRenderedExploitationSignals(
  indexHtml: string | null,
  indexMd: string | null,
  signalsSnapshot: ExploitationSignalsV1,
  failures: string[],
): void {
  const activeSignals = getActiveExploitationSignals(signalsSnapshot);
  const currentIssuePrefix = `${SITE_METADATA_CONTRACT.publicSiteUrl}archive/${signalsSnapshot.issue_date}/`;

  if (indexHtml) {
    const $ = cheerio.load(indexHtml);
    const section = $(EXPLOITATION_SIGNALS_CONTRACT.sectionSelector);
    if (activeSignals.length === 0) {
      if (section.length > 0) {
        fail(failures, "index.html must omit Active Exploitation Signals when no active signals exist");
      }
    } else if (section.length !== 1) {
      fail(failures, "index.html must render one Active Exploitation Signals section when active signals exist");
    } else {
      if (section.attr("aria-label") !== EXPLOITATION_SIGNALS_CONTRACT.ariaLabel) {
        fail(
          failures,
          `index.html exploitation-signals section must declare aria-label "${EXPLOITATION_SIGNALS_CONTRACT.ariaLabel}"`,
        );
      }
      const panel = section.find("#exploitationSignalsPanel");
      if (panel.length !== 1 || panel.attr("open") === undefined) {
        fail(
          failures,
          "index.html Active Exploitation Signals panel must render open by default when active signals exist",
        );
      }
      if ($("#operatorScan").length > 0) {
        const orderedIds = $("#exploitationSignalsPanel, #operatorScan")
          .map((_, el) => $(el).attr("id") || "")
          .get();
        if (orderedIds[0] !== "exploitationSignalsPanel") {
          fail(
            failures,
            "index.html Active Exploitation Signals panel must precede #operatorScan in DOM order",
          );
        }
      }
      const disclosure = section.find(EXPLOITATION_SIGNALS_CONTRACT.disclosureSelector).text().replace(/\s+/g, " ").trim();
      if (disclosure !== signalsSnapshot.epistemic_disclosure) {
        fail(failures, "index.html exploitation-signals epistemic disclosure must match cve-signals.json");
      }
      const renderedItems = section.find(EXPLOITATION_SIGNALS_CONTRACT.itemSelector);
      if (renderedItems.length !== activeSignals.length) {
        fail(
          failures,
          `index.html rendered ${renderedItems.length} active exploitation signals, expected ${activeSignals.length}`,
        );
      } else {
        activeSignals.forEach((signal, index) => {
          const item = renderedItems.eq(index);
          if (item.attr(EXPLOITATION_SIGNALS_CONTRACT.cveAttribute) !== signal.cve_id) {
            fail(
              failures,
              `index.html exploitation signal ${index + 1} cve_id must match ${signal.cve_id}`,
            );
          }
          if (item.attr(EXPLOITATION_SIGNALS_CONTRACT.tierAttribute) !== signal.tier) {
            fail(
              failures,
              `index.html exploitation signal ${signal.cve_id} tier must match ${signal.tier}`,
            );
          }
          const expectedJumpHrefs = signal.supporting_items
            .filter((support) => support.digest_item_url.startsWith(currentIssuePrefix))
            .map((support) => support.reporting_fragment);
          const actualJumpHrefs = item
            .find(EXPLOITATION_SIGNALS_CONTRACT.jumpLinkSelector)
            .map((_, el) => $(el).attr("href") || "")
            .get();
          if (JSON.stringify(actualJumpHrefs) !== JSON.stringify(expectedJumpHrefs)) {
            fail(
              failures,
              `index.html exploitation signal ${signal.cve_id} jump links ${JSON.stringify(actualJumpHrefs)} must match ${JSON.stringify(expectedJumpHrefs)}`,
            );
          }
        });
      }
    }
  }

  if (indexMd) {
    if (activeSignals.length === 0) {
      if (indexMd.includes("## Active Exploitation Signals")) {
        fail(failures, "index.md must omit Active Exploitation Signals when no active signals exist");
      }
    } else {
      const sectionIndex = indexMd.indexOf("## Active Exploitation Signals");
      const briefingIndex = indexMd.indexOf("## Briefing Items");
      if (sectionIndex === -1 || (briefingIndex !== -1 && sectionIndex > briefingIndex)) {
        fail(failures, "index.md must render ## Active Exploitation Signals above ## Briefing Items");
      }
      if (!indexMd.includes(signalsSnapshot.epistemic_disclosure)) {
        fail(failures, "index.md must include cve-signals.json epistemic disclosure");
      }
      for (const signal of activeSignals) {
        if (!indexMd.includes(signal.cve_id)) {
          fail(failures, `index.md Active Exploitation Signals is missing ${signal.cve_id}`);
        }
        if (!indexMd.includes(signal.tier_label)) {
          fail(failures, `index.md Active Exploitation Signals is missing tier label for ${signal.cve_id}`);
        }
        for (const support of signal.supporting_items) {
          if (!indexMd.includes(support.digest_item_url)) {
            fail(
              failures,
              `index.md Active Exploitation Signals is missing supporting link ${support.digest_item_url} for ${signal.cve_id}`,
            );
          }
        }
      }
    }
  }
}

export function validateRenderedDiscoveryLeads(
  indexHtml: string | null,
  indexMd: string | null,
  signalsSnapshot: ExploitationSignalsV1,
  leadsSnapshot: CveDiscoveryLeadsV1,
  failures: string[],
): void {
  const activeSignals = getActiveExploitationSignals(signalsSnapshot);
  const leadsByCve = new Map(leadsSnapshot.cve_leads.map((group) => [group.cve_id, group.leads]));

  if (indexHtml && activeSignals.length > 0) {
    const $ = cheerio.load(indexHtml);
    const section = $(EXPLOITATION_SIGNALS_CONTRACT.sectionSelector);
    if (section.length === 1) {
      activeSignals.forEach((signal) => {
        const expectedLeads = leadsByCve.get(signal.cve_id) || [];
        const item = section
          .find(`${EXPLOITATION_SIGNALS_CONTRACT.itemSelector}[${EXPLOITATION_SIGNALS_CONTRACT.cveAttribute}="${signal.cve_id}"]`)
          .first();
        if (item.length === 0) return;
        const leadsBlock = item.find(".exploitation-signal-leads");
        if (expectedLeads.length === 0) {
          if (leadsBlock.length > 0) {
            fail(
              failures,
              `index.html exploitation signal ${signal.cve_id} rendered unexpected discovery leads`,
            );
          }
          return;
        }
        if (leadsBlock.length !== 1) {
          fail(
            failures,
            `index.html exploitation signal ${signal.cve_id} is missing discovery leads block`,
          );
          return;
        }
        const actualHrefs = leadsBlock
          .find("a.exploitation-signal-lead")
          .map((_, el) => $(el).attr("href") || "")
          .get();
        const expectedHrefs = expectedLeads.map((lead) => lead.url);
        if (JSON.stringify(actualHrefs) !== JSON.stringify(expectedHrefs)) {
          fail(
            failures,
            `index.html exploitation signal ${signal.cve_id} discovery lead hrefs ${JSON.stringify(actualHrefs)} must match ${JSON.stringify(expectedHrefs)}`,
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
          fail(
            failures,
            `index.md Active Exploitation Signals is missing discovery lead ${lead.url} for ${signal.cve_id}`,
          );
        }
      }
    }
  }
}
