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

// src/generated-artifact-contracts.ts
var generated_artifact_contracts_exports = {};
__export(generated_artifact_contracts_exports, {
  ArchiveArticleSchema: () => ArchiveArticleSchema,
  ArchiveDateSchema: () => ArchiveDateSchema,
  ArchiveManifestSchema: () => ArchiveManifestSchema,
  ArchiveManifestV1Schema: () => ArchiveManifestV1Schema,
  ArchiveManifestV2Schema: () => ArchiveManifestV2Schema,
  DASHBOARD_RSS_LINK_CONTRACT: () => DASHBOARD_RSS_LINK_CONTRACT,
  DIGEST_LEGEND_CONTRACT: () => DIGEST_LEGEND_CONTRACT,
  EXPLOITATION_SIGNALS_CONTRACT: () => EXPLOITATION_SIGNALS_CONTRACT,
  FEED_INFO_CONTRACT: () => FEED_INFO_CONTRACT,
  FEED_INFO_SCHEMA_VERSION: () => FEED_INFO_SCHEMA_VERSION,
  FEED_METADATA_CONTRACT: () => FEED_METADATA_CONTRACT,
  FeedInfoSchema: () => FeedInfoSchema,
  HANDOFF_DESTINATION_CONTRACT: () => HANDOFF_DESTINATION_CONTRACT,
  ISSUE_TRAIL_CONTRACT: () => ISSUE_TRAIL_CONTRACT,
  NEWSLETTER_URL: () => NEWSLETTER_URL,
  OPERATOR_LANE_CONTRACT: () => OPERATOR_LANE_CONTRACT,
  PRIOR_COVERAGE_CONTRACT: () => PRIOR_COVERAGE_CONTRACT,
  RSS_CHANNEL_CONTRACT: () => RSS_CHANNEL_CONTRACT,
  SITE_METADATA_CONTRACT: () => SITE_METADATA_CONTRACT,
  SOURCE_COVERAGE_CONTRACT: () => SOURCE_COVERAGE_CONTRACT,
  SUMMARY_CONTINUATION_CONTRACT: () => SUMMARY_CONTINUATION_CONTRACT,
  formatSourceShortcutStatus: () => formatSourceShortcutStatus
});
module.exports = __toCommonJS(generated_artifact_contracts_exports);
var import_effect_runtime = require("./effect-runtime");
var import_public_site = require("./public-site");
var import_source_health = require("./source-health");
var SOURCE_COVERAGE_ANCHOR_ID = "sourceCoverage";
var DIGEST_ROOT = (0, import_public_site.emittedOrigin)("SentryDigest");
var INSIGHT_ROOT = (0, import_public_site.emittedOrigin)("SentryInsight");
var GRC_ROOT = (0, import_public_site.emittedOrigin)("GRCInsight");
var NEWSLETTER_URL = "https://newsletter.ricomanifesto.com/";
var DIGEST_LEGEND_CONTRACT = Object.freeze({
  handoffCueDetails: Object.freeze({
    "SentryInsight: incident watch": "Potential incident or compromise follow-up",
    "SentryInsight: vuln triage": "Vulnerability or exploitation review",
    "SentryInsight: vendor watch": "Vendor or product-owner tracking",
    "GRCInsight: governance watch": "Regulatory, privacy, or audit relevance",
    "SentryInsight: monitor": "Low-signal item worth monitoring"
  }),
  handoffCueDetailSelector: ".handoff-cue-detail",
  handoffCueGroupSelector: ".handoff-cue-legend",
  handoffCueNameSelector: ".handoff-cue-name",
  handoffCueSelector: ".handoff-cue-legend-chip",
  selector: ".digest-legend",
  sourceSignalDetails: Object.freeze({
    "Vendor advisory": "Vendor or product-owner guidance",
    "Research team": "Threat research or lab analysis",
    "Industry media": "Security news reporting",
    "General source": "Monitor for added context"
  }),
  sourceSignalDetailSelector: ".source-signal-detail",
  sourceSignalGroupSelector: ".source-signal-legend",
  sourceSignalNameSelector: ".source-signal-name",
  sourceSignalSelector: ".source-signal-chip"
});
var HANDOFF_DESTINATION_CONTRACT = Object.freeze({
  cveContextCue: "SentryInsight: incident watch",
  cveFragmentPattern: "#cve-YYYY-NNNN",
  destinations: Object.freeze({
    "SentryInsight: incident watch": INSIGHT_ROOT,
    "SentryInsight: vuln triage": INSIGHT_ROOT,
    "SentryInsight: vendor watch": INSIGHT_ROOT,
    "GRCInsight: governance watch": GRC_ROOT,
    "SentryInsight: monitor": INSIGHT_ROOT
  }),
  cardLinkSelector: "a.handoff-cue",
  laneLinkSelector: "a[data-lane-destination]",
  legendLinkSelector: "a.handoff-cue-legend-chip"
});
var DASHBOARD_RSS_LINK_CONTRACT = Object.freeze({
  feedHref: "./feed.xml",
  linkLabels: Object.freeze({
    "a.btn": "Open generated RSS feed",
    ".issue-strip a.issue-link": "Open rolling RSS feed",
    "footer a[data-rss-link]": "Open generated RSS feed"
  }),
  linkSelectors: Object.freeze([
    'link[rel="alternate"][type="application/rss+xml"]',
    "a.btn",
    ".issue-strip a.issue-link",
    ".source-coverage a.feed-link",
    "footer a[data-rss-link]"
  ])
});
var DIGEST_CADENCE_HOURS = 3;
var ISSUE_TRAIL_CONTRACT = Object.freeze({
  archiveHref: "./archive/",
  cadenceCurrentState: "current",
  cadenceHours: DIGEST_CADENCE_HOURS,
  cadenceHoursAttribute: "data-cadence-hours",
  cadenceLabelSelector: "[data-cadence-label]",
  cadenceOverdueState: "overdue",
  cadenceOverdueText: `running behind its ${DIGEST_CADENCE_HOURS}h cadence`,
  cadenceScheduledState: "scheduled",
  cadenceSelector: ".issue-trail-cadence",
  cadenceStateAttribute: "data-cadence-state",
  cadenceText: `${DIGEST_CADENCE_HOURS}h cadence`,
  feedHref: DASHBOARD_RSS_LINK_CONTRACT.feedHref,
  navClass: "issue-trail",
  navSelector: ".issue-trail",
  sourceCoverageAnchorId: SOURCE_COVERAGE_ANCHOR_ID,
  sourceCoverageHref: `#${SOURCE_COVERAGE_ANCHOR_ID}`,
  updatedTimeSelector: ".issue-trail-updated"
});
var OPERATOR_LANE_CONTRACT = Object.freeze({
  countSelector: "[data-lane-count]",
  cueAttribute: "data-lane-cue",
  headingSelector: ".operator-lane-heading",
  labelAttribute: "data-lane",
  lanes: Object.freeze([
    Object.freeze({
      cue: "SentryInsight: incident watch",
      label: "Incident watch"
    }),
    Object.freeze({
      cue: "SentryInsight: vuln triage",
      label: "Vulnerability triage"
    }),
    Object.freeze({
      cue: "GRCInsight: governance watch",
      label: "Governance watch"
    })
  ]),
  laneSelector: ".operator-lane",
  latestLinkSelector: "[data-lane-link]",
  sectionSelector: ".operator-lanes"
});
var SOURCE_COVERAGE_CONTRACT = Object.freeze({
  activeSourcesAttribute: "data-active-sources",
  buttonDataAttribute: "data-source-filter",
  buttonSelector: "[data-source-filter]",
  healthNoteSelector: ".source-health-note",
  healthSelector: ".source-health-summary",
  healthStatusAttribute: "data-health-status",
  quietSourceAttribute: "data-source-name",
  quietSourceLastContributedAttribute: "data-last-contributed-at",
  quietSourceDaysAttribute: "data-quiet-for-days",
  quietSourceSelector: ".source-health-note",
  quietSourcesAttribute: "data-quiet-sources",
  sectionClass: "source-coverage",
  sectionSelector: ".source-coverage",
  sourceFilterSelector: "#sourceFilter",
  statusAllSourcesText: "All contributing feeds",
  statusSelector: "[data-source-filter-status]",
  statusTextPrefix: "Source filter: "
});
var SUMMARY_CONTINUATION_CONTRACT = Object.freeze({
  ariaLabelPrefix: "Continue reading at ",
  selector: "a.summary-continuation",
  visibleTextPrefix: "Continues at "
});
var PRIOR_COVERAGE_CONTRACT = Object.freeze({
  ariaLabel: "Earlier related coverage (30d)",
  headingText: "Earlier related coverage (30d)",
  sectionSelector: "section.prior-coverage",
  itemSelector: "li.prior-coverage-item",
  linkSelector: "a.prior-coverage-link",
  metaSelector: ".prior-coverage-meta",
  basisAttribute: "data-connection-basis",
  daysApartAttribute: "data-days-apart",
  targetIssueAttribute: "data-target-issue"
});
var EXPLOITATION_SIGNALS_CONTRACT = Object.freeze({
  ariaLabel: "Active Exploitation Signals",
  headingText: "Active Exploitation Signals",
  surfaceAttribute: "data-surface",
  surfaceValue: "exploitation-signals",
  sectionSelector: 'section[data-surface="exploitation-signals"]',
  itemSelector: "li.exploitation-signal-item",
  cveAttribute: "data-cve-id",
  tierAttribute: "data-signal-tier",
  jumpLinkSelector: "a.exploitation-signal-jump",
  disclosureSelector: ".exploitation-signals-disclosure",
  alternateHref: "/cve-signals.json",
  alternateTitle: "Active Exploitation Signals"
});
var FEED_METADATA_CONTRACT = Object.freeze({
  issueStripTimeSelector: ".issue-strip time[datetime]",
  issueTrailTimeSelector: `${ISSUE_TRAIL_CONTRACT.navSelector} ${ISSUE_TRAIL_CONTRACT.updatedTimeSelector}`,
  maxTimestampDriftMs: 5 * 60 * 1e3
});
var FEED_INFO_SCHEMA_VERSION = 1;
var FEED_INFO_CONTRACT = Object.freeze({
  publicFeedUrl: `${DIGEST_ROOT}feed.xml`,
  schemaVersion: FEED_INFO_SCHEMA_VERSION,
  title: "SentryDigest RSS Feed"
});
var RSS_CHANNEL_CONTRACT = Object.freeze({
  creator: "Michael Rico",
  description: "A fresh, scannable cybersecurity brief from trusted sources",
  imageUrl: `${DIGEST_ROOT}assets/icon-512.png`,
  publicFeedUrl: FEED_INFO_CONTRACT.publicFeedUrl,
  publicSiteUrl: DIGEST_ROOT,
  title: "SentryDigest"
});
var SITE_METADATA_CONTRACT = Object.freeze({
  authorId: "https://ricomanifesto.com/#michael-rico",
  authorName: "Michael Rico",
  authorSameAs: Object.freeze([
    "https://github.com/ricomanifesto",
    "https://www.linkedin.com/in/ricomanifesto",
    "https://x.com/ricomanifesto"
  ]),
  authorUrl: "https://ricomanifesto.com/",
  description: RSS_CHANNEL_CONTRACT.description,
  githubUrl: "https://github.com/ricomanifesto/SentryDigest",
  imageUrl: `${DIGEST_ROOT}assets/social-preview.png`,
  publicSiteUrl: RSS_CHANNEL_CONTRACT.publicSiteUrl,
  title: "SentryDigest | Cybersecurity News"
});
var FeedInfoSchema = import_effect_runtime.Schema.Struct({
  schema_version: import_effect_runtime.Schema.Literal(FEED_INFO_SCHEMA_VERSION),
  title: import_effect_runtime.Schema.Literal(FEED_INFO_CONTRACT.title),
  url: import_effect_runtime.Schema.Literal(FEED_INFO_CONTRACT.publicFeedUrl),
  itemCount: import_effect_runtime.Schema.Int.pipe(import_effect_runtime.Schema.check(import_effect_runtime.Schema.isGreaterThanOrEqualTo(0))),
  sources: import_effect_runtime.Schema.Array(import_effect_runtime.Schema.String),
  sourceHealth: import_effect_runtime.Schema.Array(import_source_health.DescribedSourceHealthSchema),
  lastUpdated: import_effect_runtime.Schema.String.pipe(
    import_effect_runtime.Schema.check(import_effect_runtime.Schema.makeFilter((value) => !Number.isNaN(new Date(value).getTime())))
  )
});
var ArchiveArticleSchema = import_effect_runtime.Schema.Struct({
  id: import_effect_runtime.Schema.String.pipe(import_effect_runtime.Schema.check(import_effect_runtime.Schema.isPattern(/^reporting-[0-9a-f]{12}$/))),
  title: import_effect_runtime.Schema.NonEmptyString,
  link: import_effect_runtime.Schema.NonEmptyString,
  date: import_effect_runtime.Schema.String.pipe(
    import_effect_runtime.Schema.check(import_effect_runtime.Schema.makeFilter((value) => !Number.isNaN(new Date(value).getTime())))
  ),
  source: import_effect_runtime.Schema.NonEmptyString,
  summary: import_effect_runtime.Schema.String,
  firstSeen: import_effect_runtime.Schema.optionalKey(import_effect_runtime.Schema.String)
});
var ArchiveDateSchema = import_effect_runtime.Schema.String.pipe(
  import_effect_runtime.Schema.check(import_effect_runtime.Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/))
);
var ArchiveManifestV1Schema = import_effect_runtime.Schema.Struct({
  schema_version: import_effect_runtime.Schema.Literal(1),
  issue_date: ArchiveDateSchema,
  generated_at: import_effect_runtime.Schema.String,
  articles: import_effect_runtime.Schema.Array(import_effect_runtime.Schema.Unknown)
});
var ArchiveManifestV2Schema = import_effect_runtime.Schema.Struct({
  schema_version: import_effect_runtime.Schema.Literal(2),
  issue_date: ArchiveDateSchema,
  generated_at: import_effect_runtime.Schema.String,
  insight_context: import_effect_runtime.Schema.Unknown,
  insight_editions: import_effect_runtime.Schema.optionalKey(import_effect_runtime.Schema.Unknown),
  articles: import_effect_runtime.Schema.Array(import_effect_runtime.Schema.Unknown)
});
var ArchiveManifestSchema = import_effect_runtime.Schema.Union([
  ArchiveManifestV1Schema,
  ArchiveManifestV2Schema
]);
function formatSourceShortcutStatus(label, count, options = {}) {
  const articleLabel = options.filtered ? count === 1 ? "filtered article" : "filtered articles" : count === 1 ? "article" : "articles";
  return `${label} (${count} ${articleLabel})`;
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  ArchiveArticleSchema,
  ArchiveDateSchema,
  ArchiveManifestSchema,
  ArchiveManifestV1Schema,
  ArchiveManifestV2Schema,
  DASHBOARD_RSS_LINK_CONTRACT,
  DIGEST_LEGEND_CONTRACT,
  EXPLOITATION_SIGNALS_CONTRACT,
  FEED_INFO_CONTRACT,
  FEED_INFO_SCHEMA_VERSION,
  FEED_METADATA_CONTRACT,
  FeedInfoSchema,
  HANDOFF_DESTINATION_CONTRACT,
  ISSUE_TRAIL_CONTRACT,
  NEWSLETTER_URL,
  OPERATOR_LANE_CONTRACT,
  PRIOR_COVERAGE_CONTRACT,
  RSS_CHANNEL_CONTRACT,
  SITE_METADATA_CONTRACT,
  SOURCE_COVERAGE_CONTRACT,
  SUMMARY_CONTINUATION_CONTRACT,
  formatSourceShortcutStatus
});
