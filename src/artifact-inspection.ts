import fs from "node:fs";
import path from "node:path";
import * as cheerio from "cheerio";
import { isVirtualEventPromotion } from "./feed-content-policy";

export type CheerioApi = ReturnType<typeof cheerio.load>;
export type CheerioSelection = ReturnType<CheerioApi>;
export type CheerioElement = CheerioSelection extends cheerio.Cheerio<infer E> ? E : never;

let lastPage: { readonly html: string; readonly $: CheerioApi } | null = null;

// Many checks read the same page, and parsing it is most of their cost. Keep the
// last parsed page so they share it. Callers must not change the document; clone
// a selection before editing it.
export function loadPage(html: string): CheerioApi {
  if (lastPage?.html !== html) {
    lastPage = { html, $: cheerio.load(html) };
  }
  return lastPage.$;
}

export function fail(failures: string[], message: string): void {
  failures.push(message);
}

export function readText(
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

export function validateHtmlPromotionExclusions($: CheerioApi, label: string, failures: string[]): void {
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

export function validateRssPromotionExclusions(feedXml: string, failures: string[]): void {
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

export function parseArtifactCount(value: string): number | null {
  return /^\d+$/.test(value) ? Number.parseInt(value, 10) : null;
}

export function readJson(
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

export function countMatches(text: string, pattern: RegExp): number {
  return (text.match(pattern) || []).length;
}

function decodeCodePoint(value: string, radix: number): string | null {
  const codePoint = Number.parseInt(value, radix);
  if (!Number.isInteger(codePoint) || codePoint < 0 || codePoint > 0x10ffff) {
    return null;
  }

  return String.fromCodePoint(codePoint);
}

export function decodeHtmlEntities(value: string): string {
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

export function normalizeGeneratedArticleLink(value: string): string {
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

export function extractArticleHrefs($: CheerioApi): string[] {
  return $("article.news-item a[href]")
    .not(".handoff-cue, .item-permalink, .summary-continuation, .prior-coverage-link")
    .map((_, element) => $(element).attr("href") || "")
    .get();
}

export function validateArticleHrefSafety($: CheerioApi, label: string, failures: string[]): void {
  $("article.news-item a[href], article.reporting-item a[href]").each((_, element) => {
    const href = $(element).attr("href");
    if (!isSafeGeneratedArticleHref(href)) {
      fail(failures, `${label} contains unsafe article href ${href}`);
    }
  });
}
