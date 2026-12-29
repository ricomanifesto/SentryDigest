import {
  DIGEST_LEGEND_CONTRACT,
  HANDOFF_DESTINATION_CONTRACT,
  OPERATOR_LANE_CONTRACT,
} from "./generated-artifact-contracts";
import { articleFragment } from "./reporting-identity";
import { GRC_REPORT_URL } from "./current-grc-findings";
import { Predicate, isPlainObject } from "./effect-runtime";

export interface RenderableArticle {
  readonly title?: string;
  readonly link?: string;
  readonly date?: string | Date | number;
  readonly source?: string;
  readonly summary?: string;
  readonly firstSeen?: string | Date | number;
}

export interface ArticleFacets {
  readonly severity: "Critical" | "Elevated" | "Monitor";
  readonly tags: ReadonlyArray<string>;
  readonly vendors: ReadonlyArray<string>;
  readonly sourceSignal: string;
}

export interface AgeBucket {
  readonly label: "Fresh" | "Recent" | "Older" | "Undated";
  readonly detail: string;
}

export interface FacetFilterOptions {
  readonly severities: string[];
  readonly tags: string[];
  readonly vendors: string[];
  readonly ageBuckets: string[];
  readonly handoffCues: string[];
}

export interface SourceCoverageItem {
  readonly source: string;
  readonly count: number;
}

export interface OperatorLane {
  readonly cue: string;
  readonly label: string;
  readonly count: number;
  readonly latestTitle: string;
  readonly latestLink: string;
  readonly destination: string;
  readonly destinationLabel: string;
}

interface PatternRule {
  readonly label: string;
  readonly pattern: RegExp;
}

interface HandoffCueRule {
  readonly label: string;
  readonly matches: (context: {
    readonly article: RenderableArticle;
    readonly facets: ArticleFacets;
    readonly text: string;
  }) => boolean;
}

export function safeArticleLink(value: unknown): string {
  try {
    const url = new URL(String(value));
    if (url.protocol === "http:" || url.protocol === "https:") {
      return url.toString();
    }
  } catch {
    // Invalid feed links render as inert anchors.
  }
  return "#";
}

const AI_SECURITY_TOPIC_PATTERN =
  /\b(ai|llms?|large language models?|machine learning|prompt[\s-]injection|indirect[\s-]injection|jailbreak(?:s|ing)?|jailbroken|agentic|ai agents?|coding agents?|agent skills?|mcps?|model context protocol|tool poisoning|model weights?|model distillation|model extraction|abliterated|frontier cyber(?:security)?|cyber[\s-]?defense models?|neural networks?|guardrails?)\b/i;

// Zero to three words, each followed by spaces or hyphens. Two words need a
// space between them. A dash that stands alone counts only in first position.
const UP_TO_THREE_WORDS =
  "(?:[\\w-]+(?:\\s[\\s-]*\\w[\\w-]*){0,2}(?:\\s[\\s-]*|(?<=[\\w-]-)))?";

const AI_ELEVATED_THREAT_PATTERN = new RegExp(
  [
    "\\bactive[\\s-]+compromise\\b",
    "\\b(?:agent|agentic|skill|mcp|model|sandbox|isolation|build|ai)[\\s-]+compromise\\b",
    "\\bcompromised[\\s-]+(?:ai|llm|agent|agentic|skill|skills|mcp|model|sandbox|build)\\b",
    "\\b(?:indirect[\\s-]+)?prompt[\\s-]+injection[\\s-]+(?:attack|attacks|execution|exploit|exploits|payload|chain|bypass|compromise|exfiltration)\\b",
    "\\b(?:prompt|indirect)[\\s-]+injection\\b.{0,80}\\b(?:execut(?:e|es|ed|ing|ion)|rce|exfiltrat(?:e|es|ed|ing|ion)|hijack(?:s|ed|ing)?|steal(?:s|ing)?|stolen|bypass(?:es|ed|ing)?|arbitrary\\s+(?:code|commands?)|shell\\s+commands?)\\b",
    "\\b(?:code|command)[\\s-]+execution\\b.{0,60}\\b(?:prompt|indirect)[\\s-]+injection\\b",
    "\\b(?:sandbox|isolation|container|build(?:[\\s-]+environment)?)[\\s-]+escape\\b",
    `\\bescap(?:e|ed|es|ing)\\s+${UP_TO_THREE_WORDS}(?:sandbox|isolation|container|build[\\s-]+environment)\\b`,
    "\\babliterated\\b",
    "\\b(?:ai[\\s-]+(?:powered|driven|assisted)|agentic)[\\s-]+(?:cyber[\\s-]?)?attacks?\\b",
    "\\b(?:malicious|poisoned|backdoored|trojanized|rogue)[\\s-]+(?:ai[\\s-]+)?(?:agent[\\s-]+)?(?:skills?|plugins?|extensions?|tools?|mcps?|mcp[\\s-]+servers?)\\b",
    "\\btool[\\s-]+poisoning\\b",
    "\\bmcp[\\s-]+(?:attack|attacks|abuse|compromise|hijack|hijacking|exploit|exploits|injection|poisoning)\\b",
    "\\b(?:model|api|llm|ai)[\\s-]+(?:key|keys|token|tokens|credential|credentials|secret|secrets)[\\s-]+(?:theft|steal(?:ing|er)?|stolen|leak(?:ed|s)?|exfiltration|harvesting)\\b",
    `\\b(?:steal(?:s|ing)?|stolen|harvest(?:s|ing)?|exfiltrat(?:e|es|ed|ing|ion)|theft\\s+of)\\s+${UP_TO_THREE_WORDS}(?:model|api|llm|ai)[\\s-]+(?:keys?|tokens?|credentials?|secrets?|weights?)\\b`,
    "\\b(?:unauthorized|illicit|abusive|mass)[\\s-]+(?:model[\\s-]+)?(?:distillation|extraction)\\b",
    "\\bmodel[\\s-]+(?:distillation|extraction)[\\s-]+(?:abuse|attack|attacks|campaign|incident|theft)\\b",
    "\\binfostealer\\b",
    "\\b(?:arbitrary|remote|unauthorized)[\\s-]+(?:code|command)[\\s-]+execution\\b",
  ].join("|"),
  "i",
);

const TOPIC_RULES: ReadonlyArray<PatternRule> = [
  { label: "Ransomware", pattern: /\b(ransomware|extortion|encryptor)\b/i },
  { label: "Vulnerability", pattern: /\b(cve-\d{4}-\d+|vulnerabilities|vulnerability|zero-day|0-day|flaw|patch|patched|critical bug)\b/i },
  { label: "Exploitation", pattern: /\b(exploit|exploited|exploiting|exploitation|in the wild|active attacks?)\b/i },
  { label: "Data Breach", pattern: /\b(data breach|data[- ]theft|breach|leaks?|leaked data|stolen (?:customer )?(?:data|records|credentials?)|steal credentials?|stealing credentials?|exposed data|credential theft)\b/i },
  { label: "AI Security", pattern: AI_SECURITY_TOPIC_PATTERN },
  { label: "Identity", pattern: /\b(identity|credentials?|passwords?|oauth|sso|mfa|phishing)\b/i },
  { label: "Cloud", pattern: /\b(cloud|aws|azure|gcp|kubernetes|container)\b/i },
  { label: "Malware", pattern: /\b(malware|trojan|backdoor|loader|spyware|botnet)\b/i },
  { label: "Supply Chain", pattern: /\b(supply chain|dependency confusion|dependency hijacking|dependency attack|dependency compromise|malicious packages?|backdoored packages?|compromised packages?|tampered packages?|npm|pypi|github actions?)\b/i },
  { label: "Compliance", pattern: /\b(compliance|regulator|regulation|privacy|gdpr|sec\b|audit)\b/i },
  { label: "Cryptography", pattern: /\b(post-quantum|pqc|cnsa|ml-kem|ml-dsa|ecdsa|certificate authority|root store|tls\b|pki\b)\b/i },
];

const VENDOR_RULES: ReadonlyArray<PatternRule> = [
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
  { label: "OpenAI", pattern: /\b(openai|chatgpt)\b/i },
  { label: "Anthropic", pattern: /\b(anthropic|claude)\b/i },
  { label: "DeepMind", pattern: /\b(deepmind|gemini titanium)\b/i },
  { label: "NVIDIA", pattern: /\b(nvidia|garak)\b/i },
  { label: "Hugging Face", pattern: /\b(hugging\s*face)\b/i },
];

const SOURCE_SIGNAL_RULES: ReadonlyArray<PatternRule> = [
  { label: "Vendor advisory", pattern: /\b(microsoft|google|apple|cisco|fortinet|palo alto|okta|aws|amazon|github|atlassian|vmware|ivanti|openai|cloudflare|anthropic|deepmind|nvidia|hugging\s*face|railway)\b/i },
  { label: "Research team", pattern: /\b(unit 42|talos|mandiant|trail of bits|sans internet storm center|isc\.sans\.edu|threat intelligence|research|labs|team)\b/i },
  { label: "Industry media", pattern: /\b(securityweek|bleepingcomputer|the hacker news|dark reading|krebsonsecurity|threatpost|wired|therecord)\b/i },
];
const SOURCE_SIGNAL_DETAILS = DIGEST_LEGEND_CONTRACT.sourceSignalDetails;

const HANDOFF_CUE_RULES: ReadonlyArray<HandoffCueRule> = [
  {
    label: "SentryInsight: incident watch",
    matches: ({ facets, text }) => (
      facets.severity === "Critical"
      || facets.tags.some((tag) => ["Ransomware", "Data Breach", "Identity"].includes(tag))
      || /\b(incident response|intrusion|compromise|stolen credentials?|credential theft)\b/i.test(text)
    ),
  },
  {
    label: "SentryInsight: vuln triage",
    matches: ({ facets, text }) => (
      facets.tags.some((tag) => ["Vulnerability", "Exploitation"].includes(tag))
      || /\bcve-\d{4}-\d+\b/i.test(text)
    ),
  },
  {
    label: "SentryInsight: vendor watch",
    matches: ({ facets }) => facets.vendors.length > 0 || facets.sourceSignal === "Vendor advisory",
  },
  {
    label: "GRCInsight: governance watch",
    matches: ({ facets, text }) => (
      facets.tags.includes("Compliance")
      || /\b(grc|governance|compliance|regulator|regulatory|privacy|gdpr|sec\b|filings?|audit)\b/i.test(text)
    ),
  },
];

const AGE_BUCKET_ORDER = ["Fresh", "Recent", "Older", "Undated"];
const HANDOFF_CUE_ORDER = HANDOFF_CUE_RULES.map((rule) => rule.label).concat("SentryInsight: monitor");
const HANDOFF_CUE_DETAILS = DIGEST_LEGEND_CONTRACT.handoffCueDetails;
export const INVALID_FEED_DATE_FALLBACK_TIME = new Date("1970-01-01T00:00:00.000Z").getTime();
const OPERATOR_LANE_RULES = OPERATOR_LANE_CONTRACT.lanes;

function matchesRule(text: string, rule: PatternRule): boolean {
  return rule.pattern.test(text);
}

function deriveSeverity(text: string, tags: ReadonlyArray<string>): "Critical" | "Elevated" | "Monitor" {
  const criticalPattern = /\b(ransomware|zero-day|0-day|actively exploited|active exploitation|in the wild|critical bug|critical vulnerability|critical vulnerabilities|data breach|data[- ]theft|mass compromise|breach)\b/i;
  if (criticalPattern.test(text) || tags.includes("Ransomware") || tags.includes("Data Breach")) {
    return "Critical";
  }

  const elevatedTags = ["Vulnerability", "Exploitation", "Identity", "Malware", "Supply Chain"];
  if (tags.some((tag) => elevatedTags.includes(tag))) {
    return "Elevated";
  }

  if (tags.includes("AI Security") && AI_ELEVATED_THREAT_PATTERN.test(text)) {
    return "Elevated";
  }

  return "Monitor";
}

interface CachedFacets {
  readonly title: unknown;
  readonly summary: unknown;
  readonly source: unknown;
  readonly link: unknown;
  readonly facets: ArticleFacets;
}

const facetCache = new WeakMap<object, CachedFacets>();

// One page render asks for the same article's facets several times. Reuse the
// result while every field it depends on is unchanged.
export function deriveArticleFacets(article: RenderableArticle): ArticleFacets {
  const cached = facetCache.get(article);
  if (
    cached
    && cached.title === article.title
    && cached.summary === article.summary
    && cached.source === article.source
    && cached.link === article.link
  ) {
    return cached.facets;
  }
  const facets = computeArticleFacets(article);
  // Validators also pass malformed records, and only objects can be weak keys.
  if (Predicate.isObject(article)) {
    facetCache.set(article, {
      title: article.title,
      summary: article.summary,
      source: article.source,
      link: article.link,
      facets,
    });
  }
  return facets;
}

function computeArticleFacets(article: RenderableArticle): ArticleFacets {
  const safeLink = safeArticleLink(article.link);
  const host = safeLink === "#" ? "" : new URL(safeLink).hostname.replace(/^www\./, "");
  const text = `${article.title || ""} ${article.summary || ""} ${article.source || ""} ${host}`;
  const matchedTags = TOPIC_RULES.filter((rule) => matchesRule(text, rule)).map((rule) => rule.label);
  const tags = matchedTags.length > 4
    && matchedTags.includes("AI Security")
    && !matchedTags.slice(0, 4).includes("AI Security")
    ? [...matchedTags.slice(0, 3), "AI Security"]
    : matchedTags.slice(0, 4);
  const vendors = VENDOR_RULES.filter((rule) => matchesRule(text, rule)).map((rule) => rule.label).slice(0, 3);
  const sourceSignal = SOURCE_SIGNAL_RULES.find((rule) => matchesRule(`${article.source || ""} ${host}`, rule))?.label || "General source";
  const severity = deriveSeverity(text, matchedTags);

  return {
    severity,
    tags,
    vendors,
    sourceSignal,
  };
}

export const GRC_HANDOFF_CUE = "GRCInsight: governance watch";
const GRC_CITED_DESTINATION_LABEL = "cited in current report";

export function toFragmentSet(
  fragments: Iterable<string> | null | undefined,
): Set<string> | null {
  if (fragments === null || fragments === undefined) {
    return null;
  }
  return fragments instanceof Set ? fragments : new Set(fragments);
}

export function isGrcCitedArticle(
  article: RenderableArticle | undefined,
  currentGrcFragments: Iterable<string> | null | undefined = null,
): boolean {
  const knownFragments = toFragmentSet(currentGrcFragments);
  if (!knownFragments || knownFragments.size === 0 || !article?.link) {
    return false;
  }
  const safeLink = safeArticleLink(article.link);
  if (safeLink === "#") {
    return false;
  }
  try {
    return knownFragments.has(articleFragment(safeLink));
  } catch {
    return false;
  }
}

export function deriveHandoffCues(
  article: RenderableArticle,
  currentGrcFragments: Iterable<string> | null | undefined = null,
): string[] {
  const safeLink = safeArticleLink(article.link);
  const host = safeLink === "#" ? "" : new URL(safeLink).hostname.replace(/^www\./, "");
  const text = `${article.title || ""} ${article.summary || ""} ${article.source || ""} ${host}`;
  const facets = deriveArticleFacets(article);
  const groundedGrc = isGrcCitedArticle(article, currentGrcFragments);
  const cues = HANDOFF_CUE_RULES
    .filter((rule) =>
      rule.matches({ article, facets, text })
      || (groundedGrc && rule.label === GRC_HANDOFF_CUE),
    )
    .map((rule) => rule.label);

  return cues.length > 0 ? cues : ["SentryInsight: monitor"];
}

export function extractArticleCves(article: RenderableArticle | null | undefined): string[] {
  const text = `${article?.title || ""} ${article?.summary || ""} ${article?.link || ""}`;
  return Array.from(new Set(
    (text.match(/\bCVE-\d{4}-\d{4,}\b/gi) || []).map((cve) => cve.toUpperCase()),
  ));
}

export function getHandoffDestination(
  cue: string,
  article: RenderableArticle | undefined,
  currentInsightCves: Iterable<string> | null | undefined = null,
): string | undefined {
  if (cue === GRC_HANDOFF_CUE) {
    return GRC_REPORT_URL;
  }
  const destination = HANDOFF_DESTINATION_CONTRACT.destinations[cue];
  if (!destination || cue !== HANDOFF_DESTINATION_CONTRACT.cveContextCue) {
    return destination;
  }

  const cves = extractArticleCves(article);
  const knownCves = currentInsightCves === null || currentInsightCves === undefined
    ? null
    : currentInsightCves instanceof Set
      ? currentInsightCves
      : new Set(currentInsightCves);
  const cve = knownCves === null
    ? cves[0]
    : cves.find((candidate) => knownCves.has(candidate));
  return cve ? `${destination}#${cve.toLowerCase()}` : destination;
}

export function describeHandoffDestination(
  destination: string | undefined,
  currentInsightCves: Iterable<string> | null | undefined = null,
  options: {
    readonly cue?: string;
    readonly article?: RenderableArticle;
    readonly currentGrcFragments?: Iterable<string> | null;
  } = {},
): string {
  if (
    options.cue === GRC_HANDOFF_CUE
    && isGrcCitedArticle(options.article, options.currentGrcFragments)
  ) {
    return GRC_CITED_DESTINATION_LABEL;
  }
  const fragment = destination && new URL(destination).hash;
  if (!fragment) return "general report";
  const cve = fragment.slice(1).toUpperCase();
  return currentInsightCves == null ? `CVE reference: ${cve}` : `CVE analysis: ${cve}`;
}

export function getArticleTime(articleDate: unknown): number {
  return new Date(articleDate as string | number | Date).getTime();
}

function getSortableArticleTime(articleDate: unknown): number {
  const articleTime = getArticleTime(articleDate);
  if (!Number.isFinite(articleTime) || articleTime === INVALID_FEED_DATE_FALLBACK_TIME) {
    return Number.NEGATIVE_INFINITY;
  }

  return articleTime;
}

export function deriveAgeBucket(
  articleDate: unknown,
  generatedAt: Date | string | number = new Date(),
): AgeBucket {
  const now = new Date(generatedAt);
  const dateTime = getArticleTime(articleDate);
  if (!Number.isFinite(dateTime) || dateTime === INVALID_FEED_DATE_FALLBACK_TIME || !Number.isFinite(now.getTime())) {
    return {
      label: "Undated",
      detail: "date unavailable",
    };
  }

  const ageMs = Math.max(0, now.getTime() - dateTime);
  const ageMinutes = Math.floor(ageMs / (60 * 1000));
  const ageHours = Math.floor(ageMs / (60 * 60 * 1000));
  const ageDays = Math.floor(ageMs / (24 * 60 * 60 * 1000));

  const detail = ageHours < 1
    ? `${ageMinutes}m old`
    : ageHours < 24
      ? `${ageHours}h old`
      : `${ageDays}d old`;

  if (ageHours < 6) {
    return { label: "Fresh", detail };
  }

  if (ageDays < 4) {
    return { label: "Recent", detail };
  }

  return { label: "Older", detail };
}

export function collectFacetFilterOptions(
  newsItems: ReadonlyArray<RenderableArticle>,
  generatedAt: Date | string | number = new Date(),
): FacetFilterOptions {
  const severities = new Set<string>();
  const tags = new Set<string>();
  const vendors = new Set<string>();
  const ageBuckets = new Set<string>();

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
    handoffCues: HANDOFF_CUE_ORDER,
  };
}

export function collectSourceCoverage(
  newsItems: ReadonlyArray<unknown>,
  sourceNames: ReadonlyArray<string> = [],
): SourceCoverageItem[] {
  const counts = new Map<string, number>();
  sourceNames.forEach((source) => {
    if (source) {
      counts.set(source, 0);
    }
  });
  newsItems.forEach((article) => {
    if (!isPlainObject(article)) {
      return;
    }

    const source = Predicate.isString(article.source) && article.source
      ? article.source
      : "Unknown source";
    counts.set(source, (counts.get(source) || 0) + 1);
  });

  return Array.from(counts.entries())
    .map(([source, count]) => ({ source, count }))
    .sort((left, right) => right.count - left.count || left.source.localeCompare(right.source));
}

export function collectSourceSignalLegend(newsItems: ReadonlyArray<RenderableArticle>) {
  const presentSignals = new Set(newsItems.map((article) => deriveArticleFacets(article).sourceSignal));
  const signalOrder = SOURCE_SIGNAL_RULES.map((rule) => rule.label).concat("General source");

  return signalOrder
    .filter((label) => presentSignals.has(label))
    .map((label) => ({
      label,
      detail: SOURCE_SIGNAL_DETAILS[label],
    }));
}

export function collectHandoffCueLegend() {
  return HANDOFF_CUE_ORDER.map((label) => ({
    label,
    detail: HANDOFF_CUE_DETAILS[label],
  }));
}

export function collectOperatorLanes(
  newsItems: ReadonlyArray<RenderableArticle>,
  currentInsightCves: Iterable<string> | null | undefined = null,
  currentGrcFragments: Iterable<string> | null | undefined = null,
): OperatorLane[] {
  return OPERATOR_LANE_RULES.map((lane) => {
    const matchingArticles = newsItems
      .filter((article) => deriveHandoffCues(article, currentGrcFragments).includes(lane.cue))
      .sort((left, right) => getSortableArticleTime(right.date) - getSortableArticleTime(left.date));
    const latestArticle = matchingArticles[0];
    const destination = getHandoffDestination(lane.cue, latestArticle, currentInsightCves) || "";

    return {
      cue: lane.cue,
      label: lane.label,
      count: matchingArticles.length,
      latestTitle: latestArticle ? (latestArticle.title || "") : "",
      latestLink: latestArticle ? safeArticleLink(latestArticle.link) : "#",
      destination,
      destinationLabel: describeHandoffDestination(destination, currentInsightCves, {
        cue: lane.cue,
        article: latestArticle,
        currentGrcFragments,
      }),
    };
  }).filter((lane) => lane.count > 0);
}
