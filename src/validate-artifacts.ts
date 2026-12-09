import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import * as cheerio from "cheerio";
import { Predicate, isPlainObject, writeFileAtomicSync } from "./effect-runtime";
import {
  DASHBOARD_RSS_LINK_CONTRACT,
  DIGEST_LEGEND_CONTRACT,
  EXPLOITATION_SIGNALS_CONTRACT,
  FEED_INFO_CONTRACT,
  FEED_METADATA_CONTRACT,
  formatSourceShortcutStatus,
  HANDOFF_DESTINATION_CONTRACT,
  ISSUE_TRAIL_CONTRACT,
  OPERATOR_LANE_CONTRACT,
  PRIOR_COVERAGE_CONTRACT,
  RSS_CHANNEL_CONTRACT,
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
  renderInsightContext,
  type RenderableArticle,
} from "./render-news-html";
import {
  DEFAULT_MAX_NEWS_ITEMS,
  validateSourceConfig,
  type EnabledRssSource,
} from "./source-config-contract";
import {
  collectNewsDataFailures,
  isValidDate,
} from "./news-data-contract";
import { collectSourceHealth, describeSourceHealth } from "./source-health";
import { articleFragment, normalizeArticleUrl } from "./reporting-identity";
import {
  assertCurrentInsightFindings,
  getCurrentInsightCves,
  type CurrentInsightFindings,
} from "./current-insight-findings";
import { assertInsightSyncContext, type InsightSyncContext } from "./insight-sync-context";
import {
  assertCurrentGrcFindings,
  getCurrentGrcFragments,
  type CurrentGrcFindings,
} from "./current-grc-findings";
import { assertGrcSyncContext, type GrcSyncContext } from "./grc-sync-context";
import { isVirtualEventPromotion } from "./feed-content-policy";
import {
  NEWSLETTER_URL,
  PORTFOLIO_URL,
  SENTRYSEARCH_URL,
  normalizeReportingUrl,
  reportingFragment,
  validateDigestBundle,
} from "./digest-bundle";
import { INSIGHT_REPORT_URL } from "./current-insight-findings";
import { GRC_REPORT_URL } from "./current-grc-findings";
import {
  groupConnectionsBySourceFragment,
  validateReportingConnections,
  type Connections30dV1,
} from "./reporting-connections";
import {
  getActiveExploitationSignals,
  validateExploitationSignals,
  type ExploitationSignalsV1,
} from "./exploitation-signals";
import {
  validateCveDiscoveryLeads,
  type CveDiscoveryLeadsV1,
  type DiscoveryLeadSourceConfig,
} from "./cve-discovery-leads";

type CheerioApi = ReturnType<typeof cheerio.load>;
type CheerioSelection = ReturnType<CheerioApi>;
type CheerioElement = CheerioSelection extends cheerio.Cheerio<infer E> ? E : never;

function fail(failures: string[], message: string): void {
  failures.push(message);
}

function readText(
  label: string,
  filePath: string,
  repoRoot: string,
  failures: string[],
): string | null {
  if (!fs.existsSync(filePath)) {
    fail(failures, `${label} is missing at ${path.relative(repoRoot, filePath)}`);
    return null;
  }

  return fs.readFileSync(filePath, "utf8");
}

function validateHtmlPromotionExclusions($: CheerioApi, label: string, failures: string[]): void {
  $("article.news-item, article.reporting-item").each((index, element) => {
    const card = $(element);
    if (
      isVirtualEventPromotion({
        title: card.find("h2").text(),
        summary: card.text(),
        link: card.find("h2 a").first().attr("href"),
      })
    ) {
      fail(failures, `${label} article ${index + 1} must exclude virtual event promotions as whole records`);
    }
  });
}

function validateRssPromotionExclusions(feedXml: string, failures: string[]): void {
  const $ = cheerio.load(feedXml, { xmlMode: true });
  $("item").each((index, element) => {
    const item = $(element);
    if (
      isVirtualEventPromotion({
        title: item.find("title").text(),
        summary: item.find("description").text(),
        link: item.find("link").text(),
      })
    ) {
      fail(failures, `feed.xml item ${index + 1} must exclude virtual event promotions as whole records`);
    }
  });
}

function parseArtifactCount(value: string): number | null {
  return /^\d+$/.test(value) ? Number.parseInt(value, 10) : null;
}

function readJson(
  label: string,
  filePath: string,
  repoRoot: string,
  failures: string[],
): unknown {
  const text = readText(label, filePath, repoRoot, failures);
  if (text === null) {
    return null;
  }

  try {
    return JSON.parse(text);
  } catch (error) {
    fail(failures, `${label} is not valid JSON: ${error instanceof Error ? error.message : String(error)}`);
    return null;
  }
}

function countMatches(text: string, pattern: RegExp): number {
  return (text.match(pattern) || []).length;
}

function decodeCodePoint(value: string, radix: number): string | null {
  const codePoint = Number.parseInt(value, radix);
  if (!Number.isInteger(codePoint) || codePoint < 0 || codePoint > 0x10ffff) {
    return null;
  }

  return String.fromCodePoint(codePoint);
}

function decodeHtmlEntities(value: string): string {
  return String(value)
    .replace(/&#x([0-9a-f]+);?/gi, (entity, hex: string) => decodeCodePoint(hex, 16) ?? entity)
    .replace(/&#([0-9]+);?/g, (entity, decimal: string) => decodeCodePoint(decimal, 10) ?? entity)
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&");
}

const RELATIVE_ARCHIVE_FRAGMENT_HREF = /^\.\/archive\/\d{4}-\d{2}-\d{2}\/#reporting-[0-9a-f]{12}$/;

function isSafeGeneratedArticleHref(value: string | undefined): boolean {
  // Values come from the HTML parser, which has already decoded attributes.
  const href = String(value).trim();
  if (href.startsWith("#") || RELATIVE_ARCHIVE_FRAGMENT_HREF.test(href)) {
    return true;
  }

  try {
    const url = new URL(href);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function normalizeGeneratedArticleLink(value: string): string {
  try {
    const url = new URL(value);
    if (url.protocol === "http:" || url.protocol === "https:") {
      return url.toString();
    }
  } catch {
    // Unsafe or malformed generated hrefs are reported by the safety check.
  }

  return value;
}

function extractArticleHrefs($: CheerioApi): string[] {
  return $("article.news-item a[href]")
    .not(".handoff-cue, .item-permalink, .summary-continuation, .prior-coverage-link")
    .map((_, element) => $(element).attr("href") || "")
    .get();
}

function validateArticleHrefSafety($: CheerioApi, label: string, failures: string[]): void {
  $("article.news-item a[href], article.reporting-item a[href]").each((_, element) => {
    const href = $(element).attr("href");
    if (!isSafeGeneratedArticleHref(href)) {
      fail(failures, `${label} contains unsafe article href ${href}`);
    }
  });
}

interface FeedItemMeta {
  readonly link: string;
  readonly pubDate: string;
  readonly dcDate: string;
}

function extractFeedItemMetadata(feedXml: string): FeedItemMeta[] {
  const items: FeedItemMeta[] = [];
  const itemPattern = /<item\b[^>]*>[\s\S]*?<\/item>/gi;
  const linkPattern = /<link\b[^>]*>([\s\S]*?)<\/link>/i;
  const pubDatePattern = /<pubDate\b[^>]*>([\s\S]*?)<\/pubDate>/i;
  const dcDatePattern = /<dc:date\b[^>]*>([\s\S]*?)<\/dc:date>/i;
  let itemMatch: RegExpExecArray | null;

  while ((itemMatch = itemPattern.exec(feedXml)) !== null) {
    const itemXml = itemMatch[0];
    const linkMatch = linkPattern.exec(itemXml);
    const pubDateMatch = pubDatePattern.exec(itemXml);
    const dcDateMatch = dcDatePattern.exec(itemXml);
    items.push({
      link: linkMatch ? decodeHtmlEntities(linkMatch[1].trim()) : "",
      pubDate: pubDateMatch ? decodeHtmlEntities(pubDateMatch[1].trim()) : "",
      dcDate: dcDateMatch ? decodeHtmlEntities(dcDateMatch[1].trim()) : "",
    });
  }

  return items;
}

function assertLinksMatchNewsData(
  label: string,
  actualLinks: ReadonlyArray<string>,
  newsData: ReadonlyArray<unknown>,
  failures: string[],
  linkLabel = "link",
): void {
  if (actualLinks.length !== newsData.length) {
    fail(failures, `${label} has ${actualLinks.length} article links, expected ${newsData.length}`);
    return;
  }

  actualLinks.forEach((actualLink, index) => {
    const article = newsData[index];
    if (!isPlainObject(article) || !Predicate.isString(article.link)) {
      return;
    }

    const expectedLink = article.link;
    if (actualLink !== expectedLink) {
      fail(failures, `${label} item ${index + 1} ${linkLabel} ${actualLink} does not match news-data.json link ${expectedLink}`);
    }
  });
}

function assertFeedItemMetadataMatchesNewsData(
  feedItems: ReadonlyArray<FeedItemMeta>,
  newsData: ReadonlyArray<unknown>,
  failures: string[],
): void {
  if (feedItems.length !== newsData.length) {
    return;
  }

  feedItems.forEach((feedItem, index) => {
    const article = newsData[index];
    if (!isPlainObject(article) || !isValidDate(article.date)) {
      return;
    }

    const articleDate = new Date(article.date as string | number | Date);
    const expectedTime = Math.floor(articleDate.getTime() / 1000);
    const expectedDay = articleDate.toISOString().slice(0, 10);
    const itemLabel = `feed.xml item ${index + 1}`;

    if (!feedItem.pubDate || !isValidDate(feedItem.pubDate)) {
      fail(failures, `${itemLabel} pubDate must be a valid date`);
    } else if (Math.floor(new Date(feedItem.pubDate).getTime() / 1000) !== expectedTime) {
      fail(failures, `${itemLabel} pubDate ${feedItem.pubDate} does not match news-data.json date ${String(article.date)}`);
    }

    if (!feedItem.dcDate || !isValidDate(feedItem.dcDate)) {
      fail(failures, `${itemLabel} dc:date must be a valid date`);
    } else if (new Date(feedItem.dcDate).toISOString().slice(0, 10) !== expectedDay) {
      fail(failures, `${itemLabel} dc:date ${feedItem.dcDate} does not match news-data.json date ${expectedDay}`);
    }
  });
}

function validateIssueTrailContract(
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

function validateDashboardRssLinkContract(indexHtml: string, failures: string[]): void {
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

function validateFilterInsightsContract(indexHtml: string, failures: string[]): void {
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

function validateDigestLegendContract(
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

function validateOperatorLaneContract(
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

function getGeneratedMetadataTimestamps(indexHtml: string, failures: string[] = []): string[] {
  const $ = cheerio.load(indexHtml);
  const selectors: ReadonlyArray<readonly [string, string]> = [
    ["issue strip", FEED_METADATA_CONTRACT.issueStripTimeSelector],
    ["issue trail", FEED_METADATA_CONTRACT.issueTrailTimeSelector],
  ];
  const timestamps = new Set<string>();

  selectors.forEach(([label, selector]) => {
    const elements = $(selector);
    if (elements.length === 0) {
      fail(failures, `index.html must render generated metadata timestamp for ${label}`);
      return;
    }

    elements.each((_, element) => {
      const value = $(element).attr("datetime");
      if (value && isValidDate(value)) {
        timestamps.add(value);
      } else {
        fail(failures, `index.html generated metadata timestamp for ${label} must be a valid date`);
      }
    });
  });

  return [...timestamps];
}

function validateFeedMetadataContract(
  feedInfo: Record<string, unknown>,
  indexHtml: string,
  failures: string[],
): void {
  const feedUpdatedAt = new Date(feedInfo.lastUpdated as string).getTime();
  const generatedTimestamps = getGeneratedMetadataTimestamps(indexHtml, failures);

  if (generatedTimestamps.length === 0) {
    fail(failures, "index.html must render generated metadata timestamps");
    return;
  }

  generatedTimestamps.forEach((timestamp) => {
    const generatedAt = new Date(timestamp).getTime();
    const driftMs = Math.abs(feedUpdatedAt - generatedAt);
    if (driftMs > FEED_METADATA_CONTRACT.maxTimestampDriftMs) {
      fail(
        failures,
        `feed-info.json lastUpdated must align with generated index.html metadata; ${String(feedInfo.lastUpdated)} differs from ${timestamp} by ${driftMs}ms`,
      );
    }
  });
}

function validateSourceCoverageContract(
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

interface RssChannelIdentity {
  readonly atomSelfLink: string;
  readonly description: string;
  readonly link: string;
  readonly title: string;
}

function getRssChannelIdentity(feedXml: string): RssChannelIdentity {
  const $ = cheerio.load(feedXml, { xmlMode: true });
  const channel = $("channel").first();
  return {
    atomSelfLink: channel.children('atom\\:link[rel="self"]').attr("href") || "",
    description: channel.children("description").first().text().trim(),
    link: channel.children("link").first().text().trim(),
    title: channel.children("title").first().text().trim(),
  };
}

function validateRssChannelContract(channelIdentity: RssChannelIdentity, failures: string[]): void {
  const { atomSelfLink, description, link, title } = channelIdentity;

  if (title !== RSS_CHANNEL_CONTRACT.title) {
    fail(failures, "feed.xml channel title must match the RSS channel contract");
  }

  if (description !== RSS_CHANNEL_CONTRACT.description) {
    fail(failures, "feed.xml channel description must match the RSS channel contract");
  }

  if (link !== RSS_CHANNEL_CONTRACT.publicSiteUrl) {
    fail(failures, "feed.xml channel link must match the public SentryDigest site URL");
  }

  if (atomSelfLink !== RSS_CHANNEL_CONTRACT.publicFeedUrl) {
    fail(failures, "feed.xml atom self link must match the public SentryDigest feed URL");
  }
}

function validateFeedIdentityCrossArtifactContract(
  feedInfo: Record<string, unknown>,
  channelIdentity: RssChannelIdentity,
  failures: string[],
): void {
  if (feedInfo.url !== channelIdentity.atomSelfLink) {
    fail(failures, "feed-info.json url must match feed.xml atom self link");
  }
}

function validateSiteMetadata(
  indexHtml: string | null,
  sitemapXml: string | null,
  failures: string[],
): void {
  if (indexHtml) {
    const $ = cheerio.load(indexHtml);
    const exactValues: ReadonlyArray<readonly [string, string | undefined, string]> = [
      ["index.html title", $("title").first().text().trim(), SITE_METADATA_CONTRACT.title],
      ["index.html description", $('meta[name="description"]').attr("content"), SITE_METADATA_CONTRACT.description],
      ["index.html canonical URL", $('link[rel="canonical"]').attr("href"), SITE_METADATA_CONTRACT.publicSiteUrl],
      ["index.html Open Graph type", $('meta[property="og:type"]').attr("content"), "website"],
      ["index.html Open Graph title", $('meta[property="og:title"]').attr("content"), SITE_METADATA_CONTRACT.title],
      ["index.html Open Graph description", $('meta[property="og:description"]').attr("content"), SITE_METADATA_CONTRACT.description],
      ["index.html Open Graph URL", $('meta[property="og:url"]').attr("content"), SITE_METADATA_CONTRACT.publicSiteUrl],
      ["index.html Open Graph image", $('meta[property="og:image"]').attr("content"), SITE_METADATA_CONTRACT.imageUrl],
      ["index.html Twitter card", $('meta[name="twitter:card"]').attr("content"), "summary_large_image"],
      ["index.html Twitter title", $('meta[name="twitter:title"]').attr("content"), SITE_METADATA_CONTRACT.title],
      ["index.html Twitter description", $('meta[name="twitter:description"]').attr("content"), SITE_METADATA_CONTRACT.description],
      ["index.html Twitter image", $('meta[name="twitter:image"]').attr("content"), SITE_METADATA_CONTRACT.imageUrl],
    ];

    for (const [label, actual, expected] of exactValues) {
      if (actual !== expected) {
        fail(failures, `${label} ${actual || "missing"} must match ${expected}`);
      }
    }

    const jsonLdText = $('script[type="application/ld+json"]').first().text().trim();
    if (!jsonLdText) {
      fail(failures, "index.html must publish JSON-LD project identity");
    } else {
      try {
        const identity = JSON.parse(jsonLdText) as {
          "@context"?: unknown;
          "@type"?: unknown;
          name?: unknown;
          url?: unknown;
          description?: unknown;
          author?: { name?: unknown; url?: unknown };
          publisher?: { name?: unknown; url?: unknown };
          sameAs?: unknown;
        };
        if (
          identity["@context"] !== "https://schema.org"
          || identity["@type"] !== "WebSite"
          || identity.name !== "SentryDigest"
          || identity.url !== SITE_METADATA_CONTRACT.publicSiteUrl
          || identity.description !== SITE_METADATA_CONTRACT.description
          || identity.author?.name !== SITE_METADATA_CONTRACT.authorName
          || identity.author?.url !== SITE_METADATA_CONTRACT.authorUrl
          || identity.publisher?.name !== "Rico Manifesto"
          || identity.publisher?.url !== SITE_METADATA_CONTRACT.authorUrl
          || identity.sameAs !== SITE_METADATA_CONTRACT.githubUrl
        ) {
          fail(failures, "index.html JSON-LD must match the public SentryDigest identity contract");
        }
      } catch (error) {
        fail(failures, `index.html JSON-LD is not valid JSON: ${error instanceof Error ? error.message : String(error)}`);
      }
    }

    const attribution = $(`footer a[href="${SITE_METADATA_CONTRACT.authorUrl}"]`).filter(
      (_, element) => $(element).text().trim() === SITE_METADATA_CONTRACT.authorName,
    );
    if (attribution.length !== 1) {
      fail(failures, "index.html footer must link Michael Rico to the canonical portfolio");
    }

    const newsletterLink = $(`footer a[data-newsletter-link][href="${NEWSLETTER_URL}"]`).filter(
      (_, element) => $(element).text().trim() === "Security & GRC Notes",
    );
    if (newsletterLink.length !== 1) {
      fail(failures, `index.html footer must link Security & GRC Notes to ${NEWSLETTER_URL}`);
    }

    const markdownTwinLink = $('head link[rel="alternate"][type="text/markdown"]');
    if (
      markdownTwinLink.length !== 1
      || markdownTwinLink.attr("href") !== "/index.md"
      || markdownTwinLink.attr("title") !== "Markdown Twin"
    ) {
      fail(failures, 'index.html head must include <link rel="alternate" type="text/markdown" href="/index.md" title="Markdown Twin">');
    }

    const llmsTxtLink = $('head link[rel="alternate"][type="text/plain"]');
    if (
      llmsTxtLink.length !== 1
      || llmsTxtLink.attr("href") !== "/llms.txt"
      || llmsTxtLink.attr("title") !== "LLM Context Index"
    ) {
      fail(failures, 'index.html head must include <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM Context Index">');
    }

    const signalsLink = $('head link[rel="alternate"][type="application/json"]');
    if (
      signalsLink.length !== 1
      || signalsLink.attr("href") !== EXPLOITATION_SIGNALS_CONTRACT.alternateHref
      || signalsLink.attr("title") !== EXPLOITATION_SIGNALS_CONTRACT.alternateTitle
    ) {
      fail(
        failures,
        `index.html head must include <link rel="alternate" type="application/json" href="${EXPLOITATION_SIGNALS_CONTRACT.alternateHref}" title="${EXPLOITATION_SIGNALS_CONTRACT.alternateTitle}">`,
      );
    }
  }

  if (sitemapXml) {
    const $xml = cheerio.load(sitemapXml, { xmlMode: true });
    const locations = $xml("urlset > url > loc")
      .map((_, element) => $xml(element).text().trim())
      .get();
    const archiveIndexUrl = `${SITE_METADATA_CONTRACT.publicSiteUrl}archive/`;
    const archivePattern = new RegExp(
      `^${SITE_METADATA_CONTRACT.publicSiteUrl.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}archive/\\d{4}-\\d{2}-\\d{2}/$`,
    );
    const datedLocations = locations.slice(2);
    const expectedOrder = [
      SITE_METADATA_CONTRACT.publicSiteUrl,
      archiveIndexUrl,
      ...datedLocations.slice().sort(),
    ];
    if (
      locations.length < 2
      || locations[0] !== SITE_METADATA_CONTRACT.publicSiteUrl
      || locations[1] !== archiveIndexUrl
      || datedLocations.some((location) => !archivePattern.test(location))
      || new Set(locations).size !== locations.length
      || locations.some((location, index) => location !== expectedOrder[index])
    ) {
      fail(failures, "sitemap.xml must contain the canonical project URL, the archive index URL, and unique dated archive URLs");
    }
  }
}

const VALIDATION_CACHE_VERSION = 1;
const VALIDATION_CACHE_FILENAME = "validate-artifacts-v1.json";
const MAX_VALIDATION_CACHE_ENTRIES = 512;
const TOOL_ROOT = path.resolve(__dirname, "..");
const VALIDATOR_DIGEST_FILES = [
  "scripts/validate-artifacts.js",
  "scripts/render-news-html.js",
  "scripts/feed-content-policy.js",
  "scripts/generated-artifact-contracts.js",
  "scripts/reporting-identity.js",
  "scripts/insight-sync-context.js",
  "scripts/public-site.js",
  "scripts/current-insight-findings.js",
  "publication/site.json",
  "publication/kit/config.js",
] as const;

function resolveCacheDir(): string {
  const configured = process.env.SENTRYDIGEST_CACHE_DIR?.trim();
  if (configured) {
    return path.resolve(configured);
  }
  return path.join(TOOL_ROOT, ".cache");
}

function computeValidatorDigest(): string {
  const hash = crypto.createHash("sha256");
  hash.update(`v${VALIDATION_CACHE_VERSION}\0${SITE_METADATA_CONTRACT.publicSiteUrl}\0`);
  for (const relativePath of VALIDATOR_DIGEST_FILES) {
    hash.update(relativePath);
    hash.update("\0");
    try {
      hash.update(fs.readFileSync(path.join(TOOL_ROOT, relativePath)));
    } catch {
      hash.update("<missing>");
    }
    hash.update("\0");
  }
  return hash.digest("hex");
}

function loadValidationCache(cachePath: string): Set<string> {
  const entries = new Set<string>();
  try {
    if (!fs.existsSync(cachePath)) {
      return entries;
    }
    const parsed = JSON.parse(fs.readFileSync(cachePath, "utf8")) as unknown;
    if (
      !isPlainObject(parsed)
      || parsed.version !== VALIDATION_CACHE_VERSION
      || !Array.isArray(parsed.keys)
    ) {
      return entries;
    }
    for (const key of parsed.keys) {
      if (typeof key === "string") {
        entries.add(key);
      }
    }
  } catch {
    // Degrade silently to full validation when cache is unreadable or corrupt.
  }
  return entries;
}

function saveValidationCache(cachePath: string, entries: Set<string>): void {
  try {
    while (entries.size > MAX_VALIDATION_CACHE_ENTRIES) {
      const oldestKey = entries.values().next().value;
      if (oldestKey === undefined) break;
      entries.delete(oldestKey);
    }
    const payload = {
      version: VALIDATION_CACHE_VERSION,
      keys: Array.from(entries),
    };
    writeFileAtomicSync(cachePath, `${JSON.stringify(payload)}\n`);
  } catch {
    // Degrade silently when the cache path cannot be written.
  }
}

function validateDigestArchives(
  repoRoot: string,
  sitemapXml: string | null,
  failures: string[],
  options: {
    readonly currentInsightContext?: unknown;
    readonly currentIssueDate?: string | null;
  } = {},
): string[] {
  const currentInsightContext = options.currentInsightContext || null;
  const currentIssueDate = options.currentIssueDate || null;
  const archiveRoot = path.join(repoRoot, "archive");
  if (!fs.existsSync(archiveRoot)) {
    return [];
  }
  const entries = fs.readdirSync(archiveRoot, { withFileTypes: true });
  const issueDates: string[] = [];
  for (const entry of entries) {
    if (entry.isFile() && entry.name === "index.html") {
      continue;
    }
    if (!entry.isDirectory() || !/^\d{4}-\d{2}-\d{2}$/.test(entry.name)) {
      fail(failures, `archive contains unexpected entry ${entry.name}`);
      continue;
    }
    issueDates.push(entry.name);
  }
  issueDates.sort();

  if (issueDates.length > 0) {
    const cachePath = path.join(resolveCacheDir(), VALIDATION_CACHE_FILENAME);
    const cacheEntries = loadValidationCache(cachePath);
    const validatorDigest = computeValidatorDigest();
    let cacheDirty = false;

    for (let issueIndex = 0; issueIndex < issueDates.length; issueIndex += 1) {
      const issueDate = issueDates[issueIndex];
      const issueRoot = path.join(archiveRoot, issueDate);
      const manifestPath = path.join(issueRoot, "index.json");
      const issueHtmlPath = path.join(issueRoot, "index.html");
      const manifestBytes = fs.existsSync(manifestPath) ? fs.readFileSync(manifestPath) : null;
      const issueHtmlBytes = fs.existsSync(issueHtmlPath) ? fs.readFileSync(issueHtmlPath) : null;
      const isCurrentIssue = issueDate === currentIssueDate;

      let cacheKey: string | null = null;
      if (manifestBytes !== null && issueHtmlBytes !== null) {
        const prevDate = issueIndex > 0 ? issueDates[issueIndex - 1] : null;
        const nextDate = issueIndex + 1 < issueDates.length ? issueDates[issueIndex + 1] : null;
        const hash = crypto.createHash("sha256");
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

      const issueFailures: string[] = [];
      let manifest: unknown = null;
      if (manifestBytes === null) {
        fail(
          issueFailures,
          `archive/${issueDate}/index.json is missing at ${path.relative(repoRoot, manifestPath)}`,
        );
      } else {
        try {
          manifest = JSON.parse(manifestBytes.toString("utf8"));
        } catch (error) {
          fail(
            issueFailures,
            `archive/${issueDate}/index.json is not valid JSON: ${error instanceof Error ? error.message : String(error)}`,
          );
        }
      }

      let issueHtml: string | null = null;
      if (issueHtmlBytes === null) {
        fail(
          issueFailures,
          `archive/${issueDate}/index.html is missing at ${path.relative(repoRoot, issueHtmlPath)}`,
        );
      } else {
        issueHtml = issueHtmlBytes.toString("utf8");
      }

      if (!isPlainObject(manifest) || !issueHtml) {
        failures.push(...issueFailures);
        continue;
      }

      const schemaVersion = manifest.schema_version;
      const expectedKeys = schemaVersion === 1
        ? ["articles", "generated_at", "issue_date", "schema_version"]
        : ["articles", "generated_at", "insight_context", "issue_date", "schema_version"];
      if (
        (schemaVersion !== 1 && schemaVersion !== 2)
        || JSON.stringify(Object.keys(manifest).sort()) !== JSON.stringify(expectedKeys)
        || manifest.issue_date !== issueDate
        || !Predicate.isString(manifest.generated_at)
        || !isValidDate(manifest.generated_at)
        || !Array.isArray(manifest.articles)
      ) {
        fail(issueFailures, `archive/${issueDate}/index.json must satisfy a supported dated archive schema`);
        failures.push(...issueFailures);
        continue;
      }
      if (!manifest.generated_at.startsWith(`${issueDate}T`)) {
        fail(issueFailures, `archive/${issueDate}/index.json generated_at must use its UTC issue date`);
      }
      const $ = cheerio.load(issueHtml);
      validateHtmlPromotionExclusions($, `archive/${issueDate}/index.html`, issueFailures);
      validateArticleHrefSafety($, `archive/${issueDate}/index.html`, issueFailures);
      const expectedCanonical = `${SITE_METADATA_CONTRACT.publicSiteUrl}archive/${issueDate}/`;
      if ($('link[rel="canonical"]').attr("href") !== expectedCanonical) {
        fail(issueFailures, `archive/${issueDate}/index.html must publish its dated canonical URL`);
      }
      if (issueHtml.includes("fetch(") || $("main article h2 a").length !== manifest.articles.length) {
        fail(issueFailures, `archive/${issueDate}/index.html must remain meaningful without JavaScript`);
      }
      if (schemaVersion === 1 && isCurrentIssue) {
        fail(issueFailures, `archive/${issueDate}/index.json must stamp current SentryInsight context using schema version 2`);
      }
      if (schemaVersion === 2) {
        try {
          const archiveContext = assertInsightSyncContext(manifest.insight_context);
          const expectedContextLine = renderInsightContext(archiveContext);
          const hasContextLine = issueHtml.includes('class="insight-context"');
          if (archiveContext.mode === "current" ? hasContextLine : !issueHtml.includes(expectedContextLine)) {
            fail(issueFailures, `archive/${issueDate}/index.html must render its stamped SentryInsight context honestly`);
          }
          if (
            isCurrentIssue
            && JSON.stringify(archiveContext) !== JSON.stringify(currentInsightContext)
          ) {
            fail(issueFailures, `archive/${issueDate}/index.json context must match sentryinsight-context.json`);
          }
        } catch (error) {
          fail(issueFailures, `archive/${issueDate}/index.json insight context is invalid: ${error instanceof Error ? error.message : String(error)}`);
        }
      }
      if ($("article.reporting-item").length !== manifest.articles.length) {
        fail(issueFailures, `archive/${issueDate}/index.html article count must match index.json`);
      }
      const seenIds = new Set<string>();
      manifest.articles.forEach((article: unknown, index: number) => {
        const label = `archive/${issueDate} article ${index + 1}`;
        const record = (article ?? {}) as Record<string, unknown>;
        if (isVirtualEventPromotion(record)) {
          fail(issueFailures, `${label} must exclude virtual event promotions as whole records`);
        }
        try {
          const normalizedLink = normalizeArticleUrl(record.link);
          const expectedId = articleFragment(normalizedLink);
          if (record.id !== expectedId || seenIds.has(expectedId)) {
            fail(issueFailures, `${label} must use a unique URL-derived reporting ID`);
          }
          seenIds.add(expectedId);
          const card = $(`article#${expectedId}`);
          if (card.length !== 1) {
            fail(issueFailures, `${label} is missing its rendered stable fragment`);
            return;
          }
          const sourceLink = card.find("h2 a").first();
          if (
            normalizeArticleUrl(sourceLink.attr("href")) !== normalizedLink
            || sourceLink.attr("rel") !== "noopener noreferrer"
          ) {
            fail(issueFailures, `${label} rendered source link must match its safe original URL`);
          }
        } catch (error) {
          fail(issueFailures, `${label} is invalid: ${error instanceof Error ? error.message : String(error)}`);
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
  const archiveIndex = readText(
    "archive/index.html",
    path.join(archiveRoot, "index.html"),
    repoRoot,
    failures,
  );
  if (archiveIndex) {
    const $ = cheerio.load(archiveIndex);
    if (
      $('link[rel="canonical"]').attr("href") !== `${SITE_METADATA_CONTRACT.publicSiteUrl}archive/`
      || archiveIndex.includes("fetch(")
    ) {
      fail(failures, "archive/index.html must be a canonical no-JavaScript issue index");
    }
    const actualDates = $("main ol a[href]")
      .map((_, element) => $(element).attr("href") || "")
      .get()
      .map((href) => /^\.\/(\d{4}-\d{2}-\d{2})\/$/.exec(href)?.[1])
      .filter((date): date is string => Boolean(date));
    if (JSON.stringify(actualDates) !== JSON.stringify(issueDates.slice().sort().reverse())) {
      fail(failures, "archive/index.html links must match retained digest issues newest first");
    }
  }
  if (sitemapXml) {
    const expected = [
      `${SITE_METADATA_CONTRACT.publicSiteUrl}archive/`,
      ...issueDates
        .sort()
        .map((date) => `${SITE_METADATA_CONTRACT.publicSiteUrl}archive/${date}/`),
    ];
    const $xml = cheerio.load(sitemapXml, { xmlMode: true });
    const actual = $xml("urlset > url > loc")
      .map((_, element) => $xml(element).text().trim())
      .get()
      .slice(1);
    if (JSON.stringify(actual) !== JSON.stringify(expected)) {
      fail(failures, "sitemap.xml archive URLs must match the archive index and retained digest archive directories");
    }
  }
  return issueDates.sort();
}

function validateInsightContextContract(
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
    if (!expectedHref || link.attr("href") !== expectedHref) {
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

function validateRollingPermalinks(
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

export interface ValidateArtifactsResult {
  readonly valid: boolean;
  readonly failures: string[];
  readonly itemCount: number;
  readonly enabledSourceCount: number;
}

function validateMarkdownTwin(
  indexMd: string | null,
  newsData: ReadonlyArray<unknown> | null,
  feedInfoRecord: Record<string, unknown> | null,
  failures: string[],
): void {
  if (indexMd === null) {
    return;
  }
  if (!indexMd.trim()) {
    fail(failures, "index.md must not be empty");
    return;
  }
  if (indexMd.includes(String.fromCharCode(0x2014))) {
    fail(failures, "index.md must not contain em-dash characters");
  }
  if (isVirtualEventPromotion({ title: indexMd, summary: indexMd, link: "" })) {
    fail(failures, "index.md must exclude virtual event promotions");
  }
  if (!/^# SentryDigest\b/m.test(indexMd)) {
    fail(failures, "index.md must open with a SentryDigest heading");
  }
  if (!indexMd.includes("## Source Health Summary")) {
    fail(failures, "index.md must include a Source Health Summary section");
  }
  if (!indexMd.includes("## Cross-Report Context")) {
    fail(failures, "index.md must include a Cross-Report Context section");
  }
  if (!indexMd.includes("## Briefing Items")) {
    fail(failures, "index.md must include a Briefing Items section");
  }
  if (feedInfoRecord && Predicate.isString(feedInfoRecord.lastUpdated)) {
    const expectedUpdated = new Date(feedInfoRecord.lastUpdated);
    if (Number.isFinite(expectedUpdated.getTime())) {
      const iso = expectedUpdated.toISOString();
      if (!indexMd.includes(iso)) {
        fail(failures, `index.md must include lastUpdated timestamp ${iso}`);
      }
      const issueDate = iso.slice(0, 10);
      if (!indexMd.includes(issueDate)) {
        fail(failures, `index.md must include issue date ${issueDate}`);
      }
    }
  }
  if (Array.isArray(newsData)) {
    newsData.forEach((article, index) => {
      if (!isPlainObject(article) || !Predicate.isString(article.link)) {
        return;
      }
      try {
        const canonical = normalizeReportingUrl(article.link);
        const fragment = reportingFragment(canonical);
        if (!indexMd.includes(canonical)) {
          fail(failures, `index.md is missing canonical link for item ${index + 1} (${canonical})`);
        }
        if (!indexMd.includes(fragment)) {
          fail(failures, `index.md is missing reporting fragment ${fragment} for item ${index + 1}`);
        }
      } catch {
        // Invalid URLs are already reported by news-data validation.
      }
    });
  }
}

function validateLlmsTxt(llmsTxt: string | null, failures: string[]): void {
  if (llmsTxt === null) {
    return;
  }
  if (!llmsTxt.trim()) {
    fail(failures, "llms.txt must not be empty");
    return;
  }
  if (llmsTxt.includes(String.fromCharCode(0x2014))) {
    fail(failures, "llms.txt must not contain em-dash characters");
  }
  if (isVirtualEventPromotion({ title: llmsTxt, summary: llmsTxt, link: "" })) {
    fail(failures, "llms.txt must exclude virtual event promotions");
  }
  if (!/^# SentryDigest\b/m.test(llmsTxt)) {
    fail(failures, "llms.txt must open with a SentryDigest heading");
  }
  const siteOrigin = SITE_METADATA_CONTRACT.publicSiteUrl;
  const requiredLinks = [
    `${siteOrigin}index.md`,
    `${siteOrigin}digest-bundle.json`,
    `${siteOrigin}connections-30d.json`,
    `${siteOrigin}cve-signals.json`,
    `${siteOrigin}cve-discovery-leads.json`,
    `${siteOrigin}news-data.json`,
    `${siteOrigin}feed.xml`,
    `${siteOrigin}feed-info.json`,
    `${siteOrigin}sentryinsight-context.json`,
    `${siteOrigin}grcinsight-context.json`,
    `${siteOrigin}contracts/reporting-identity-v1.json`,
    `${siteOrigin}contracts/portfolio-primitives-v1.json`,
    `${siteOrigin}contracts/digest-bundle-v1.json`,
    `${siteOrigin}contracts/reporting-connections-v1.json`,
    `${siteOrigin}contracts/exploitation-signals-v1.json`,
    `${PORTFOLIO_URL}llms.txt`,
    `${INSIGHT_REPORT_URL}llms.txt`,
    `${GRC_REPORT_URL}llms.txt`,
    `${SENTRYSEARCH_URL}llms.txt`,
    NEWSLETTER_URL,
  ];
  for (const requiredUrl of requiredLinks) {
    if (!llmsTxt.includes(requiredUrl)) {
      fail(failures, `llms.txt must link to ${requiredUrl}`);
    }
  }
}

const SOCIAL_PREVIEW_RELATIVE_PATH = "assets/social-preview.png";
const SOCIAL_PREVIEW_WIDTH = 1280;
const SOCIAL_PREVIEW_HEIGHT = 640;
const SOCIAL_PREVIEW_MIN_BYTES = 20_000;
const SOCIAL_PREVIEW_MAX_BYTES = 900_000;
const PNG_SIGNATURE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

const PNG_CRC_TABLE: Uint32Array = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i += 1) {
    let c = i;
    for (let bit = 0; bit < 8; bit += 1) {
      c = (c & 1) !== 0 ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function computePngCrc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i += 1) {
    crc = PNG_CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function paethPredictor(a: number, b: number, c: number): number {
  const p = a + b - c;
  const pa = Math.abs(p - a);
  const pb = Math.abs(p - b);
  const pc = Math.abs(p - c);
  if (pa <= pb && pa <= pc) return a;
  if (pb <= pc) return b;
  return c;
}

export function validateSocialPreviewImage(
  filePath: string,
  failures: string[] = [],
): string[] {
  if (!fs.existsSync(filePath)) {
    fail(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} is missing`);
    return failures;
  }

  const bytes = fs.readFileSync(filePath);
  if (bytes.length < SOCIAL_PREVIEW_MIN_BYTES || bytes.length > SOCIAL_PREVIEW_MAX_BYTES) {
    fail(
      failures,
      `${SOCIAL_PREVIEW_RELATIVE_PATH} byte size ${bytes.length} must be between ${SOCIAL_PREVIEW_MIN_BYTES} and ${SOCIAL_PREVIEW_MAX_BYTES}`,
    );
  }

  if (bytes.length < 8 || !bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
    fail(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} must have a valid PNG signature`);
    return failures;
  }

  let offset = 8;
  let chunkIndex = 0;
  let ihdr: {
    readonly width: number;
    readonly height: number;
    readonly bitDepth: number;
    readonly colorType: number;
    readonly compression: number;
    readonly filterMethod: number;
    readonly interlace: number;
  } | null = null;
  const idatChunks: Buffer[] = [];
  let seenIend = false;

  while (offset < bytes.length) {
    if (offset + 12 > bytes.length) {
      fail(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} has a truncated PNG chunk`);
      return failures;
    }

    const chunkLength = bytes.readUInt32BE(offset);
    if (chunkLength > 0x7fffffff || offset + 12 + chunkLength > bytes.length) {
      fail(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} has an invalid or truncated PNG chunk`);
      return failures;
    }

    const chunkType = bytes.toString("ascii", offset + 4, offset + 8);
    const chunkData = bytes.subarray(offset + 8, offset + 8 + chunkLength);
    const expectedCrc = bytes.readUInt32BE(offset + 8 + chunkLength);
    const actualCrc = computePngCrc32(bytes.subarray(offset + 4, offset + 8 + chunkLength));
    if (actualCrc !== expectedCrc) {
      fail(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} chunk ${chunkType} has an invalid CRC`);
      return failures;
    }

    if (chunkIndex === 0) {
      if (chunkType !== "IHDR" || chunkLength !== 13) {
        fail(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} must begin with a 13-byte IHDR chunk`);
        return failures;
      }
      ihdr = {
        width: chunkData.readUInt32BE(0),
        height: chunkData.readUInt32BE(4),
        bitDepth: chunkData[8],
        colorType: chunkData[9],
        compression: chunkData[10],
        filterMethod: chunkData[11],
        interlace: chunkData[12],
      };
    } else if (chunkType === "IDAT") {
      idatChunks.push(chunkData);
    } else if (chunkType === "IEND") {
      if (chunkLength !== 0) {
        fail(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} IEND chunk must be empty`);
        return failures;
      }
      offset += 12 + chunkLength;
      seenIend = true;
      break;
    }

    offset += 12 + chunkLength;
    chunkIndex += 1;
  }

  if (!seenIend) {
    fail(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} is missing an IEND chunk`);
    return failures;
  }
  if (offset !== bytes.length) {
    fail(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} has trailing bytes after IEND`);
    return failures;
  }
  if (!ihdr) {
    fail(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} is missing an IHDR chunk`);
    return failures;
  }

  let headerValid = true;
  if (ihdr.width !== SOCIAL_PREVIEW_WIDTH || ihdr.height !== SOCIAL_PREVIEW_HEIGHT) {
    fail(
      failures,
      `${SOCIAL_PREVIEW_RELATIVE_PATH} dimensions must be ${SOCIAL_PREVIEW_WIDTH}x${SOCIAL_PREVIEW_HEIGHT}, found ${ihdr.width}x${ihdr.height}`,
    );
    headerValid = false;
  }
  if (ihdr.bitDepth !== 8) {
    fail(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} must use 8-bit depth, found ${ihdr.bitDepth}`);
    headerValid = false;
  }
  if (ihdr.colorType !== 2 && ihdr.colorType !== 6) {
    fail(
      failures,
      `${SOCIAL_PREVIEW_RELATIVE_PATH} must use 8-bit RGB or RGBA color type, found ${ihdr.colorType}`,
    );
    headerValid = false;
  }
  if (ihdr.compression !== 0 || ihdr.filterMethod !== 0) {
    fail(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} must use standard PNG compression and filter methods`);
    headerValid = false;
  }
  if (ihdr.interlace !== 0) {
    fail(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} must be non-interlaced`);
    headerValid = false;
  }
  if (!headerValid) {
    return failures;
  }

  if (idatChunks.length === 0) {
    fail(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} is missing IDAT image data`);
    return failures;
  }

  let raw: Buffer;
  try {
    raw = zlib.inflateSync(Buffer.concat(idatChunks));
  } catch (error) {
    fail(
      failures,
      `${SOCIAL_PREVIEW_RELATIVE_PATH} IDAT decompression failed: ${error instanceof Error ? error.message : String(error)}`,
    );
    return failures;
  }

  const bpp = ihdr.colorType === 6 ? 4 : 3;
  const stride = ihdr.width * bpp;
  const expectedRawLength = ihdr.height * (1 + stride);
  if (raw.length !== expectedRawLength) {
    fail(
      failures,
      `${SOCIAL_PREVIEW_RELATIVE_PATH} decoded image length ${raw.length} does not match expected ${expectedRawLength}`,
    );
    return failures;
  }

  const pixels = new Uint8Array(ihdr.height * stride);
  for (let y = 0; y < ihdr.height; y += 1) {
    const filter = raw[y * (1 + stride)];
    const srcOffset = y * (1 + stride) + 1;
    const dstOffset = y * stride;
    const prevOffset = (y - 1) * stride;

    if (filter === 0) {
      pixels.set(raw.subarray(srcOffset, srcOffset + stride), dstOffset);
    } else if (filter === 1) {
      for (let i = 0; i < stride; i += 1) {
        const left = i >= bpp ? pixels[dstOffset + i - bpp] : 0;
        pixels[dstOffset + i] = (raw[srcOffset + i] + left) & 0xff;
      }
    } else if (filter === 2) {
      for (let i = 0; i < stride; i += 1) {
        const up = y > 0 ? pixels[prevOffset + i] : 0;
        pixels[dstOffset + i] = (raw[srcOffset + i] + up) & 0xff;
      }
    } else if (filter === 3) {
      for (let i = 0; i < stride; i += 1) {
        const left = i >= bpp ? pixels[dstOffset + i - bpp] : 0;
        const up = y > 0 ? pixels[prevOffset + i] : 0;
        pixels[dstOffset + i] = (raw[srcOffset + i] + ((left + up) >> 1)) & 0xff;
      }
    } else if (filter === 4) {
      for (let i = 0; i < stride; i += 1) {
        const left = i >= bpp ? pixels[dstOffset + i - bpp] : 0;
        const up = y > 0 ? pixels[prevOffset + i] : 0;
        const upLeft = y > 0 && i >= bpp ? pixels[prevOffset + i - bpp] : 0;
        pixels[dstOffset + i] = (raw[srcOffset + i] + paethPredictor(left, up, upLeft)) & 0xff;
      }
    } else {
      fail(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} uses unsupported PNG scanline filter ${filter}`);
      return failures;
    }
  }

  const getPixel = (x: number, y: number): readonly [number, number, number] => {
    const idx = y * stride + x * bpp;
    return [pixels[idx], pixels[idx + 1], pixels[idx + 2]];
  };

  const averageRegionRgb = (
    x0: number,
    x1: number,
    y0: number,
    y1: number,
  ): readonly [number, number, number] => {
    let sumR = 0;
    let sumG = 0;
    let sumB = 0;
    let count = 0;
    for (let y = y0; y <= y1; y += 1) {
      for (let x = x0; x <= x1; x += 1) {
        const idx = y * stride + x * bpp;
        sumR += pixels[idx];
        sumG += pixels[idx + 1];
        sumB += pixels[idx + 2];
        count += 1;
      }
    }
    return [sumR / count, sumG / count, sumB / count];
  };

  const [bgR, bgG, bgB] = getPixel(64, 40);
  if (!(bgR > 235 && bgG > 235 && bgB > 238)) {
    fail(
      failures,
      `${SOCIAL_PREVIEW_RELATIVE_PATH} left background at (64, 40) must be light (got rgb(${bgR}, ${bgG}, ${bgB}))`,
    );
  }

  const [upR, upG, upB] = averageRegionRgb(900, 1120, 88, 112);
  if (!(upR > 215 && upR >= upB)) {
    fail(
      failures,
      `${SOCIAL_PREVIEW_RELATIVE_PATH} upper plate region (900..1120, 88..112) must be warm morning cream/peach (got avg rgb(${Math.round(upR)}, ${Math.round(upG)}, ${Math.round(upB)}))`,
    );
  }

  const [loR, loG, loB] = averageRegionRgb(900, 1120, 540, 560);
  if (!(loB > loR + 20 && loR < 110)) {
    fail(
      failures,
      `${SOCIAL_PREVIEW_RELATIVE_PATH} lower plate region (900..1120, 540..560) must be cool slate-blue (got avg rgb(${Math.round(loR)}, ${Math.round(loG)}, ${Math.round(loB)}))`,
    );
  }

  return failures;
}

function validateRenderedPriorCoverage(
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

function validateRenderedExploitationSignals(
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

function validateRenderedDiscoveryLeads(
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

export function validateArtifacts(
  repoRoot: string = path.join(__dirname, ".."),
): ValidateArtifactsResult {
  const artifacts = {
    config: path.join(repoRoot, "config/news-sources.json"),
    newsData: path.join(repoRoot, "news-data.json"),
    digestBundle: path.join(repoRoot, "digest-bundle.json"),
    connections30d: path.join(repoRoot, "connections-30d.json"),
    cveSignals: path.join(repoRoot, "cve-signals.json"),
    cveDiscoveryLeads: path.join(repoRoot, "cve-discovery-leads.json"),
    feedInfo: path.join(repoRoot, "feed-info.json"),
    feedXml: path.join(repoRoot, "feed.xml"),
    indexHtml: path.join(repoRoot, "index.html"),
    indexMd: path.join(repoRoot, "index.md"),
    llmsTxt: path.join(repoRoot, "llms.txt"),
    insightFindings: path.join(repoRoot, "sentryinsight-findings.json"),
    insightContext: path.join(repoRoot, "sentryinsight-context.json"),
    grcFindings: path.join(repoRoot, "grcinsight-findings.json"),
    grcContext: path.join(repoRoot, "grcinsight-context.json"),
    sitemapXml: path.join(repoRoot, "sitemap.xml"),
  };
  const failures: string[] = [];
  const config = readJson("config/news-sources.json", artifacts.config, repoRoot, failures);
  const newsData = readJson("news-data.json", artifacts.newsData, repoRoot, failures);
  const digestBundle = readJson("digest-bundle.json", artifacts.digestBundle, repoRoot, failures);
  const connections30d = readJson("connections-30d.json", artifacts.connections30d, repoRoot, failures);
  const cveSignals = readJson("cve-signals.json", artifacts.cveSignals, repoRoot, failures);
  const cveDiscoveryLeads = readJson(
    "cve-discovery-leads.json",
    artifacts.cveDiscoveryLeads,
    repoRoot,
    failures,
  );
  const feedInfo = readJson("feed-info.json", artifacts.feedInfo, repoRoot, failures);
  const feedXml = readText("feed.xml", artifacts.feedXml, repoRoot, failures);
  const indexHtml = readText("index.html", artifacts.indexHtml, repoRoot, failures);
  const indexMd = readText("index.md", artifacts.indexMd, repoRoot, failures);
  const llmsTxt = readText("llms.txt", artifacts.llmsTxt, repoRoot, failures);
  const insightFindings = readJson(
    "sentryinsight-findings.json",
    artifacts.insightFindings,
    repoRoot,
    failures,
  );
  const insightContext = readJson(
    "sentryinsight-context.json",
    artifacts.insightContext,
    repoRoot,
    failures,
  );
  const grcContext = readJson(
    "grcinsight-context.json",
    artifacts.grcContext,
    repoRoot,
    failures,
  );
  const grcFindings = fs.existsSync(artifacts.grcFindings)
    ? readJson(
        "grcinsight-findings.json",
        artifacts.grcFindings,
        repoRoot,
        failures,
      )
    : null;
  const sitemapXml = readText("sitemap.xml", artifacts.sitemapXml, repoRoot, failures);
  if (feedXml) {
    validateRssPromotionExclusions(feedXml, failures);
  }

  let currentInsightCves: Set<string> | null = null;
  let currentGrcFragments: Set<string> | null = null;
  let validatedGrcContext: GrcSyncContext | null = null;
  let validatedGrcFindings: CurrentGrcFindings | null = null;
  const feedInfoRecord = isPlainObject(feedInfo) ? feedInfo : null;
  const configRecord = isPlainObject(config) ? config : null;
  const configSettings = configRecord && isPlainObject(configRecord.settings) ? configRecord.settings : null;
  const artifactGeneratedAt = (feedInfoRecord?.lastUpdated || configSettings?.lastUpdated || new Date(0)) as
    | string
    | Date
    | number;

  if (insightFindings) {
    try {
      const manifest: CurrentInsightFindings = assertCurrentInsightFindings(insightFindings);
      currentInsightCves = getCurrentInsightCves(manifest, artifactGeneratedAt);
    } catch (error) {
      fail(failures, `sentryinsight-findings.json is invalid: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  if (grcContext) {
    try {
      validatedGrcContext = assertGrcSyncContext(grcContext);
    } catch (error) {
      fail(failures, `grcinsight-context.json is invalid: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  if (grcFindings) {
    try {
      validatedGrcFindings = assertCurrentGrcFindings(grcFindings);
    } catch (error) {
      fail(failures, `grcinsight-findings.json is invalid: ${error instanceof Error ? error.message : String(error)}`);
    }
  } else if (validatedGrcContext && validatedGrcContext.mode !== "unavailable") {
    fail(failures, "grcinsight-findings.json is missing at grcinsight-findings.json");
  }

  if (validatedGrcContext && validatedGrcContext.mode !== "unavailable" && validatedGrcFindings) {
    if (
      validatedGrcContext.report_date !== validatedGrcFindings.report_date
      || validatedGrcContext.manifest_generated_at !== validatedGrcFindings.generated_at
      || validatedGrcContext.report_url !== validatedGrcFindings.report_url
    ) {
      fail(failures, "grcinsight-context.json provenance must match the retained findings snapshot");
    }
  }

  if (
    validatedGrcFindings
    && (!validatedGrcContext
      || (validatedGrcContext.mode !== "unavailable" && validatedGrcContext.mode !== "stale"))
  ) {
    currentGrcFragments = getCurrentGrcFragments(validatedGrcFindings, artifactGeneratedAt);
  }

  validateReaderExperience(
    indexHtml,
    Array.isArray(newsData) ? newsData : [],
    failures,
    {
      currentInsightCves,
      insightContext: insightContext as InsightSyncContext | null,
      currentGrcFragments,
      grcSyncContext: validatedGrcContext,
    },
  );
  validateInsightContextContract(indexHtml, insightContext, insightFindings, failures);
  validateSiteMetadata(indexHtml, sitemapXml, failures);

  const currentIssueDate =
    feedInfoRecord && isValidDate(feedInfoRecord.lastUpdated)
      ? new Date(feedInfoRecord.lastUpdated as string | number | Date).toISOString().slice(0, 10)
      : null;
  const issueDates = validateDigestArchives(repoRoot, sitemapXml, failures, {
    currentInsightContext: insightContext,
    currentIssueDate,
  });

  let enabledSources: EnabledRssSource[] = [];
  let maxNewsItems = DEFAULT_MAX_NEWS_ITEMS;

  if (config) {
    const sourceConfig = validateSourceConfig(config, failures);
    enabledSources = sourceConfig.enabledRssSources;
    maxNewsItems = sourceConfig.maxNewsItems;
  }

  if (newsData) {
    failures.push(...collectNewsDataFailures(newsData, enabledSources, maxNewsItems));
  }

  if (feedInfoRecord && Array.isArray(newsData)) {
    if (feedInfoRecord.title !== FEED_INFO_CONTRACT.title) {
      fail(failures, "feed-info.json title must match the feed info contract");
    }

    if (feedInfoRecord.url !== FEED_INFO_CONTRACT.publicFeedUrl) {
      fail(failures, "feed-info.json url must match the public SentryDigest feed URL");
    }

    if (feedInfoRecord.itemCount !== newsData.length) {
      fail(failures, `feed-info.json itemCount ${String(feedInfoRecord.itemCount)} does not match news-data.json length ${newsData.length}`);
    }

    if (!Array.isArray(feedInfoRecord.sources)) {
      fail(failures, "feed-info.json sources must be an array");
    } else {
      const expectedSources = Array.from(
        new Set(
          newsData
            .map((article) => (isPlainObject(article) && Predicate.isString(article.source) ? article.source : null))
            .filter((source): source is string => Boolean(source)),
        ),
      ).sort();
      const actualSources = [...feedInfoRecord.sources].sort();
      if (JSON.stringify(actualSources) !== JSON.stringify(expectedSources)) {
        fail(failures, "feed-info.json sources must match sources represented in news-data.json");
      }
    }

    const expectedSourceHealth = describeSourceHealth(
      collectSourceHealth(newsData as Array<{ source?: unknown; date?: unknown }>, enabledSources),
      isValidDate(feedInfoRecord.lastUpdated)
        ? (feedInfoRecord.lastUpdated as string | number | Date)
        : new Date(0),
    );
    if (!Array.isArray(feedInfoRecord.sourceHealth)) {
      fail(failures, "feed-info.json sourceHealth must be an array");
    } else if (JSON.stringify(feedInfoRecord.sourceHealth) !== JSON.stringify(expectedSourceHealth)) {
      fail(failures, "feed-info.json sourceHealth must match configured source contribution history");
    }

    if (!feedInfoRecord.lastUpdated || !isValidDate(feedInfoRecord.lastUpdated)) {
      fail(failures, "feed-info.json lastUpdated must be a valid date");
    } else if (indexHtml) {
      validateFeedMetadataContract(feedInfoRecord, indexHtml, failures);
    }
  }

  if (feedXml && Array.isArray(newsData)) {
    if (!feedXml.includes("<rss") || !feedXml.includes("<channel>")) {
      fail(failures, "feed.xml must contain an RSS channel");
    } else {
      const channelIdentity = getRssChannelIdentity(feedXml);
      validateRssChannelContract(channelIdentity, failures);
      if (feedInfoRecord) {
        validateFeedIdentityCrossArtifactContract(feedInfoRecord, channelIdentity, failures);
      }
    }

    const feedItemCount = countMatches(feedXml, /<item>/g);
    if (feedItemCount !== newsData.length) {
      fail(failures, `feed.xml has ${feedItemCount} items, expected ${newsData.length}`);
    }

    const feedItems = extractFeedItemMetadata(feedXml);
    assertLinksMatchNewsData("feed.xml", feedItems.map((item) => item.link), newsData, failures);
    assertFeedItemMetadataMatchesNewsData(feedItems, newsData, failures);
  }

  if (indexHtml && Array.isArray(newsData)) {
    if (!indexHtml.includes("SentryDigest")) {
      fail(failures, "index.html must identify SentryDigest");
    }
    if (!indexHtml.includes('href="./feed.xml"')) {
      fail(failures, "index.html must link to feed.xml");
    }
    validateDashboardRssLinkContract(indexHtml, failures);
    validateIssueTrailContract(indexHtml, failures, issueDates, feedInfoRecord?.lastUpdated);
    validateFilterInsightsContract(indexHtml, failures);
    validateDigestLegendContract(indexHtml, newsData, failures);
    validateOperatorLaneContract(indexHtml, newsData, failures, currentInsightCves, currentGrcFragments);
    validateSourceCoverageContract(indexHtml, newsData, enabledSources, failures);

    const $ = cheerio.load(indexHtml);
    const articleCount = $("article.news-item").length;
    if (newsData.length > 0 && articleCount !== newsData.length) {
      fail(failures, `index.html renders ${articleCount} article cards, expected ${newsData.length}`);
    }
    validateRollingPermalinks(indexHtml, newsData, failures);

    const articleHrefs = extractArticleHrefs($);
    validateArticleHrefSafety($, "index.html", failures);

    const normalizedArticleHrefs = articleHrefs.map(normalizeGeneratedArticleLink);
    const normalizedNewsData = newsData.map((article) => {
      if (!isPlainObject(article) || !Predicate.isString(article.link)) {
        return article;
      }

      return {
        ...article,
        link: normalizeGeneratedArticleLink(article.link),
      };
    });

    assertLinksMatchNewsData("index.html article", normalizedArticleHrefs, normalizedNewsData, failures, "href");
  }

  if (digestBundle !== null) {
    failures.push(
      ...validateDigestBundle(digestBundle, {
        newsData: Array.isArray(newsData) ? newsData : null,
        config,
        feedInfo: feedInfoRecord,
        siteOrigin: SITE_METADATA_CONTRACT.publicSiteUrl,
      }),
    );
  }
  if (connections30d !== null) {
    const connectionFailures = validateReportingConnections(connections30d, {
      newsData: Array.isArray(newsData) ? newsData : null,
      feedInfo: feedInfoRecord,
      repoRoot,
      siteOrigin: SITE_METADATA_CONTRACT.publicSiteUrl,
    });
    failures.push(...connectionFailures);
    if (connectionFailures.length === 0) {
      validateRenderedPriorCoverage(
        indexHtml,
        indexMd,
        connections30d as Connections30dV1,
        failures,
      );
    }
  }
  let validatedSignalsSnapshot: ExploitationSignalsV1 | null = null;
  if (cveSignals !== null) {
    const signalFailures = validateExploitationSignals(cveSignals, {
      newsData: Array.isArray(newsData) ? newsData : null,
      digestBundle: isPlainObject(digestBundle) ? digestBundle : null,
      feedInfo: feedInfoRecord,
      siteOrigin: SITE_METADATA_CONTRACT.publicSiteUrl,
    });
    failures.push(...signalFailures);
    if (signalFailures.length === 0) {
      validatedSignalsSnapshot = cveSignals as ExploitationSignalsV1;
      validateRenderedExploitationSignals(
        indexHtml,
        indexMd,
        validatedSignalsSnapshot,
        failures,
      );
    }
  }
  if (cveDiscoveryLeads !== null) {
    const leadFailures = validateCveDiscoveryLeads(cveDiscoveryLeads, {
      newsData: Array.isArray(newsData) ? newsData : null,
      digestBundle: isPlainObject(digestBundle) ? digestBundle : null,
      cveSignals: validatedSignalsSnapshot,
      config: isPlainObject(config) ? (config as DiscoveryLeadSourceConfig) : null,
      feedInfo: feedInfoRecord,
    });
    failures.push(...leadFailures);
    if (leadFailures.length === 0 && validatedSignalsSnapshot) {
      validateRenderedDiscoveryLeads(
        indexHtml,
        indexMd,
        validatedSignalsSnapshot,
        cveDiscoveryLeads as CveDiscoveryLeadsV1,
        failures,
      );
    }
  }
  validateMarkdownTwin(indexMd, Array.isArray(newsData) ? newsData : null, feedInfoRecord, failures);
  validateLlmsTxt(llmsTxt, failures);
  const assetsRoot = path.join(repoRoot, "assets");
  const siteWebmanifest = path.join(repoRoot, "site.webmanifest");
  const isDefaultRepoRoot = path.resolve(repoRoot) === path.resolve(__dirname, "..");
  if (isDefaultRepoRoot || fs.existsSync(assetsRoot) || fs.existsSync(siteWebmanifest)) {
    validateSocialPreviewImage(path.join(repoRoot, SOCIAL_PREVIEW_RELATIVE_PATH), failures);
  }

  const itemCount = Array.isArray(newsData) ? newsData.length : 0;

  return {
    valid: failures.length === 0,
    failures,
    itemCount,
    enabledSourceCount: enabledSources.length,
  };
}

function runCli(): void {
  const result = validateArtifacts();

  if (!result.valid) {
    console.error("Artifact validation failed:");
    result.failures.forEach((failure) => console.error(`- ${failure}`));
    process.exit(1);
  }

  console.log(`Artifact validation passed for ${result.itemCount} news items across ${result.enabledSourceCount} enabled sources.`);
}

if (require.main === module) {
  runCli();
}
