import fs from "node:fs";
import path from "node:path";
import contractSpec from "../contracts/reporting-connections-v1.json";
import { Predicate, isPlainObject, writeFileAtomicSync } from "./effect-runtime";
import { isVirtualEventPromotion } from "./feed-content-policy";
import { SITE_METADATA_CONTRACT } from "./generated-artifact-contracts";
import { emittedOrigin } from "./public-site";
import { articleFragment, normalizeArticleUrl } from "./reporting-identity";

export type ConnectionBasis = "same_cve" | "cites_prior_source" | "inferred_30d_thread";

export type AbstentionReason =
  | "same_source"
  | "not_strictly_earlier"
  | "outside_30d_window"
  | "no_distinctive_anchor"
  | "anchor_exceeds_frequency_bound"
  | "insufficient_corroboration";

export interface ConnectionCandidateItem {
  readonly url?: unknown;
  readonly link?: unknown;
  readonly issue_date?: string;
  readonly published_at?: string;
  readonly date?: string | Date | number;
  readonly title?: string;
  readonly summary?: string;
  readonly source_name?: string;
  readonly source?: string;
  readonly cves?: ReadonlyArray<string>;
  readonly referenced_urls?: ReadonlyArray<string>;
}

export interface PriorArchiveItem {
  readonly url: string;
  readonly reporting_fragment: string;
  readonly issue_date: string;
  readonly published_at: string;
  readonly title: string;
  readonly summary: string;
  readonly source_name: string;
  readonly cves: string[];
}

export interface CorpusAnchorStats {
  readonly corpus_size: number;
  readonly anchor_doc_counts: Readonly<Record<string, number>>;
}

export type ConnectionPairEvaluation =
  | {
      readonly connected: true;
      readonly basis: ConnectionBasis;
      readonly epistemic_label: string;
      readonly days_apart: number;
      readonly shared_terms: string[];
      readonly corroborating_terms: string[];
    }
  | {
      readonly connected: false;
      readonly reason: AbstentionReason;
    };

export interface ReportingConnection {
  readonly source_url: string;
  readonly source_reporting_fragment: string;
  readonly source_issue_date: string;
  readonly source_published_at: string;
  readonly source_title: string;
  readonly target_url: string;
  readonly target_reporting_fragment: string;
  readonly target_issue_date: string;
  readonly target_digest_item_url: string;
  readonly target_published_at: string;
  readonly target_title: string;
  readonly target_source_name: string;
  readonly basis: ConnectionBasis;
  readonly epistemic_label: string;
  readonly days_apart: number;
  readonly shared_terms: string[];
  readonly corroborating_terms: string[];
}

export interface Connections30dV1 {
  readonly schema_version: 1;
  readonly contract: "reporting-connections";
  readonly contract_version: 1;
  readonly issue_date: string;
  readonly generated_at: string;
  readonly window_days: 30;
  readonly archive_dates_scanned: string[];
  readonly prior_items_scanned: number;
  readonly epistemic_disclosure: string;
  readonly connections: ReportingConnection[];
}

export interface BuildReportingConnectionsOptions {
  readonly newsItems: ReadonlyArray<ConnectionCandidateItem>;
  readonly outputRoot?: string;
  readonly priorItems?: ReadonlyArray<PriorArchiveItem>;
  readonly archiveDatesScanned?: ReadonlyArray<string>;
  readonly generatedAt: Date | string | number;
  readonly siteOrigin?: string;
  readonly excludeCurrentUrls?: boolean;
  readonly maxConnectionsPerItem?: number;
  readonly onExtractAnchors?: () => void;
  readonly onEvaluatePair?: () => void;
}

export interface ValidateReportingConnectionsOptions {
  readonly newsData?: ReadonlyArray<unknown> | null;
  readonly feedInfo?: Record<string, unknown> | null;
  readonly repoRoot?: string | null;
  readonly siteOrigin?: string;
}

export const REPORTING_CONNECTIONS_SCHEMA_VERSION = 1 as const;
export const REPORTING_CONNECTIONS_CONTRACT_NAME = "reporting-connections" as const;
export const REPORTING_CONNECTIONS_CONTRACT_VERSION = 1 as const;
export const REPORTING_CONNECTIONS_WINDOW_DAYS = contractSpec.parameters.window_days as 30;
export const REPORTING_CONNECTIONS_MIN_DAYS_APART = contractSpec.parameters.min_days_apart;
export const REPORTING_CONNECTIONS_MAX_PER_ITEM = contractSpec.parameters.max_connections_per_item;
export const MAX_ANCHOR_DOC_COUNT = contractSpec.parameters.max_anchor_doc_count;
export const MAX_ANCHOR_DOC_RATIO = contractSpec.parameters.max_anchor_doc_ratio;
export const MIN_CORPUS_SIZE_FOR_RATIO = contractSpec.parameters.min_corpus_size_for_ratio;
export const EPISTEMIC_DISCLOSURE = contractSpec.parameters.epistemic_disclosure;

export const ALLOWED_CONNECTION_BASES: ReadonlyArray<ConnectionBasis> = Object.freeze([
  "same_cve",
  "cites_prior_source",
  "inferred_30d_thread",
]);

export const BASIS_PRIORITY: Readonly<Record<ConnectionBasis, number>> = Object.freeze({
  same_cve: 0,
  cites_prior_source: 1,
  inferred_30d_thread: 2,
});

export const EPISTEMIC_LABELS: Readonly<Record<ConnectionBasis, string>> = Object.freeze({
  same_cve: contractSpec.parameters.epistemic_labels.same_cve,
  cites_prior_source: contractSpec.parameters.epistemic_labels.cites_prior_source,
  inferred_30d_thread: contractSpec.parameters.epistemic_labels.inferred_30d_thread,
});

export const CONNECTIONS_TOP_LEVEL_KEYS = Object.freeze(
  [...contractSpec.schema.required_top_level_fields].sort(compareAscii),
);

export const CONNECTION_ENTRY_KEYS = Object.freeze(
  [...contractSpec.schema.required_connection_fields].sort(compareAscii),
);

const STOPWORDS = new Set<string>(contractSpec.normalization_and_tokenization.stopwords);
const GENERIC_SECURITY_TERMS = new Set<string>(
  contractSpec.normalization_and_tokenization.generic_security_terms,
);
const EXCLUDED_ANCHOR_TERMS = new Set<string>([...STOPWORDS, ...GENERIC_SECURITY_TERMS]);

const CORROBORATION_STOPWORDS = new Set<string>([
  ...STOPWORDS,
  "company",
  "companies",
  "organization",
  "organizations",
  "group",
  "groups",
  "team",
  "teams",
  "security",
  "cybersecurity",
  "users",
  "user",
  "customers",
  "customer",
  "data",
  "system",
  "systems",
  "service",
  "services",
  "researchers",
  "researcher",
  "threat",
  "actors",
  "actor",
  "hackers",
  "hacker",
  "attackers",
  "attacker",
  "dark",
  "reading",
  "bleeping",
  "computer",
  "editors",
  "news",
  "cover",
  "chance",
  "discuss",
  "didn",
  "video",
]);

const ISSUE_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const REPORTING_FRAGMENT_PATTERN = /^#reporting-[0-9a-f]{12}$/;
const CVE_MATCH_PATTERN = /\bCVE-\d{4}-\d{4,}\b/gi;
const CVE_TOKEN_PATTERN = /^cve-\d{4}-\d{4,}$/i;
const RAW_TOKEN_PATTERN = /[A-Za-z0-9]+(?:[._-][A-Za-z0-9]+)*/g;
const VERSION_NUMBER_PATTERN = /^\d+(?:\.\d+)*$/;
const IPV4_PATTERN = /^(?:\d{1,3}\.){3}\d{1,3}$/;
const INLINE_URL_PATTERN = /https?:\/\/[^\s<>)"'\]}]+/gi;
const ORDINAL_OR_UNIT_PATTERN = /^\d+(?:st|nd|rd|th|k|m|b|gb|mb|tb|kb|h|d|s|x)$/i;
const DOTTED_SUFFIX_EXCLUSION_PATTERN = /\.(?:com|org|net|edu|gov|io|co|uk|de|dll|exe|js|py|pdf)$/i;
const MS_PER_DAY = 86_400_000;

function compareAscii(left: string, right: string): number {
  return left < right ? -1 : left > right ? 1 : 0;
}

function normalizeSiteOrigin(siteOrigin: string = emittedOrigin("SentryDigest")): string {
  const parsed = new URL(siteOrigin);
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error("Site origin must use http or https");
  }
  const normalized = parsed.toString();
  return normalized.endsWith("/") ? normalized : `${normalized}/`;
}

export function isValidUtcDateString(value: unknown): value is string {
  if (!Predicate.isString(value) || !ISSUE_DATE_PATTERN.test(value)) {
    return false;
  }
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

export function calendarDaysBetween(laterDay: string, earlierDay: string): number {
  if (!isValidUtcDateString(laterDay) || !isValidUtcDateString(earlierDay)) {
    throw new Error(`Invalid UTC calendar date pair: ${laterDay} vs ${earlierDay}`);
  }
  const laterMs = Date.parse(`${laterDay}T00:00:00.000Z`);
  const earlierMs = Date.parse(`${earlierDay}T00:00:00.000Z`);
  return Math.round((laterMs - earlierMs) / MS_PER_DAY);
}

function resolveItemUtcDay(item: ConnectionCandidateItem): string | null {
  const timestamp = item.published_at ?? item.date;
  if (timestamp !== undefined && timestamp !== null && timestamp !== "") {
    const parsed = timestamp instanceof Date ? timestamp : new Date(timestamp as string | number);
    if (Number.isFinite(parsed.getTime())) {
      return parsed.toISOString().slice(0, 10);
    }
  }
  if (isValidUtcDateString(item.issue_date)) {
    return item.issue_date;
  }
  return null;
}

function resolveItemPublishedAtIso(item: ConnectionCandidateItem): string {
  const timestamp = item.published_at ?? item.date;
  if (timestamp !== undefined && timestamp !== null && timestamp !== "") {
    const parsed = timestamp instanceof Date ? timestamp : new Date(timestamp as string | number);
    if (Number.isFinite(parsed.getTime())) {
      return parsed.toISOString();
    }
  }
  if (isValidUtcDateString(item.issue_date)) {
    return `${item.issue_date}T00:00:00.000Z`;
  }
  throw new Error("Connection item must have a valid published_at, date, or issue_date");
}

function extractCves(item: ConnectionCandidateItem): string[] {
  const found = new Set<string>();
  if (Array.isArray(item.cves)) {
    for (const cve of item.cves) {
      if (Predicate.isString(cve) && CVE_TOKEN_PATTERN.test(cve.trim())) {
        found.add(cve.trim().toUpperCase());
      }
    }
  }
  const text = `${item.title ?? ""} ${item.summary ?? ""} ${String(item.url ?? item.link ?? "")}`;
  for (const match of text.match(CVE_MATCH_PATTERN) || []) {
    found.add(match.toUpperCase());
  }
  return Array.from(found).sort(compareAscii);
}

function extractNormalizedReferencedUrls(item: ConnectionCandidateItem): Set<string> {
  const urls = new Set<string>();
  const addCandidate = (raw: unknown): void => {
    if (!Predicate.isString(raw)) return;
    // Start only where a run of punctuation starts, so each run is read once.
    const trimmed = raw.trim().replace(/(?<![.,;:!?])[.,;:!?]+$/, "");
    if (!trimmed) return;
    try {
      urls.add(normalizeArticleUrl(trimmed));
    } catch {
      // Ignore malformed or non-http(s) outbound URL candidates.
    }
  };
  if (Array.isArray(item.referenced_urls)) {
    for (const candidate of item.referenced_urls) {
      addCandidate(candidate);
    }
  }
  const text = `${item.title ?? ""} ${item.summary ?? ""}`;
  for (const match of text.match(INLINE_URL_PATTERN) || []) {
    addCandidate(match);
  }
  return urls;
}

function stripPossessives(text: string): string {
  return text.replace(/['’]s\b/g, "");
}

function isGlobalIpv4(raw: string): boolean {
  if (!IPV4_PATTERN.test(raw)) return false;
  const parts = raw.split(".").map((part) => Number.parseInt(part, 10));
  if (parts.some((part) => !Number.isInteger(part) || part < 0 || part > 255)) {
    return false;
  }
  const [a, b] = parts;
  if (a === 0 || a === 10 || a === 127 || a >= 224) return false;
  if (a === 100 && b >= 64 && b <= 127) return false;
  if (a === 169 && b === 254) return false;
  if (a === 172 && b >= 16 && b <= 31) return false;
  if (a === 192 && b === 168) return false;
  return true;
}

function isStructuralEntity(raw: string): boolean {
  if (CVE_TOKEN_PATTERN.test(raw)) {
    return false;
  }
  if (raw.includes(".") && /[A-Za-z]/.test(raw)) {
    return true;
  }
  if (isGlobalIpv4(raw)) {
    return true;
  }
  if (/[A-Za-z]/.test(raw) && /[0-9]/.test(raw)) {
    if (!ORDINAL_OR_UNIT_PATTERN.test(raw)) {
      return true;
    }
  }
  if (/[a-z][A-Z]/.test(raw)) {
    return true;
  }
  if (raw.length >= 3 && raw === raw.toUpperCase() && /[A-Z]/.test(raw)) {
    return true;
  }
  return false;
}

export function normalizeAnchorKey(token: string): string {
  const lower = token.toLowerCase();
  if (
    lower.includes(".")
    && /[a-z]/.test(lower)
    && !DOTTED_SUFFIX_EXCLUSION_PATTERN.test(lower)
  ) {
    return lower.replace(/\./g, "");
  }
  return lower;
}

function extractSentenceCaseProperNouns(text: string, skipSentenceStarts: boolean): string[] {
  const cleaned = stripPossessives(text);
  const matches = Array.from(cleaned.matchAll(RAW_TOKEN_PATTERN));
  const out: string[] = [];
  for (let index = 0; index < matches.length; index += 1) {
    const match = matches[index];
    const raw = match[0];
    if (VERSION_NUMBER_PATTERN.test(raw) || CVE_TOKEN_PATTERN.test(raw)) {
      continue;
    }
    const lower = raw.toLowerCase();
    if (EXCLUDED_ANCHOR_TERMS.has(lower)) {
      continue;
    }
    if (isStructuralEntity(raw)) {
      out.push(raw);
      continue;
    }
    if (/^[A-Z]/.test(raw) && raw.length >= 4) {
      if (!skipSentenceStarts) {
        out.push(raw);
      } else {
        const startOffset = match.index ?? 0;
        const preceding = cleaned.slice(0, startOffset).trimEnd();
        const atStart =
          index === 0
          || /[.!?:"“—–(]$/.test(preceding);
        if (!atStart) {
          out.push(raw);
        }
      }
    }
  }
  return out;
}

function preferAnchorDisplay(existing: string | undefined, candidate: string): string {
  if (!existing) return candidate;
  const existingHasDot = existing.includes(".");
  const candidateHasDot = candidate.includes(".");
  if (candidateHasDot && !existingHasDot) return candidate;
  if (existingHasDot && !candidateHasDot) return existing;
  // Tokens never contain line breaks. Stopping at the next capital reads each part once.
  const existingHasMixed = /[a-z][A-Z]/.test(existing) || /[A-Z][^A-Z]*[a-z]/.test(existing);
  const candidateHasMixed = /[a-z][A-Z]/.test(candidate) || /[A-Z][^A-Z]*[a-z]/.test(candidate);
  if (candidateHasMixed && !existingHasMixed) return candidate;
  return existing;
}

export function extractDistinctiveAnchors(
  title: string | undefined,
  summary: string | undefined,
): Map<string, string> {
  const anchors = new Map<string, string>();
  const addAnchor = (raw: string): void => {
    const lower = raw.toLowerCase();
    if (lower.length < 2 || EXCLUDED_ANCHOR_TERMS.has(lower) || CVE_TOKEN_PATTERN.test(lower)) {
      return;
    }
    const key = normalizeAnchorKey(lower);
    if (key.length < 2 || EXCLUDED_ANCHOR_TERMS.has(key)) {
      return;
    }
    anchors.set(key, preferAnchorDisplay(anchors.get(key), raw));
  };

  const safeTitle = title ?? "";
  const safeSummary = summary ?? "";
  const cleanedTitle = stripPossessives(safeTitle);
  const titleTokens = cleanedTitle.match(RAW_TOKEN_PATTERN) || [];
  const alphaTitleTokens = titleTokens.filter((token) => /^[A-Za-z]{3,}$/.test(token));
  const lowercaseCount = alphaTitleTokens.filter((token) => token === token.toLowerCase()).length;
  const isSentenceCaseTitle = alphaTitleTokens.length > 0 && lowercaseCount / alphaTitleTokens.length >= 0.45;

  // 1. Structural entities from title and summary.
  for (const text of [safeTitle, safeSummary]) {
    const cleaned = stripPossessives(text);
    for (const raw of cleaned.match(RAW_TOKEN_PATTERN) || []) {
      if (VERSION_NUMBER_PATTERN.test(raw)) continue;
      if (isStructuralEntity(raw)) {
        addAnchor(raw);
      }
    }
  }

  // 2. Non-sentence-initial proper nouns from summary.
  for (const raw of extractSentenceCaseProperNouns(safeSummary, true)) {
    addAnchor(raw);
  }

  // 3. Proper nouns from sentence-case titles, or Title-Case title words confirmed capitalized in summary.
  if (isSentenceCaseTitle) {
    for (const raw of extractSentenceCaseProperNouns(safeTitle, false)) {
      addAnchor(raw);
    }
  } else {
    const summaryCapitalized = new Set<string>();
    for (const raw of stripPossessives(safeSummary).match(RAW_TOKEN_PATTERN) || []) {
      if (/^[A-Z]/.test(raw) && raw.length >= 4 && !EXCLUDED_ANCHOR_TERMS.has(raw.toLowerCase())) {
        summaryCapitalized.add(raw.toLowerCase());
      }
    }
    for (const raw of titleTokens) {
      if (/^[A-Z]/.test(raw) && raw.length >= 4 && summaryCapitalized.has(raw.toLowerCase())) {
        addAnchor(raw);
      }
    }
  }

  return anchors;
}

function stemCorroborationToken(token: string): string {
  if (token.length >= 6 && /^[a-z]+ies$/.test(token)) {
    return `${token.slice(0, -3)}y`;
  }
  if (
    token.length >= 5
    && /^[a-z]+$/.test(token)
    && token.endsWith("s")
    && !/(?:ss|us|is|os|ys)$/.test(token)
  ) {
    return token.slice(0, -1);
  }
  return token;
}

function extractCorroborationTokens(title: string | undefined, summary: string | undefined): Set<string> {
  const cleaned = stripPossessives(`${title ?? ""} ${summary ?? ""}`).toLowerCase();
  const tokens = new Set<string>();
  for (const token of cleaned.match(RAW_TOKEN_PATTERN) || []) {
    if (VERSION_NUMBER_PATTERN.test(token) || token.length < 3 || CVE_TOKEN_PATTERN.test(token)) {
      continue;
    }
    if (!CORROBORATION_STOPWORDS.has(token)) {
      tokens.add(stemCorroborationToken(token));
    }
    if (token.includes("-")) {
      for (const part of token.split("-")) {
        if (
          part.length >= 3
          && !VERSION_NUMBER_PATTERN.test(part)
          && !CORROBORATION_STOPWORDS.has(part)
        ) {
          tokens.add(stemCorroborationToken(part));
        }
      }
    }
  }
  return tokens;
}

function extractTitleAnchorKeys(title: string | undefined): Set<string> {
  const cleaned = stripPossessives(title ?? "").toLowerCase();
  const keys = new Set<string>();
  for (const token of cleaned.match(RAW_TOKEN_PATTERN) || []) {
    if (VERSION_NUMBER_PATTERN.test(token)) continue;
    keys.add(normalizeAnchorKey(token));
  }
  return keys;
}

interface PreparedConnectionItem {
  readonly item: ConnectionCandidateItem;
  readonly url: string;
  readonly day: string | null;
  readonly cves: ReadonlyArray<string>;
  readonly cveSet: ReadonlySet<string>;
  readonly anchors: ReadonlyMap<string, string>;
  referencedUrls: ReadonlySet<string> | null;
  titleKeys: ReadonlySet<string> | null;
  corroborationTokens: ReadonlySet<string> | null;
}

function prepareConnectionItem(
  item: ConnectionCandidateItem,
  onExtractAnchors?: () => void,
): PreparedConnectionItem {
  const url = normalizeArticleUrl(item.url ?? item.link);
  const cves = extractCves(item);
  onExtractAnchors?.();
  return {
    item,
    url,
    day: resolveItemUtcDay(item),
    cves,
    cveSet: new Set(cves),
    anchors: extractDistinctiveAnchors(item.title, item.summary),
    referencedUrls: null,
    titleKeys: null,
    corroborationTokens: null,
  };
}

function getPreparedReferencedUrls(prepared: PreparedConnectionItem): ReadonlySet<string> {
  if (prepared.referencedUrls === null) {
    prepared.referencedUrls = extractNormalizedReferencedUrls(prepared.item);
  }
  return prepared.referencedUrls;
}

function getPreparedTitleKeys(prepared: PreparedConnectionItem): ReadonlySet<string> {
  if (prepared.titleKeys === null) {
    prepared.titleKeys = extractTitleAnchorKeys(prepared.item.title);
  }
  return prepared.titleKeys;
}

function getPreparedCorroborationTokens(prepared: PreparedConnectionItem): ReadonlySet<string> {
  if (prepared.corroborationTokens === null) {
    prepared.corroborationTokens = extractCorroborationTokens(
      prepared.item.title,
      prepared.item.summary,
    );
  }
  return prepared.corroborationTokens;
}

function isBoundedAnchorKey(key: string, corpusStats: CorpusAnchorStats | null): boolean {
  if (!corpusStats) return true;
  const docCount = corpusStats.anchor_doc_counts[key] ?? 0;
  if (docCount > MAX_ANCHOR_DOC_COUNT) return false;
  if (
    corpusStats.corpus_size >= MIN_CORPUS_SIZE_FOR_RATIO
    && docCount / corpusStats.corpus_size > MAX_ANCHOR_DOC_RATIO
  ) {
    return false;
  }
  return true;
}

function evaluatePreparedConnectionPair(
  source: PreparedConnectionItem,
  target: PreparedConnectionItem,
  corpusStats: CorpusAnchorStats | null = null,
  onEvaluatePair?: () => void,
): ConnectionPairEvaluation {
  onEvaluatePair?.();
  if (source.url === target.url) {
    return { connected: false, reason: "same_source" };
  }

  if (!source.day || !target.day) {
    return { connected: false, reason: "not_strictly_earlier" };
  }

  const daysApart = calendarDaysBetween(source.day, target.day);
  if (daysApart < REPORTING_CONNECTIONS_MIN_DAYS_APART) {
    return { connected: false, reason: "not_strictly_earlier" };
  }
  if (daysApart > REPORTING_CONNECTIONS_WINDOW_DAYS) {
    return { connected: false, reason: "outside_30d_window" };
  }

  // Tier 1: exact shared CVE identifier
  const sharedCves = source.cves.filter((cve) => target.cveSet.has(cve));
  if (sharedCves.length > 0) {
    return {
      connected: true,
      basis: "same_cve",
      epistemic_label: EPISTEMIC_LABELS.same_cve,
      days_apart: daysApart,
      shared_terms: sharedCves,
      corroborating_terms: [],
    };
  }

  // Tier 2: deterministic normalized URL citation
  if (getPreparedReferencedUrls(source).has(target.url)) {
    return {
      connected: true,
      basis: "cites_prior_source",
      epistemic_label: EPISTEMIC_LABELS.cites_prior_source,
      days_apart: daysApart,
      shared_terms: [target.url],
      corroborating_terms: [],
    };
  }

  // Tier 3: bounded distinctive-anchor + corroboration thread inference
  const rawSharedKeys: string[] = [];
  for (const key of source.anchors.keys()) {
    if (target.anchors.has(key)) {
      rawSharedKeys.push(key);
    }
  }
  if (rawSharedKeys.length === 0) {
    return { connected: false, reason: "no_distinctive_anchor" };
  }

  const boundedKeys = rawSharedKeys.filter((key) => isBoundedAnchorKey(key, corpusStats));
  if (boundedKeys.length === 0) {
    return { connected: false, reason: "anchor_exceeds_frequency_bound" };
  }

  const sourceTitleKeys = getPreparedTitleKeys(source);
  const targetTitleKeys = getPreparedTitleKeys(target);
  const titleBothKeys = boundedKeys.filter(
    (key) => sourceTitleKeys.has(key) && targetTitleKeys.has(key),
  );
  const titleAny = boundedKeys.some(
    (key) => sourceTitleKeys.has(key) || targetTitleKeys.has(key),
  );

  const sourceCorr = getPreparedCorroborationTokens(source);
  const targetCorr = getPreparedCorroborationTokens(target);
  const anchorExclusions = new Set<string>();
  for (const key of boundedKeys) {
    anchorExclusions.add(key);
    const sDisplay = source.anchors.get(key);
    const tDisplay = target.anchors.get(key);
    if (sDisplay) anchorExclusions.add(stemCorroborationToken(sDisplay.toLowerCase()));
    if (tDisplay) anchorExclusions.add(stemCorroborationToken(tDisplay.toLowerCase()));
  }
  const sharedCorroborating = Array.from(sourceCorr)
    .filter((token) => targetCorr.has(token) && !anchorExclusions.has(token))
    .sort(compareAscii);

  const passesMultiAnchor =
    boundedKeys.length >= contractSpec.parameters.min_distinctive_anchors_without_title_both
    && titleAny;
  const passesSingleTitleAnchor =
    titleBothKeys.length >= 1
    && sharedCorroborating.length >= contractSpec.parameters.min_corroborating_terms_for_single_title_anchor;

  if (!passesMultiAnchor && !passesSingleTitleAnchor) {
    return { connected: false, reason: "insufficient_corroboration" };
  }

  const sharedTerms = Array.from(
    new Set(
      boundedKeys.map((key) =>
        preferAnchorDisplay(source.anchors.get(key), target.anchors.get(key) || key),
      ),
    ),
  ).sort(compareAscii);

  return {
    connected: true,
    basis: "inferred_30d_thread",
    epistemic_label: EPISTEMIC_LABELS.inferred_30d_thread,
    days_apart: daysApart,
    shared_terms: sharedTerms,
    corroborating_terms: sharedCorroborating,
  };
}

export function evaluateConnectionPair(
  source: ConnectionCandidateItem,
  target: ConnectionCandidateItem,
  corpusStats: CorpusAnchorStats | null = null,
): ConnectionPairEvaluation {
  return evaluatePreparedConnectionPair(
    prepareConnectionItem(source),
    prepareConnectionItem(target),
    corpusStats,
  );
}

export function loadPriorArchiveItems(
  outputRoot: string,
  activeIssueDate: string,
): {
  readonly archiveDatesScanned: string[];
  readonly priorItems: PriorArchiveItem[];
} {
  if (!isValidUtcDateString(activeIssueDate)) {
    throw new Error(`Invalid active issue date: ${String(activeIssueDate)}`);
  }
  const archiveRoot = path.join(outputRoot, "archive");
  if (!fs.existsSync(archiveRoot)) {
    return { archiveDatesScanned: [], priorItems: [] };
  }

  const candidateDates = fs
    .readdirSync(archiveRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && isValidUtcDateString(entry.name))
    .map((entry) => entry.name)
    .filter((issueDate) => {
      if (issueDate >= activeIssueDate) return false;
      const days = calendarDaysBetween(activeIssueDate, issueDate);
      return days >= REPORTING_CONNECTIONS_MIN_DAYS_APART && days <= REPORTING_CONNECTIONS_WINDOW_DAYS;
    })
    .sort(compareAscii);

  const archiveDatesScanned: string[] = [];
  const byUrl = new Map<string, PriorArchiveItem>();

  for (const issueDate of candidateDates) {
    const manifestPath = path.join(archiveRoot, issueDate, "index.json");
    if (!fs.existsSync(manifestPath)) continue;
    const raw = JSON.parse(fs.readFileSync(manifestPath, "utf8")) as unknown;
    if (!isPlainObject(raw) || !Array.isArray(raw.articles)) continue;
    archiveDatesScanned.push(issueDate);

    for (const rawArticle of raw.articles) {
      if (!isPlainObject(rawArticle) || isVirtualEventPromotion(rawArticle)) continue;
      if (!Predicate.isString(rawArticle.link) || !Predicate.isString(rawArticle.title)) continue;
      let normalizedUrl: string;
      try {
        normalizedUrl = normalizeArticleUrl(rawArticle.link);
      } catch {
        continue;
      }
      // Keep the earliest retained archive issue date where this URL appeared in the window.
      if (byUrl.has(normalizedUrl)) continue;
      const publishedAt = resolveItemPublishedAtIso({
        published_at: Predicate.isString(rawArticle.date) ? rawArticle.date : undefined,
        issue_date: issueDate,
      });
      const title = rawArticle.title.trim();
      const summary = Predicate.isString(rawArticle.summary) ? rawArticle.summary.trim() : "";
      const sourceName = Predicate.isString(rawArticle.source) ? rawArticle.source.trim() : "";
      if (!title || !sourceName) continue;

      byUrl.set(normalizedUrl, {
        url: normalizedUrl,
        reporting_fragment: `#${articleFragment(normalizedUrl)}`,
        issue_date: issueDate,
        published_at: publishedAt,
        title,
        summary,
        source_name: sourceName,
        cves: extractCves({ title, summary, url: normalizedUrl }),
      });
    }
  }

  return {
    archiveDatesScanned,
    priorItems: Array.from(byUrl.values()),
  };
}

function buildCorpusAnchorStatsFromPrepared(
  priorProfiles: ReadonlyArray<PreparedConnectionItem>,
): CorpusAnchorStats {
  const counts: Record<string, number> = {};
  for (const profile of priorProfiles) {
    for (const key of profile.anchors.keys()) {
      counts[key] = (counts[key] || 0) + 1;
    }
  }
  return {
    corpus_size: priorProfiles.length,
    anchor_doc_counts: counts,
  };
}

function appendIndexEntry(index: Map<string, number[]>, key: string, value: number): void {
  const bucket = index.get(key);
  if (bucket) {
    bucket.push(value);
  } else {
    index.set(key, [value]);
  }
}

function compareGlobalConnections(left: ReportingConnection, right: ReportingConnection): number {
  const sourceDiff = compareAscii(left.source_reporting_fragment, right.source_reporting_fragment);
  if (sourceDiff !== 0) return sourceDiff;
  return compareConnectionsForItem(left, right);
}

function compareConnectionsForItem(left: ReportingConnection, right: ReportingConnection): number {
  const basisDiff = BASIS_PRIORITY[left.basis] - BASIS_PRIORITY[right.basis];
  if (basisDiff !== 0) return basisDiff;

  const sharedDiff = right.shared_terms.length - left.shared_terms.length;
  if (sharedDiff !== 0) return sharedDiff;

  const corrDiff = right.corroborating_terms.length - left.corroborating_terms.length;
  if (corrDiff !== 0) return corrDiff;

  const daysDiff = left.days_apart - right.days_apart;
  if (daysDiff !== 0) return daysDiff;

  const dateDiff = compareAscii(right.target_issue_date, left.target_issue_date);
  if (dateDiff !== 0) return dateDiff;

  return compareAscii(left.target_reporting_fragment, right.target_reporting_fragment);
}

export function buildReportingConnections(
  options: BuildReportingConnectionsOptions,
): Connections30dV1 {
  const {
    newsItems,
    outputRoot,
    generatedAt,
    siteOrigin = emittedOrigin("SentryDigest"),
    excludeCurrentUrls = true,
    maxConnectionsPerItem = REPORTING_CONNECTIONS_MAX_PER_ITEM,
  } = options;
  if (!Array.isArray(newsItems)) {
    throw new Error("buildReportingConnections requires a newsItems array");
  }
  const parsedGeneratedAt = generatedAt instanceof Date ? generatedAt : new Date(generatedAt);
  if (!Number.isFinite(parsedGeneratedAt.getTime())) {
    throw new Error("buildReportingConnections requires a valid generatedAt timestamp");
  }
  const generatedAtIso = parsedGeneratedAt.toISOString();
  const activeIssueDate = generatedAtIso.slice(0, 10);
  const normalizedOrigin = normalizeSiteOrigin(siteOrigin);

  const loaded = options.priorItems
    ? {
        archiveDatesScanned: [...(options.archiveDatesScanned || [])].sort(compareAscii),
        priorItems: [...options.priorItems],
      }
    : outputRoot
      ? loadPriorArchiveItems(outputRoot, activeIssueDate)
      : { archiveDatesScanned: [], priorItems: [] };

  const currentUrlSet = new Set<string>();
  for (const item of newsItems) {
    try {
      currentUrlSet.add(normalizeArticleUrl(item.url ?? item.link));
    } catch {
      // Invalid URLs are caught by upstream news-data validation.
    }
  }

  const priorProfiles = loaded.priorItems.map((prior) =>
    prepareConnectionItem(prior, options.onExtractAnchors),
  );
  const corpusStats = buildCorpusAnchorStatsFromPrepared(priorProfiles);

  const priorByCve = new Map<string, number[]>();
  const priorByUrl = new Map<string, number[]>();
  const priorByBoundedAnchor = new Map<string, number[]>();
  for (let idx = 0; idx < priorProfiles.length; idx += 1) {
    const profile = priorProfiles[idx];
    if (excludeCurrentUrls && currentUrlSet.has(profile.url)) {
      continue;
    }
    appendIndexEntry(priorByUrl, profile.url, idx);
    for (const cve of profile.cves) {
      appendIndexEntry(priorByCve, cve, idx);
    }
    for (const key of profile.anchors.keys()) {
      if (isBoundedAnchorKey(key, corpusStats)) {
        appendIndexEntry(priorByBoundedAnchor, key, idx);
      }
    }
  }

  const allConnections: ReportingConnection[] = [];

  for (const item of newsItems) {
    if (isVirtualEventPromotion(item)) continue;
    let sourceUrl: string;
    try {
      sourceUrl = normalizeArticleUrl(item.url ?? item.link);
    } catch {
      continue;
    }
    const sourceTitle = Predicate.isString(item.title) ? item.title.trim() : "";
    if (!sourceTitle) continue;
    const sourcePublishedAt = resolveItemPublishedAtIso({
      ...item,
      issue_date: activeIssueDate,
    });
    const sourceFragment = `#${articleFragment(sourceUrl)}`;
    const sourceCandidate: ConnectionCandidateItem = {
      ...item,
      url: sourceUrl,
      issue_date: activeIssueDate,
      published_at: sourcePublishedAt,
      title: sourceTitle,
      summary: Predicate.isString(item.summary) ? item.summary.trim() : "",
    };
    const sourceProfile = prepareConnectionItem(sourceCandidate, options.onExtractAnchors);

    const candidateIndices = new Set<number>();
    for (const cve of sourceProfile.cves) {
      for (const idx of priorByCve.get(cve) || []) {
        candidateIndices.add(idx);
      }
    }
    for (const refUrl of getPreparedReferencedUrls(sourceProfile)) {
      for (const idx of priorByUrl.get(refUrl) || []) {
        candidateIndices.add(idx);
      }
    }
    for (const key of sourceProfile.anchors.keys()) {
      for (const idx of priorByBoundedAnchor.get(key) || []) {
        candidateIndices.add(idx);
      }
    }

    const itemMatches: ReportingConnection[] = [];
    for (const idx of candidateIndices) {
      const prior = loaded.priorItems[idx];
      if (prior.url === sourceUrl) continue;

      const evaluation = evaluatePreparedConnectionPair(
        sourceProfile,
        priorProfiles[idx],
        corpusStats,
        options.onEvaluatePair,
      );
      if (!evaluation.connected) continue;

      itemMatches.push({
        source_url: sourceUrl,
        source_reporting_fragment: sourceFragment,
        source_issue_date: activeIssueDate,
        source_published_at: sourcePublishedAt,
        source_title: sourceTitle,
        target_url: prior.url,
        target_reporting_fragment: prior.reporting_fragment,
        target_issue_date: prior.issue_date,
        target_digest_item_url: `${normalizedOrigin}archive/${prior.issue_date}/${prior.reporting_fragment}`,
        target_published_at: prior.published_at,
        target_title: prior.title,
        target_source_name: prior.source_name,
        basis: evaluation.basis,
        epistemic_label: evaluation.epistemic_label,
        days_apart: evaluation.days_apart,
        shared_terms: evaluation.shared_terms,
        corroborating_terms: evaluation.corroborating_terms,
      });
    }

    itemMatches.sort(compareConnectionsForItem);
    allConnections.push(...itemMatches.slice(0, maxConnectionsPerItem));
  }

  allConnections.sort(compareGlobalConnections);

  return {
    schema_version: REPORTING_CONNECTIONS_SCHEMA_VERSION,
    contract: REPORTING_CONNECTIONS_CONTRACT_NAME,
    contract_version: REPORTING_CONNECTIONS_CONTRACT_VERSION,
    issue_date: activeIssueDate,
    generated_at: generatedAtIso,
    window_days: REPORTING_CONNECTIONS_WINDOW_DAYS,
    archive_dates_scanned: loaded.archiveDatesScanned,
    prior_items_scanned: loaded.priorItems.length,
    epistemic_disclosure: EPISTEMIC_DISCLOSURE,
    connections: allConnections,
  };
}

export function groupConnectionsBySourceFragment(
  snapshot: Connections30dV1 | null | undefined,
): Map<string, ReportingConnection[]> {
  const map = new Map<string, ReportingConnection[]>();
  if (!snapshot || !Array.isArray(snapshot.connections)) {
    return map;
  }
  for (const connection of snapshot.connections) {
    const bareFragment = connection.source_reporting_fragment.replace(/^#/, "");
    const existing = map.get(bareFragment);
    if (existing) {
      existing.push(connection);
    } else {
      map.set(bareFragment, [connection]);
    }
  }
  return map;
}

export function formatConnectionBasisSummary(connection: ReportingConnection): string {
  const dayLabel = `${connection.days_apart}d earlier`;
  if (connection.basis === "same_cve") {
    return `${dayLabel} · ${connection.target_issue_date} · Same CVE: ${connection.shared_terms.join(", ")}`;
  }
  if (connection.basis === "cites_prior_source") {
    return `${dayLabel} · ${connection.target_issue_date} · Cited prior source`;
  }
  const shared = connection.shared_terms.length > 0
    ? `: ${connection.shared_terms.join(", ")}`
    : "";
  return `${dayLabel} · ${connection.target_issue_date} · Related (30d)${shared}`;
}

export function validateReportingConnections(
  payload: unknown,
  options: ValidateReportingConnectionsOptions = {},
): string[] {
  const failures: string[] = [];
  const siteOrigin = normalizeSiteOrigin(options.siteOrigin || SITE_METADATA_CONTRACT.publicSiteUrl);

  if (!isPlainObject(payload)) {
    failures.push("connections-30d.json must be a JSON object");
    return failures;
  }

  const actualKeys = Object.keys(payload).sort(compareAscii);
  if (JSON.stringify(actualKeys) !== JSON.stringify(CONNECTIONS_TOP_LEVEL_KEYS)) {
    failures.push("connections-30d.json has an unexpected top-level shape");
  }

  if (payload.schema_version !== REPORTING_CONNECTIONS_SCHEMA_VERSION) {
    failures.push("connections-30d.json schema_version must be 1");
  }
  if (payload.contract !== REPORTING_CONNECTIONS_CONTRACT_NAME) {
    failures.push('connections-30d.json contract must be "reporting-connections"');
  }
  if (payload.contract_version !== REPORTING_CONNECTIONS_CONTRACT_VERSION) {
    failures.push("connections-30d.json contract_version must be 1");
  }
  if (payload.window_days !== REPORTING_CONNECTIONS_WINDOW_DAYS) {
    failures.push("connections-30d.json window_days must be 30");
  }

  let validGeneratedAt: string | null = null;
  if (!Predicate.isString(payload.generated_at)) {
    failures.push("connections-30d.json generated_at must be an ISO-8601 UTC timestamp");
  } else {
    const parsed = new Date(payload.generated_at);
    if (!Number.isFinite(parsed.getTime()) || parsed.toISOString() !== payload.generated_at) {
      failures.push("connections-30d.json generated_at must be a valid canonical ISO-8601 UTC timestamp");
    } else {
      validGeneratedAt = payload.generated_at;
    }
  }

  const validIssueDate = isValidUtcDateString(payload.issue_date);
  if (!validIssueDate) {
    failures.push("connections-30d.json issue_date must be a valid UTC YYYY-MM-DD date");
  } else if (validGeneratedAt && validGeneratedAt.slice(0, 10) !== payload.issue_date) {
    failures.push("connections-30d.json issue_date must match the UTC date of generated_at");
  }

  if (options.feedInfo && Predicate.isString(options.feedInfo.lastUpdated)) {
    const feedInfoDate = new Date(options.feedInfo.lastUpdated);
    if (
      Number.isFinite(feedInfoDate.getTime())
      && validGeneratedAt
      && validGeneratedAt !== feedInfoDate.toISOString()
    ) {
      failures.push(
        `connections-30d.json generated_at ${validGeneratedAt} must match feed-info.json lastUpdated ${feedInfoDate.toISOString()}`,
      );
    }
  }

  if (!Predicate.isString(payload.epistemic_disclosure) || !payload.epistemic_disclosure.trim()) {
    failures.push("connections-30d.json epistemic_disclosure must be a non-empty string");
  }

  if (
    typeof payload.prior_items_scanned !== "number"
    || !Number.isInteger(payload.prior_items_scanned)
    || payload.prior_items_scanned < 0
  ) {
    failures.push("connections-30d.json prior_items_scanned must be a non-negative integer");
  }

  const scannedDateSet = new Set<string>();
  if (!Array.isArray(payload.archive_dates_scanned)) {
    failures.push("connections-30d.json archive_dates_scanned must be an array");
  } else {
    const dates = payload.archive_dates_scanned;
    const sortedUnique = Array.from(new Set(dates)).sort(compareAscii);
    if (JSON.stringify(dates) !== JSON.stringify(sortedUnique)) {
      failures.push("connections-30d.json archive_dates_scanned must be sorted and unique");
    }
    for (const dateValue of dates) {
      if (!isValidUtcDateString(dateValue)) {
        failures.push(`connections-30d.json archive_dates_scanned contains invalid date ${String(dateValue)}`);
        continue;
      }
      scannedDateSet.add(dateValue);
      if (validIssueDate) {
        const delta = calendarDaysBetween(payload.issue_date as string, dateValue);
        if (delta < REPORTING_CONNECTIONS_MIN_DAYS_APART || delta > REPORTING_CONNECTIONS_WINDOW_DAYS) {
          failures.push(
            `connections-30d.json archive_dates_scanned entry ${dateValue} must be strictly within 1..30 days before ${String(payload.issue_date)}`,
          );
        }
      }
    }
  }

  if (!Array.isArray(payload.connections)) {
    failures.push("connections-30d.json connections must be an array");
    return failures;
  }

  const currentUrlSet = new Set<string>();
  if (Array.isArray(options.newsData)) {
    for (const article of options.newsData) {
      if (isPlainObject(article) && Predicate.isString(article.link)) {
        try {
          currentUrlSet.add(normalizeArticleUrl(article.link));
        } catch {
          // Covered by news-data validation.
        }
      }
    }
  }

  const seenPairs = new Set<string>();
  const perSourceCounts = new Map<string, number>();

  payload.connections.forEach((rawConn, index) => {
    const label = `connections-30d.json connection ${index + 1}`;
    if (!isPlainObject(rawConn)) {
      failures.push(`${label} must be an object`);
      return;
    }

    const keys = Object.keys(rawConn).sort(compareAscii);
    if (JSON.stringify(keys) !== JSON.stringify(CONNECTION_ENTRY_KEYS)) {
      failures.push(`${label} has an unexpected shape`);
    }

    if (
      isVirtualEventPromotion({ title: rawConn.source_title, summary: "", link: rawConn.source_url })
      || isVirtualEventPromotion({ title: rawConn.target_title, summary: "", link: rawConn.target_url })
    ) {
      failures.push(`${label} must exclude virtual event promotions`);
    }

    let sourceUrl: string | null = null;
    let targetUrl: string | null = null;
    if (!Predicate.isString(rawConn.source_url)) {
      failures.push(`${label} source_url must be a canonical http(s) URL`);
    } else {
      try {
        const canonical = normalizeArticleUrl(rawConn.source_url);
        if (rawConn.source_url !== canonical) {
          failures.push(`${label} source_url must already be normalized to ${canonical}`);
        } else {
          sourceUrl = canonical;
        }
      } catch {
        failures.push(`${label} source_url must be a valid credential-free http(s) URL`);
      }
    }

    if (!Predicate.isString(rawConn.target_url)) {
      failures.push(`${label} target_url must be a canonical http(s) URL`);
    } else {
      try {
        const canonical = normalizeArticleUrl(rawConn.target_url);
        if (rawConn.target_url !== canonical) {
          failures.push(`${label} target_url must already be normalized to ${canonical}`);
        } else {
          targetUrl = canonical;
        }
      } catch {
        failures.push(`${label} target_url must be a valid credential-free http(s) URL`);
      }
    }

    if (sourceUrl && targetUrl) {
      if (sourceUrl === targetUrl) {
        failures.push(`${label} target_url must not equal source_url (same_source excluded)`);
      }
      const pairKey = `${sourceUrl}\0${targetUrl}`;
      if (seenPairs.has(pairKey)) {
        failures.push(`${label} duplicates a source/target connection pair`);
      }
      seenPairs.add(pairKey);
      const count = (perSourceCounts.get(sourceUrl) || 0) + 1;
      perSourceCounts.set(sourceUrl, count);
      if (count > REPORTING_CONNECTIONS_MAX_PER_ITEM) {
        failures.push(`${label} exceeds max ${REPORTING_CONNECTIONS_MAX_PER_ITEM} connections per source item`);
      }
      if (currentUrlSet.size > 0 && !currentUrlSet.has(sourceUrl)) {
        failures.push(`${label} source_url must belong to current news-data.json`);
      }
    }

    if (sourceUrl) {
      const expectedSourceFragment = `#${articleFragment(sourceUrl)}`;
      if (
        !Predicate.isString(rawConn.source_reporting_fragment)
        || !REPORTING_FRAGMENT_PATTERN.test(rawConn.source_reporting_fragment)
        || rawConn.source_reporting_fragment !== expectedSourceFragment
      ) {
        failures.push(`${label} source_reporting_fragment must match ${expectedSourceFragment}`);
      }
    }

    if (targetUrl) {
      const expectedTargetFragment = `#${articleFragment(targetUrl)}`;
      if (
        !Predicate.isString(rawConn.target_reporting_fragment)
        || !REPORTING_FRAGMENT_PATTERN.test(rawConn.target_reporting_fragment)
        || rawConn.target_reporting_fragment !== expectedTargetFragment
      ) {
        failures.push(`${label} target_reporting_fragment must match ${expectedTargetFragment}`);
      }
      if (isValidUtcDateString(rawConn.target_issue_date)) {
        const expectedDigestUrl = `${siteOrigin}archive/${rawConn.target_issue_date}/${expectedTargetFragment}`;
        if (rawConn.target_digest_item_url !== expectedDigestUrl) {
          failures.push(`${label} target_digest_item_url must match ${expectedDigestUrl}`);
        }
      }
    }

    if (!isValidUtcDateString(rawConn.source_issue_date)) {
      failures.push(`${label} source_issue_date must be a valid UTC YYYY-MM-DD date`);
    } else if (validIssueDate && rawConn.source_issue_date !== payload.issue_date) {
      failures.push(`${label} source_issue_date must match top-level issue_date`);
    }

    if (!isValidUtcDateString(rawConn.target_issue_date)) {
      failures.push(`${label} target_issue_date must be a valid UTC YYYY-MM-DD date`);
    } else {
      if (scannedDateSet.size > 0 && !scannedDateSet.has(rawConn.target_issue_date)) {
        failures.push(`${label} target_issue_date ${rawConn.target_issue_date} must be in archive_dates_scanned`);
      }
      if (validIssueDate) {
        const archiveDelta = calendarDaysBetween(payload.issue_date as string, rawConn.target_issue_date);
        if (archiveDelta < REPORTING_CONNECTIONS_MIN_DAYS_APART || archiveDelta > REPORTING_CONNECTIONS_WINDOW_DAYS) {
          failures.push(`${label} target_issue_date must be strictly earlier within 30 days of issue_date`);
        }
      }
    }

    for (const tsField of ["source_published_at", "target_published_at"] as const) {
      const val = rawConn[tsField];
      if (!Predicate.isString(val)) {
        failures.push(`${label} ${tsField} must be an ISO-8601 UTC timestamp`);
      } else {
        const parsed = new Date(val);
        if (!Number.isFinite(parsed.getTime()) || parsed.toISOString() !== val) {
          failures.push(`${label} ${tsField} must be a canonical ISO-8601 UTC timestamp`);
        }
      }
    }

    if (
      typeof rawConn.days_apart !== "number"
      || !Number.isInteger(rawConn.days_apart)
      || rawConn.days_apart < REPORTING_CONNECTIONS_MIN_DAYS_APART
      || rawConn.days_apart > REPORTING_CONNECTIONS_WINDOW_DAYS
    ) {
      failures.push(`${label} days_apart must be an integer between 1 and 30`);
    } else if (Predicate.isString(rawConn.source_published_at) && Predicate.isString(rawConn.target_published_at)) {
      const sDay = rawConn.source_published_at.slice(0, 10);
      const tDay = rawConn.target_published_at.slice(0, 10);
      if (isValidUtcDateString(sDay) && isValidUtcDateString(tDay)) {
        const expectedDelta = calendarDaysBetween(sDay, tDay);
        if (rawConn.days_apart !== expectedDelta) {
          failures.push(`${label} days_apart ${rawConn.days_apart} must match UTC calendar day delta ${expectedDelta}`);
        }
      }
    }

    if (
      !Predicate.isString(rawConn.basis)
      || !ALLOWED_CONNECTION_BASES.includes(rawConn.basis as ConnectionBasis)
    ) {
      failures.push(`${label} basis must be one of ${ALLOWED_CONNECTION_BASES.join(", ")}`);
    } else {
      const expectedLabel = EPISTEMIC_LABELS[rawConn.basis as ConnectionBasis];
      if (rawConn.epistemic_label !== expectedLabel) {
        failures.push(`${label} epistemic_label must match "${expectedLabel}"`);
      }
    }

    for (const strField of ["source_title", "target_title", "target_source_name"] as const) {
      if (!Predicate.isString(rawConn[strField]) || !rawConn[strField].trim()) {
        failures.push(`${label} ${strField} must be a non-empty string`);
      }
    }

    if (!Array.isArray(rawConn.shared_terms) || rawConn.shared_terms.length === 0) {
      failures.push(`${label} shared_terms must be a non-empty string array`);
    } else {
      const validStrings = rawConn.shared_terms.every((t) => Predicate.isString(t) && Boolean(t.trim()));
      const sortedUnique = Array.from(new Set(rawConn.shared_terms)).sort(compareAscii);
      if (!validStrings || JSON.stringify(rawConn.shared_terms) !== JSON.stringify(sortedUnique)) {
        failures.push(`${label} shared_terms must be a sorted unique non-empty string array`);
      }
    }

    if (!Array.isArray(rawConn.corroborating_terms)) {
      failures.push(`${label} corroborating_terms must be an array`);
    } else {
      const validStrings = rawConn.corroborating_terms.every((t) => Predicate.isString(t) && Boolean(t.trim()));
      const sortedUnique = Array.from(new Set(rawConn.corroborating_terms)).sort(compareAscii);
      if (!validStrings || JSON.stringify(rawConn.corroborating_terms) !== JSON.stringify(sortedUnique)) {
        failures.push(`${label} corroborating_terms must be a sorted unique string array`);
      }
    }
  });

  if (options.repoRoot && Array.isArray(options.newsData) && validGeneratedAt) {
    const archiveRoot = path.join(options.repoRoot, "archive");
    if (fs.existsSync(archiveRoot)) {
      const expected = buildReportingConnections({
        outputRoot: options.repoRoot,
        newsItems: options.newsData.filter((item): item is ConnectionCandidateItem => isPlainObject(item)),
        generatedAt: validGeneratedAt,
        siteOrigin,
      });
      if (JSON.stringify(payload) !== JSON.stringify(expected)) {
        failures.push("connections-30d.json must match deterministic 30-day archive connection output");
      }
    }
  }

  return failures;
}

export function writeReportingConnectionsArtifact(options: {
  readonly outputRoot?: string;
  readonly connectionsPath?: string;
  readonly newsItems: ReadonlyArray<ConnectionCandidateItem>;
  readonly generatedAt: Date | string | number;
  readonly siteOrigin?: string;
  readonly snapshot?: Connections30dV1;
}): Connections30dV1 {
  const outputRoot = options.outputRoot || path.resolve(__dirname, "..");
  const connectionsPath = options.connectionsPath || path.join(outputRoot, "connections-30d.json");
  const snapshot = options.snapshot || buildReportingConnections({
    outputRoot,
    newsItems: options.newsItems,
    generatedAt: options.generatedAt,
    siteOrigin: options.siteOrigin,
  });
  const nextBytes = `${JSON.stringify(snapshot, null, 2)}\n`;
  if (!fs.existsSync(connectionsPath) || fs.readFileSync(connectionsPath, "utf8") !== nextBytes) {
    writeFileAtomicSync(connectionsPath, nextBytes);
  }
  return snapshot;
}
