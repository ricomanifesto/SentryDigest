import * as cheerio from "cheerio";

export interface ArticlePromotionCandidate {
  readonly title?: unknown;
  readonly summary?: unknown;
  readonly link?: unknown;
}

export function normalizeFeedText(value: unknown): string {
  let normalized = String(value ?? "");

  for (let pass = 0; pass < 3; pass += 1) {
    const document = cheerio.load(normalized, null, false);
    document("style, script, noscript, template").remove();
    document("br").replaceWith(" ");
    const decoded = document.text();
    if (decoded === normalized) {
      break;
    }
    normalized = decoded;
  }

  return normalized.replace(/\s+/g, " ").trim();
}

function hasVirtualEventMarker(value: unknown): boolean {
  const visibleText = normalizeFeedText(value).replace(/\\([\\[\]])/g, "$1");
  return /\[\s*virtual\s+event\s*\]/i.test(visibleText);
}

export function isVirtualEventPromotion(article: ArticlePromotionCandidate | null | undefined): boolean {
  if (hasVirtualEventMarker(article?.title) || hasVirtualEventMarker(article?.summary)) {
    return true;
  }
  try {
    const url = new URL(String(article?.link));
    return ["http:", "https:"].includes(url.protocol)
      && ["darkreading.com", "www.darkreading.com"].includes(url.hostname)
      && /^\/events\/virtual-event(?:-|\/|$)/i.test(decodeURIComponent(url.pathname));
  } catch {
    return false;
  }
}

export function assertNoVirtualEventPromotions(articles: ReadonlyArray<ArticlePromotionCandidate>): void {
  if (articles.some(isVirtualEventPromotion)) {
    throw new Error("Virtual event promotions must be excluded as whole records");
  }
}
