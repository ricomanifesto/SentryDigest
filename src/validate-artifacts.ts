import fs from "node:fs";
import path from "node:path";
import * as cheerio from "cheerio";
import { Predicate, isPlainObject } from "./effect-runtime";
import {
  EXPLOITATION_SIGNALS_CONTRACT,
  FEED_INFO_CONTRACT,
  FEED_METADATA_CONTRACT,
  RSS_CHANNEL_CONTRACT,
  SITE_METADATA_CONTRACT,
} from "./generated-artifact-contracts";
import {
  DEFAULT_MAX_NEWS_ITEMS,
  validateSourceConfig,
  type EnabledRssSource,
} from "./source-config-contract";
import { collectNewsDataFailures, isValidDate } from "./news-data-contract";
import { collectSourceHealth, describeSourceHealth } from "./source-health";
import {
  assertCurrentInsightFindings,
  getCurrentInsightCves,
  type CurrentInsightFindings,
  INSIGHT_REPORT_URL,
} from "./current-insight-findings";
import { type InsightSyncContext } from "./insight-sync-context";
import {
  assertCurrentGrcFindings,
  getCurrentGrcFragments,
  type CurrentGrcFindings,
  GRC_REPORT_URL,
} from "./current-grc-findings";
import { assertGrcSyncContext, type GrcSyncContext } from "./grc-sync-context";
import { isVirtualEventPromotion } from "./feed-content-policy";
import {
  NEWSLETTER_URL,
  PORTFOLIO_URL,
  SENTRYSEARCH_URL,
  normalizeReportingUrl,
  reportingFragment,
  validateDigestBundle,
} from "./digest-bundle";
import { validateReportingConnections, type Connections30dV1 } from "./reporting-connections";
import { validateExploitationSignals, type ExploitationSignalsV1 } from "./exploitation-signals";
import {
  validateCveDiscoveryLeads,
  type CveDiscoveryLeadsV1,
  type DiscoveryLeadSourceConfig,
} from "./cve-discovery-leads";
import {
  fail,
  readText,
  validateRssPromotionExclusions,
  readJson,
  countMatches,
  decodeHtmlEntities,
  normalizeGeneratedArticleLink,
  extractArticleHrefs,
  validateArticleHrefSafety,
} from "./artifact-inspection";
import { validateDigestArchives } from "./validate-digest-archives";
import {
  SOCIAL_PREVIEW_RELATIVE_PATH,
  validateSocialPreviewImage,
} from "./validate-social-preview";
import {
  validateIssueTrailContract,
  validateDashboardRssLinkContract,
  validateFilterInsightsContract,
  validateDigestLegendContract,
  validateOperatorLaneContract,
  validateSourceCoverageContract,
  validateInsightContextContract,
  validateReaderExperience,
  validateRollingPermalinks,
  validateRenderedPriorCoverage,
  validateRenderedExploitationSignals,
  validateRenderedDiscoveryLeads,
} from "./validate-dashboard";

export { validateSocialPreviewImage } from "./validate-social-preview";

export { validateReaderExperience } from "./validate-dashboard";

interface FeedItemMeta {
  readonly link: string;
  readonly pubDate: string;
  readonly dcDate: string;
}

function extractFeedItemMetadata(feedXml: string): FeedItemMeta[] {
  const items: FeedItemMeta[] = [];
  const itemPattern = /<item\b[^>]*>[\s\S]*?<\/item>/gi;
  const linkPattern = /<link\b[^>]*>([\s\S]*?)<\/link>/i;
  const pubDatePattern = /<pubDate\b[^>]*>([\s\S]*?)<\/pubDate>/i;
  const dcDatePattern = /<dc:date\b[^>]*>([\s\S]*?)<\/dc:date>/i;
  let itemMatch: RegExpExecArray | null;

  while ((itemMatch = itemPattern.exec(feedXml)) !== null) {
    const itemXml = itemMatch[0];
    const linkMatch = linkPattern.exec(itemXml);
    const pubDateMatch = pubDatePattern.exec(itemXml);
    const dcDateMatch = dcDatePattern.exec(itemXml);
    items.push({
      link: linkMatch ? decodeHtmlEntities(linkMatch[1].trim()) : "",
      pubDate: pubDateMatch ? decodeHtmlEntities(pubDateMatch[1].trim()) : "",
      dcDate: dcDateMatch ? decodeHtmlEntities(dcDateMatch[1].trim()) : "",
    });
  }

  return items;
}

function assertLinksMatchNewsData(
  label: string,
  actualLinks: ReadonlyArray<string>,
  newsData: ReadonlyArray<unknown>,
  failures: string[],
  linkLabel = "link",
): void {
  if (actualLinks.length !== newsData.length) {
    fail(failures, `${label} has ${actualLinks.length} article links, expected ${newsData.length}`);
    return;
  }

  actualLinks.forEach((actualLink, index) => {
    const article = newsData[index];
    if (!isPlainObject(article) || !Predicate.isString(article.link)) {
      return;
    }

    const expectedLink = article.link;
    if (actualLink !== expectedLink) {
      fail(failures, `${label} item ${index + 1} ${linkLabel} ${actualLink} does not match news-data.json link ${expectedLink}`);
    }
  });
}

function assertFeedItemMetadataMatchesNewsData(
  feedItems: ReadonlyArray<FeedItemMeta>,
  newsData: ReadonlyArray<unknown>,
  failures: string[],
): void {
  if (feedItems.length !== newsData.length) {
    return;
  }

  feedItems.forEach((feedItem, index) => {
    const article = newsData[index];
    if (!isPlainObject(article) || !isValidDate(article.date)) {
      return;
    }

    const articleDate = new Date(article.date as string | number | Date);
    const expectedTime = Math.floor(articleDate.getTime() / 1000);
    const expectedDay = articleDate.toISOString().slice(0, 10);
    const itemLabel = `feed.xml item ${index + 1}`;

    if (!feedItem.pubDate || !isValidDate(feedItem.pubDate)) {
      fail(failures, `${itemLabel} pubDate must be a valid date`);
    } else if (Math.floor(new Date(feedItem.pubDate).getTime() / 1000) !== expectedTime) {
      fail(failures, `${itemLabel} pubDate ${feedItem.pubDate} does not match news-data.json date ${String(article.date)}`);
    }

    if (!feedItem.dcDate || !isValidDate(feedItem.dcDate)) {
      fail(failures, `${itemLabel} dc:date must be a valid date`);
    } else if (new Date(feedItem.dcDate).toISOString().slice(0, 10) !== expectedDay) {
      fail(failures, `${itemLabel} dc:date ${feedItem.dcDate} does not match news-data.json date ${expectedDay}`);
    }
  });
}

function getGeneratedMetadataTimestamps(indexHtml: string, failures: string[] = []): string[] {
  const $ = cheerio.load(indexHtml);
  const selectors: ReadonlyArray<readonly [string, string]> = [
    ["issue strip", FEED_METADATA_CONTRACT.issueStripTimeSelector],
    ["issue trail", FEED_METADATA_CONTRACT.issueTrailTimeSelector],
  ];
  const timestamps = new Set<string>();

  selectors.forEach(([label, selector]) => {
    const elements = $(selector);
    if (elements.length === 0) {
      fail(failures, `index.html must render generated metadata timestamp for ${label}`);
      return;
    }

    elements.each((_, element) => {
      const value = $(element).attr("datetime");
      if (value && isValidDate(value)) {
        timestamps.add(value);
      } else {
        fail(failures, `index.html generated metadata timestamp for ${label} must be a valid date`);
      }
    });
  });

  return [...timestamps];
}

function validateFeedMetadataContract(
  feedInfo: Record<string, unknown>,
  indexHtml: string,
  failures: string[],
): void {
  const feedUpdatedAt = new Date(feedInfo.lastUpdated as string).getTime();
  const generatedTimestamps = getGeneratedMetadataTimestamps(indexHtml, failures);

  if (generatedTimestamps.length === 0) {
    fail(failures, "index.html must render generated metadata timestamps");
    return;
  }

  generatedTimestamps.forEach((timestamp) => {
    const generatedAt = new Date(timestamp).getTime();
    const driftMs = Math.abs(feedUpdatedAt - generatedAt);
    if (driftMs > FEED_METADATA_CONTRACT.maxTimestampDriftMs) {
      fail(
        failures,
        `feed-info.json lastUpdated must align with generated index.html metadata; ${String(feedInfo.lastUpdated)} differs from ${timestamp} by ${driftMs}ms`,
      );
    }
  });
}

interface RssChannelIdentity {
  readonly atomSelfLink: string;
  readonly creator: string;
  readonly description: string;
  readonly link: string;
  readonly title: string;
}

function getRssChannelIdentity(feedXml: string): RssChannelIdentity {
  const $ = cheerio.load(feedXml, { xmlMode: true });
  const channel = $("channel").first();
  return {
    atomSelfLink: channel.children('atom\\:link[rel="self"]').attr("href") || "",
    creator: channel.children("dc\\:creator").first().text().trim(),
    description: channel.children("description").first().text().trim(),
    link: channel.children("link").first().text().trim(),
    title: channel.children("title").first().text().trim(),
  };
}

function validateRssChannelContract(channelIdentity: RssChannelIdentity, failures: string[]): void {
  const { atomSelfLink, creator, description, link, title } = channelIdentity;

  if (title !== RSS_CHANNEL_CONTRACT.title) {
    fail(failures, "feed.xml channel title must match the RSS channel contract");
  }

  if (description !== RSS_CHANNEL_CONTRACT.description) {
    fail(failures, "feed.xml channel description must match the RSS channel contract");
  }

  if (link !== RSS_CHANNEL_CONTRACT.publicSiteUrl) {
    fail(failures, "feed.xml channel link must match the public SentryDigest site URL");
  }

  if (atomSelfLink !== RSS_CHANNEL_CONTRACT.publicFeedUrl) {
    fail(failures, "feed.xml atom self link must match the public SentryDigest feed URL");
  }

  if (creator !== RSS_CHANNEL_CONTRACT.creator) {
    fail(failures, "feed.xml channel dc:creator must match the RSS channel contract");
  }
}

function validateFeedIdentityCrossArtifactContract(
  feedInfo: Record<string, unknown>,
  channelIdentity: RssChannelIdentity,
  failures: string[],
): void {
  if (feedInfo.url !== channelIdentity.atomSelfLink) {
    fail(failures, "feed-info.json url must match feed.xml atom self link");
  }
}

function validateSiteMetadata(
  indexHtml: string | null,
  sitemapXml: string | null,
  failures: string[],
): void {
  if (indexHtml) {
    const $ = cheerio.load(indexHtml);
    const exactValues: ReadonlyArray<readonly [string, string | undefined, string]> = [
      ["index.html title", $("title").first().text().trim(), SITE_METADATA_CONTRACT.title],
      ["index.html description", $('meta[name="description"]').attr("content"), SITE_METADATA_CONTRACT.description],
      ["index.html canonical URL", $('link[rel="canonical"]').attr("href"), SITE_METADATA_CONTRACT.publicSiteUrl],
      ["index.html Open Graph type", $('meta[property="og:type"]').attr("content"), "website"],
      ["index.html Open Graph title", $('meta[property="og:title"]').attr("content"), SITE_METADATA_CONTRACT.title],
      ["index.html Open Graph description", $('meta[property="og:description"]').attr("content"), SITE_METADATA_CONTRACT.description],
      ["index.html Open Graph URL", $('meta[property="og:url"]').attr("content"), SITE_METADATA_CONTRACT.publicSiteUrl],
      ["index.html Open Graph image", $('meta[property="og:image"]').attr("content"), SITE_METADATA_CONTRACT.imageUrl],
      ["index.html Twitter card", $('meta[name="twitter:card"]').attr("content"), "summary_large_image"],
      ["index.html Twitter title", $('meta[name="twitter:title"]').attr("content"), SITE_METADATA_CONTRACT.title],
      ["index.html Twitter description", $('meta[name="twitter:description"]').attr("content"), SITE_METADATA_CONTRACT.description],
      ["index.html Twitter image", $('meta[name="twitter:image"]').attr("content"), SITE_METADATA_CONTRACT.imageUrl],
    ];

    for (const [label, actual, expected] of exactValues) {
      if (actual !== expected) {
        fail(failures, `${label} ${actual || "missing"} must match ${expected}`);
      }
    }

    const jsonLdText = $('script[type="application/ld+json"]').first().text().trim();
    if (!jsonLdText) {
      fail(failures, "index.html must publish JSON-LD project identity");
    } else {
      try {
        const identity = JSON.parse(jsonLdText) as {
          "@context"?: unknown;
          "@type"?: unknown;
          name?: unknown;
          url?: unknown;
          description?: unknown;
          author?: {
            "@type"?: unknown;
            "@id"?: unknown;
            name?: unknown;
            url?: unknown;
            sameAs?: unknown;
          };
          publisher?: { "@type"?: unknown; name?: unknown; url?: unknown };
          sameAs?: unknown;
        };
        const authorSameAsMatches =
          Array.isArray(identity.author?.sameAs)
          && identity.author.sameAs.length === SITE_METADATA_CONTRACT.authorSameAs.length
          && identity.author.sameAs.every(
            (entry, index) => entry === SITE_METADATA_CONTRACT.authorSameAs[index],
          );
        if (
          identity["@context"] !== "https://schema.org"
          || identity["@type"] !== "WebSite"
          || identity.name !== "SentryDigest"
          || identity.url !== SITE_METADATA_CONTRACT.publicSiteUrl
          || identity.description !== SITE_METADATA_CONTRACT.description
          || identity.author?.["@type"] !== "Person"
          || identity.author?.["@id"] !== SITE_METADATA_CONTRACT.authorId
          || identity.author?.name !== SITE_METADATA_CONTRACT.authorName
          || identity.author?.url !== SITE_METADATA_CONTRACT.authorUrl
          || !authorSameAsMatches
          || identity.publisher?.["@type"] !== "Organization"
          || identity.publisher?.name !== "Rico Manifesto"
          || identity.publisher?.url !== SITE_METADATA_CONTRACT.authorUrl
          || identity.sameAs !== SITE_METADATA_CONTRACT.githubUrl
        ) {
          fail(failures, "index.html JSON-LD must match the public SentryDigest identity contract");
        }
      } catch (error) {
        fail(failures, `index.html JSON-LD is not valid JSON: ${error instanceof Error ? error.message : String(error)}`);
      }
    }

    const attribution = $(`footer a[href="${SITE_METADATA_CONTRACT.authorUrl}"]`).filter(
      (_, element) => $(element).text().trim() === SITE_METADATA_CONTRACT.authorName,
    );
    if (attribution.length !== 1) {
      fail(failures, "index.html footer must link Michael Rico to the canonical portfolio");
    }

    const newsletterLink = $(`footer a[data-newsletter-link][href="${NEWSLETTER_URL}"]`).filter(
      (_, element) => $(element).text().trim() === "Security & GRC Notes",
    );
    if (newsletterLink.length !== 1) {
      fail(failures, `index.html footer must link Security & GRC Notes to ${NEWSLETTER_URL}`);
    }

    const markdownTwinLink = $('head link[rel="alternate"][type="text/markdown"]');
    if (
      markdownTwinLink.length !== 1
      || markdownTwinLink.attr("href") !== "/index.md"
      || markdownTwinLink.attr("title") !== "Markdown Twin"
    ) {
      fail(failures, 'index.html head must include <link rel="alternate" type="text/markdown" href="/index.md" title="Markdown Twin">');
    }

    const llmsTxtLink = $('head link[rel="alternate"][type="text/plain"]');
    if (
      llmsTxtLink.length !== 1
      || llmsTxtLink.attr("href") !== "/llms.txt"
      || llmsTxtLink.attr("title") !== "LLM Context Index"
    ) {
      fail(failures, 'index.html head must include <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM Context Index">');
    }

    const signalsLink = $('head link[rel="alternate"][type="application/json"]');
    if (
      signalsLink.length !== 1
      || signalsLink.attr("href") !== EXPLOITATION_SIGNALS_CONTRACT.alternateHref
      || signalsLink.attr("title") !== EXPLOITATION_SIGNALS_CONTRACT.alternateTitle
    ) {
      fail(
        failures,
        `index.html head must include <link rel="alternate" type="application/json" href="${EXPLOITATION_SIGNALS_CONTRACT.alternateHref}" title="${EXPLOITATION_SIGNALS_CONTRACT.alternateTitle}">`,
      );
    }
  }

  if (sitemapXml) {
    const $xml = cheerio.load(sitemapXml, { xmlMode: true });
    const locations = $xml("urlset > url > loc")
      .map((_, element) => $xml(element).text().trim())
      .get();
    const archiveIndexUrl = `${SITE_METADATA_CONTRACT.publicSiteUrl}archive/`;
    const archivePattern = new RegExp(
      `^${SITE_METADATA_CONTRACT.publicSiteUrl.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}archive/\\d{4}-\\d{2}-\\d{2}/$`,
    );
    const datedLocations = locations.slice(2);
    const expectedOrder = [
      SITE_METADATA_CONTRACT.publicSiteUrl,
      archiveIndexUrl,
      ...datedLocations.slice().sort(),
    ];
    if (
      locations.length < 2
      || locations[0] !== SITE_METADATA_CONTRACT.publicSiteUrl
      || locations[1] !== archiveIndexUrl
      || datedLocations.some((location) => !archivePattern.test(location))
      || new Set(locations).size !== locations.length
      || locations.some((location, index) => location !== expectedOrder[index])
    ) {
      fail(failures, "sitemap.xml must contain the canonical project URL, the archive index URL, and unique dated archive URLs");
    }
  }
}

export interface ValidateArtifactsResult {
  readonly valid: boolean;
  readonly failures: string[];
  readonly itemCount: number;
  readonly enabledSourceCount: number;
}

function validateMarkdownTwin(
  indexMd: string | null,
  newsData: ReadonlyArray<unknown> | null,
  feedInfoRecord: Record<string, unknown> | null,
  failures: string[],
): void {
  if (indexMd === null) {
    return;
  }
  if (!indexMd.trim()) {
    fail(failures, "index.md must not be empty");
    return;
  }
  if (indexMd.includes(String.fromCharCode(0x2014))) {
    fail(failures, "index.md must not contain em-dash characters");
  }
  if (isVirtualEventPromotion({ title: indexMd, summary: indexMd, link: "" })) {
    fail(failures, "index.md must exclude virtual event promotions");
  }
  if (!/^# SentryDigest\b/m.test(indexMd)) {
    fail(failures, "index.md must open with a SentryDigest heading");
  }
  const lines = indexMd.split(/\r?\n/);
  const expectedAuthorLine = `- Author: [${SITE_METADATA_CONTRACT.authorName}](${SITE_METADATA_CONTRACT.authorUrl})`;
  if (!lines.includes(expectedAuthorLine)) {
    fail(failures, `index.md must declare ${expectedAuthorLine}`);
  }
  const expectedRepoLine = `- Source Repository: ${SITE_METADATA_CONTRACT.githubUrl}`;
  if (!lines.includes(expectedRepoLine)) {
    fail(failures, `index.md must declare ${expectedRepoLine}`);
  }
  const situationIndex = indexMd.indexOf("## Situation & Signal Velocity");
  const briefingIndex = indexMd.indexOf("## Briefing Items");
  if (situationIndex === -1) {
    fail(failures, "index.md must include a Situation & Signal Velocity section");
  } else if (briefingIndex !== -1 && situationIndex > briefingIndex) {
    fail(failures, "index.md must render ## Situation & Signal Velocity above ## Briefing Items");
  }
  if (!indexMd.includes("## Source Health Summary")) {
    fail(failures, "index.md must include a Source Health Summary section");
  }
  if (!indexMd.includes("## Cross-Report Context")) {
    fail(failures, "index.md must include a Cross-Report Context section");
  }
  if (briefingIndex === -1) {
    fail(failures, "index.md must include a Briefing Items section");
  }
  if (feedInfoRecord && Predicate.isString(feedInfoRecord.lastUpdated)) {
    const expectedUpdated = new Date(feedInfoRecord.lastUpdated);
    if (Number.isFinite(expectedUpdated.getTime())) {
      const iso = expectedUpdated.toISOString();
      if (!indexMd.includes(iso)) {
        fail(failures, `index.md must include lastUpdated timestamp ${iso}`);
      }
      const issueDate = iso.slice(0, 10);
      if (!indexMd.includes(issueDate)) {
        fail(failures, `index.md must include issue date ${issueDate}`);
      }
    }
  }
  if (Array.isArray(newsData)) {
    newsData.forEach((article, index) => {
      if (!isPlainObject(article) || !Predicate.isString(article.link)) {
        return;
      }
      try {
        const canonical = normalizeReportingUrl(article.link);
        const fragment = reportingFragment(canonical);
        if (!indexMd.includes(canonical)) {
          fail(failures, `index.md is missing canonical link for item ${index + 1} (${canonical})`);
        }
        if (!indexMd.includes(fragment)) {
          fail(failures, `index.md is missing reporting fragment ${fragment} for item ${index + 1}`);
        }
      } catch {
        // Invalid URLs are already reported by news-data validation.
      }
    });
  }
}

function validateLlmsTxt(llmsTxt: string | null, failures: string[]): void {
  if (llmsTxt === null) {
    return;
  }
  if (!llmsTxt.trim()) {
    fail(failures, "llms.txt must not be empty");
    return;
  }
  if (llmsTxt.includes(String.fromCharCode(0x2014))) {
    fail(failures, "llms.txt must not contain em-dash characters");
  }
  if (isVirtualEventPromotion({ title: llmsTxt, summary: llmsTxt, link: "" })) {
    fail(failures, "llms.txt must exclude virtual event promotions");
  }
  if (!/^# SentryDigest\b/m.test(llmsTxt)) {
    fail(failures, "llms.txt must open with a SentryDigest heading");
  }
  const siteOrigin = SITE_METADATA_CONTRACT.publicSiteUrl;
  const requiredLinks = [
    `${siteOrigin}index.md`,
    `${siteOrigin}digest-bundle.json`,
    `${siteOrigin}connections-30d.json`,
    `${siteOrigin}cve-signals.json`,
    `${siteOrigin}cve-discovery-leads.json`,
    `${siteOrigin}news-data.json`,
    `${siteOrigin}feed.xml`,
    `${siteOrigin}feed-info.json`,
    `${siteOrigin}sentryinsight-context.json`,
    `${siteOrigin}grcinsight-context.json`,
    `${siteOrigin}contracts/reporting-identity-v1.json`,
    `${siteOrigin}contracts/portfolio-primitives-v1.json`,
    `${siteOrigin}contracts/digest-bundle-v1.json`,
    `${siteOrigin}contracts/reporting-connections-v1.json`,
    `${siteOrigin}contracts/exploitation-signals-v1.json`,
    `${PORTFOLIO_URL}llms.txt`,
    `${INSIGHT_REPORT_URL}llms.txt`,
    `${INSIGHT_REPORT_URL}reports/trends.json`,
    `${GRC_REPORT_URL}llms.txt`,
    `${GRC_REPORT_URL}control-trends.json`,
    `${SENTRYSEARCH_URL}llms.txt`,
    NEWSLETTER_URL,
    `${NEWSLETTER_URL}llms.txt`,
  ];
  for (const requiredUrl of requiredLinks) {
    if (!llmsTxt.includes(requiredUrl)) {
      fail(failures, `llms.txt must link to ${requiredUrl}`);
    }
  }
}

function readUtf8Text(
  label: string,
  filePath: string,
  repoRoot: string,
  failures: string[],
): string | null {
  if (!fs.existsSync(filePath)) {
    fail(failures, `${label} is missing at ${path.relative(repoRoot, filePath)}`);
    return null;
  }
  const bytes = fs.readFileSync(filePath);
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    fail(failures, `${label} must be valid UTF-8`);
    return null;
  }
}

function validateRobotsTxt(robotsTxt: string | null, failures: string[]): void {
  if (robotsTxt === null) {
    return;
  }
  if (!robotsTxt.trim()) {
    fail(failures, "robots.txt must not be empty");
    return;
  }
  const expectedSitemapUrl = `${SITE_METADATA_CONTRACT.publicSiteUrl}sitemap.xml`;
  let activeWildcardGroup = false;
  let seenRuleInGroup = false;
  let hasWildcardAgent = false;
  let hasWildcardAllowRoot = false;
  let hasWildcardDisallowRoot = false;
  let hasExpectedSitemap = false;

  for (const rawLine of robotsTxt.split(/\r?\n/)) {
    const line = rawLine.replace(/#.*$/, "").trim();
    if (!line) {
      continue;
    }
    const separatorIndex = line.indexOf(":");
    if (separatorIndex === -1) {
      continue;
    }
    const directive = line.slice(0, separatorIndex).trim().toLowerCase();
    const value = line.slice(separatorIndex + 1).trim();
    if (directive === "user-agent") {
      if (seenRuleInGroup) {
        activeWildcardGroup = false;
        seenRuleInGroup = false;
      }
      if (value === "*") {
        activeWildcardGroup = true;
        hasWildcardAgent = true;
      }
    } else if (directive === "allow") {
      seenRuleInGroup = true;
      if (activeWildcardGroup && value === "/") {
        hasWildcardAllowRoot = true;
      }
    } else if (directive === "disallow") {
      seenRuleInGroup = true;
      if (activeWildcardGroup && (value === "/" || value === "/*")) {
        hasWildcardDisallowRoot = true;
      }
    } else if (directive === "sitemap" && value === expectedSitemapUrl) {
      hasExpectedSitemap = true;
    }
  }

  if (!hasWildcardAgent) {
    fail(failures, "robots.txt must include User-agent: *");
  }
  if (!hasWildcardAllowRoot) {
    fail(failures, "robots.txt must include Allow: / under User-agent: *");
  }
  if (hasWildcardDisallowRoot) {
    fail(failures, "robots.txt must not contain a wildcard Disallow: / directive");
  }
  if (!hasExpectedSitemap) {
    fail(failures, `robots.txt must include Sitemap: ${expectedSitemapUrl}`);
  }
}

export function validateArtifacts(
  repoRoot: string = path.join(__dirname, ".."),
): ValidateArtifactsResult {
  const artifacts = {
    config: path.join(repoRoot, "config/news-sources.json"),
    newsData: path.join(repoRoot, "news-data.json"),
    digestBundle: path.join(repoRoot, "digest-bundle.json"),
    connections30d: path.join(repoRoot, "connections-30d.json"),
    cveSignals: path.join(repoRoot, "cve-signals.json"),
    cveDiscoveryLeads: path.join(repoRoot, "cve-discovery-leads.json"),
    feedInfo: path.join(repoRoot, "feed-info.json"),
    feedXml: path.join(repoRoot, "feed.xml"),
    indexHtml: path.join(repoRoot, "index.html"),
    indexMd: path.join(repoRoot, "index.md"),
    llmsTxt: path.join(repoRoot, "llms.txt"),
    robotsTxt: path.join(repoRoot, "robots.txt"),
    insightFindings: path.join(repoRoot, "sentryinsight-findings.json"),
    insightContext: path.join(repoRoot, "sentryinsight-context.json"),
    grcFindings: path.join(repoRoot, "grcinsight-findings.json"),
    grcContext: path.join(repoRoot, "grcinsight-context.json"),
    sitemapXml: path.join(repoRoot, "sitemap.xml"),
  };
  const failures: string[] = [];
  const config = readJson("config/news-sources.json", artifacts.config, repoRoot, failures);
  const newsData = readJson("news-data.json", artifacts.newsData, repoRoot, failures);
  const digestBundle = readJson("digest-bundle.json", artifacts.digestBundle, repoRoot, failures);
  const connections30d = readJson("connections-30d.json", artifacts.connections30d, repoRoot, failures);
  const cveSignals = readJson("cve-signals.json", artifacts.cveSignals, repoRoot, failures);
  const cveDiscoveryLeads = readJson(
    "cve-discovery-leads.json",
    artifacts.cveDiscoveryLeads,
    repoRoot,
    failures,
  );
  const feedInfo = readJson("feed-info.json", artifacts.feedInfo, repoRoot, failures);
  const feedXml = readText("feed.xml", artifacts.feedXml, repoRoot, failures);
  const indexHtml = readText("index.html", artifacts.indexHtml, repoRoot, failures);
  const indexMd = readText("index.md", artifacts.indexMd, repoRoot, failures);
  const llmsTxt = readText("llms.txt", artifacts.llmsTxt, repoRoot, failures);
  const robotsTxt = readUtf8Text("robots.txt", artifacts.robotsTxt, repoRoot, failures);
  const insightFindings = readJson(
    "sentryinsight-findings.json",
    artifacts.insightFindings,
    repoRoot,
    failures,
  );
  const insightContext = readJson(
    "sentryinsight-context.json",
    artifacts.insightContext,
    repoRoot,
    failures,
  );
  const grcContext = readJson(
    "grcinsight-context.json",
    artifacts.grcContext,
    repoRoot,
    failures,
  );
  const grcFindings = fs.existsSync(artifacts.grcFindings)
    ? readJson(
        "grcinsight-findings.json",
        artifacts.grcFindings,
        repoRoot,
        failures,
      )
    : null;
  const sitemapXml = readText("sitemap.xml", artifacts.sitemapXml, repoRoot, failures);
  if (feedXml) {
    validateRssPromotionExclusions(feedXml, failures);
  }

  let currentInsightCves: Set<string> | null = null;
  let currentGrcFragments: Set<string> | null = null;
  let validatedGrcContext: GrcSyncContext | null = null;
  let validatedGrcFindings: CurrentGrcFindings | null = null;
  const feedInfoRecord = isPlainObject(feedInfo) ? feedInfo : null;
  const configRecord = isPlainObject(config) ? config : null;
  const configSettings = configRecord && isPlainObject(configRecord.settings) ? configRecord.settings : null;
  const artifactGeneratedAt = (feedInfoRecord?.lastUpdated || configSettings?.lastUpdated || new Date(0)) as
    | string
    | Date
    | number;

  if (insightFindings) {
    try {
      const manifest: CurrentInsightFindings = assertCurrentInsightFindings(insightFindings);
      currentInsightCves = getCurrentInsightCves(manifest, artifactGeneratedAt);
    } catch (error) {
      fail(failures, `sentryinsight-findings.json is invalid: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  if (grcContext) {
    try {
      validatedGrcContext = assertGrcSyncContext(grcContext);
    } catch (error) {
      fail(failures, `grcinsight-context.json is invalid: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  if (grcFindings) {
    try {
      validatedGrcFindings = assertCurrentGrcFindings(grcFindings);
    } catch (error) {
      fail(failures, `grcinsight-findings.json is invalid: ${error instanceof Error ? error.message : String(error)}`);
    }
  } else if (validatedGrcContext && validatedGrcContext.mode !== "unavailable") {
    fail(failures, "grcinsight-findings.json is missing at grcinsight-findings.json");
  }

  if (validatedGrcContext && validatedGrcContext.mode !== "unavailable" && validatedGrcFindings) {
    if (
      validatedGrcContext.report_date !== validatedGrcFindings.report_date
      || validatedGrcContext.manifest_generated_at !== validatedGrcFindings.generated_at
      || validatedGrcContext.report_url !== validatedGrcFindings.report_url
    ) {
      fail(failures, "grcinsight-context.json provenance must match the retained findings snapshot");
    }
  }

  if (
    validatedGrcFindings
    && (!validatedGrcContext
      || (validatedGrcContext.mode !== "unavailable" && validatedGrcContext.mode !== "stale"))
  ) {
    currentGrcFragments = getCurrentGrcFragments(validatedGrcFindings, artifactGeneratedAt);
  }

  validateReaderExperience(
    indexHtml,
    Array.isArray(newsData) ? newsData : [],
    failures,
    {
      currentInsightCves,
      insightContext: insightContext as InsightSyncContext | null,
      currentGrcFragments,
      grcSyncContext: validatedGrcContext,
    },
  );
  validateInsightContextContract(indexHtml, insightContext, insightFindings, failures);
  validateSiteMetadata(indexHtml, sitemapXml, failures);

  const currentIssueDate =
    feedInfoRecord && isValidDate(feedInfoRecord.lastUpdated)
      ? new Date(feedInfoRecord.lastUpdated as string | number | Date).toISOString().slice(0, 10)
      : null;
  const issueDates = validateDigestArchives(repoRoot, sitemapXml, failures, {
    currentInsightContext: insightContext,
    currentIssueDate,
  });

  let enabledSources: EnabledRssSource[] = [];
  let maxNewsItems = DEFAULT_MAX_NEWS_ITEMS;

  if (config) {
    const sourceConfig = validateSourceConfig(config, failures);
    enabledSources = sourceConfig.enabledRssSources;
    maxNewsItems = sourceConfig.maxNewsItems;
  }

  if (newsData) {
    failures.push(...collectNewsDataFailures(newsData, enabledSources, maxNewsItems));
  }

  if (feedInfoRecord && Array.isArray(newsData)) {
    if (feedInfoRecord.schema_version !== FEED_INFO_CONTRACT.schemaVersion) {
      fail(failures, `feed-info.json schema_version must be ${FEED_INFO_CONTRACT.schemaVersion}`);
    }

    if (feedInfoRecord.title !== FEED_INFO_CONTRACT.title) {
      fail(failures, "feed-info.json title must match the feed info contract");
    }

    if (feedInfoRecord.url !== FEED_INFO_CONTRACT.publicFeedUrl) {
      fail(failures, "feed-info.json url must match the public SentryDigest feed URL");
    }

    if (feedInfoRecord.itemCount !== newsData.length) {
      fail(failures, `feed-info.json itemCount ${String(feedInfoRecord.itemCount)} does not match news-data.json length ${newsData.length}`);
    }

    if (!Array.isArray(feedInfoRecord.sources)) {
      fail(failures, "feed-info.json sources must be an array");
    } else {
      const expectedSources = Array.from(
        new Set(
          newsData
            .map((article) => (isPlainObject(article) && Predicate.isString(article.source) ? article.source : null))
            .filter((source): source is string => Boolean(source)),
        ),
      ).sort();
      const actualSources = [...feedInfoRecord.sources].sort();
      if (JSON.stringify(actualSources) !== JSON.stringify(expectedSources)) {
        fail(failures, "feed-info.json sources must match sources represented in news-data.json");
      }
    }

    const expectedSourceHealth = describeSourceHealth(
      collectSourceHealth(newsData as Array<{ source?: unknown; date?: unknown }>, enabledSources),
      isValidDate(feedInfoRecord.lastUpdated)
        ? (feedInfoRecord.lastUpdated as string | number | Date)
        : new Date(0),
    );
    if (!Array.isArray(feedInfoRecord.sourceHealth)) {
      fail(failures, "feed-info.json sourceHealth must be an array");
    } else if (JSON.stringify(feedInfoRecord.sourceHealth) !== JSON.stringify(expectedSourceHealth)) {
      fail(failures, "feed-info.json sourceHealth must match configured source contribution history");
    }

    if (!feedInfoRecord.lastUpdated || !isValidDate(feedInfoRecord.lastUpdated)) {
      fail(failures, "feed-info.json lastUpdated must be a valid date");
    } else if (indexHtml) {
      validateFeedMetadataContract(feedInfoRecord, indexHtml, failures);
    }
  }

  if (feedXml && Array.isArray(newsData)) {
    if (!feedXml.includes("<rss") || !feedXml.includes("<channel>")) {
      fail(failures, "feed.xml must contain an RSS channel");
    } else {
      const channelIdentity = getRssChannelIdentity(feedXml);
      validateRssChannelContract(channelIdentity, failures);
      if (feedInfoRecord) {
        validateFeedIdentityCrossArtifactContract(feedInfoRecord, channelIdentity, failures);
      }
    }

    const feedItemCount = countMatches(feedXml, /<item>/g);
    if (feedItemCount !== newsData.length) {
      fail(failures, `feed.xml has ${feedItemCount} items, expected ${newsData.length}`);
    }

    const feedItems = extractFeedItemMetadata(feedXml);
    assertLinksMatchNewsData("feed.xml", feedItems.map((item) => item.link), newsData, failures);
    assertFeedItemMetadataMatchesNewsData(feedItems, newsData, failures);
  }

  if (indexHtml && Array.isArray(newsData)) {
    if (!indexHtml.includes("SentryDigest")) {
      fail(failures, "index.html must identify SentryDigest");
    }
    if (!indexHtml.includes('href="./feed.xml"')) {
      fail(failures, "index.html must link to feed.xml");
    }
    validateDashboardRssLinkContract(indexHtml, failures);
    validateIssueTrailContract(indexHtml, failures, issueDates, feedInfoRecord?.lastUpdated);
    validateFilterInsightsContract(indexHtml, failures);
    validateDigestLegendContract(indexHtml, newsData, failures);
    validateOperatorLaneContract(indexHtml, newsData, failures, currentInsightCves, currentGrcFragments);
    validateSourceCoverageContract(indexHtml, newsData, enabledSources, failures);

    const $ = cheerio.load(indexHtml);
    const articleCount = $("article.news-item").length;
    if (newsData.length > 0 && articleCount !== newsData.length) {
      fail(failures, `index.html renders ${articleCount} article cards, expected ${newsData.length}`);
    }
    validateRollingPermalinks(indexHtml, newsData, failures);

    const articleHrefs = extractArticleHrefs($);
    validateArticleHrefSafety($, "index.html", failures);

    const normalizedArticleHrefs = articleHrefs.map(normalizeGeneratedArticleLink);
    const normalizedNewsData = newsData.map((article) => {
      if (!isPlainObject(article) || !Predicate.isString(article.link)) {
        return article;
      }

      return {
        ...article,
        link: normalizeGeneratedArticleLink(article.link),
      };
    });

    assertLinksMatchNewsData("index.html article", normalizedArticleHrefs, normalizedNewsData, failures, "href");
  }

  if (digestBundle !== null) {
    failures.push(
      ...validateDigestBundle(digestBundle, {
        newsData: Array.isArray(newsData) ? newsData : null,
        config,
        feedInfo: feedInfoRecord,
        siteOrigin: SITE_METADATA_CONTRACT.publicSiteUrl,
      }),
    );
  }
  if (connections30d !== null) {
    const connectionFailures = validateReportingConnections(connections30d, {
      newsData: Array.isArray(newsData) ? newsData : null,
      feedInfo: feedInfoRecord,
      repoRoot,
      siteOrigin: SITE_METADATA_CONTRACT.publicSiteUrl,
    });
    failures.push(...connectionFailures);
    if (connectionFailures.length === 0) {
      validateRenderedPriorCoverage(
        indexHtml,
        indexMd,
        connections30d as Connections30dV1,
        failures,
      );
    }
  }
  let validatedSignalsSnapshot: ExploitationSignalsV1 | null = null;
  if (cveSignals !== null) {
    const signalFailures = validateExploitationSignals(cveSignals, {
      newsData: Array.isArray(newsData) ? newsData : null,
      digestBundle: isPlainObject(digestBundle) ? digestBundle : null,
      feedInfo: feedInfoRecord,
      siteOrigin: SITE_METADATA_CONTRACT.publicSiteUrl,
    });
    failures.push(...signalFailures);
    if (signalFailures.length === 0) {
      validatedSignalsSnapshot = cveSignals as ExploitationSignalsV1;
      validateRenderedExploitationSignals(
        indexHtml,
        indexMd,
        validatedSignalsSnapshot,
        failures,
      );
    }
  }
  if (cveDiscoveryLeads !== null) {
    const leadFailures = validateCveDiscoveryLeads(cveDiscoveryLeads, {
      newsData: Array.isArray(newsData) ? newsData : null,
      digestBundle: isPlainObject(digestBundle) ? digestBundle : null,
      cveSignals: validatedSignalsSnapshot,
      config: isPlainObject(config) ? (config as DiscoveryLeadSourceConfig) : null,
      feedInfo: feedInfoRecord,
    });
    failures.push(...leadFailures);
    if (leadFailures.length === 0 && validatedSignalsSnapshot) {
      validateRenderedDiscoveryLeads(
        indexHtml,
        indexMd,
        validatedSignalsSnapshot,
        cveDiscoveryLeads as CveDiscoveryLeadsV1,
        failures,
      );
    }
  }
  validateMarkdownTwin(indexMd, Array.isArray(newsData) ? newsData : null, feedInfoRecord, failures);
  validateLlmsTxt(llmsTxt, failures);
  validateRobotsTxt(robotsTxt, failures);
  const assetsRoot = path.join(repoRoot, "assets");
  const siteWebmanifest = path.join(repoRoot, "site.webmanifest");
  const isDefaultRepoRoot = path.resolve(repoRoot) === path.resolve(__dirname, "..");
  if (isDefaultRepoRoot || fs.existsSync(assetsRoot) || fs.existsSync(siteWebmanifest)) {
    validateSocialPreviewImage(path.join(repoRoot, SOCIAL_PREVIEW_RELATIVE_PATH), failures);
  }

  const itemCount = Array.isArray(newsData) ? newsData.length : 0;

  return {
    valid: failures.length === 0,
    failures,
    itemCount,
    enabledSourceCount: enabledSources.length,
  };
}

function runCli(): void {
  const result = validateArtifacts();

  if (!result.valid) {
    console.error("Artifact validation failed:");
    result.failures.forEach((failure) => console.error(`- ${failure}`));
    process.exit(1);
  }

  console.log(`Artifact validation passed for ${result.itemCount} news items across ${result.enabledSourceCount} enabled sources.`);
}

if (require.main === module) {
  runCli();
}
