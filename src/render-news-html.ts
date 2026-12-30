import {
  DASHBOARD_RSS_LINK_CONTRACT,
  EXPLOITATION_SIGNALS_CONTRACT,
  FEED_INFO_CONTRACT,
  formatSourceShortcutStatus,
  HANDOFF_DESTINATION_CONTRACT,
  ISSUE_TRAIL_CONTRACT,
  NEWSLETTER_URL,
  PRIOR_COVERAGE_CONTRACT,
  SITE_METADATA_CONTRACT,
  SOURCE_COVERAGE_CONTRACT,
} from "./generated-artifact-contracts";
import {
  getActiveExploitationSignals,
  type ExploitationSignalRecord,
  type ExploitationSignalsV1,
} from "./exploitation-signals";
import { formatEpssLabel } from "./exploitation-signal-model";
import type {
  CveDiscoveryLeadRecord,
  CveDiscoveryLeadsV1,
  DiscoveryLeadKind,
} from "./cve-discovery-leads";
import { formatConnectionBasisSummary, type ReportingConnection } from "./reporting-connections";
import {
  collectSourceHealth,
  describeSourceHealth,
  type SourceHealthEntry,
} from "./source-health";
import { articleFragment } from "./reporting-identity";
import { INSIGHT_REPORT_URL, insightEditionHref, type InsightEditions } from "./current-insight-findings";
import { getCurrentGrcFragments, type CurrentGrcFindings } from "./current-grc-findings";
import { assertNoVirtualEventPromotions } from "./feed-content-policy";
import { currentInsightEditions, type InsightSyncContext } from "./insight-sync-context";
import type { GrcSyncContext } from "./grc-sync-context";
import {
  type RenderableArticle,
  safeArticleLink,
  deriveArticleFacets,
  GRC_HANDOFF_CUE,
  toFragmentSet,
  isGrcCitedArticle,
  deriveHandoffCues,
  getHandoffDestination,
  describeHandoffDestination,
  getArticleTime,
  deriveAgeBucket,
  collectFacetFilterOptions,
  collectSourceSignalLegend,
  collectHandoffCueLegend,
  collectOperatorLanes,
} from "./article-facets";
import { renderReaderScript, renderThemeScript } from "./render-reader-script";

export {
  type RenderableArticle,
  type ArticleFacets,
  type AgeBucket,
  type FacetFilterOptions,
  type SourceCoverageItem,
  type OperatorLane,
  safeArticleLink,
  deriveArticleFacets,
  isGrcCitedArticle,
  deriveHandoffCues,
  extractArticleCves,
  getHandoffDestination,
  describeHandoffDestination,
  deriveAgeBucket,
  collectFacetFilterOptions,
  collectSourceCoverage,
  collectOperatorLanes,
} from "./article-facets";

export interface ArchiveIssueSummary {
  readonly issue_date: string;
  readonly article_count: number;
  readonly sources?: ReadonlyArray<string>;
  readonly cves?: ReadonlyArray<string>;
  readonly headlines?: ReadonlyArray<string>;
}

export type DigestView =
  | { readonly kind: "current" }
  | { readonly kind: "issue"; readonly issueDate: string; readonly insightEditions?: InsightEditions }
  | { readonly kind: "archive"; readonly issues: ReadonlyArray<ArchiveIssueSummary> };

export interface GenerateHtmlOptions {
  readonly view?: DigestView;
  readonly generatedAt?: Date | string | number;
  readonly sourceNames?: ReadonlyArray<string>;
  readonly sourceHealth?: ReadonlyArray<SourceHealthEntry>;
  readonly currentInsightCves?: Iterable<string> | null;
  readonly currentGrcFragments?: Iterable<string> | null;
  readonly currentGrcFindings?: CurrentGrcFindings | null;
  readonly retainedIssueDates?: ReadonlyArray<string>;
  readonly insightContext?: InsightSyncContext | null;
  readonly grcSyncContext?: GrcSyncContext | null;
  readonly priorConnectionsByFragment?: ReadonlyMap<string, ReadonlyArray<ReportingConnection>> | null;
  readonly exploitationSignals?: ExploitationSignalsV1 | null;
  readonly cveDiscoveryLeads?: CveDiscoveryLeadsV1 | null;
}

export function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function escapeAttribute(value: unknown): string {
  return escapeHtml(value).replace(/`/g, "&#96;");
}

function renderSelectOptions(values: ReadonlyArray<string>): string {
  return values
    .map((value) => `<option value="${escapeAttribute(value)}">${escapeHtml(value)}</option>`)
    .join("");
}

function renderSourceCoverage(
  newsItems: ReadonlyArray<RenderableArticle>,
  sourceHealth: ReadonlyArray<SourceHealthEntry> = [],
  digestLegend = "",
  generatedAt: Date | string | number = new Date(),
): string {
  const describedSourceHealth = describeSourceHealth(sourceHealth, generatedAt);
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
  const quietSummary = quietSourceCount > 0
    ? ` · ${quietSourceCount} quiet${staleSourceCount > 0 ? ` (${staleSourceCount} stale)` : ""}`
    : "";
  const sourceCountItems = activeSources
    .map(({ name: source, itemCount: count }) => {
      const articleLabel = count === 1 ? "article" : "articles";
      const sourceLabel = `Filter to ${source} source, ${count} ${articleLabel}`;
      return `<button class="source-count" type="button" ${SOURCE_COVERAGE_CONTRACT.buttonDataAttribute}="${escapeAttribute(source)}" aria-label="${escapeAttribute(sourceLabel)}" aria-pressed="false">${escapeHtml(source)} <strong>${count}</strong></button>`;
    })
    .join("");
  const quietSourceItems = quietSources
    .map(({ name, lastContributedAt, status, quietForDays }) => {
      const safeName = escapeHtml(name);
      const safeNameAttr = escapeAttribute(name);
      const safeLastContributedAt = lastContributedAt ? escapeAttribute(lastContributedAt) : "";
      const contributionLabel = status === "stale"
        ? `no items in ${quietForDays} days; feed may have moved · last contribution <time datetime="${safeLastContributedAt}">${escapeHtml(formatArticleDate(lastContributedAt!))}</time>`
        : lastContributedAt
          ? `quiet since <time datetime="${safeLastContributedAt}">${escapeHtml(formatArticleDate(lastContributedAt))}</time>`
          : "quiet · no contribution recorded; feed status unknown";
      const safeQuietForDays = quietForDays === null ? "" : String(quietForDays);
      return `<span class="${SOURCE_COVERAGE_CONTRACT.healthNoteSelector.slice(1)}" ${SOURCE_COVERAGE_CONTRACT.quietSourceAttribute}="${safeNameAttr}" ${SOURCE_COVERAGE_CONTRACT.quietSourceLastContributedAttribute}="${safeLastContributedAt}" ${SOURCE_COVERAGE_CONTRACT.healthStatusAttribute}="${status}" ${SOURCE_COVERAGE_CONTRACT.quietSourceDaysAttribute}="${safeQuietForDays}">${safeName} ${contributionLabel}</span>`;
    })
    .join("");

  const defaultStatus = formatSourceShortcutStatus(SOURCE_COVERAGE_CONTRACT.statusAllSourcesText, newsItems.length);

  return `<section class="${SOURCE_COVERAGE_CONTRACT.sectionClass}" aria-label="RSS source coverage">
      <details class="source-coverage-details">
        <summary class="source-coverage-summary">Source coverage <span>${activeSourceCount} ${activeFeedLabel}${quietSummary} · ${newsItems.length} ${newsItems.length === 1 ? "article" : "articles"}</span></summary>
        <div class="source-coverage-body">
          <div class="source-counts">${sourceCountItems}</div>
          <div class="source-health-summary" ${SOURCE_COVERAGE_CONTRACT.activeSourcesAttribute}="${activeSourceCount}" ${SOURCE_COVERAGE_CONTRACT.quietSourcesAttribute}="${quietSourceCount}">
            <span><strong>${activeSourceCount}</strong> ${activeFeedLabel}</span>
            <span><strong>${quietSourceCount}</strong> ${quietFeedLabel}</span>
          </div>
          <div class="source-quiet-feeds" aria-label="Quiet RSS sources">${quietSourceItems}</div>
          <div class="source-filter-status" data-source-filter-status role="status" aria-live="polite" aria-atomic="true">${defaultStatus}</div>
          <div class="source-coverage-actions">
            <a class="feed-link" href="${DASHBOARD_RSS_LINK_CONTRACT.feedHref}" aria-label="Open RSS feed with ${feedArticleLabel}">RSS feed <span class="feed-link-count">${feedItemLabel}</span></a>
            <a class="newsletter-link" href="${NEWSLETTER_URL}" target="_blank" rel="noopener noreferrer" aria-label="Subscribe to Security &amp; GRC Notes email briefings">Security &amp; GRC Notes</a>
          </div>
          ${digestLegend}
        </div>
      </details>
    </section>`;
}

function renderSourceSignalLegend(newsItems: ReadonlyArray<RenderableArticle>): string {
  const signalItems = collectSourceSignalLegend(newsItems);
  if (signalItems.length === 0) {
    return "";
  }

  const signalChips = signalItems
    .map(({ label, detail }) => `<span class="source-signal-chip"><span class="source-signal-name">${escapeHtml(label)}</span><span class="source-signal-detail">${escapeHtml(detail)}</span></span>`)
    .join("");

  return `<div class="digest-legend-group source-signal-legend" aria-label="Source signal legend">
      <div class="digest-legend-heading">Source signals</div>
      <div class="source-signal-items">${signalChips}</div>
    </div>`;
}

function renderHandoffCueLegend(): string {
  const cueItems = collectHandoffCueLegend();
  if (cueItems.length === 0) {
    return "";
  }

  const cueChips = cueItems
    .map(({ label, detail }) => `<a class="handoff-cue-legend-chip" href="${escapeAttribute(HANDOFF_DESTINATION_CONTRACT.destinations[label])}" target="_blank" rel="noopener noreferrer" aria-label="Open ${escapeAttribute(label.split(":")[0])} general report"><span class="handoff-cue-name">${escapeHtml(label)}</span><span class="handoff-destination-label"> · general report</span><span class="handoff-cue-detail">${escapeHtml(detail)}</span></a>`)
    .join("");

  return `<div class="digest-legend-group handoff-cue-legend" aria-label="Handoff cue legend">
      <div class="digest-legend-heading">Handoff cues</div>
      <div class="handoff-cue-legend-items">${cueChips}</div>
    </div>`;
}

function renderDigestLegend(newsItems: ReadonlyArray<RenderableArticle>): string {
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

// Only these retained issue links have a verified anchor in the same day's report.
const DATED_INSIGHT_ANCHORS: ReadonlyMap<string, readonly string[]> = new Map([
  ["2026-08-13", ["cve-2026-59310", "cve-2026-71362"]],
  ["2026-08-14", ["cve-2026-59310"]],
  ["2026-08-15", ["cve-2026-59310"]],
  ["2026-08-17", ["cve-2026-19478", "cve-2026-54121", "cve-2026-58231", "cve-2026-59310", "cve-2026-65400", "cve-2026-69414"]],
  ["2026-08-18", ["cve-2026-19478", "cve-2026-54121"]],
  ["2026-08-19", ["cve-2026-19478", "cve-2026-65400"]],
  ["2026-09-04", ["cve-2026-32475", "cve-2026-85046"]],
  ["2026-09-06", ["cve-2026-19490", "cve-2026-81578", "cve-2026-85046"]],
  ["2026-09-07", ["cve-2026-19490", "cve-2026-59346", "cve-2026-81578"]],
  ["2026-09-08", ["cve-2026-75650"]],
  ["2026-09-09", ["cve-2026-69414", "cve-2026-86218", "cve-2026-87491"]],
  ["2026-09-10", ["cve-2026-20079"]],
  ["2026-09-11", ["cve-2026-20079"]],
  ["2026-09-12", ["cve-2026-20079", "cve-2026-42016"]],
  ["2026-09-13", ["cve-2026-20079", "cve-2026-42016", "cve-2026-51990"]],
  ["2026-09-14", ["cve-2026-42016", "cve-2026-51990"]],
  ["2026-09-15", ["cve-2026-76461"]],
  ["2026-09-16", ["cve-2026-5430", "cve-2026-76461"]],
  ["2026-09-17", ["cve-2026-76460", "cve-2026-89026"]],
  ["2026-09-18", ["cve-2026-76460"]],
  ["2026-09-19", ["cve-2025-39682", "cve-2026-58138", "cve-2026-76460"]],
  ["2026-09-20", ["cve-2025-39682", "cve-2026-58138", "cve-2026-76460"]],
  ["2026-09-21", ["cve-2025-39682", "cve-2026-58138"]],
  ["2026-09-22", ["cve-2026-7273", "cve-2026-86296", "cve-2026-90898", "cve-2026-93616", "cve-2026-93952"]],
  ["2026-09-23", ["cve-2026-67279", "cve-2026-85046", "cve-2026-85102", "cve-2026-94127"]],
  ["2026-09-25", ["cve-2026-48842", "cve-2026-5430"]],
  ["2026-09-26", ["cve-2026-35273", "cve-2026-48842", "cve-2026-5430", "cve-2026-65660"]],
  ["2026-09-27", ["cve-2026-35273", "cve-2026-65660"]],
  ["2026-09-28", ["cve-2026-35273", "cve-2026-88771"]],
  ["2026-09-29", ["cve-2026-88772"]],
  ["2026-09-30", ["cve-2026-76504", "cve-2026-86950", "cve-2026-88772"]],
  ["2026-10-01", ["cve-2026-76504", "cve-2026-86950"]],
  ["2026-10-02", ["cve-2026-104286"]],
  ["2026-10-03", ["cve-2026-104286"]],
  ["2026-10-04", ["cve-2026-104286"]],
  ["2026-10-05", ["cve-2026-61500", "cve-2026-88779"]],
  ["2026-10-06", ["cve-2026-61500", "cve-2026-88779"]],
  ["2026-11-05", ["cve-2024-27834"]],
  ["2026-11-06", ["cve-2026-123158"]],
  ["2026-11-07", ["cve-2026-123158"]],
  ["2026-11-08", ["cve-2026-123158"]],
  ["2026-11-09", ["cve-2026-123158", "cve-2026-19868"]],
  ["2026-11-10", ["cve-2026-123158", "cve-2026-123218", "cve-2026-125350"]],
  ["2026-11-11", ["cve-2026-108186", "cve-2026-20320"]],
  ["2026-11-18", ["cve-2026-115731"]],
  ["2026-11-19", ["cve-2026-129448"]],
  ["2026-11-20", ["cve-2026-115560", "cve-2026-123890", "cve-2026-76466"]],
  ["2026-11-21", ["cve-2026-123890", "cve-2026-76466"]],
  ["2026-11-23", ["cve-2026-131914", "cve-2026-134624"]],
  ["2026-11-24", ["cve-2026-123903", "cve-2026-134624"]],
  ["2026-11-25", ["cve-2026-132165"]],
  ["2026-11-26", ["cve-2026-132165", "cve-2026-136716"]],
  ["2026-11-27", ["cve-2026-99362"]],
  ["2026-11-28", ["cve-2026-99362"]],
  ["2026-11-29", ["cve-2026-99362"]],
  ["2026-11-30", ["cve-2026-125812", "cve-2026-136716"]],
  ["2026-12-01", ["cve-2026-125812", "cve-2026-61500"]],
  ["2026-12-05", ["cve-2026-58072", "cve-2026-80325"]],
  ["2026-12-06", ["cve-2026-58072", "cve-2026-80325"]],
  ["2026-12-07", ["cve-2026-58072"]],
  ["2026-12-08", ["cve-2026-58072"]],
  ["2026-12-09", ["cve-2026-142748", "cve-2026-145693"]],
  ["2026-12-10", ["cve-2026-131530", "cve-2026-145705"]],
  ["2026-12-11", ["cve-2026-0342", "cve-2026-105519", "cve-2026-140097", "cve-2026-142748", "cve-2026-145705", "cve-2026-147577"]],
  ["2026-12-12", ["cve-2026-105519", "cve-2026-140097", "cve-2026-142748", "cve-2026-145705", "cve-2026-147577"]],
  ["2026-12-13", ["cve-2026-105519", "cve-2026-140097", "cve-2026-142748", "cve-2026-145705"]],
  ["2026-12-14", ["cve-2026-140097", "cve-2026-142748", "cve-2026-145705"]],
  ["2026-12-15", ["cve-2026-142748"]],
  ["2026-12-16", ["cve-2026-123903", "cve-2026-127507", "cve-2026-131524"]],
  ["2026-12-17", ["cve-2026-123793", "cve-2026-146833", "cve-2026-147536", "cve-2026-147761"]],
]);

// These issue/CVE pairs share a source with a finding in the specified earlier report.
const PRIOR_INSIGHT_REPORTS: ReadonlyMap<string, string> = new Map([
  ["2026-08-14#cve-2026-71362", "2026-08-13"],
  ["2026-08-18#cve-2026-58231", "2026-08-17"],
  ["2026-09-08#cve-2026-59346", "2026-09-07"],
  ["2026-09-09#cve-2026-75650", "2026-09-08"],
  ["2026-09-10#cve-2026-86218", "2026-09-09"],
  ["2026-09-23#cve-2026-86296", "2026-09-22"],
  ["2026-09-23#cve-2026-90898", "2026-09-22"],
  ["2026-09-23#cve-2026-93952", "2026-09-22"],
  ["2026-09-24#cve-2026-67279", "2026-09-23"],
  ["2026-11-06#cve-2024-27834", "2026-11-05"],
  ["2026-11-12#cve-2026-108186", "2026-11-11"],
  ["2026-11-19#cve-2026-115731", "2026-11-18"],
  ["2026-11-24#cve-2026-131914", "2026-11-23"],
  ["2026-12-18#cve-2026-123793", "2026-12-17"],
  ["2026-12-18#cve-2026-146833", "2026-12-17"],
  ["2026-12-18#cve-2026-147536", "2026-12-17"],
  ["2026-12-18#cve-2026-147761", "2026-12-17"],
]);

function handoffHref(
  destination: string | undefined,
  issueDate?: string,
  editions?: InsightEditions,
): string | undefined {
  if (!issueDate || !destination?.startsWith(`${INSIGHT_REPORT_URL}#`)) return insightEditionHref(destination, editions);
  const anchor = destination.slice(INSIGHT_REPORT_URL.length + 1);
  const reportDate = DATED_INSIGHT_ANCHORS.get(issueDate)?.includes(anchor)
    ? issueDate
    : PRIOR_INSIGHT_REPORTS.get(`${issueDate}#${anchor}`);
  return reportDate ? `${INSIGHT_REPORT_URL}reports/${reportDate}.html#${anchor}` : insightEditionHref(destination, editions);
}

function renderOperatorLanes(
  newsItems: ReadonlyArray<RenderableArticle>,
  currentInsightCves: Iterable<string> | null = null,
  currentGrcFragments: Iterable<string> | null = null,
  options: { readonly openByDefault?: boolean; readonly issueDate?: string; readonly editions?: InsightEditions } = {},
): string {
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
    const safeDestination = escapeAttribute(handoffHref(lane.destination, options.issueDate, options.editions));
    const itemLabel = lane.count === 1 ? "item" : "items";
    const latestStory = lane.latestLink === "#"
      ? `<span class="operator-lane-story">${safeLatestTitle}</span>`
      : `<a href="${safeLatestLink}" class="operator-lane-link" data-lane-link>${safeLatestTitle}</a>`;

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

const SUMMARY_PREVIEW_LENGTH = 160;
const SUMMARY_WORD_BOUNDARY_MIN = 120;
const SUMMARY_REMAINDER_MIN_LENGTH = 48;
const SUMMARY_REMAINDER_MIN_WORDS = 6;
const COMPLETE_SUMMARY_ENDING_PATTERN = /[.!?](?:["'’”)\]}]*)$/;

function getSummaryParts(summary: string): { preview: string; remainder: string } | null {
  if (
    summary.length <= SUMMARY_PREVIEW_LENGTH
    || !COMPLETE_SUMMARY_ENDING_PATTERN.test(summary.trim())
  ) {
    return null;
  }

  const preview = summary.slice(0, SUMMARY_PREVIEW_LENGTH);
  const lastSpace = preview.lastIndexOf(" ");
  const previewEnd = lastSpace > SUMMARY_WORD_BOUNDARY_MIN ? lastSpace : SUMMARY_PREVIEW_LENGTH;
  const previewText = preview.slice(0, previewEnd).trim();
  const remainder = summary.slice(previewText.length).trimStart();

  if (
    remainder.length < SUMMARY_REMAINDER_MIN_LENGTH
    || remainder.split(/\s+/).filter(Boolean).length < SUMMARY_REMAINDER_MIN_WORDS
    || /^(?:hacked\s*)?(?:\[(?:\.{3}|…)]|\.{3}|…)+[.!?]*$/i.test(remainder)
  ) {
    return null;
  }

  return {
    preview: previewText,
    remainder,
  };
}

export function getSummaryPreview(summary: string): string {
  const parts = getSummaryParts(summary);
  return parts ? `${parts.preview}...` : summary;
}

const articleDateFormat = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
  timeZone: "UTC",
});

export function formatArticleDate(value: Date | string | number): string {
  return `${articleDateFormat.format(new Date(value))} UTC`;
}

function renderSummary(
  summary: string | undefined,
  index: number,
  options: { readonly articleLink?: string; readonly source?: string } = {},
): string {
  if (!summary) {
    return "";
  }

  const summaryParts = getSummaryParts(summary);
  if (!summaryParts) {
    const visibleSummary = summary.length > SUMMARY_PREVIEW_LENGTH
      && !/[.!?…](?:["'’”)\]}]*)$/.test(summary.trim())
      ? `${summary.trim().replace(/[.,;:!?]+$/g, "")}…`
      : summary;
    const isTruncated = visibleSummary.trim().endsWith("…");
    const continuation = isTruncated && options.articleLink && options.articleLink !== "#"
      ? `<a class="summary-continuation" href="${escapeAttribute(options.articleLink)}" target="_blank" rel="noopener noreferrer" aria-label="Continue reading at ${escapeAttribute(options.source)}">Continues at ${escapeHtml(options.source)} <span aria-hidden="true">→</span></a>`
      : "";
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

function renderPriorCoverage(
  connections: ReadonlyArray<ReportingConnection> | undefined,
): string {
  if (!connections || connections.length === 0) {
    return "";
  }
  const items = connections
    .map((connection) => {
      const href = `./archive/${connection.target_issue_date}/${connection.target_reporting_fragment}`;
      const meta = formatConnectionBasisSummary(connection);
      return `<li class="prior-coverage-item" ${PRIOR_COVERAGE_CONTRACT.basisAttribute}="${escapeAttribute(connection.basis)}" ${PRIOR_COVERAGE_CONTRACT.daysApartAttribute}="${connection.days_apart}" ${PRIOR_COVERAGE_CONTRACT.targetIssueAttribute}="${escapeAttribute(connection.target_issue_date)}"><a class="prior-coverage-link" href="${escapeAttribute(href)}">${escapeHtml(connection.target_title)}</a><span class="prior-coverage-meta">${escapeHtml(meta)}</span></li>`;
    })
    .join("");
  return `\n            <section class="prior-coverage" aria-label="${escapeAttribute(PRIOR_COVERAGE_CONTRACT.ariaLabel)}">\n              <div class="prior-coverage-heading">${escapeHtml(PRIOR_COVERAGE_CONTRACT.headingText)}</div>\n              <ul class="prior-coverage-list">${items}</ul>\n            </section>`;
}

function formatSignalAttestedPills(signal: ExploitationSignalRecord): string[] {
  const pills: string[] = [];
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
      signal.cisa_kev.ransomware_campaign_use === "Known"
        ? "CISA KEV · Ransomware"
        : "CISA KEV",
    );
  }
  if (signal.enisa_euvd.exploited) {
    pills.push("ENISA EUVD Exploited");
  }
  const epssLabel = formatEpssLabel(signal.epss);
  if (epssLabel) {
    pills.push(epssLabel);
  }
  if (signal.enisa_euvd.cvss_base_score !== null) {
    pills.push(
      `CVSS ${signal.enisa_euvd.cvss_base_score.toFixed(1)}${signal.enisa_euvd.pre_auth_network ? " Pre-Auth" : ""}`,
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

function formatDiscoveryLeadKindLabel(kind: DiscoveryLeadKind): string {
  if (kind === "public_poc_or_repo") return "public PoC/repo";
  if (kind === "vendor_advisory_or_waf") return "vendor advisory/WAF";
  return "primary research";
}

function renderExploitationSignals(
  snapshot: ExploitationSignalsV1 | null | undefined,
  currentFragments: ReadonlySet<string>,
  discoveryLeads?: CveDiscoveryLeadsV1 | null,
): string {
  const active = getActiveExploitationSignals(snapshot);
  if (!snapshot || active.length === 0) {
    return "";
  }
  const leadsByCve = new Map<string, ReadonlyArray<CveDiscoveryLeadRecord>>();
  if (discoveryLeads && Array.isArray(discoveryLeads.cve_leads)) {
    for (const group of discoveryLeads.cve_leads) {
      if (group.leads.length > 0) {
        leadsByCve.set(group.cve_id, group.leads);
      }
    }
  }
  const items = active
    .map((signal) => {
      const tierClass = escapeAttribute(signal.tier.replace(/_/g, "-"));
      const pillsHtml = formatSignalAttestedPills(signal)
        .map((pill) => `<span class="exploitation-signal-pill">${escapeHtml(pill)}</span>`)
        .join("");
      const jumpLinks = signal.supporting_items
        .filter((item) => currentFragments.has(item.reporting_fragment))
        .map(
          (item) =>
            `<a class="exploitation-signal-jump" href="${escapeAttribute(item.reporting_fragment)}" aria-label="Jump to ${escapeAttribute(`${item.source_name}: ${item.title}`)}">${escapeHtml(item.source_name)}</a>`,
        )
        .join("");
      const jumpsHtml = jumpLinks
        ? `<div class="exploitation-signal-jumps" aria-label="Supporting briefing items"><span class="exploitation-signal-jumps-label">Sources:</span>${jumpLinks}</div>`
        : "";
      const cveLeads = leadsByCve.get(signal.cve_id) || [];
      const leadLinks = cveLeads
        .map((lead) => {
          const href = safeArticleLink(lead.url);
          if (href === "#") return "";
          const detail = `${lead.label} (${formatDiscoveryLeadKindLabel(lead.lead_kind)})`;
          return `<a href="${escapeAttribute(href)}" target="_blank" rel="noopener noreferrer" class="exploitation-signal-lead" title="${escapeAttribute(detail)}" aria-label="${escapeAttribute(detail)}">${escapeHtml(lead.domain)}</a>`;
        })
        .filter(Boolean)
        .join(" ");
      const leadsHtml = leadLinks
        ? `<div class="exploitation-signal-leads" aria-label="External discovery leads"><span class="exploitation-signal-jumps-label">Discovery leads (unverified):</span> ${leadLinks}</div>`
        : "";
      return `<li class="exploitation-signal-item" ${EXPLOITATION_SIGNALS_CONTRACT.cveAttribute}="${escapeAttribute(signal.cve_id)}" ${EXPLOITATION_SIGNALS_CONTRACT.tierAttribute}="${escapeAttribute(signal.tier)}">
          <div class="exploitation-signal-row">
            <strong class="exploitation-signal-cve">${escapeHtml(signal.cve_id)}</strong>
            <span class="exploitation-tier exploitation-tier-${tierClass}">${escapeHtml(signal.tier_label)}</span>
            <div class="exploitation-signal-pills">${pillsHtml}</div>
          </div>
          ${jumpsHtml}${leadsHtml}
        </li>`;
    })
    .join("");
  const countLabel = active.length === 1 ? "active CVE" : "active CVEs";
  return `<section class="exploitation-signals" ${EXPLOITATION_SIGNALS_CONTRACT.surfaceAttribute}="${EXPLOITATION_SIGNALS_CONTRACT.surfaceValue}" aria-label="${escapeAttribute(EXPLOITATION_SIGNALS_CONTRACT.ariaLabel)}">
      <details id="exploitationSignalsPanel" class="exploitation-signals-details" open>
        <summary class="exploitation-signals-summary"><span class="exploitation-signals-heading">${escapeHtml(EXPLOITATION_SIGNALS_CONTRACT.headingText)}</span> <span class="exploitation-signals-count"><strong>${active.length}</strong> ${countLabel}</span></summary>
        <div class="exploitation-signals-body">
          <ul class="exploitation-signals-list">${items}</ul>
          <p class="exploitation-signals-disclosure">${escapeHtml(snapshot.epistemic_disclosure)}</p>
        </div>
      </details>
    </section>`;
}

export function renderArticleCard(
  article: RenderableArticle,
  index = 0,
  generatedAt: Date | string | number = new Date(),
  options: {
    readonly currentInsightCves?: Iterable<string> | null;
    readonly currentGrcFragments?: Iterable<string> | null;
    readonly showSourceSignal?: boolean;
    readonly retained?: boolean;
    readonly priorConnections?: ReadonlyArray<ReportingConnection>;
  } = {},
): string {
  return renderArticleCardForView(article, index, generatedAt, options, undefined, {});
}

function renderArticleCardForView(
  article: RenderableArticle,
  index: number,
  generatedAt: Date | string | number,
  options: NonNullable<Parameters<typeof renderArticleCard>[3]>,
  issueDate?: string,
  editions?: InsightEditions,
): string {
  const articleLink = safeArticleLink(article.link);
  const stableFragment = articleLink === "#" ? `article-${index}` : articleFragment(articleLink);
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
  const isNew = !options.retained
    && Number.isFinite(firstSeenTime)
    && Number.isFinite(generatedAtTime)
    && ageFromGeneratedAt >= 0
    && ageFromGeneratedAt < (5 * 60 * 1000);
  const dateText = formatArticleDate(article.date as string | Date | number);
  const dateIso = new Date(article.date as string | Date | number).toISOString();
  const safeSource = escapeHtml(article.source);
  const safeSourceAttr = escapeAttribute(article.source);
  const safeHostAttr = escapeAttribute(hostname);
  const safeTitle = escapeHtml(article.title);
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
      currentGrcFragments: options.currentGrcFragments,
    });
    const grcCited = cue === GRC_HANDOFF_CUE && isGrcCitedArticle(article, options.currentGrcFragments);
    const ariaAttr = grcCited
      ? ` aria-label="${escapeAttribute(`${cue} · ${label} - open current GRCInsight report`)}"`
      : "";
    const href = handoffHref(destination, issueDate, editions);
    return `<a class="handoff-cue" href="${escapeAttribute(href)}" target="_blank" rel="noopener noreferrer" data-handoff-cue="${escapeAttribute(cue)}" data-destination-label="${escapeAttribute(label)}"${ariaAttr}>${escapeHtml(cue)} · ${escapeHtml(label)}</a>`;
  }).join("");
  const sourceSignalChip = options.showSourceSignal
    ? `\n            <span class="chip">${safeSourceSignal}</span>`
    : "";
  const newBadge = isNew ? `\n            <span class="badge-new">NEW</span>` : "";
  const priorCoverageSection = !options.retained
    ? renderPriorCoverage(options.priorConnections)
    : "";
  const facetRow = (vendorChips || tagChips) ? `\n            <div class="facet-row">${vendorChips}${tagChips}</div>` : "";
  const handoffRow = `\n            <div class="handoff-row" aria-label="Downstream handoff cues">${handoffCueChips}</div>`;
  const cardFooter = (priorCoverageSection || facetRow || handoffRow)
    ? `\n          <div class="card-footer">${priorCoverageSection}${facetRow}${handoffRow}\n          </div>`
    : "";
  const summary = renderSummary(article.summary, index, {
    articleLink,
    source: article.source,
  });
  const renderedTitle = articleLink === "#"
    ? `<span>${safeTitle}</span>`
    : `<a href="${safeLink}" target="_blank" rel="noopener noreferrer">${safeTitle}</a>`;
  const permalink = `<a class="item-permalink" href="#${stableFragment}" aria-label="Permalink to this reporting item">Permalink</a>`;

  return `
        <article class="news-item${options.retained ? " reporting-item" : ""}" id="${stableFragment}" data-source="${safeSourceAttr}" data-host="${safeHostAttr}" data-severity="${safeSeverityAttr}" data-tags="${safeTagsAttr}" data-vendors="${safeVendorsAttr}" data-source-signal="${safeSourceSignalAttr}" data-handoff-cues="${safeHandoffCuesAttr}" data-age-bucket="${safeAgeBucketAttr}" data-published-at="${dateIso}">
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

function renderEmptyState(): string {
  return `
        <div class="news-item" style="grid-column: 1 / -1; text-align: center;">
          <h2>No news items found</h2>
          <p>No news could be fetched from the configured sources. This could be due to temporary feed issues or network problems. The site will try again on the next update cycle.</p>
        </div>
      `;
}

const issueDateFormat = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

const shortDateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

function formatIssueDate(date: Date | string | number): string {
  return issueDateFormat.format(new Date(date));
}

function formatUtcTime(date: Date | string | number): string {
  const value = new Date(date);
  const hours = String(value.getUTCHours()).padStart(2, "0");
  const minutes = String(value.getUTCMinutes()).padStart(2, "0");
  const issueDay = shortDateFormat.format(value);
  return `${hours}:${minutes} UTC · ${issueDay}`;
}

function formatIssueShortDate(issueDate: string): string {
  return shortDateFormat.format(new Date(`${issueDate}T00:00:00.000Z`));
}

function renderIssueStrip(
  totalItems: number,
  sourceCount: number,
  generatedAt: Date | string | number,
  retained = false,
): string {
  const issueDate = new Date(generatedAt);
  const articleLabel = totalItems === 1 ? "article" : "articles";
  const sourceLabel = sourceCount === 1 ? "source" : "sources";

  return `<section class="issue-strip" aria-label="Digest issue metadata">
      <span class="issue-label">${retained ? "Retained issue" : "Current issue"}</span>
      <time datetime="${issueDate.toISOString()}">${formatIssueDate(issueDate)}</time>
      <span class="issue-stat"><strong>${totalItems}</strong> ${articleLabel}</span>
      <span class="issue-stat"><strong>${sourceCount}</strong> ${sourceLabel}</span>
      <a class="issue-link" href="${DASHBOARD_RSS_LINK_CONTRACT.feedHref}" aria-label="Open rolling RSS feed">Rolling RSS feed</a>
    </section>`;
}

function renderIssueTrail(
  generatedAt: Date | string | number,
  retainedIssueDates: ReadonlyArray<string> = [],
): string {
  const issueDate = new Date(generatedAt);
  const currentIssueDate = issueDate.toISOString().slice(0, 10);
  const previousIssueDate = retainedIssueDates
    .filter((value) => /^\d{4}-\d{2}-\d{2}$/.test(value) && value < currentIssueDate)
    .sort()
    .at(-1);
  const archiveLinks = previousIssueDate
    ? `
      <a class="previous-issues" href="${ISSUE_TRAIL_CONTRACT.archiveHref}" aria-label="Open previous digest issues">Previous issues</a>
      <a class="previous-issue" href="./archive/${previousIssueDate}/" aria-label="Open digest issue for ${formatIssueDate(new Date(`${previousIssueDate}T00:00:00.000Z`))}"><time datetime="${previousIssueDate}T00:00:00.000Z">${formatIssueShortDate(previousIssueDate)}</time></a>`
    : "";

  return `<nav class="${ISSUE_TRAIL_CONTRACT.navClass}" aria-label="Digest navigation">
      <span class="issue-trail-current" aria-current="page">Current digest</span>${archiveLinks}
      <a href="${ISSUE_TRAIL_CONTRACT.feedHref}" aria-label="Open generated RSS feed">RSS feed</a>
      <a href="${ISSUE_TRAIL_CONTRACT.sourceCoverageHref}">Source coverage</a>
      <span class="issue-trail-meta">Updated <time class="issue-trail-updated" datetime="${issueDate.toISOString()}">${formatUtcTime(issueDate)}</time></span>
      <span class="issue-trail-meta issue-trail-cadence" data-cadence-hours="${ISSUE_TRAIL_CONTRACT.cadenceHours}" data-cadence-state="${ISSUE_TRAIL_CONTRACT.cadenceScheduledState}" role="status" aria-live="polite" aria-atomic="true"><span data-cadence-label>${ISSUE_TRAIL_CONTRACT.cadenceText}</span></span>
    </nav>`;
}

function renderRetainedNavigation(
  issueDate: string,
  retainedIssueDates: ReadonlyArray<string> = [],
): string {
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

export function renderInsightContext(context: InsightSyncContext | null | undefined): string {
  if (!context || context.mode === "current") {
    return "";
  }
  const reference = context.manifest_generated_at || context.checked_at;
  const safeMode = escapeAttribute(context.mode);
  // Snapshot URLs record provenance; reader links follow the current public origin.
  const reportUrl = escapeAttribute(INSIGHT_REPORT_URL);
  const contextLink = `<a class="insight-context-link" href="${reportUrl}" target="_blank" rel="noopener noreferrer">SentryInsight context</a>`;
  const renderedTime = `<time datetime="${escapeAttribute(reference)}">${escapeHtml(formatArticleDate(reference))}</time>`;
  const message = context.mode === "retained"
    ? `${contextLink} retained as of ${renderedTime}.`
    : context.mode === "stale"
      ? `${contextLink} as of ${renderedTime} is stale; CVE handoffs use the first-mentioned CVE.`
      : `${contextLink} unavailable as of ${renderedTime}; CVE handoffs use the first-mentioned CVE.`;
  return `<p class="insight-context" data-context-mode="${safeMode}" role="status">${message}</p>`;
}

const MAX_VISIBLE_ARCHIVE_SOURCES = 5;
const MAX_VISIBLE_ARCHIVE_CVES = 4;

function renderArchiveIndexSection(issues: ReadonlyArray<ArchiveIssueSummary>): string {
  const retainedSources = Array.from(
    new Set(
      issues.flatMap((issue) =>
        (issue.sources || []).map((source) => source.trim()).filter(Boolean),
      ),
    ),
  ).sort();
  const totalIssues = issues.length;
  const issueWord = totalIssues === 1 ? "issue" : "issues";
  const issueItems = issues
    .slice()
    .reverse()
    .map((issue) => {
      const formattedDate = formatIssueDate(new Date(`${issue.issue_date}T00:00:00Z`));
      const sources = Array.from(
        new Set((issue.sources || []).map((source) => source.trim()).filter(Boolean)),
      ).sort();
      const cves = Array.from(
        new Set((issue.cves || []).map((cve) => cve.trim().toUpperCase()).filter(Boolean)),
      ).sort();
      const headlines = (issue.headlines || []).map((headline) => headline.trim()).filter(Boolean);
      const searchText = [issue.issue_date, formattedDate, ...sources, ...cves, ...headlines]
        .join(" ")
        .replace(/\s+/g, " ")
        .trim()
        .toLowerCase();
      const headlineHtml = headlines.length > 0
        ? `<p class="archive-issue-headline">${escapeHtml(headlines[0])}</p>`
        : "";
      const visibleSources = sources.slice(0, MAX_VISIBLE_ARCHIVE_SOURCES);
      const extraSources = sources.length - visibleSources.length;
      const sourcesHtml = sources.length > 0
        ? `<div class="archive-issue-sources"><span class="archive-meta-label">Sources:</span> ${escapeHtml(visibleSources.join(", "))}${extraSources > 0 ? ` +${extraSources} more` : ""}</div>`
        : "";
      const visibleCves = cves.slice(0, MAX_VISIBLE_ARCHIVE_CVES);
      const extraCves = cves.length - visibleCves.length;
      const cveBadges = visibleCves
        .map((cve) => `<span class="archive-cve-badge">${escapeHtml(cve)}</span>`)
        .join("");
      const cvesHtml = cves.length > 0
        ? `<div class="archive-issue-cves" aria-label="Mentioned CVEs">${cveBadges}${extraCves > 0 ? `<span class="archive-cve-more">+${extraCves} more ${extraCves === 1 ? "CVE" : "CVEs"}</span>` : ""}</div>`
        : "";
      const metaHtml = sourcesHtml || cvesHtml
        ? `<div class="archive-issue-meta">${sourcesHtml}${cvesHtml}</div>`
        : "";
      return `<li class="archive-issue-item" data-issue-date="${escapeAttribute(issue.issue_date)}" data-sources="${escapeAttribute(sources.join("|"))}" data-cves="${escapeAttribute(cves.join(","))}" data-search="${escapeAttribute(searchText)}"><div class="archive-issue-header"><a class="archive-issue-link" href="./${escapeAttribute(issue.issue_date)}/">${escapeHtml(formattedDate)}</a><span class="archive-issue-count">${issue.article_count} reporting item${issue.article_count === 1 ? "" : "s"}</span></div>${headlineHtml}${metaHtml}</li>`;
    })
    .join("");

  return `<nav class="issue-trail" aria-label="Digest navigation"><a href="../">Current digest</a></nav>
    <section class="archive-controls" aria-label="Filter retained issues">
      <div class="archive-controls-row">
        <div class="search archive-search">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><path d="M21 21l-4.35-4.35" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="10.5" cy="10.5" r="7.5" stroke="currentColor" stroke-width="2"/></svg>
          <label class="sr-only" for="archiveSearch">Search retained issues</label>
          <input id="archiveSearch" type="search" placeholder="Search issues by headline, CVE, or date" autocomplete="off" />
        </div>
        <label class="sr-only" for="archiveSourceFilter">Filter retained issues by source</label>
        <select id="archiveSourceFilter" class="select archive-source-select">
          <option value="">All sources</option>
          ${renderSelectOptions(retainedSources)}
        </select>
        <button type="button" id="archiveResetFilters" class="btn archive-reset-btn">Reset filters</button>
      </div>
      <p id="archiveFilterStatus" class="archive-filter-status" role="status" aria-live="polite" aria-atomic="true">Showing ${totalIssues} of ${totalIssues} retained ${issueWord}.</p>
    </section>
    <div id="archiveEmptyFiltered" class="empty-filtered" hidden>
      <p id="archiveEmptyFilteredMessage" class="empty-filtered-message">No retained issues match the current filters.</p>
      <button type="button" id="archiveEmptyResetFilters" class="btn empty-reset-filters">Reset filters</button>
    </div>
    <ol class="archive-issues" id="archiveIssues">${issueItems}</ol>`;
}

/**
 * Shared reader for the rolling digest, a retained issue, or the issue index.
 * options.view: { kind: 'current' } | { kind: 'issue', issueDate: string }
 *   | { kind: 'archive', issues: Array<ArchiveIssueSummary> }
 * Retained callers supply the manifest generation time; no article data is fetched.
 */
export function generateHTML(
  newsItems: ReadonlyArray<RenderableArticle>,
  options: GenerateHtmlOptions = {},
): string {
  assertNoVirtualEventPromotions(newsItems);
  const view: DigestView = options.view || { kind: "current" };
  const retained = view.kind === "issue";
  const issueDate = retained ? view.issueDate : undefined;
  const archiveIndex = view.kind === "archive";
  const rootPrefix = retained ? "../../" : archiveIndex ? "../" : "./";
  const generatedAt = options.generatedAt || (archiveIndex ? new Date(0) : new Date());
  const pageTitle = retained
    ? `SentryDigest for ${formatIssueDate(new Date(`${view.issueDate}T00:00:00Z`))}`
    : archiveIndex
      ? "Previous Issues | SentryDigest"
      : SITE_METADATA_CONTRACT.title;
  const canonical = SITE_METADATA_CONTRACT.publicSiteUrl
    + (retained ? `archive/${view.issueDate}/` : archiveIndex ? "archive/" : "");
  const description = retained
    ? `Reporting retained by SentryDigest on ${formatIssueDate(new Date(`${view.issueDate}T00:00:00Z`))}.`
    : archiveIndex
      ? "Dated SentryDigest issues retained for reader and downstream context."
      : SITE_METADATA_CONTRACT.description;
  const subtitle = retained
    ? `Digest for ${formatIssueDate(new Date(`${view.issueDate}T00:00:00Z`))}`
    : archiveIndex
      ? "SentryDigest · retained daily context"
      : `${ISSUE_TRAIL_CONTRACT.cadenceHours}-hour security feed triage · source health & report handoffs`;
  const issueList = archiveIndex
    ? renderArchiveIndexSection(view.issues)
    : "";
  const sourceNames = Array.isArray(options.sourceNames) ? options.sourceNames : [];
  const uniqueSources = Array.from(
    new Set(newsItems.map((article) => article.source || "").filter(Boolean)),
  );
  const sourceHealth = Array.isArray(options.sourceHealth)
    ? options.sourceHealth
    : collectSourceHealth(
        newsItems,
        sourceNames.length > 0 ? sourceNames : uniqueSources,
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
  const currentInsightCves = options.currentInsightCves === null
    || options.currentInsightCves === undefined
    ? null
    : new Set(options.currentInsightCves);
  const grcSyncInactive =
    options.grcSyncContext?.mode === "unavailable"
    || options.grcSyncContext?.mode === "stale";
  const currentGrcFragments: Set<string> | null = grcSyncInactive
    ? null
    : options.currentGrcFragments !== undefined
      ? toFragmentSet(options.currentGrcFragments)
      : options.currentGrcFindings
        ? getCurrentGrcFragments(options.currentGrcFindings, generatedAt)
        : null;
  const editions = retained
    ? view.insightEditions
    : currentInsightEditions(options.insightContext, currentInsightCves);
  const operatorLanes = renderOperatorLanes(
    newsItems,
    currentInsightCves,
    currentGrcFragments,
    { openByDefault: view.kind === "current", issueDate, editions },
  );
  const issueStrip = renderIssueStrip(totalItems, uniqueSources.length, generatedAt, retained);
  const issueTrail = retained
    ? renderRetainedNavigation(view.issueDate, options.retainedIssueDates)
    : renderIssueTrail(generatedAt, options.retainedIssueDates);
  const insightContext = renderInsightContext(options.insightContext);
  const structuredData = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "SentryDigest",
    url: SITE_METADATA_CONTRACT.publicSiteUrl,
    description: SITE_METADATA_CONTRACT.description,
    author: {
      "@type": "Person",
      "@id": SITE_METADATA_CONTRACT.authorId,
      name: SITE_METADATA_CONTRACT.authorName,
      url: SITE_METADATA_CONTRACT.authorUrl,
      sameAs: SITE_METADATA_CONTRACT.authorSameAs,
    },
    publisher: {
      "@type": "Organization",
      name: "Rico Manifesto",
      url: SITE_METADATA_CONTRACT.authorUrl,
    },
    sameAs: SITE_METADATA_CONTRACT.githubUrl,
  }).replace(/</g, "\\u003c");
  const sourceSignals = new Set(newsItems.map((article) => deriveArticleFacets(article).sourceSignal));
  const showSourceSignal = sourceSignals.size > 1;
  const priorConnectionsByFragment = view.kind === "current"
    ? options.priorConnectionsByFragment ?? null
    : null;
  const hasRenderedPriorCoverage = Boolean(
    priorConnectionsByFragment && priorConnectionsByFragment.size > 0,
  );
  const articleCards = newsItems.length > 0
    ? newsItems.map((article, index) => {
        const safeLink = safeArticleLink(article.link);
        const fragment = safeLink === "#" ? "" : articleFragment(safeLink);
        const priorConnections =
          priorConnectionsByFragment && fragment
            ? priorConnectionsByFragment.get(fragment)
            : undefined;
        return renderArticleCardForView(article, index, generatedAt, {
          currentInsightCves,
          currentGrcFragments,
          showSourceSignal,
          retained,
          priorConnections,
        }, issueDate, editions);
      }).join("")
    : renderEmptyState();
  const currentFragments = new Set<string>();
  for (const article of newsItems) {
    const safeLink = safeArticleLink(article.link);
    if (safeLink !== "#") {
      currentFragments.add(`#${articleFragment(safeLink)}`);
    }
  }
  const exploitationSignalsSection = view.kind === "current"
    ? renderExploitationSignals(options.exploitationSignals, currentFragments, options.cveDiscoveryLeads)
    : "";
  const exploitationSignalsCss = exploitationSignalsSection
    ? `\n    .exploitation-signals { margin-top: 12px; }\n    .exploitation-signals-summary { color: var(--fg); cursor: pointer; font-size: var(--text-small); font-weight: 700; max-width: 100%; min-height: 32px; padding: 6px 0; width: fit-content; }\n    .exploitation-signals-summary:hover { color: var(--accent); }\n    .exploitation-signals-summary:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }\n    .exploitation-signals-count { color: var(--muted); font-variant-numeric: tabular-nums; font-weight: 500; margin-left: 6px; }\n    .exploitation-signals-count strong { color: var(--accent); }\n    .exploitation-signals-body { background: var(--card); border: 1px solid var(--card-border); border-inline-start: 3px solid #b91c1c; border-radius: var(--radius-outer); margin-top: 8px; min-width: 0; overflow-wrap: anywhere; padding: 10px 12px; }\n    [data-theme="dark"] .exploitation-signals-body { border-inline-start-color: #f87171; }\n    .exploitation-signals-list { display: flex; flex-direction: column; gap: 6px; list-style: none; margin: 0; padding: 0; }\n    .exploitation-signal-item { border-top: 1px solid var(--card-border); display: flex; flex-direction: column; gap: 4px; min-width: 0; padding-top: 6px; }\n    .exploitation-signal-item:first-child { border-top: 0; padding-top: 0; }\n    .exploitation-signal-row { align-items: baseline; display: flex; flex-wrap: wrap; gap: 4px 8px; }\n    .exploitation-signal-cve { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: var(--text-small); font-variant-numeric: tabular-nums; }\n    .exploitation-tier { align-items: center; border-radius: var(--radius-inner); display: inline-flex; font-size: var(--text-small); font-weight: 700; padding: 2px 8px; }\n    .exploitation-tier-going-wild { background: #fee2e2; color: #991b1b; }\n    .exploitation-tier-confirmed-exploited { background: #fef3c7; color: #92400e; }\n    [data-theme="dark"] .exploitation-tier-going-wild { background: rgba(239,68,68,0.18); color: #fecaca; }\n    [data-theme="dark"] .exploitation-tier-confirmed-exploited { background: rgba(245,158,11,0.18); color: #fde68a; }\n    .exploitation-signal-pills { align-items: baseline; display: flex; flex-wrap: wrap; gap: 2px 8px; }\n    .exploitation-signal-pill { background: transparent; border-radius: 0; color: var(--muted); font-size: var(--text-small); font-variant-numeric: tabular-nums; padding: 0; }\n    .exploitation-signal-pill + .exploitation-signal-pill::before { color: var(--muted); content: "·"; margin-right: 8px; }\n    .exploitation-signal-jumps, .exploitation-signal-leads { align-items: baseline; display: flex; flex-wrap: wrap; gap: 4px 8px; font-size: var(--text-small); }\n    .exploitation-signal-jumps-label { color: var(--muted); font-weight: 600; }\n    .exploitation-signal-jump { color: var(--accent); font-weight: 600; text-decoration: none; }\n    .exploitation-signal-jump:hover, .exploitation-signal-jump:focus-visible { text-decoration: underline; }\n    .exploitation-signal-lead { background: transparent; border-radius: 0; color: var(--accent); font-weight: 600; padding: 0; text-decoration: none; }\n    .exploitation-signal-lead:hover, .exploitation-signal-lead:focus-visible { text-decoration: underline; }\n    .exploitation-signal-lead:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }\n    .exploitation-signals-disclosure { color: var(--muted); font-size: 0.8125rem; line-height: 1.35; margin: 6px 0 0; }`
    : "";
  const exploitationSignalsMobileCss = exploitationSignalsSection
    ? `\n      .exploitation-signals { margin-top: 2px; }\n      .exploitation-signals-summary { min-height: 28px; padding: 3px 0; }`
    : "";
  const priorCoverageCss = hasRenderedPriorCoverage
    ? `\n    .prior-coverage { border-bottom: 1px solid var(--card-border); margin-bottom: 2px; min-width: 0; padding-bottom: 8px; }\n    .prior-coverage-heading { color: var(--fg); font-size: var(--text-small); font-weight: 700; margin-bottom: 4px; }\n    .prior-coverage-list { display: flex; flex-direction: column; gap: 4px; list-style: none; margin: 0; padding: 0; }\n    .prior-coverage-item { display: flex; flex-direction: column; gap: 1px; min-width: 0; overflow-wrap: anywhere; }\n    .prior-coverage-link { color: var(--accent); font-size: var(--text-small); font-weight: 600; line-height: 1.35; overflow-wrap: anywhere; text-decoration: none; }\n    .prior-coverage-link:hover, .prior-coverage-link:focus-visible { text-decoration: underline; }\n    .prior-coverage-meta { color: var(--muted); font-size: var(--text-small); line-height: 1.35; }`
    : "";
  const archiveSearchCss = archiveIndex
    ? `\n    .archive-controls { background: var(--card); border: 1px solid var(--card-border); border-radius: var(--radius-outer); display: flex; flex-direction: column; gap: 10px; margin-top: 12px; padding: 14px; }\n    .archive-controls-row { align-items: stretch; display: flex; flex-wrap: wrap; gap: 10px; }\n    .archive-search { flex: 1 1 280px; min-width: 0; }\n    .archive-search input { min-width: 0; width: 100%; }\n    .archive-source-select { flex: 0 1 240px; max-width: 100%; min-width: 0; }\n    .archive-reset-btn { flex: 0 0 auto; }\n    .archive-filter-status { color: var(--muted); font-size: var(--text-small); font-variant-numeric: tabular-nums; margin: 0; }\n    .archive-issues { display: flex; flex-direction: column; gap: 12px; margin: 16px 0 0; }\n    .archive-issues li.archive-issue-item { background: var(--card); border: 1px solid var(--card-border); border-radius: var(--radius-outer); display: flex; flex-direction: column; gap: 6px; min-width: 0; overflow-wrap: anywhere; padding: 14px 16px; }\n    .archive-issues li.archive-issue-item[hidden] { display: none; }\n    .archive-issue-header { align-items: baseline; display: flex; flex-wrap: wrap; gap: 6px 14px; justify-content: space-between; }\n    .archive-issue-link { color: var(--accent); font-size: var(--text-title); font-weight: 700; text-decoration: none; }\n    .archive-issue-link:hover, .archive-issue-link:focus-visible { text-decoration: underline; }\n    .archive-issues .archive-issue-count { background: transparent; border-radius: 0; color: var(--muted); font-size: var(--text-small); font-variant-numeric: tabular-nums; font-weight: 500; padding: 0; white-space: nowrap; }\n    .archive-issue-headline { color: var(--fg); font-size: var(--text-small); line-height: 1.45; margin: 0; overflow-wrap: anywhere; }\n    .archive-issue-meta { display: flex; flex-direction: column; gap: 6px; margin-top: 2px; min-width: 0; }\n    .archive-issue-sources { color: var(--muted); font-size: var(--text-small); line-height: 1.4; overflow-wrap: anywhere; }\n    .archive-issues .archive-meta-label { color: var(--fg); font-weight: 600; }\n    .archive-issue-cves { align-items: baseline; display: flex; flex-wrap: wrap; gap: 2px 6px; }\n    .archive-issues .archive-cve-badge { background: transparent; border-radius: 0; color: var(--fg); font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 0.8125rem; font-variant-numeric: tabular-nums; font-weight: 600; padding: 0; }\n    .archive-issues .archive-cve-badge + .archive-cve-badge::before { color: var(--muted); content: "·"; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; margin-right: 6px; }\n    .archive-issues .archive-cve-more { color: var(--muted); font-size: 0.8125rem; font-variant-numeric: tabular-nums; padding: 0 0 0 4px; }`
    : "";
  const archiveSearchMobileCss = archiveIndex
    ? `\n      .archive-controls { padding: 12px; }\n      .archive-controls-row { flex-direction: column; }\n      .archive-search, .archive-source-select, .archive-reset-btn { flex: 1 1 auto; width: 100%; }\n      .archive-issues li.archive-issue-item { border-radius: var(--radius-outer); padding: 12px; }`
    : "";
  const rootAlternateLinks = view.kind === "current"
    ? `\n  <link rel="alternate" type="text/markdown" href="/index.md" title="Markdown Twin">\n  <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM Context Index">\n  <link rel="alternate" type="application/json" href="${EXPLOITATION_SIGNALS_CONTRACT.alternateHref}" title="${EXPLOITATION_SIGNALS_CONTRACT.alternateTitle}">`
    : "";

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
  <meta property="og:image" content="${SITE_METADATA_CONTRACT.imageUrl}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(pageTitle)}">
  <meta name="twitter:description" content="${escapeAttribute(description)}">
  <meta name="twitter:image" content="${SITE_METADATA_CONTRACT.imageUrl}">
  <script type="application/ld+json">${structuredData}</script>
  <link rel="alternate" type="application/rss+xml" title="${FEED_INFO_CONTRACT.title}" href="${DASHBOARD_RSS_LINK_CONTRACT.feedHref}" />${rootAlternateLinks}
  <link rel="icon" href="./assets/favicon.ico" sizes="48x48">
  <link rel="icon" type="image/svg+xml" href="./assets/icon.svg">
  <link rel="apple-touch-icon" href="./assets/apple-touch-icon.png">
  <link rel="manifest" href="./site.webmanifest">
  <meta name="color-scheme" content="light dark">
  <meta name="theme-color" content="#f6f5f1">
  ${renderThemeScript()}
  <style>
    :root {
      color-scheme: light;
      --bg: #f6f5f1;
      --fg: #1c1917;
      --muted: #57534e;
      --card: #fcfbf8;
      --card-border: #dddad0;
      --accent: #1e4d8c;
      --accent-contrast: #ffffff;
      --accent-soft: #e8eef6;
      --chip: #eceae2;
      --radius-outer: 8px;
      --radius-inner: 4px;
      --text-small: 0.875rem;
      --text-card: 0.9375rem;
      --text-body: 1rem;
      --text-title: 1.125rem;
    }
    [data-theme="dark"] {
      color-scheme: dark;
      --bg: #0c1220;
      --fg: #e2e8f0;
      --muted: #94a3b8;
      --card: #111827;
      --card-border: #1e293b;
      --accent: #7cb7ff;
      --accent-contrast: #0c1220;
      --accent-soft: #162542;
      --chip: #192336;
    }
    * { box-sizing: border-box; }
    body { background: var(--bg); color: var(--fg); font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; font-size: var(--text-body); line-height: 1.55; margin: 0; }
    .container { max-width: 1100px; margin: 0 auto; padding: 24px; }
    header.site-header { background: var(--bg); border-bottom: 1px solid var(--card-border); position: sticky; top: 0; z-index: 10; }
    .masthead { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 0; }
    .brand { display: flex; align-items: center; gap: 10px; }
    .brand img { width: 28px; height: 28px; border-radius: var(--radius-inner); }
    .brand .title { font-size: var(--text-title); font-weight: 700; letter-spacing: -0.01em; margin: 0; }
    .brand .subtitle { color: var(--muted); font-size: var(--text-small); }
    .controls { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
    .advanced-filters { margin-top: 12px; }
    .advanced-filters-summary, .source-coverage-summary, .operator-scan-summary { color: var(--fg); cursor: pointer; font-size: var(--text-small); font-weight: 700; min-height: 32px; padding: 6px 0; width: fit-content; }
    .advanced-filters-summary:hover, .source-coverage-summary:hover, .operator-scan-summary:hover { color: var(--accent); }
    .advanced-filters-summary:focus-visible, .source-coverage-summary:focus-visible, .operator-scan-summary:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
    .filter-row { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 8px; }
    .filter-status { align-items: center; display: flex; flex-wrap: wrap; gap: 8px; }
    .sr-only { clip: rect(0 0 0 0); border: 0; height: 1px; margin: -1px; overflow: hidden; padding: 0; position: absolute; white-space: nowrap; width: 1px; }
    .active-filters { display: flex; flex-wrap: wrap; gap: 8px; }
    .active-filters[hidden] { display: none; }
    .active-filter-chip { align-items: center; background: var(--chip); border: 1px solid var(--card-border); border-radius: var(--radius-inner); color: var(--fg); display: inline-flex; font-size: var(--text-small); gap: 4px; min-height: 32px; padding: 2px 4px 2px 10px; }
    .active-filter-clear { align-items: center; background: transparent; border: 0; border-radius: var(--radius-inner); color: var(--muted); cursor: pointer; display: inline-flex; font: inherit; justify-content: center; line-height: 1; min-height: 28px; min-width: 28px; padding: 0; position: relative; }
    .active-filter-clear::after { content: ""; inset: -4px; position: absolute; }
    .active-filter-clear:hover, .active-filter-clear:focus-visible { background: var(--card); color: var(--accent); outline: 2px solid var(--accent); outline-offset: 1px; }
    .search { display: flex; align-items: center; gap: 8px; background: var(--card); border: 1px solid var(--card-border); padding: 8px 10px; border-radius: var(--radius-inner); }
    .search:focus-within { border-color: var(--accent); outline: 2px solid var(--accent); outline-offset: 2px; }
    .search input { background: transparent; border: none; color: var(--fg); font: inherit; font-size: var(--text-small); min-width: 220px; outline: none; }
    .select { background: var(--card); border: 1px solid var(--card-border); border-radius: var(--radius-inner); color: var(--fg); font: inherit; font-size: var(--text-small); padding: 8px 10px; }
    .btn { align-items: center; background: var(--card); border: 1px solid var(--card-border); border-radius: var(--radius-inner); color: var(--fg); cursor: pointer; display: inline-flex; font: inherit; font-size: var(--text-small); justify-content: center; min-height: 38px; padding: 8px 10px; text-align: center; text-decoration: none; }
    .btn[hidden] { display: none; }
    .btn:hover { border-color: var(--accent); }
    .select:focus-visible, .btn:focus-visible { border-color: var(--accent); outline: 2px solid var(--accent); outline-offset: 2px; }
    .stats { color: var(--muted); font-size: var(--text-small); margin-top: 12px; }
    .stats, .issue-stat, .issue-trail-updated, .source-coverage-summary, .source-count, .source-health-summary, .source-filter-status, .feed-link-count, .operator-lane-count, .age-chip, .news-meta time, .filter-insight-chip { font-variant-numeric: tabular-nums; }
    .stats[hidden] { display: none; }
    .issue-dateline { background: var(--card); border: 1px solid var(--card-border); border-radius: var(--radius-outer); display: flex; flex-direction: column; gap: 6px; padding: 10px 14px; }
    .issue-strip { align-items: baseline; color: var(--muted); display: flex; flex-wrap: wrap; font-size: var(--text-small); gap: 4px 10px; }
    .issue-label { color: var(--fg); font-size: var(--text-small); font-weight: 700; }
    .issue-stat { background: transparent; border-radius: 0; color: var(--muted); font-size: var(--text-small); padding: 0; }
    .issue-stat::before { color: var(--muted); content: "·"; margin-right: 10px; }
    .issue-stat strong { color: var(--fg); font-weight: 700; }
    .issue-link { color: var(--accent); font-size: var(--text-small); font-weight: 600; margin-left: auto; text-decoration: none; }
    .issue-link:hover { text-decoration: underline; }
    .issue-trail { align-items: baseline; color: var(--muted); display: flex; flex-wrap: wrap; font-size: var(--text-small); gap: 4px 10px; margin-top: 0; }
    .issue-dateline .issue-trail { border-top: 1px solid var(--card-border); padding-top: 6px; }
    .issue-trail-current { color: var(--fg); font-weight: 600; }
    .issue-trail a { color: var(--accent); font-weight: 600; text-decoration: none; }
    .issue-trail a:hover { text-decoration: underline; }
    .issue-trail a::before, .issue-trail-meta::before { color: var(--muted); content: "›"; font-weight: 400; margin-right: 10px; }
    .issue-trail > :first-child::before { content: none; margin-right: 0; }
    .issue-trail-meta { color: var(--muted); font-weight: 500; }
    .issue-trail-cadence[data-cadence-state="overdue"] { color: var(--fg); font-weight: 650; }
    .anchor-target { display: block; scroll-margin-top: 96px; }
    .filter-insights { align-items: baseline; background: var(--card); border: 1px solid var(--card-border); border-radius: var(--radius-outer); display: flex; flex-wrap: wrap; gap: 4px 8px; margin-top: 12px; padding: 10px 12px; }
    .filter-insights[hidden] { display: none; }
    .filter-insights-label { color: var(--muted); font-size: var(--text-small); font-weight: 700; margin-right: 4px; }
    .filter-insight-chip { background: transparent; border-radius: 0; color: var(--fg); font-size: var(--text-small); padding: 0; }
    .filter-insight-chip + .filter-insight-chip::before { color: var(--muted); content: "·"; margin-right: 8px; }
    .source-coverage { margin-top: 12px; }
    .source-coverage-summary span { color: var(--muted); font-weight: 500; margin-left: 6px; }
    .source-coverage-body { align-items: center; background: var(--card); border: 1px solid var(--card-border); border-radius: var(--radius-outer); display: flex; flex-wrap: wrap; gap: 10px 12px; margin-top: 8px; padding: 12px; }
    .source-counts { display: flex; flex: 1 1 260px; flex-wrap: wrap; gap: 8px; }
    .source-coverage-actions { align-items: center; display: flex; flex: 1 1 240px; flex-wrap: wrap; gap: 8px 14px; justify-content: flex-end; min-width: 0; }
    .source-count { background: transparent; border: 1px solid var(--card-border); border-radius: var(--radius-inner); color: var(--fg); cursor: pointer; font: inherit; font-size: var(--text-small); font-variant-numeric: tabular-nums; padding: 4px 10px; }
    .source-count:hover { border-color: var(--accent); color: var(--accent); }
    .source-count[aria-pressed="true"] { background: var(--accent); border-color: var(--accent); color: var(--accent-contrast); }
    .source-count[aria-pressed="true"] strong { color: var(--accent-contrast); }
    .source-count:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
    .source-count strong { color: var(--accent); margin-left: 4px; }
    .source-health-summary { align-items: baseline; color: var(--muted); display: flex; flex: 0 1 auto; flex-wrap: wrap; font-size: var(--text-small); gap: 4px 8px; }
    .source-health-summary span { background: transparent; border-radius: 0; padding: 0; }
    .source-health-summary span + span::before { color: var(--muted); content: "·"; margin-right: 8px; }
    .source-health-summary strong { color: var(--fg); }
    .source-quiet-feeds { color: var(--muted); display: flex; flex: 1 1 100%; flex-wrap: wrap; font-size: var(--text-small); gap: 6px 12px; }
    .source-health-note { display: inline-flex; gap: 4px; }
    .source-health-note[data-health-status="stale"] { color: var(--fg); font-weight: 650; }
    .insight-context { color: var(--muted); font-size: var(--text-small); margin: 12px 0 0; }
    .insight-context-link { color: var(--accent); font-weight: 650; }
    .source-filter-status { color: var(--muted); flex: 0 1 auto; font-size: var(--text-small); font-weight: 700; }
    .source-coverage a { color: var(--accent); font-size: var(--text-small); font-weight: 600; text-decoration: none; }
    .source-coverage a:hover { text-decoration: underline; }
    .source-coverage a:focus-visible, footer a:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
    .feed-link { align-items: baseline; display: inline-flex; gap: 6px; }
    .newsletter-link { align-items: center; display: inline-flex; min-height: 32px; }
    .feed-link-count { background: transparent; border-radius: 0; color: var(--muted); font-size: var(--text-small); font-weight: 500; padding: 0; }
    .feed-link-count::before { color: var(--muted); content: "·"; margin-right: 6px; }
    .digest-legend { background: transparent; border: 0; margin-top: 12px; min-width: 0; padding: 0; width: 100%; }
    .digest-legend-summary { color: var(--fg); cursor: pointer; font-size: var(--text-small); font-weight: 700; min-height: 32px; padding: 6px 0; }
    .digest-legend-summary:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
    .digest-legend-body { display: grid; gap: 12px 24px; grid-template-columns: minmax(200px, 0.75fr) minmax(0, 1.25fr); margin-top: 8px; min-width: 0; }
    .source-coverage .digest-legend { background: transparent; border-top: 1px solid var(--card-border); flex: 1 1 100%; margin-top: 2px; padding-top: 8px; }
    .digest-legend-group { align-content: start; display: grid; gap: 6px; min-width: 0; }
    .digest-legend-heading { color: var(--muted); font-size: var(--text-small); font-weight: 700; }
    .source-signal-items { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
    .source-signal-chip { align-items: baseline; background: transparent; border-radius: 0; display: inline-flex; flex-wrap: wrap; gap: 2px 6px; min-width: 0; padding: 2px 0; }
    .source-signal-name { color: var(--fg); font-size: var(--text-small); font-weight: 700; }
    .source-signal-detail { color: var(--muted); font-size: var(--text-small); }
    .handoff-cue-legend-items { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
    .handoff-cue-legend-chip { align-items: baseline; background: transparent; border-radius: var(--radius-inner); color: var(--muted); display: inline-flex; flex-wrap: wrap; gap: 2px 6px; min-width: 0; padding: 2px 0; text-decoration: none; }
    .source-coverage a.handoff-cue-legend-chip:hover { text-decoration: none; }
    .handoff-cue-legend-chip:hover .handoff-cue-name, .handoff-cue-legend-chip:focus-visible .handoff-cue-name { color: var(--accent); text-decoration: underline; }
    .handoff-cue-legend-chip:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
    .handoff-cue-name { color: var(--accent); font-size: var(--text-small); font-weight: 650; }
    .handoff-destination-label { color: var(--muted); font-size: var(--text-small); font-weight: 400; }
    .handoff-cue-detail { color: var(--muted); font-size: var(--text-small); font-weight: 400; }
    .operator-scan { margin-top: 12px; }
    .operator-lanes { display: grid; gap: 12px; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); margin-top: 8px; }
    .operator-lane, .news-item { overflow-wrap: anywhere; }
    .operator-lane { background: var(--card); border: 1px solid var(--card-border); border-inline-start: 3px solid var(--card-border); border-radius: var(--radius-outer); display: grid; gap: 6px; padding: 12px; }
    .operator-lane[data-lane-cue="SentryInsight: incident watch"] { border-inline-start-color: #b91c1c; }
    .operator-lane[data-lane-cue="SentryInsight: vuln triage"] { border-inline-start-color: #b45309; }
    .operator-lane[data-lane-cue="GRCInsight: governance watch"] { border-inline-start-color: var(--accent); }
    [data-theme="dark"] .operator-lane[data-lane-cue="SentryInsight: incident watch"] { border-inline-start-color: #f87171; }
    [data-theme="dark"] .operator-lane[data-lane-cue="SentryInsight: vuln triage"] { border-inline-start-color: #fbbf24; }
    .operator-lane-heading { color: var(--accent); font-size: var(--text-small); font-weight: 700; text-decoration: none; }
    .operator-lane-heading:hover { text-decoration: underline; }
    .operator-lane-count { color: var(--muted); font-size: var(--text-small); }
    .operator-lane-count strong { color: var(--accent); }
    .operator-lane-link { color: var(--fg); font-size: var(--text-small); line-height: 1.4; text-decoration: none; }
    .operator-lane-link:hover { color: var(--accent); text-decoration: underline; }
    .empty-filtered { background: var(--card); border: 1px solid var(--card-border); border-radius: var(--radius-outer); color: var(--muted); margin-top: 16px; padding: 18px; text-align: center; }
    .empty-filtered[hidden] { display: none; }
    .empty-filtered-message { margin: 0 0 12px; }
    .empty-reset-filters { background: var(--accent); border-color: var(--accent); color: var(--accent-contrast); }
    .news-container { display: grid; grid-template-columns: repeat(auto-fill, minmax(420px, 1fr)); gap: 16px; margin-top: 16px; }
    .news-item { background: var(--card); border: 1px solid var(--card-border); border-radius: var(--radius-outer); padding: 16px; }
    article.news-item { display: flex; flex-direction: column; }
    article.news-item > :not(.card-footer):nth-last-child(2) { margin-bottom: 12px; }
    .chips { align-items: center; display: flex; flex-wrap: wrap; gap: 4px 12px; margin-bottom: 8px; }
    .chip { align-items: center; background: transparent; border-radius: 0; color: var(--muted); display: inline-flex; font-size: var(--text-small); font-weight: 500; gap: 4px; padding: 0; }
    .chips .chip, .source-chip, .age-chip { background: transparent; border-radius: 0; color: var(--muted); font-weight: 500; gap: 4px; padding: 0; }
    .severity { align-items: center; border-radius: var(--radius-inner); display: inline-flex; font-size: var(--text-small); font-weight: 700; padding: 2px 8px; text-transform: uppercase; }
    .severity-critical { background: #fee2e2; color: #991b1b; }
    .severity-elevated { background: #fef3c7; color: #92400e; }
    .severity-monitor { background: #e0f2fe; color: #075985; }
    [data-theme="dark"] .severity-critical { background: rgba(239,68,68,0.18); color: #fecaca; }
    [data-theme="dark"] .severity-elevated { background: rgba(245,158,11,0.18); color: #fde68a; }
    [data-theme="dark"] .severity-monitor { background: rgba(14,165,233,0.18); color: #bae6fd; }
    .card-footer { border-top: 1px solid var(--card-border); display: flex; flex-direction: column; gap: 6px; margin-top: auto; padding-top: 10px; }
    .facet-row { align-items: baseline; display: flex; flex-wrap: wrap; gap: 2px 8px; margin-top: 0; }
    .facet-row .chip { background: transparent; border-radius: 0; color: var(--muted); font-size: var(--text-small); font-weight: 500; padding: 0; }
    .facet-row .chip + .chip::before { color: var(--muted); content: "·"; margin-right: 8px; }
    .handoff-row { align-items: baseline; display: flex; flex-wrap: wrap; gap: 4px 12px; margin-top: 0; }
    .handoff-cue { background: transparent; border-radius: var(--radius-inner); color: var(--accent); display: inline-flex; font-size: var(--text-small); font-weight: 600; max-width: 100%; padding: 1px 0; text-decoration: none; }
    .handoff-cue[data-handoff-cue="SentryInsight: monitor"] { color: var(--muted); font-weight: 400; }
    .handoff-cue:hover, .handoff-cue:focus-visible { color: var(--accent); text-decoration: underline; }
    .handoff-cue:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }${priorCoverageCss}${exploitationSignalsCss}
    .news-title { font-size: var(--text-title); font-weight: 600; letter-spacing: -0.01em; line-height: 1.35; margin: 6px 0 8px; }
    .news-title a { color: var(--fg); text-decoration: none; }
    .news-title a:hover { text-decoration: underline; }
    .news-meta { align-items: baseline; color: var(--muted); display: flex; flex-wrap: wrap; font-size: var(--text-small); gap: 8px; }
    .archive-issues { list-style: none; padding: 0; }
    .archive-issues li { display: flex; flex-wrap: wrap; gap: .5rem 2rem; padding: 1rem 0; border-bottom: 1px solid var(--card-border); }
    .archive-issues a { color: var(--accent); font-weight: 600; }
    .archive-issues span { color: var(--muted); }${archiveSearchCss}
    .item-permalink { color: var(--accent); font-weight: 600; text-decoration: none; }
    .item-permalink:hover, .item-permalink:focus-visible { text-decoration: underline; }
    .badge-new { color: #166534; font-size: var(--text-small); font-weight: 600; }
    [data-theme="dark"] .badge-new { color: #4ade80; }
    .news-summary { color: var(--fg); font-size: var(--text-card); line-height: 1.55; margin: 8px 0 0; opacity: 0.9; }
    .summary-disclosure { margin-top: 8px; }
    .summary-toggle { color: var(--fg); cursor: pointer; font: inherit; font-size: var(--text-card); line-height: 1.55; opacity: 0.9; }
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
      .issue-dateline { gap: 5px; padding: 8px 12px; }
      .insight-context { margin-top: 6px; }
      .issue-link { margin-left: 0; }
      .source-coverage-actions { justify-content: flex-start; }
      .digest-legend-body { grid-template-columns: minmax(0, 1fr); }
      .advanced-filters, .source-coverage, .operator-scan { margin-top: 2px; }${exploitationSignalsMobileCss}
      .operator-lanes { gap: 8px; grid-template-columns: minmax(0, 1fr); margin-top: 2px; }
      .operator-lane { align-items: baseline; column-gap: 8px; grid-template-columns: minmax(0, 1fr) auto; min-width: 0; padding: 7px 10px; row-gap: 2px; }
      .operator-lane-heading { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .operator-lane-count { white-space: nowrap; }
      .operator-lane-link, .operator-lane-story, .operator-lane-empty { grid-column: 1 / -1; min-width: 0; }
      .operator-lane-link, .operator-lane-story { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .news-container { grid-template-columns: minmax(0, 1fr); }
      .news-item { border-radius: var(--radius-outer); }${archiveSearchMobileCss}
    }
  </style>
</head>
<body>
  <header class="site-header">
    <div class="container masthead">
      <div class="brand">
        <img src="./assets/icon.svg" alt="SentryDigest" width="28" height="28" />
        <div>
          <h1 class="title">${archiveIndex ? "Previous issues" : "SentryDigest"}</h1>
          <div class="subtitle">${escapeHtml(subtitle)}</div>
        </div>
      </div>
      <div class="controls">
        ${archiveIndex ? "" : `<div class="search">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><path d="M21 21l-4.35-4.35" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="10.5" cy="10.5" r="7.5" stroke="currentColor" stroke-width="2"/></svg>
          <input id="search" type="text" placeholder="Search title or summary..." aria-label="Search" />
        </div>
        <select id="sourceFilter" class="select" aria-label="Filter by source">
          <option value="">All sources</option>
          ${sourceOptions}
        </select>`}
        <a class="btn" href="${DASHBOARD_RSS_LINK_CONTRACT.feedHref}" aria-label="Open generated RSS feed">RSS</a>
        <button id="themeToggle" class="btn" aria-label="Toggle theme">Theme</button>
      </div>
    </div>
  </header>

  <main class="container">
    ${archiveIndex ? issueList : `<div class="issue-dateline">
      ${issueStrip}
      ${issueTrail}
    </div>${insightContext ? `\n    ${insightContext}` : ""}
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
    <span id="${ISSUE_TRAIL_CONTRACT.sourceCoverageAnchorId}" class="anchor-target" aria-hidden="true"></span>
    ${sourceCoverage}${exploitationSignalsSection ? `\n    ${exploitationSignalsSection}` : ""}
    ${operatorLanes}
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
      A Rico Manifesto project by <a href="${SITE_METADATA_CONTRACT.authorUrl}">${SITE_METADATA_CONTRACT.authorName}</a> • ${retained ? 'Retained issue · ages at retention · <a href="index.json">Issue data</a>' : archiveIndex ? "Retained daily issues" : `Powered by GitHub Actions • Scheduled every ${ISSUE_TRAIL_CONTRACT.cadenceHours} hours`} • <a data-rss-link href="${DASHBOARD_RSS_LINK_CONTRACT.feedHref}" aria-label="Open generated RSS feed">RSS Feed</a> • <a data-newsletter-link href="${NEWSLETTER_URL}" target="_blank" rel="noopener noreferrer" aria-label="Read Security &amp; GRC Notes email briefings">Security &amp; GRC Notes</a>
    </div>
  </footer>

${renderReaderScript({
    archiveIndex, retained, generatedAt, totalItems,
    sourceCount: uniqueSources.length,
  })}
</body>
</html>
`;
  // Resolve shared root assets/feed URLs without changing local fragments or dated navigation.
  return html
    .replace(/[ \t]+$/gm, "")
    .replace(
      /(href|src)="\.\/(assets\/[^"]+|site\.webmanifest|feed\.xml)"/g,
      (_, attribute: string, target: string) => `${attribute}="${rootPrefix}${target}"`,
    );
}
