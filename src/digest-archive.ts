import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { Result, Schema, isPlainObject, writeFileAtomicSync } from "./effect-runtime";
import { articleFragment, normalizeArticleUrl } from "./reporting-identity";
import {
  assertInsightSyncContext,
  currentInsightEditions,
  loadInsightSyncContext,
  type InsightSyncContext,
} from "./insight-sync-context";
import {
  generateHTML,
  extractArticleCves,
  type ArchiveIssueSummary,
  type RenderableArticle,
} from "./render-news-html";
import { assertNoVirtualEventPromotions } from "./feed-content-policy";
import { emittedOrigin } from "./public-site";
import {
  ArchiveManifestSchema,
  type ArchiveArticle,
} from "./generated-artifact-contracts";
import {
  getCurrentInsightCves,
  assertInsightEditions,
  type InsightEditions,
  loadCurrentInsightFindings,
} from "./current-insight-findings";
import {
  getCurrentGrcFragments,
  loadCurrentGrcFindings,
} from "./current-grc-findings";
import { loadGrcSyncContext } from "./grc-sync-context";
import { writeDigestBundleArtifacts } from "./digest-bundle";
import {
  buildReportingConnections,
  groupConnectionsBySourceFragment,
  writeReportingConnectionsArtifact,
} from "./reporting-connections";
import {
  buildExploitationSignals,
  loadPreservedExploitationTelemetry,
  writeExploitationSignalsArtifact,
} from "./exploitation-signals";
import {
  buildCveDiscoveryLeads,
  writeCveDiscoveryLeadsArtifact,
} from "./cve-discovery-leads";
import type { DescribedSourceHealth } from "./source-health";

export { articleFragment, normalizeArticleUrl };

export const PUBLIC_ROOT = emittedOrigin("SentryDigest");

export interface DigestArchiveManifestV1 {
  readonly schema_version: 1;
  readonly issue_date: string;
  readonly generated_at: string;
  readonly articles: ArchiveArticle[];
}

export interface DigestArchiveManifestV2 {
  readonly schema_version: 2;
  readonly issue_date: string;
  readonly generated_at: string;
  readonly insight_context: InsightSyncContext;
  readonly insight_editions?: InsightEditions;
  readonly articles: ArchiveArticle[];
}

export type DigestArchiveManifest = DigestArchiveManifestV1 | DigestArchiveManifestV2;

const decodeArchiveManifest = Schema.decodeUnknownResult(ArchiveManifestSchema);

const ARCHIVE_RENDER_CACHE_VERSION = 2;
const ARCHIVE_RENDER_CACHE_FILENAME = "digest-archive-v1.json";
const MAX_RENDER_CACHE_ENTRIES = 512;
const ARCHIVE_CVE_PATTERN = /\bCVE-\d{4}-\d{4,}\b/gi;
const TOOL_ROOT = path.resolve(__dirname, "..");
// Every local file that can change a cached page or its summary. A missing entry lets
// a cached page survive a change to that file.
export const RENDERER_DIGEST_FILES = [
  "scripts/digest-archive.js",
  "scripts/render-news-html.js",
  "scripts/render-reader-script.js",
  "scripts/article-facets.js",
  "scripts/generated-artifact-contracts.js",
  "scripts/public-site.js",
  "scripts/source-health.js",
  "scripts/source-config-contract.js",
  "scripts/reporting-identity.js",
  "scripts/reporting-connections.js",
  "scripts/current-insight-findings.js",
  "scripts/current-grc-findings.js",
  "scripts/exploitation-signals.js",
  "scripts/exploitation-signal-model.js",
  "scripts/exploitation-telemetry.js",
  "scripts/validate-exploitation-signals.js",
  "scripts/feed-content-policy.js",
  "scripts/insight-sync-context.js",
  "scripts/effect-runtime.js",
  "publication/site.json",
  "publication/kit/config.js",
  "publication/kit/_runtime.js",
] as const;

interface ArchiveRenderCacheEntry {
  readonly htmlSha256: string;
  readonly articleCount: number;
  readonly sources: ReadonlyArray<string>;
  readonly cves: ReadonlyArray<string>;
  readonly headlines: ReadonlyArray<string>;
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

function sha256Buffer(data: string | Buffer): string {
  return crypto.createHash("sha256").update(data).digest("hex");
}

function resolveCacheDir(): string {
  const configured = process.env.SENTRYDIGEST_CACHE_DIR?.trim();
  if (configured) {
    return path.resolve(configured);
  }
  return path.join(TOOL_ROOT, ".cache");
}

function computeRendererDigest(): string {
  const hash = crypto.createHash("sha256");
  hash.update(`v${ARCHIVE_RENDER_CACHE_VERSION}\0${PUBLIC_ROOT}\0`);
  for (const relativePath of RENDERER_DIGEST_FILES) {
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

function loadArchiveRenderCache(cachePath: string): Map<string, ArchiveRenderCacheEntry> {
  const entries = new Map<string, ArchiveRenderCacheEntry>();
  try {
    if (!fs.existsSync(cachePath)) {
      return entries;
    }
    const parsed = JSON.parse(fs.readFileSync(cachePath, "utf8")) as unknown;
    if (
      !isPlainObject(parsed)
      || parsed.version !== ARCHIVE_RENDER_CACHE_VERSION
      || !isPlainObject(parsed.entries)
    ) {
      return entries;
    }
    for (const [key, value] of Object.entries(parsed.entries)) {
      if (
        isPlainObject(value)
        && typeof value.htmlSha256 === "string"
        && typeof value.articleCount === "number"
        && Number.isInteger(value.articleCount)
        && value.articleCount >= 0
        && isStringArray(value.sources)
        && isStringArray(value.cves)
        && isStringArray(value.headlines)
      ) {
        entries.set(key, {
          htmlSha256: value.htmlSha256,
          articleCount: value.articleCount,
          sources: value.sources,
          cves: value.cves,
          headlines: value.headlines,
        });
      }
    }
  } catch {
    // Degrade silently to uncached rendering when cache is unreadable or corrupt.
  }
  return entries;
}

function saveArchiveRenderCache(
  cachePath: string,
  entries: Map<string, ArchiveRenderCacheEntry>,
): void {
  try {
    while (entries.size > MAX_RENDER_CACHE_ENTRIES) {
      const oldestKey = entries.keys().next().value;
      if (oldestKey === undefined) break;
      entries.delete(oldestKey);
    }
    const payload = {
      version: ARCHIVE_RENDER_CACHE_VERSION,
      entries: Object.fromEntries(entries),
    };
    writeFileAtomicSync(cachePath, `${JSON.stringify(payload)}\n`);
  } catch {
    // Degrade silently when the cache path cannot be written.
  }
}

function writeFileIfChangedSync(filePath: string, content: string | Buffer): boolean {
  const nextBytes = Buffer.isBuffer(content) ? content : Buffer.from(content, "utf8");
  if (fs.existsSync(filePath)) {
    const existingBytes = fs.readFileSync(filePath);
    if (existingBytes.equals(nextBytes)) {
      return false;
    }
  }
  writeFileAtomicSync(filePath, nextBytes);
  return true;
}

function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function validateArticle(article: unknown, index: number): ArchiveArticle {
  const candidate = (article ?? {}) as Record<string, unknown>;
  assertNoVirtualEventPromotions([candidate]);
  const label = `Digest article ${index + 1}`;
  for (const field of ["title", "source", "link", "date"] as const) {
    if (!String(candidate[field] ?? "").trim()) {
      throw new Error(`${label} is missing ${field}`);
    }
  }
  const date = new Date(candidate.date as string | number | Date);
  if (!Number.isFinite(date.getTime())) {
    throw new Error(`${label} has an invalid date`);
  }
  const link = normalizeArticleUrl(candidate.link);
  return {
    id: articleFragment(link),
    title: String(candidate.title).trim(),
    link,
    date: date.toISOString(),
    source: String(candidate.source).trim(),
    summary: String(candidate.summary ?? "").trim(),
    firstSeen: candidate.firstSeen
      ? new Date(candidate.firstSeen as string | number | Date).toISOString()
      : undefined,
  };
}

export const canonicalArchiveArticle = validateArticle;

export function listDigestIssueDates(outputRoot: string): string[] {
  const archiveRoot = path.join(outputRoot, "archive");
  return fs.existsSync(archiveRoot)
    ? fs
        .readdirSync(archiveRoot, { withFileTypes: true })
        .filter((entry) => entry.isDirectory() && /^\d{4}-\d{2}-\d{2}$/.test(entry.name))
        .map((entry) => entry.name)
        .sort()
    : [];
}

export function summarizeArchiveIssue(
  issueDate: string,
  articles: ReadonlyArray<RenderableArticle>,
): ArchiveIssueSummary {
  const sources = new Set<string>();
  const cves = new Set<string>();
  const headlines: string[] = [];
  const seenHeadlines = new Set<string>();

  for (const article of articles) {
    const source = typeof article.source === "string" ? article.source.trim() : "";
    if (source) {
      sources.add(source);
    }
    const title = typeof article.title === "string" ? article.title.trim() : "";
    if (title && !seenHeadlines.has(title)) {
      seenHeadlines.add(title);
      headlines.push(title);
    }
    const summary = typeof article.summary === "string" ? article.summary : "";
    const cveMatches = `${title} ${summary}`.match(ARCHIVE_CVE_PATTERN);
    if (cveMatches) {
      for (const match of cveMatches) {
        cves.add(match.toUpperCase());
      }
    }
  }

  return {
    issue_date: issueDate,
    article_count: articles.length,
    sources: Array.from(sources).sort(),
    cves: Array.from(cves).sort(),
    headlines,
  };
}

export function renderArchiveIndex(issues: ReadonlyArray<ArchiveIssueSummary>): string {
  return generateHTML([], { view: { kind: "archive", issues } });
}

export function writeArchiveIndex(
  outputRoot: string,
  precomputedIssues?: ReadonlyArray<ArchiveIssueSummary>,
): string[] {
  const issues: ArchiveIssueSummary[] = precomputedIssues
    ? [...precomputedIssues]
    : listDigestIssueDates(outputRoot).map((issueDate) => {
        const manifest = JSON.parse(
          fs.readFileSync(path.join(outputRoot, "archive", issueDate, "index.json"), "utf8"),
        ) as { articles: RenderableArticle[] };
        return summarizeArchiveIssue(issueDate, manifest.articles);
      });
  writeFileIfChangedSync(path.join(outputRoot, "archive", "index.html"), renderArchiveIndex(issues));
  return issues.map((issue) => issue.issue_date);
}

export function renderArchivePage(
  manifest: {
    readonly schema_version: number;
    readonly issue_date: string;
    readonly generated_at?: string;
    readonly insight_context?: unknown;
    readonly insight_editions?: unknown;
    readonly articles: ReadonlyArray<RenderableArticle>;
  },
  retainedIssueDates: ReadonlyArray<string> = [],
): string {
  const insightContext =
    manifest.schema_version >= 2 ? assertInsightSyncContext(manifest.insight_context) : undefined;
  return generateHTML(manifest.articles, {
    generatedAt: manifest.generated_at ? new Date(manifest.generated_at) : new Date(0),
    insightContext,
    retainedIssueDates,
    // Historical context stamps do not contain a verified current finding set.
    currentInsightCves: null,
    view: {
      kind: "issue",
      issueDate: manifest.issue_date,
      insightEditions: manifest.insight_editions === undefined
        ? undefined
        : assertInsightEditions(manifest.insight_editions, manifest.generated_at || ""),
    },
  });
}

function decodeExistingManifestBytes(
  rawBytes: Buffer | null,
  issueDate: string,
): DigestArchiveManifest {
  if (rawBytes === null) {
    return { schema_version: 1, issue_date: issueDate, generated_at: "", articles: [] };
  }
  const raw = JSON.parse(rawBytes.toString("utf8")) as unknown;
  const decoded = decodeArchiveManifest(raw);
  if (Result.isFailure(decoded) || decoded.success.issue_date !== issueDate) {
    throw new Error(`Existing digest archive ${issueDate} does not satisfy a supported schema version`);
  }
  if (decoded.success.schema_version === 2) {
    assertInsightSyncContext(decoded.success.insight_context);
    if (decoded.success.insight_editions !== undefined) {
      assertInsightEditions(decoded.success.insight_editions, decoded.success.generated_at);
    }
  }
  return raw as DigestArchiveManifest;
}

function loadExistingManifest(manifestPath: string, issueDate: string): DigestArchiveManifest {
  const rawBytes = fs.existsSync(manifestPath) ? fs.readFileSync(manifestPath) : null;
  return decodeExistingManifestBytes(rawBytes, issueDate);
}

// Refresh presentation only. Retained manifests remain the source of truth.
export function refreshArchivePresentation(outputRoot: string): string[] {
  const issueDates = listDigestIssueDates(outputRoot);
  if (issueDates.length === 0) {
    return issueDates;
  }

  const cachePath = path.join(resolveCacheDir(), ARCHIVE_RENDER_CACHE_FILENAME);
  const cacheEntries = loadArchiveRenderCache(cachePath);
  const rendererDigest = computeRendererDigest();
  const issueSummaries: ArchiveIssueSummary[] = [];
  let cacheDirty = false;

  for (let index = 0; index < issueDates.length; index += 1) {
    const issueDate = issueDates[index];
    const issueRoot = path.join(outputRoot, "archive", issueDate);
    const manifestPath = path.join(issueRoot, "index.json");
    const htmlPath = path.join(issueRoot, "index.html");
    const manifestBytes = fs.existsSync(manifestPath) ? fs.readFileSync(manifestPath) : null;
    const existingHtmlBytes = fs.existsSync(htmlPath) ? fs.readFileSync(htmlPath) : null;

    let cacheKey: string | null = null;
    if (manifestBytes !== null) {
      const prevDate = index > 0 ? issueDates[index - 1] : null;
      const nextDate = index + 1 < issueDates.length ? issueDates[index + 1] : null;
      const hash = crypto.createHash("sha256");
      hash.update(`v${ARCHIVE_RENDER_CACHE_VERSION}\0`);
      hash.update(rendererDigest);
      hash.update(`\0${issueDate}\0`);
      hash.update(JSON.stringify([prevDate, nextDate]));
      hash.update("\0");
      hash.update(manifestBytes);
      cacheKey = hash.digest("hex");

      const cached = cacheEntries.get(cacheKey);
      if (
        cached
        && existingHtmlBytes !== null
        && sha256Buffer(existingHtmlBytes) === cached.htmlSha256
      ) {
        // Refresh insertion order for bounded LRU eviction.
        cacheEntries.delete(cacheKey);
        cacheEntries.set(cacheKey, cached);
        issueSummaries.push({
          issue_date: issueDate,
          article_count: cached.articleCount,
          sources: cached.sources,
          cves: cached.cves,
          headlines: cached.headlines,
        });
        continue;
      }
    }

    const manifest = decodeExistingManifestBytes(manifestBytes, issueDate);
    const htmlBytes = Buffer.from(renderArchivePage(manifest, issueDates), "utf8");
    if (existingHtmlBytes === null || !existingHtmlBytes.equals(htmlBytes)) {
      writeFileAtomicSync(htmlPath, htmlBytes);
    }
    const summary = summarizeArchiveIssue(issueDate, manifest.articles);
    if (cacheKey !== null) {
      cacheEntries.delete(cacheKey);
      cacheEntries.set(cacheKey, {
        htmlSha256: sha256Buffer(htmlBytes),
        articleCount: summary.article_count,
        sources: summary.sources ?? [],
        cves: summary.cves ?? [],
        headlines: summary.headlines ?? [],
      });
      cacheDirty = true;
    }
    issueSummaries.push(summary);
  }

  writeArchiveIndex(outputRoot, issueSummaries);
  if (cacheDirty) {
    saveArchiveRenderCache(cachePath, cacheEntries);
  }
  return issueDates;
}

function writeSitemap(outputRoot: string, precomputedIssueDates?: ReadonlyArray<string>): void {
  const issueDates = precomputedIssueDates ? [...precomputedIssueDates] : listDigestIssueDates(outputRoot);
  const urls = [
    PUBLIC_ROOT,
    `${PUBLIC_ROOT}archive/`,
    ...issueDates.map((date) => `${PUBLIC_ROOT}archive/${date}/`),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((url) => `  <url>\n    <loc>${escapeHtml(url)}</loc>\n    <changefreq>daily</changefreq>\n  </url>`).join("\n")}\n</urlset>\n`;
  writeFileIfChangedSync(path.join(outputRoot, "sitemap.xml"), xml);
}

export function writeDigestArchive(options: {
  readonly newsItems: unknown;
  readonly outputRoot: string;
  readonly generatedAt: Date | string | number;
  readonly insightContext: unknown;
  readonly currentInsightCves?: ReadonlySet<string> | null;
}): {
  readonly issueDate: string;
  readonly issueRoot: string;
  readonly issueDates: string[];
  readonly articleCount: number;
} {
  const { newsItems, outputRoot, generatedAt, insightContext } = options;
  if (!Array.isArray(newsItems)) {
    throw new Error("Digest archive input must be an array");
  }
  if (newsItems.length === 0) {
    throw new Error("Digest archive input must be a non-empty array");
  }
  const generated = new Date(generatedAt);
  if (!Number.isFinite(generated.getTime())) {
    throw new Error("Digest archive generatedAt must be a valid timestamp");
  }
  const validatedInsightContext = assertInsightSyncContext(insightContext);
  const issueDate = generated.toISOString().slice(0, 10);
  const issueRoot = path.join(outputRoot, "archive", issueDate);
  const manifestPath = path.join(issueRoot, "index.json");
  const previous = loadExistingManifest(manifestPath, issueDate);
  const byLink = new Map<string, ArchiveArticle>(
    previous.articles.map((article) => [
      normalizeArticleUrl(article.link),
      validateArticle(article, 0),
    ]),
  );
  newsItems.map(validateArticle).forEach((article) => byLink.set(article.link, article));
  const articles = Array.from(byLink.values()).sort(
    (left, right) => right.date.localeCompare(left.date) || left.link.localeCompare(right.link),
  );
  // Preserve the edition that first verified each reference as stories accumulate
  // throughout the day. A later sync may no longer contain those findings.
  const editions = { ...(previous.schema_version === 2 && previous.insight_editions) };
  const current = currentInsightEditions(validatedInsightContext, options.currentInsightCves);
  for (const article of articles) {
    const [cve] = extractArticleCves(article);
    if (cve && current[cve]) editions[cve] ??= current[cve];
  }
  const manifest: DigestArchiveManifestV2 = {
    schema_version: 2,
    issue_date: issueDate,
    generated_at: generated.toISOString(),
    insight_context: validatedInsightContext,
    insight_editions: editions,
    articles,
  };
  fs.mkdirSync(issueRoot, { recursive: true });
  writeFileIfChangedSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
  const issueDates = refreshArchivePresentation(outputRoot);
  writeSitemap(outputRoot, issueDates);
  return { issueDate, issueRoot, issueDates, articleCount: articles.length };
}

export function runDigestArchive(options: {
  readonly outputRoot?: string;
  readonly presentationOnly?: boolean;
} = {}): { readonly issueDates: string[] } {
  const outputRoot = options.outputRoot || path.resolve(__dirname, "..");
  const presentationOnly = options.presentationOnly ?? false;
  const newsItems = JSON.parse(fs.readFileSync(path.join(outputRoot, "news-data.json"), "utf8")) as RenderableArticle[];
  const feedInfo = JSON.parse(fs.readFileSync(path.join(outputRoot, "feed-info.json"), "utf8")) as {
    lastUpdated: string;
    sources?: string[];
    sourceHealth?: DescribedSourceHealth[];
  };
  const configPath = path.join(outputRoot, "config/news-sources.json");
  const config = fs.existsSync(configPath)
    ? (JSON.parse(fs.readFileSync(configPath, "utf8")) as {
        sources?: Array<{
          name?: unknown;
          url?: unknown;
          enabled?: unknown;
          type?: unknown;
          lastContributedAt?: string | null;
        }>;
        settings?: { lastUpdated?: unknown };
      })
    : null;
  const insightSnapshotPath = path.join(outputRoot, "sentryinsight-findings.json");
  const insightContextPath = path.join(outputRoot, "sentryinsight-context.json");
  const grcSnapshotPath = path.join(outputRoot, "grcinsight-findings.json");
  const grcContextPath = path.join(outputRoot, "grcinsight-context.json");
  const insightContext = loadInsightSyncContext(insightContextPath);
  const grcSyncContext = fs.existsSync(grcContextPath)
    ? loadGrcSyncContext(grcContextPath)
    : null;
  const generatedAt = new Date(feedInfo.lastUpdated);
  const currentInsightCves = fs.existsSync(insightSnapshotPath)
    ? getCurrentInsightCves(loadCurrentInsightFindings(insightSnapshotPath), generatedAt)
    : null;
  const result = presentationOnly
    ? { issueDates: refreshArchivePresentation(outputRoot) }
    : writeDigestArchive({
        newsItems,
        outputRoot,
        generatedAt,
        currentInsightCves,
        insightContext,
      });
  const currentGrcFragments = fs.existsSync(grcSnapshotPath)
    ? getCurrentGrcFragments(loadCurrentGrcFindings(grcSnapshotPath), generatedAt)
    : null;
  const connectionsSnapshot = buildReportingConnections({
    outputRoot,
    newsItems,
    generatedAt,
  });
  const priorConnectionsByFragment = groupConnectionsBySourceFragment(connectionsSnapshot);
  const preservedTelemetry = loadPreservedExploitationTelemetry(
    path.join(outputRoot, "cve-signals.json"),
    generatedAt.toISOString().slice(0, 10),
  );
  const exploitationSignals = buildExploitationSignals({
    outputRoot,
    newsItems,
    generatedAt,
    telemetry: preservedTelemetry,
  });
  writeReportingConnectionsArtifact({
    outputRoot,
    newsItems,
    generatedAt,
    snapshot: connectionsSnapshot,
  });
  writeExploitationSignalsArtifact({
    outputRoot,
    snapshot: exploitationSignals,
  });
  const cveDiscoveryLeads = buildCveDiscoveryLeads({
    outputRoot,
    newsItems,
    cveSignals: exploitationSignals,
    config,
    generatedAt,
  });
  writeCveDiscoveryLeadsArtifact({
    outputRoot,
    snapshot: cveDiscoveryLeads,
  });
  writeFileIfChangedSync(
    path.join(outputRoot, "index.html"),
    generateHTML(newsItems, {
      currentInsightCves,
      currentGrcFragments,
      exploitationSignals,
      cveDiscoveryLeads,
      generatedAt,
      insightContext,
      grcSyncContext,
      priorConnectionsByFragment,
      retainedIssueDates: result.issueDates,
      sourceHealth: feedInfo.sourceHealth,
    }),
  );
  writeDigestBundleArtifacts({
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
    cveDiscoveryLeads,
  });
  return { issueDates: result.issueDates };
}

function main(): void {
  const result = runDigestArchive({
    presentationOnly: process.argv.includes("--presentation-only"),
  });
  console.log(`Rendered reader and ${result.issueDates.length} retained issues`);
}

if (require.main === module) {
  try {
    main();
  } catch (error) {
    console.error(`Error generating digest archive: ${error instanceof Error ? error.message : String(error)}`);
    process.exit(1);
  }
}
