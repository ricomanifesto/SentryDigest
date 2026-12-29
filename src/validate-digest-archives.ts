import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import * as cheerio from "cheerio";
import { Predicate, isPlainObject, writeFileAtomicSync } from "./effect-runtime";
import { SITE_METADATA_CONTRACT } from "./generated-artifact-contracts";
import { renderInsightContext } from "./render-news-html";
import { isValidDate } from "./news-data-contract";
import { articleFragment, normalizeArticleUrl } from "./reporting-identity";
import { assertInsightEditions } from "./current-insight-findings";
import { assertInsightSyncContext } from "./insight-sync-context";
import { isVirtualEventPromotion } from "./feed-content-policy";
import {
  fail,
  readText,
  validateHtmlPromotionExclusions,
  validateArticleHrefSafety,
} from "./artifact-inspection";

const VALIDATION_CACHE_VERSION = 1;
const VALIDATION_CACHE_FILENAME = "validate-artifacts-v1.json";
const MAX_VALIDATION_CACHE_ENTRIES = 512;
const TOOL_ROOT = path.resolve(__dirname, "..");
// Every local file that can change a cached pass, plus the lockfile and install patch for
// the HTML parser.
// A missing entry lets an issue skip a rule that changed after it was cached.
export const VALIDATOR_DIGEST_FILES = [
  "scripts/validate-artifacts.js",
  "scripts/artifact-inspection.js",
  "scripts/validate-digest-archives.js",
  "scripts/validate-dashboard.js",
  "scripts/news-data-contract.js",
  "scripts/article-facets.js",
  "scripts/render-reader-script.js",
  "scripts/render-news-html.js",
  "scripts/feed-content-policy.js",
  "scripts/generated-artifact-contracts.js",
  "scripts/reporting-identity.js",
  "scripts/reporting-connections.js",
  "scripts/insight-sync-context.js",
  "scripts/public-site.js",
  "scripts/source-health.js",
  "scripts/source-config-contract.js",
  "scripts/current-insight-findings.js",
  "scripts/current-grc-findings.js",
  "scripts/exploitation-signals.js",
  "scripts/exploitation-signal-model.js",
  "scripts/exploitation-telemetry.js",
  "scripts/validate-exploitation-signals.js",
  "scripts/effect-runtime.js",
  "publication/site.json",
  "publication/kit/config.js",
  "publication/kit/_runtime.js",
  "scripts/install-selector-compat.mjs",
  "package-lock.json",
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

export function validateDigestArchives(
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
      if (schemaVersion === 2 && manifest.insight_editions !== undefined) {
        expectedKeys.push("insight_editions");
        expectedKeys.sort();
      }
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
          if (manifest.insight_editions !== undefined) {
            assertInsightEditions(manifest.insight_editions, manifest.generated_at);
          }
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
