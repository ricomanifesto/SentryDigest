import { Schema } from "./effect-runtime";
import { emittedOrigin } from "./public-site";
import { DescribedSourceHealthSchema } from "./source-health";

const SOURCE_COVERAGE_ANCHOR_ID = "sourceCoverage";
const DIGEST_ROOT = emittedOrigin("SentryDigest");
const INSIGHT_ROOT = emittedOrigin("SentryInsight");
const GRC_ROOT = emittedOrigin("GRCInsight");

export const NEWSLETTER_URL = "https://newsletter.ricomanifesto.com/";

export const DIGEST_LEGEND_CONTRACT = Object.freeze({
  handoffCueDetails: Object.freeze({
    "SentryInsight: incident watch": "Potential incident or compromise follow-up",
    "SentryInsight: vuln triage": "Vulnerability or exploitation review",
    "SentryInsight: vendor watch": "Vendor or product-owner tracking",
    "GRCInsight: governance watch": "Regulatory, privacy, or audit relevance",
    "SentryInsight: monitor": "Low-signal item worth monitoring",
  } as Record<string, string>),
  handoffCueDetailSelector: ".handoff-cue-detail",
  handoffCueGroupSelector: ".handoff-cue-legend",
  handoffCueNameSelector: ".handoff-cue-name",
  handoffCueSelector: ".handoff-cue-legend-chip",
  selector: ".digest-legend",
  sourceSignalDetails: Object.freeze({
    "Vendor advisory": "Vendor or product-owner guidance",
    "Research team": "Threat research or lab analysis",
    "Industry media": "Security news reporting",
    "General source": "Monitor for added context",
  } as Record<string, string>),
  sourceSignalDetailSelector: ".source-signal-detail",
  sourceSignalGroupSelector: ".source-signal-legend",
  sourceSignalNameSelector: ".source-signal-name",
  sourceSignalSelector: ".source-signal-chip",
});

export const HANDOFF_DESTINATION_CONTRACT = Object.freeze({
  cveContextCue: "SentryInsight: incident watch",
  cveFragmentPattern: "#cve-YYYY-NNNN",
  destinations: Object.freeze({
    "SentryInsight: incident watch": INSIGHT_ROOT,
    "SentryInsight: vuln triage": INSIGHT_ROOT,
    "SentryInsight: vendor watch": INSIGHT_ROOT,
    "GRCInsight: governance watch": GRC_ROOT,
    "SentryInsight: monitor": INSIGHT_ROOT,
  } as Record<string, string>),
  cardLinkSelector: "a.handoff-cue",
  laneLinkSelector: "a[data-lane-destination]",
  legendLinkSelector: "a.handoff-cue-legend-chip",
});

export const DASHBOARD_RSS_LINK_CONTRACT = Object.freeze({
  feedHref: "./feed.xml",
  linkLabels: Object.freeze({
    "a.btn": "Open generated RSS feed",
    ".issue-strip a.issue-link": "Open rolling RSS feed",
    "footer a[data-rss-link]": "Open generated RSS feed",
  } as Record<string, string>),
  linkSelectors: Object.freeze([
    'link[rel="alternate"][type="application/rss+xml"]',
    "a.btn",
    ".issue-strip a.issue-link",
    ".source-coverage a.feed-link",
    "footer a[data-rss-link]",
  ]),
});

const DIGEST_CADENCE_HOURS = 3;

export const ISSUE_TRAIL_CONTRACT = Object.freeze({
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
  updatedTimeSelector: ".issue-trail-updated",
});

export const OPERATOR_LANE_CONTRACT = Object.freeze({
  countSelector: "[data-lane-count]",
  cueAttribute: "data-lane-cue",
  headingSelector: ".operator-lane-heading",
  labelAttribute: "data-lane",
  lanes: Object.freeze([
    Object.freeze({
      cue: "SentryInsight: incident watch",
      label: "Incident watch",
    }),
    Object.freeze({
      cue: "SentryInsight: vuln triage",
      label: "Vulnerability triage",
    }),
    Object.freeze({
      cue: "GRCInsight: governance watch",
      label: "Governance watch",
    }),
  ]),
  laneSelector: ".operator-lane",
  latestLinkSelector: "[data-lane-link]",
  sectionSelector: ".operator-lanes",
});

export const SOURCE_COVERAGE_CONTRACT = Object.freeze({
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
  statusTextPrefix: "Source filter: ",
});

export const SUMMARY_CONTINUATION_CONTRACT = Object.freeze({
  ariaLabelPrefix: "Continue reading at ",
  selector: "a.summary-continuation",
  visibleTextPrefix: "Continues at ",
});

export const PRIOR_COVERAGE_CONTRACT = Object.freeze({
  ariaLabel: "Earlier related coverage (30d)",
  headingText: "Earlier related coverage (30d)",
  sectionSelector: "section.prior-coverage",
  itemSelector: "li.prior-coverage-item",
  linkSelector: "a.prior-coverage-link",
  metaSelector: ".prior-coverage-meta",
  basisAttribute: "data-connection-basis",
  daysApartAttribute: "data-days-apart",
  targetIssueAttribute: "data-target-issue",
});

export const EXPLOITATION_SIGNALS_CONTRACT = Object.freeze({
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
  alternateTitle: "Active Exploitation Signals",
});

export const FEED_METADATA_CONTRACT = Object.freeze({
  issueStripTimeSelector: ".issue-strip time[datetime]",
  issueTrailTimeSelector: `${ISSUE_TRAIL_CONTRACT.navSelector} ${ISSUE_TRAIL_CONTRACT.updatedTimeSelector}`,
  maxTimestampDriftMs: 5 * 60 * 1000,
});

export const FEED_INFO_SCHEMA_VERSION = 1 as const;

export const FEED_INFO_CONTRACT = Object.freeze({
  publicFeedUrl: `${DIGEST_ROOT}feed.xml`,
  schemaVersion: FEED_INFO_SCHEMA_VERSION,
  title: "SentryDigest RSS Feed",
});

export const RSS_CHANNEL_CONTRACT = Object.freeze({
  creator: "Michael Rico",
  description: "A fresh, scannable cybersecurity brief from trusted sources",
  imageUrl: `${DIGEST_ROOT}assets/icon-512.png`,
  publicFeedUrl: FEED_INFO_CONTRACT.publicFeedUrl,
  publicSiteUrl: DIGEST_ROOT,
  title: "SentryDigest",
});

export const SITE_METADATA_CONTRACT = Object.freeze({
  authorId: "https://ricomanifesto.com/#michael-rico",
  authorName: "Michael Rico",
  authorSameAs: Object.freeze([
    "https://github.com/ricomanifesto",
    "https://www.linkedin.com/in/ricomanifesto",
    "https://x.com/ricomanifesto",
  ]),
  authorUrl: "https://ricomanifesto.com/",
  description: RSS_CHANNEL_CONTRACT.description,
  githubUrl: "https://github.com/ricomanifesto/SentryDigest",
  imageUrl: `${DIGEST_ROOT}assets/social-preview.png`,
  publicSiteUrl: RSS_CHANNEL_CONTRACT.publicSiteUrl,
  title: "SentryDigest | Cybersecurity News",
});

export const FeedInfoSchema = Schema.Struct({
  schema_version: Schema.Literal(FEED_INFO_SCHEMA_VERSION),
  title: Schema.Literal(FEED_INFO_CONTRACT.title),
  url: Schema.Literal(FEED_INFO_CONTRACT.publicFeedUrl),
  itemCount: Schema.Int.pipe(Schema.check(Schema.isGreaterThanOrEqualTo(0))),
  sources: Schema.Array(Schema.String),
  sourceHealth: Schema.Array(DescribedSourceHealthSchema),
  lastUpdated: Schema.String.pipe(
    Schema.check(Schema.makeFilter((value) => !Number.isNaN(new Date(value).getTime()))),
  ),
});
export type FeedInfo = typeof FeedInfoSchema["Type"];

export const ArchiveArticleSchema = Schema.Struct({
  id: Schema.String.pipe(Schema.check(Schema.isPattern(/^reporting-[0-9a-f]{12}$/))),
  title: Schema.NonEmptyString,
  link: Schema.NonEmptyString,
  date: Schema.String.pipe(
    Schema.check(Schema.makeFilter((value) => !Number.isNaN(new Date(value).getTime()))),
  ),
  source: Schema.NonEmptyString,
  summary: Schema.String,
  firstSeen: Schema.optionalKey(Schema.String),
});
export type ArchiveArticle = typeof ArchiveArticleSchema["Type"];

export const ArchiveDateSchema = Schema.String.pipe(
  Schema.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)),
);

export const ArchiveManifestV1Schema = Schema.Struct({
  schema_version: Schema.Literal(1),
  issue_date: ArchiveDateSchema,
  generated_at: Schema.String,
  articles: Schema.Array(Schema.Unknown),
});

export const ArchiveManifestV2Schema = Schema.Struct({
  schema_version: Schema.Literal(2),
  issue_date: ArchiveDateSchema,
  generated_at: Schema.String,
  insight_context: Schema.Unknown,
  insight_editions: Schema.optionalKey(Schema.Unknown),
  articles: Schema.Array(Schema.Unknown),
});

export const ArchiveManifestSchema = Schema.Union([
  ArchiveManifestV1Schema,
  ArchiveManifestV2Schema,
]);

export function formatSourceShortcutStatus(
  label: string,
  count: number,
  options: { readonly filtered?: boolean } = {},
): string {
  const articleLabel = options.filtered
    ? (count === 1 ? "filtered article" : "filtered articles")
    : (count === 1 ? "article" : "articles");
  return `${label} (${count} ${articleLabel})`;
}
