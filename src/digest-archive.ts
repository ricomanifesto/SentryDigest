import fs from "node:fs";
import path from "node:path";
import { Result, Schema, writeFileAtomicSync } from "./effect-runtime";
import { articleFragment, normalizeArticleUrl } from "./reporting-identity";
import {
  assertInsightSyncContext,
  loadInsightSyncContext,
  type InsightSyncContext,
} from "./insight-sync-context";
import {
  generateHTML,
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
  loadCurrentInsightFindings,
} from "./current-insight-findings";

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
  readonly articles: ArchiveArticle[];
}

export type DigestArchiveManifest = DigestArchiveManifestV1 | DigestArchiveManifestV2;

const decodeArchiveManifest = Schema.decodeUnknownResult(ArchiveManifestSchema);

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

export function renderArchiveIndex(issues: ReadonlyArray<ArchiveIssueSummary>): string {
  return generateHTML([], { view: { kind: "archive", issues } });
}

function writeArchiveIndex(outputRoot: string): string[] {
  const issueDates = listDigestIssueDates(outputRoot);
  const issues: ArchiveIssueSummary[] = issueDates.map((issueDate) => {
    const manifest = JSON.parse(
      fs.readFileSync(path.join(outputRoot, "archive", issueDate, "index.json"), "utf8"),
    ) as { articles: unknown[] };
    return { issue_date: issueDate, article_count: manifest.articles.length };
  });
  writeFileAtomicSync(path.join(outputRoot, "archive", "index.html"), renderArchiveIndex(issues));
  return issueDates;
}

export function renderArchivePage(
  manifest: {
    readonly schema_version: number;
    readonly issue_date: string;
    readonly generated_at?: string;
    readonly insight_context?: unknown;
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
    view: { kind: "issue", issueDate: manifest.issue_date },
  });
}

function loadExistingManifest(manifestPath: string, issueDate: string): DigestArchiveManifest {
  if (!fs.existsSync(manifestPath)) {
    return { schema_version: 1, issue_date: issueDate, generated_at: "", articles: [] };
  }
  const raw = JSON.parse(fs.readFileSync(manifestPath, "utf8")) as unknown;
  const decoded = decodeArchiveManifest(raw);
  if (Result.isFailure(decoded) || decoded.success.issue_date !== issueDate) {
    throw new Error(`Existing digest archive ${issueDate} does not satisfy a supported schema version`);
  }
  if (decoded.success.schema_version === 2) {
    assertInsightSyncContext(decoded.success.insight_context);
  }
  return raw as DigestArchiveManifest;
}

// Refresh presentation only. Retained manifests remain the source of truth.
export function refreshArchivePresentation(outputRoot: string): string[] {
  const issueDates = listDigestIssueDates(outputRoot);
  for (const issueDate of issueDates) {
    const issueRoot = path.join(outputRoot, "archive", issueDate);
    const manifest = loadExistingManifest(path.join(issueRoot, "index.json"), issueDate);
    writeFileAtomicSync(path.join(issueRoot, "index.html"), renderArchivePage(manifest, issueDates));
  }
  if (issueDates.length > 0) {
    writeArchiveIndex(outputRoot);
  }
  return issueDates;
}

function writeSitemap(outputRoot: string): void {
  const issueDates = listDigestIssueDates(outputRoot);
  const urls = [PUBLIC_ROOT, ...issueDates.map((date) => `${PUBLIC_ROOT}archive/${date}/`)];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((url) => `  <url>\n    <loc>${escapeHtml(url)}</loc>\n    <changefreq>daily</changefreq>\n  </url>`).join("\n")}\n</urlset>\n`;
  writeFileAtomicSync(path.join(outputRoot, "sitemap.xml"), xml);
}

export function writeDigestArchive(options: {
  readonly newsItems: unknown;
  readonly outputRoot: string;
  readonly generatedAt: Date | string | number;
  readonly insightContext: unknown;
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
  const manifest: DigestArchiveManifestV2 = {
    schema_version: 2,
    issue_date: issueDate,
    generated_at: generated.toISOString(),
    insight_context: validatedInsightContext,
    articles,
  };
  fs.mkdirSync(issueRoot, { recursive: true });
  writeFileAtomicSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
  const issueDates = refreshArchivePresentation(outputRoot);
  writeSitemap(outputRoot);
  return { issueDate, issueRoot, issueDates, articleCount: articles.length };
}

function main(): void {
  const outputRoot = path.resolve(__dirname, "..");
  const newsItems = JSON.parse(fs.readFileSync(path.join(outputRoot, "news-data.json"), "utf8")) as RenderableArticle[];
  const feedInfo = JSON.parse(fs.readFileSync(path.join(outputRoot, "feed-info.json"), "utf8")) as {
    lastUpdated: string;
    sourceHealth?: Array<{ name: string; itemCount: number; lastContributedAt: string | null }>;
  };
  const insightSnapshotPath = path.join(outputRoot, "sentryinsight-findings.json");
  const insightContextPath = path.join(outputRoot, "sentryinsight-context.json");
  const insightContext = loadInsightSyncContext(insightContextPath);
  const result = process.argv.includes("--presentation-only")
    ? { issueDates: refreshArchivePresentation(outputRoot) }
    : writeDigestArchive({
        newsItems,
        outputRoot,
        generatedAt: new Date(feedInfo.lastUpdated),
        insightContext,
      });
  const generatedAt = new Date(feedInfo.lastUpdated);
  writeFileAtomicSync(
    path.join(outputRoot, "index.html"),
    generateHTML(newsItems, {
      currentInsightCves: fs.existsSync(insightSnapshotPath)
        ? getCurrentInsightCves(loadCurrentInsightFindings(insightSnapshotPath), generatedAt)
        : null,
      generatedAt,
      insightContext,
      retainedIssueDates: result.issueDates,
      sourceHealth: feedInfo.sourceHealth,
    }),
  );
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
