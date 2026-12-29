"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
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
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/validate-artifacts.ts
var validate_artifacts_exports = {};
__export(validate_artifacts_exports, {
  validateArtifacts: () => validateArtifacts,
  validateReaderExperience: () => import_validate_dashboard2.validateReaderExperience,
  validateSocialPreviewImage: () => import_validate_social_preview2.validateSocialPreviewImage
});
module.exports = __toCommonJS(validate_artifacts_exports);
var import_node_fs = __toESM(require("node:fs"));
var import_node_path = __toESM(require("node:path"));
var cheerio = __toESM(require("cheerio"));
var import_effect_runtime = require("./effect-runtime");
var import_generated_artifact_contracts = require("./generated-artifact-contracts");
var import_source_config_contract = require("./source-config-contract");
var import_news_data_contract = require("./news-data-contract");
var import_source_health = require("./source-health");
var import_current_insight_findings = require("./current-insight-findings");
var import_current_grc_findings = require("./current-grc-findings");
var import_grc_sync_context = require("./grc-sync-context");
var import_feed_content_policy = require("./feed-content-policy");
var import_digest_bundle = require("./digest-bundle");
var import_reporting_connections = require("./reporting-connections");
var import_exploitation_signals = require("./exploitation-signals");
var import_cve_discovery_leads = require("./cve-discovery-leads");
var import_artifact_inspection = require("./artifact-inspection");
var import_validate_digest_archives = require("./validate-digest-archives");
var import_validate_social_preview = require("./validate-social-preview");
var import_validate_dashboard = require("./validate-dashboard");
var import_validate_social_preview2 = require("./validate-social-preview");
var import_validate_dashboard2 = require("./validate-dashboard");
function extractFeedItemMetadata(feedXml) {
  const items = [];
  const itemPattern = /<item\b[^>]*>[\s\S]*?<\/item>/gi;
  const linkPattern = /<link\b[^>]*>([\s\S]*?)<\/link>/i;
  const pubDatePattern = /<pubDate\b[^>]*>([\s\S]*?)<\/pubDate>/i;
  const dcDatePattern = /<dc:date\b[^>]*>([\s\S]*?)<\/dc:date>/i;
  let itemMatch;
  while ((itemMatch = itemPattern.exec(feedXml)) !== null) {
    const itemXml = itemMatch[0];
    const linkMatch = linkPattern.exec(itemXml);
    const pubDateMatch = pubDatePattern.exec(itemXml);
    const dcDateMatch = dcDatePattern.exec(itemXml);
    items.push({
      link: linkMatch ? (0, import_artifact_inspection.decodeHtmlEntities)(linkMatch[1].trim()) : "",
      pubDate: pubDateMatch ? (0, import_artifact_inspection.decodeHtmlEntities)(pubDateMatch[1].trim()) : "",
      dcDate: dcDateMatch ? (0, import_artifact_inspection.decodeHtmlEntities)(dcDateMatch[1].trim()) : ""
    });
  }
  return items;
}
function assertLinksMatchNewsData(label, actualLinks, newsData, failures, linkLabel = "link") {
  if (actualLinks.length !== newsData.length) {
    (0, import_artifact_inspection.fail)(failures, `${label} has ${actualLinks.length} article links, expected ${newsData.length}`);
    return;
  }
  actualLinks.forEach((actualLink, index) => {
    const article = newsData[index];
    if (!(0, import_effect_runtime.isPlainObject)(article) || !import_effect_runtime.Predicate.isString(article.link)) {
      return;
    }
    const expectedLink = article.link;
    if (actualLink !== expectedLink) {
      (0, import_artifact_inspection.fail)(failures, `${label} item ${index + 1} ${linkLabel} ${actualLink} does not match news-data.json link ${expectedLink}`);
    }
  });
}
function assertFeedItemMetadataMatchesNewsData(feedItems, newsData, failures) {
  if (feedItems.length !== newsData.length) {
    return;
  }
  feedItems.forEach((feedItem, index) => {
    const article = newsData[index];
    if (!(0, import_effect_runtime.isPlainObject)(article) || !(0, import_news_data_contract.isValidDate)(article.date)) {
      return;
    }
    const articleDate = new Date(article.date);
    const expectedTime = Math.floor(articleDate.getTime() / 1e3);
    const expectedDay = articleDate.toISOString().slice(0, 10);
    const itemLabel = `feed.xml item ${index + 1}`;
    if (!feedItem.pubDate || !(0, import_news_data_contract.isValidDate)(feedItem.pubDate)) {
      (0, import_artifact_inspection.fail)(failures, `${itemLabel} pubDate must be a valid date`);
    } else if (Math.floor(new Date(feedItem.pubDate).getTime() / 1e3) !== expectedTime) {
      (0, import_artifact_inspection.fail)(failures, `${itemLabel} pubDate ${feedItem.pubDate} does not match news-data.json date ${String(article.date)}`);
    }
    if (!feedItem.dcDate || !(0, import_news_data_contract.isValidDate)(feedItem.dcDate)) {
      (0, import_artifact_inspection.fail)(failures, `${itemLabel} dc:date must be a valid date`);
    } else if (new Date(feedItem.dcDate).toISOString().slice(0, 10) !== expectedDay) {
      (0, import_artifact_inspection.fail)(failures, `${itemLabel} dc:date ${feedItem.dcDate} does not match news-data.json date ${expectedDay}`);
    }
  });
}
function getGeneratedMetadataTimestamps(indexHtml, failures = []) {
  const $ = (0, import_artifact_inspection.loadPage)(indexHtml);
  const selectors = [
    ["issue strip", import_generated_artifact_contracts.FEED_METADATA_CONTRACT.issueStripTimeSelector],
    ["issue trail", import_generated_artifact_contracts.FEED_METADATA_CONTRACT.issueTrailTimeSelector]
  ];
  const timestamps = /* @__PURE__ */ new Set();
  selectors.forEach(([label, selector]) => {
    const elements = $(selector);
    if (elements.length === 0) {
      (0, import_artifact_inspection.fail)(failures, `index.html must render generated metadata timestamp for ${label}`);
      return;
    }
    elements.each((_, element) => {
      const value = $(element).attr("datetime");
      if (value && (0, import_news_data_contract.isValidDate)(value)) {
        timestamps.add(value);
      } else {
        (0, import_artifact_inspection.fail)(failures, `index.html generated metadata timestamp for ${label} must be a valid date`);
      }
    });
  });
  return [...timestamps];
}
function validateFeedMetadataContract(feedInfo, indexHtml, failures) {
  const feedUpdatedAt = new Date(feedInfo.lastUpdated).getTime();
  const generatedTimestamps = getGeneratedMetadataTimestamps(indexHtml, failures);
  if (generatedTimestamps.length === 0) {
    (0, import_artifact_inspection.fail)(failures, "index.html must render generated metadata timestamps");
    return;
  }
  generatedTimestamps.forEach((timestamp) => {
    const generatedAt = new Date(timestamp).getTime();
    const driftMs = Math.abs(feedUpdatedAt - generatedAt);
    if (driftMs > import_generated_artifact_contracts.FEED_METADATA_CONTRACT.maxTimestampDriftMs) {
      (0, import_artifact_inspection.fail)(
        failures,
        `feed-info.json lastUpdated must align with generated index.html metadata; ${String(feedInfo.lastUpdated)} differs from ${timestamp} by ${driftMs}ms`
      );
    }
  });
}
function getRssChannelIdentity(feedXml) {
  const $ = cheerio.load(feedXml, { xmlMode: true });
  const channel = $("channel").first();
  return {
    atomSelfLink: channel.children('atom\\:link[rel="self"]').attr("href") || "",
    creator: channel.children("dc\\:creator").first().text().trim(),
    description: channel.children("description").first().text().trim(),
    link: channel.children("link").first().text().trim(),
    title: channel.children("title").first().text().trim()
  };
}
function validateRssChannelContract(channelIdentity, failures) {
  const { atomSelfLink, creator, description, link, title } = channelIdentity;
  if (title !== import_generated_artifact_contracts.RSS_CHANNEL_CONTRACT.title) {
    (0, import_artifact_inspection.fail)(failures, "feed.xml channel title must match the RSS channel contract");
  }
  if (description !== import_generated_artifact_contracts.RSS_CHANNEL_CONTRACT.description) {
    (0, import_artifact_inspection.fail)(failures, "feed.xml channel description must match the RSS channel contract");
  }
  if (link !== import_generated_artifact_contracts.RSS_CHANNEL_CONTRACT.publicSiteUrl) {
    (0, import_artifact_inspection.fail)(failures, "feed.xml channel link must match the public SentryDigest site URL");
  }
  if (atomSelfLink !== import_generated_artifact_contracts.RSS_CHANNEL_CONTRACT.publicFeedUrl) {
    (0, import_artifact_inspection.fail)(failures, "feed.xml atom self link must match the public SentryDigest feed URL");
  }
  if (creator !== import_generated_artifact_contracts.RSS_CHANNEL_CONTRACT.creator) {
    (0, import_artifact_inspection.fail)(failures, "feed.xml channel dc:creator must match the RSS channel contract");
  }
}
function validateFeedIdentityCrossArtifactContract(feedInfo, channelIdentity, failures) {
  if (feedInfo.url !== channelIdentity.atomSelfLink) {
    (0, import_artifact_inspection.fail)(failures, "feed-info.json url must match feed.xml atom self link");
  }
}
function validateSiteMetadata(indexHtml, sitemapXml, failures) {
  if (indexHtml) {
    const $ = (0, import_artifact_inspection.loadPage)(indexHtml);
    const exactValues = [
      ["index.html title", $("title").first().text().trim(), import_generated_artifact_contracts.SITE_METADATA_CONTRACT.title],
      ["index.html description", $('meta[name="description"]').attr("content"), import_generated_artifact_contracts.SITE_METADATA_CONTRACT.description],
      ["index.html canonical URL", $('link[rel="canonical"]').attr("href"), import_generated_artifact_contracts.SITE_METADATA_CONTRACT.publicSiteUrl],
      ["index.html Open Graph type", $('meta[property="og:type"]').attr("content"), "website"],
      ["index.html Open Graph title", $('meta[property="og:title"]').attr("content"), import_generated_artifact_contracts.SITE_METADATA_CONTRACT.title],
      ["index.html Open Graph description", $('meta[property="og:description"]').attr("content"), import_generated_artifact_contracts.SITE_METADATA_CONTRACT.description],
      ["index.html Open Graph URL", $('meta[property="og:url"]').attr("content"), import_generated_artifact_contracts.SITE_METADATA_CONTRACT.publicSiteUrl],
      ["index.html Open Graph image", $('meta[property="og:image"]').attr("content"), import_generated_artifact_contracts.SITE_METADATA_CONTRACT.imageUrl],
      ["index.html Twitter card", $('meta[name="twitter:card"]').attr("content"), "summary_large_image"],
      ["index.html Twitter title", $('meta[name="twitter:title"]').attr("content"), import_generated_artifact_contracts.SITE_METADATA_CONTRACT.title],
      ["index.html Twitter description", $('meta[name="twitter:description"]').attr("content"), import_generated_artifact_contracts.SITE_METADATA_CONTRACT.description],
      ["index.html Twitter image", $('meta[name="twitter:image"]').attr("content"), import_generated_artifact_contracts.SITE_METADATA_CONTRACT.imageUrl]
    ];
    for (const [label, actual, expected] of exactValues) {
      if (actual !== expected) {
        (0, import_artifact_inspection.fail)(failures, `${label} ${actual || "missing"} must match ${expected}`);
      }
    }
    const jsonLdText = $('script[type="application/ld+json"]').first().text().trim();
    if (!jsonLdText) {
      (0, import_artifact_inspection.fail)(failures, "index.html must publish JSON-LD project identity");
    } else {
      try {
        const identity = JSON.parse(jsonLdText);
        const authorSameAsMatches = Array.isArray(identity.author?.sameAs) && identity.author.sameAs.length === import_generated_artifact_contracts.SITE_METADATA_CONTRACT.authorSameAs.length && identity.author.sameAs.every(
          (entry, index) => entry === import_generated_artifact_contracts.SITE_METADATA_CONTRACT.authorSameAs[index]
        );
        if (identity["@context"] !== "https://schema.org" || identity["@type"] !== "WebSite" || identity.name !== "SentryDigest" || identity.url !== import_generated_artifact_contracts.SITE_METADATA_CONTRACT.publicSiteUrl || identity.description !== import_generated_artifact_contracts.SITE_METADATA_CONTRACT.description || identity.author?.["@type"] !== "Person" || identity.author?.["@id"] !== import_generated_artifact_contracts.SITE_METADATA_CONTRACT.authorId || identity.author?.name !== import_generated_artifact_contracts.SITE_METADATA_CONTRACT.authorName || identity.author?.url !== import_generated_artifact_contracts.SITE_METADATA_CONTRACT.authorUrl || !authorSameAsMatches || identity.publisher?.["@type"] !== "Organization" || identity.publisher?.name !== "Rico Manifesto" || identity.publisher?.url !== import_generated_artifact_contracts.SITE_METADATA_CONTRACT.authorUrl || identity.sameAs !== import_generated_artifact_contracts.SITE_METADATA_CONTRACT.githubUrl) {
          (0, import_artifact_inspection.fail)(failures, "index.html JSON-LD must match the public SentryDigest identity contract");
        }
      } catch (error) {
        (0, import_artifact_inspection.fail)(failures, `index.html JSON-LD is not valid JSON: ${error instanceof Error ? error.message : String(error)}`);
      }
    }
    const attribution = $(`footer a[href="${import_generated_artifact_contracts.SITE_METADATA_CONTRACT.authorUrl}"]`).filter(
      (_, element) => $(element).text().trim() === import_generated_artifact_contracts.SITE_METADATA_CONTRACT.authorName
    );
    if (attribution.length !== 1) {
      (0, import_artifact_inspection.fail)(failures, "index.html footer must link Michael Rico to the canonical portfolio");
    }
    const newsletterLink = $(`footer a[data-newsletter-link][href="${import_digest_bundle.NEWSLETTER_URL}"]`).filter(
      (_, element) => $(element).text().trim() === "Security & GRC Notes"
    );
    if (newsletterLink.length !== 1) {
      (0, import_artifact_inspection.fail)(failures, `index.html footer must link Security & GRC Notes to ${import_digest_bundle.NEWSLETTER_URL}`);
    }
    const markdownTwinLink = $('head link[rel="alternate"][type="text/markdown"]');
    if (markdownTwinLink.length !== 1 || markdownTwinLink.attr("href") !== "/index.md" || markdownTwinLink.attr("title") !== "Markdown Twin") {
      (0, import_artifact_inspection.fail)(failures, 'index.html head must include <link rel="alternate" type="text/markdown" href="/index.md" title="Markdown Twin">');
    }
    const llmsTxtLink = $('head link[rel="alternate"][type="text/plain"]');
    if (llmsTxtLink.length !== 1 || llmsTxtLink.attr("href") !== "/llms.txt" || llmsTxtLink.attr("title") !== "LLM Context Index") {
      (0, import_artifact_inspection.fail)(failures, 'index.html head must include <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM Context Index">');
    }
    const signalsLink = $('head link[rel="alternate"][type="application/json"]');
    if (signalsLink.length !== 1 || signalsLink.attr("href") !== import_generated_artifact_contracts.EXPLOITATION_SIGNALS_CONTRACT.alternateHref || signalsLink.attr("title") !== import_generated_artifact_contracts.EXPLOITATION_SIGNALS_CONTRACT.alternateTitle) {
      (0, import_artifact_inspection.fail)(
        failures,
        `index.html head must include <link rel="alternate" type="application/json" href="${import_generated_artifact_contracts.EXPLOITATION_SIGNALS_CONTRACT.alternateHref}" title="${import_generated_artifact_contracts.EXPLOITATION_SIGNALS_CONTRACT.alternateTitle}">`
      );
    }
  }
  if (sitemapXml) {
    const $xml = cheerio.load(sitemapXml, { xmlMode: true });
    const locations = $xml("urlset > url > loc").map((_, element) => $xml(element).text().trim()).get();
    const archiveIndexUrl = `${import_generated_artifact_contracts.SITE_METADATA_CONTRACT.publicSiteUrl}archive/`;
    const archivePattern = new RegExp(
      `^${import_generated_artifact_contracts.SITE_METADATA_CONTRACT.publicSiteUrl.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}archive/\\d{4}-\\d{2}-\\d{2}/$`
    );
    const datedLocations = locations.slice(2);
    const expectedOrder = [
      import_generated_artifact_contracts.SITE_METADATA_CONTRACT.publicSiteUrl,
      archiveIndexUrl,
      ...datedLocations.slice().sort()
    ];
    if (locations.length < 2 || locations[0] !== import_generated_artifact_contracts.SITE_METADATA_CONTRACT.publicSiteUrl || locations[1] !== archiveIndexUrl || datedLocations.some((location) => !archivePattern.test(location)) || new Set(locations).size !== locations.length || locations.some((location, index) => location !== expectedOrder[index])) {
      (0, import_artifact_inspection.fail)(failures, "sitemap.xml must contain the canonical project URL, the archive index URL, and unique dated archive URLs");
    }
  }
}
function validateMarkdownTwin(indexMd, newsData, feedInfoRecord, failures) {
  if (indexMd === null) {
    return;
  }
  if (!indexMd.trim()) {
    (0, import_artifact_inspection.fail)(failures, "index.md must not be empty");
    return;
  }
  if (indexMd.includes(String.fromCharCode(8212))) {
    (0, import_artifact_inspection.fail)(failures, "index.md must not contain em-dash characters");
  }
  if ((0, import_feed_content_policy.isVirtualEventPromotion)({ title: indexMd, summary: indexMd, link: "" })) {
    (0, import_artifact_inspection.fail)(failures, "index.md must exclude virtual event promotions");
  }
  if (!/^# SentryDigest\b/m.test(indexMd)) {
    (0, import_artifact_inspection.fail)(failures, "index.md must open with a SentryDigest heading");
  }
  const lines = indexMd.split(/\r?\n/);
  const expectedAuthorLine = `- Author: [${import_generated_artifact_contracts.SITE_METADATA_CONTRACT.authorName}](${import_generated_artifact_contracts.SITE_METADATA_CONTRACT.authorUrl})`;
  if (!lines.includes(expectedAuthorLine)) {
    (0, import_artifact_inspection.fail)(failures, `index.md must declare ${expectedAuthorLine}`);
  }
  const expectedRepoLine = `- Source Repository: ${import_generated_artifact_contracts.SITE_METADATA_CONTRACT.githubUrl}`;
  if (!lines.includes(expectedRepoLine)) {
    (0, import_artifact_inspection.fail)(failures, `index.md must declare ${expectedRepoLine}`);
  }
  const situationIndex = indexMd.indexOf("## Situation & Signal Velocity");
  const briefingIndex = indexMd.indexOf("## Briefing Items");
  if (situationIndex === -1) {
    (0, import_artifact_inspection.fail)(failures, "index.md must include a Situation & Signal Velocity section");
  } else if (briefingIndex !== -1 && situationIndex > briefingIndex) {
    (0, import_artifact_inspection.fail)(failures, "index.md must render ## Situation & Signal Velocity above ## Briefing Items");
  }
  if (!indexMd.includes("## Source Health Summary")) {
    (0, import_artifact_inspection.fail)(failures, "index.md must include a Source Health Summary section");
  }
  if (!indexMd.includes("## Cross-Report Context")) {
    (0, import_artifact_inspection.fail)(failures, "index.md must include a Cross-Report Context section");
  }
  if (briefingIndex === -1) {
    (0, import_artifact_inspection.fail)(failures, "index.md must include a Briefing Items section");
  }
  if (feedInfoRecord && import_effect_runtime.Predicate.isString(feedInfoRecord.lastUpdated)) {
    const expectedUpdated = new Date(feedInfoRecord.lastUpdated);
    if (Number.isFinite(expectedUpdated.getTime())) {
      const iso = expectedUpdated.toISOString();
      if (!indexMd.includes(iso)) {
        (0, import_artifact_inspection.fail)(failures, `index.md must include lastUpdated timestamp ${iso}`);
      }
      const issueDate = iso.slice(0, 10);
      if (!indexMd.includes(issueDate)) {
        (0, import_artifact_inspection.fail)(failures, `index.md must include issue date ${issueDate}`);
      }
    }
  }
  if (Array.isArray(newsData)) {
    newsData.forEach((article, index) => {
      if (!(0, import_effect_runtime.isPlainObject)(article) || !import_effect_runtime.Predicate.isString(article.link)) {
        return;
      }
      try {
        const canonical = (0, import_digest_bundle.normalizeReportingUrl)(article.link);
        const fragment = (0, import_digest_bundle.reportingFragment)(canonical);
        if (!indexMd.includes(canonical)) {
          (0, import_artifact_inspection.fail)(failures, `index.md is missing canonical link for item ${index + 1} (${canonical})`);
        }
        if (!indexMd.includes(fragment)) {
          (0, import_artifact_inspection.fail)(failures, `index.md is missing reporting fragment ${fragment} for item ${index + 1}`);
        }
      } catch {
      }
    });
  }
}
function validateLlmsTxt(llmsTxt, failures) {
  if (llmsTxt === null) {
    return;
  }
  if (!llmsTxt.trim()) {
    (0, import_artifact_inspection.fail)(failures, "llms.txt must not be empty");
    return;
  }
  if (llmsTxt.includes(String.fromCharCode(8212))) {
    (0, import_artifact_inspection.fail)(failures, "llms.txt must not contain em-dash characters");
  }
  if ((0, import_feed_content_policy.isVirtualEventPromotion)({ title: llmsTxt, summary: llmsTxt, link: "" })) {
    (0, import_artifact_inspection.fail)(failures, "llms.txt must exclude virtual event promotions");
  }
  if (!/^# SentryDigest\b/m.test(llmsTxt)) {
    (0, import_artifact_inspection.fail)(failures, "llms.txt must open with a SentryDigest heading");
  }
  const siteOrigin = import_generated_artifact_contracts.SITE_METADATA_CONTRACT.publicSiteUrl;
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
    `${import_digest_bundle.PORTFOLIO_URL}llms.txt`,
    `${import_current_insight_findings.INSIGHT_REPORT_URL}llms.txt`,
    `${import_current_insight_findings.INSIGHT_REPORT_URL}reports/trends.json`,
    `${import_current_grc_findings.GRC_REPORT_URL}llms.txt`,
    `${import_current_grc_findings.GRC_REPORT_URL}control-trends.json`,
    `${import_digest_bundle.SENTRYSEARCH_URL}llms.txt`,
    import_digest_bundle.NEWSLETTER_URL,
    `${import_digest_bundle.NEWSLETTER_URL}llms.txt`
  ];
  for (const requiredUrl of requiredLinks) {
    if (!llmsTxt.includes(requiredUrl)) {
      (0, import_artifact_inspection.fail)(failures, `llms.txt must link to ${requiredUrl}`);
    }
  }
}
function readUtf8Text(label, filePath, repoRoot, failures) {
  if (!import_node_fs.default.existsSync(filePath)) {
    (0, import_artifact_inspection.fail)(failures, `${label} is missing at ${import_node_path.default.relative(repoRoot, filePath)}`);
    return null;
  }
  const bytes = import_node_fs.default.readFileSync(filePath);
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    (0, import_artifact_inspection.fail)(failures, `${label} must be valid UTF-8`);
    return null;
  }
}
function validateRobotsTxt(robotsTxt, failures) {
  if (robotsTxt === null) {
    return;
  }
  if (!robotsTxt.trim()) {
    (0, import_artifact_inspection.fail)(failures, "robots.txt must not be empty");
    return;
  }
  const expectedSitemapUrl = `${import_generated_artifact_contracts.SITE_METADATA_CONTRACT.publicSiteUrl}sitemap.xml`;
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
    (0, import_artifact_inspection.fail)(failures, "robots.txt must include User-agent: *");
  }
  if (!hasWildcardAllowRoot) {
    (0, import_artifact_inspection.fail)(failures, "robots.txt must include Allow: / under User-agent: *");
  }
  if (hasWildcardDisallowRoot) {
    (0, import_artifact_inspection.fail)(failures, "robots.txt must not contain a wildcard Disallow: / directive");
  }
  if (!hasExpectedSitemap) {
    (0, import_artifact_inspection.fail)(failures, `robots.txt must include Sitemap: ${expectedSitemapUrl}`);
  }
}
function validateArtifacts(repoRoot = import_node_path.default.join(__dirname, "..")) {
  const artifacts = {
    config: import_node_path.default.join(repoRoot, "config/news-sources.json"),
    newsData: import_node_path.default.join(repoRoot, "news-data.json"),
    digestBundle: import_node_path.default.join(repoRoot, "digest-bundle.json"),
    connections30d: import_node_path.default.join(repoRoot, "connections-30d.json"),
    cveSignals: import_node_path.default.join(repoRoot, "cve-signals.json"),
    cveDiscoveryLeads: import_node_path.default.join(repoRoot, "cve-discovery-leads.json"),
    feedInfo: import_node_path.default.join(repoRoot, "feed-info.json"),
    feedXml: import_node_path.default.join(repoRoot, "feed.xml"),
    indexHtml: import_node_path.default.join(repoRoot, "index.html"),
    indexMd: import_node_path.default.join(repoRoot, "index.md"),
    llmsTxt: import_node_path.default.join(repoRoot, "llms.txt"),
    robotsTxt: import_node_path.default.join(repoRoot, "robots.txt"),
    insightFindings: import_node_path.default.join(repoRoot, "sentryinsight-findings.json"),
    insightContext: import_node_path.default.join(repoRoot, "sentryinsight-context.json"),
    grcFindings: import_node_path.default.join(repoRoot, "grcinsight-findings.json"),
    grcContext: import_node_path.default.join(repoRoot, "grcinsight-context.json"),
    sitemapXml: import_node_path.default.join(repoRoot, "sitemap.xml")
  };
  const failures = [];
  const config = (0, import_artifact_inspection.readJson)("config/news-sources.json", artifacts.config, repoRoot, failures);
  const newsData = (0, import_artifact_inspection.readJson)("news-data.json", artifacts.newsData, repoRoot, failures);
  const digestBundle = (0, import_artifact_inspection.readJson)("digest-bundle.json", artifacts.digestBundle, repoRoot, failures);
  const connections30d = (0, import_artifact_inspection.readJson)("connections-30d.json", artifacts.connections30d, repoRoot, failures);
  const cveSignals = (0, import_artifact_inspection.readJson)("cve-signals.json", artifacts.cveSignals, repoRoot, failures);
  const cveDiscoveryLeads = (0, import_artifact_inspection.readJson)(
    "cve-discovery-leads.json",
    artifacts.cveDiscoveryLeads,
    repoRoot,
    failures
  );
  const feedInfo = (0, import_artifact_inspection.readJson)("feed-info.json", artifacts.feedInfo, repoRoot, failures);
  const feedXml = (0, import_artifact_inspection.readText)("feed.xml", artifacts.feedXml, repoRoot, failures);
  const indexHtml = (0, import_artifact_inspection.readText)("index.html", artifacts.indexHtml, repoRoot, failures);
  const indexMd = (0, import_artifact_inspection.readText)("index.md", artifacts.indexMd, repoRoot, failures);
  const llmsTxt = (0, import_artifact_inspection.readText)("llms.txt", artifacts.llmsTxt, repoRoot, failures);
  const robotsTxt = readUtf8Text("robots.txt", artifacts.robotsTxt, repoRoot, failures);
  const insightFindings = (0, import_artifact_inspection.readJson)(
    "sentryinsight-findings.json",
    artifacts.insightFindings,
    repoRoot,
    failures
  );
  const insightContext = (0, import_artifact_inspection.readJson)(
    "sentryinsight-context.json",
    artifacts.insightContext,
    repoRoot,
    failures
  );
  const grcContext = (0, import_artifact_inspection.readJson)(
    "grcinsight-context.json",
    artifacts.grcContext,
    repoRoot,
    failures
  );
  const grcFindings = import_node_fs.default.existsSync(artifacts.grcFindings) ? (0, import_artifact_inspection.readJson)(
    "grcinsight-findings.json",
    artifacts.grcFindings,
    repoRoot,
    failures
  ) : null;
  const sitemapXml = (0, import_artifact_inspection.readText)("sitemap.xml", artifacts.sitemapXml, repoRoot, failures);
  if (feedXml) {
    (0, import_artifact_inspection.validateRssPromotionExclusions)(feedXml, failures);
  }
  let currentInsightCves = null;
  let currentGrcFragments = null;
  let validatedGrcContext = null;
  let validatedGrcFindings = null;
  const feedInfoRecord = (0, import_effect_runtime.isPlainObject)(feedInfo) ? feedInfo : null;
  const configRecord = (0, import_effect_runtime.isPlainObject)(config) ? config : null;
  const configSettings = configRecord && (0, import_effect_runtime.isPlainObject)(configRecord.settings) ? configRecord.settings : null;
  const artifactGeneratedAt = feedInfoRecord?.lastUpdated || configSettings?.lastUpdated || /* @__PURE__ */ new Date(0);
  if (insightFindings) {
    try {
      const manifest = (0, import_current_insight_findings.assertCurrentInsightFindings)(insightFindings);
      currentInsightCves = (0, import_current_insight_findings.getCurrentInsightCves)(manifest, artifactGeneratedAt);
    } catch (error) {
      (0, import_artifact_inspection.fail)(failures, `sentryinsight-findings.json is invalid: ${error instanceof Error ? error.message : String(error)}`);
    }
  }
  if (grcContext) {
    try {
      validatedGrcContext = (0, import_grc_sync_context.assertGrcSyncContext)(grcContext);
    } catch (error) {
      (0, import_artifact_inspection.fail)(failures, `grcinsight-context.json is invalid: ${error instanceof Error ? error.message : String(error)}`);
    }
  }
  if (grcFindings) {
    try {
      validatedGrcFindings = (0, import_current_grc_findings.assertCurrentGrcFindings)(grcFindings);
    } catch (error) {
      (0, import_artifact_inspection.fail)(failures, `grcinsight-findings.json is invalid: ${error instanceof Error ? error.message : String(error)}`);
    }
  } else if (validatedGrcContext && validatedGrcContext.mode !== "unavailable") {
    (0, import_artifact_inspection.fail)(failures, "grcinsight-findings.json is missing at grcinsight-findings.json");
  }
  if (validatedGrcContext && validatedGrcContext.mode !== "unavailable" && validatedGrcFindings) {
    if (validatedGrcContext.report_date !== validatedGrcFindings.report_date || validatedGrcContext.manifest_generated_at !== validatedGrcFindings.generated_at || validatedGrcContext.report_url !== validatedGrcFindings.report_url) {
      (0, import_artifact_inspection.fail)(failures, "grcinsight-context.json provenance must match the retained findings snapshot");
    }
  }
  if (validatedGrcFindings && (!validatedGrcContext || validatedGrcContext.mode !== "unavailable" && validatedGrcContext.mode !== "stale")) {
    currentGrcFragments = (0, import_current_grc_findings.getCurrentGrcFragments)(validatedGrcFindings, artifactGeneratedAt);
  }
  (0, import_validate_dashboard.validateReaderExperience)(
    indexHtml,
    Array.isArray(newsData) ? newsData : [],
    failures,
    {
      currentInsightCves,
      insightContext,
      currentGrcFragments,
      grcSyncContext: validatedGrcContext
    }
  );
  (0, import_validate_dashboard.validateInsightContextContract)(indexHtml, insightContext, insightFindings, failures);
  validateSiteMetadata(indexHtml, sitemapXml, failures);
  const currentIssueDate = feedInfoRecord && (0, import_news_data_contract.isValidDate)(feedInfoRecord.lastUpdated) ? new Date(feedInfoRecord.lastUpdated).toISOString().slice(0, 10) : null;
  const issueDates = (0, import_validate_digest_archives.validateDigestArchives)(repoRoot, sitemapXml, failures, {
    currentInsightContext: insightContext,
    currentIssueDate
  });
  let enabledSources = [];
  let maxNewsItems = import_source_config_contract.DEFAULT_MAX_NEWS_ITEMS;
  if (config) {
    const sourceConfig = (0, import_source_config_contract.validateSourceConfig)(config, failures);
    enabledSources = sourceConfig.enabledRssSources;
    maxNewsItems = sourceConfig.maxNewsItems;
  }
  if (newsData) {
    failures.push(...(0, import_news_data_contract.collectNewsDataFailures)(newsData, enabledSources, maxNewsItems));
  }
  if (feedInfoRecord && Array.isArray(newsData)) {
    if (feedInfoRecord.schema_version !== import_generated_artifact_contracts.FEED_INFO_CONTRACT.schemaVersion) {
      (0, import_artifact_inspection.fail)(failures, `feed-info.json schema_version must be ${import_generated_artifact_contracts.FEED_INFO_CONTRACT.schemaVersion}`);
    }
    if (feedInfoRecord.title !== import_generated_artifact_contracts.FEED_INFO_CONTRACT.title) {
      (0, import_artifact_inspection.fail)(failures, "feed-info.json title must match the feed info contract");
    }
    if (feedInfoRecord.url !== import_generated_artifact_contracts.FEED_INFO_CONTRACT.publicFeedUrl) {
      (0, import_artifact_inspection.fail)(failures, "feed-info.json url must match the public SentryDigest feed URL");
    }
    if (feedInfoRecord.itemCount !== newsData.length) {
      (0, import_artifact_inspection.fail)(failures, `feed-info.json itemCount ${String(feedInfoRecord.itemCount)} does not match news-data.json length ${newsData.length}`);
    }
    if (!Array.isArray(feedInfoRecord.sources)) {
      (0, import_artifact_inspection.fail)(failures, "feed-info.json sources must be an array");
    } else {
      const expectedSources = Array.from(
        new Set(
          newsData.map((article) => (0, import_effect_runtime.isPlainObject)(article) && import_effect_runtime.Predicate.isString(article.source) ? article.source : null).filter((source) => Boolean(source))
        )
      ).sort();
      const actualSources = [...feedInfoRecord.sources].sort();
      if (JSON.stringify(actualSources) !== JSON.stringify(expectedSources)) {
        (0, import_artifact_inspection.fail)(failures, "feed-info.json sources must match sources represented in news-data.json");
      }
    }
    const expectedSourceHealth = (0, import_source_health.describeSourceHealth)(
      (0, import_source_health.collectSourceHealth)(newsData, enabledSources),
      (0, import_news_data_contract.isValidDate)(feedInfoRecord.lastUpdated) ? feedInfoRecord.lastUpdated : /* @__PURE__ */ new Date(0)
    );
    if (!Array.isArray(feedInfoRecord.sourceHealth)) {
      (0, import_artifact_inspection.fail)(failures, "feed-info.json sourceHealth must be an array");
    } else if (JSON.stringify(feedInfoRecord.sourceHealth) !== JSON.stringify(expectedSourceHealth)) {
      (0, import_artifact_inspection.fail)(failures, "feed-info.json sourceHealth must match configured source contribution history");
    }
    if (!feedInfoRecord.lastUpdated || !(0, import_news_data_contract.isValidDate)(feedInfoRecord.lastUpdated)) {
      (0, import_artifact_inspection.fail)(failures, "feed-info.json lastUpdated must be a valid date");
    } else if (indexHtml) {
      validateFeedMetadataContract(feedInfoRecord, indexHtml, failures);
    }
  }
  if (feedXml && Array.isArray(newsData)) {
    if (!feedXml.includes("<rss") || !feedXml.includes("<channel>")) {
      (0, import_artifact_inspection.fail)(failures, "feed.xml must contain an RSS channel");
    } else {
      const channelIdentity = getRssChannelIdentity(feedXml);
      validateRssChannelContract(channelIdentity, failures);
      if (feedInfoRecord) {
        validateFeedIdentityCrossArtifactContract(feedInfoRecord, channelIdentity, failures);
      }
    }
    const feedItemCount = (0, import_artifact_inspection.countMatches)(feedXml, /<item>/g);
    if (feedItemCount !== newsData.length) {
      (0, import_artifact_inspection.fail)(failures, `feed.xml has ${feedItemCount} items, expected ${newsData.length}`);
    }
    const feedItems = extractFeedItemMetadata(feedXml);
    assertLinksMatchNewsData("feed.xml", feedItems.map((item) => item.link), newsData, failures);
    assertFeedItemMetadataMatchesNewsData(feedItems, newsData, failures);
  }
  if (indexHtml && Array.isArray(newsData)) {
    if (!indexHtml.includes("SentryDigest")) {
      (0, import_artifact_inspection.fail)(failures, "index.html must identify SentryDigest");
    }
    if (!indexHtml.includes('href="./feed.xml"')) {
      (0, import_artifact_inspection.fail)(failures, "index.html must link to feed.xml");
    }
    (0, import_validate_dashboard.validateDashboardRssLinkContract)(indexHtml, failures);
    (0, import_validate_dashboard.validateIssueTrailContract)(indexHtml, failures, issueDates, feedInfoRecord?.lastUpdated);
    (0, import_validate_dashboard.validateFilterInsightsContract)(indexHtml, failures);
    (0, import_validate_dashboard.validateDigestLegendContract)(indexHtml, newsData, failures);
    (0, import_validate_dashboard.validateOperatorLaneContract)(indexHtml, newsData, failures, currentInsightCves, currentGrcFragments);
    (0, import_validate_dashboard.validateSourceCoverageContract)(indexHtml, newsData, enabledSources, failures);
    const $ = (0, import_artifact_inspection.loadPage)(indexHtml);
    const articleCount = $("article.news-item").length;
    if (newsData.length > 0 && articleCount !== newsData.length) {
      (0, import_artifact_inspection.fail)(failures, `index.html renders ${articleCount} article cards, expected ${newsData.length}`);
    }
    (0, import_validate_dashboard.validateRollingPermalinks)(indexHtml, newsData, failures);
    const articleHrefs = (0, import_artifact_inspection.extractArticleHrefs)($);
    (0, import_artifact_inspection.validateArticleHrefSafety)($, "index.html", failures);
    const normalizedArticleHrefs = articleHrefs.map(import_artifact_inspection.normalizeGeneratedArticleLink);
    const normalizedNewsData = newsData.map((article) => {
      if (!(0, import_effect_runtime.isPlainObject)(article) || !import_effect_runtime.Predicate.isString(article.link)) {
        return article;
      }
      return {
        ...article,
        link: (0, import_artifact_inspection.normalizeGeneratedArticleLink)(article.link)
      };
    });
    assertLinksMatchNewsData("index.html article", normalizedArticleHrefs, normalizedNewsData, failures, "href");
  }
  if (digestBundle !== null) {
    failures.push(
      ...(0, import_digest_bundle.validateDigestBundle)(digestBundle, {
        newsData: Array.isArray(newsData) ? newsData : null,
        config,
        feedInfo: feedInfoRecord,
        siteOrigin: import_generated_artifact_contracts.SITE_METADATA_CONTRACT.publicSiteUrl
      })
    );
  }
  if (connections30d !== null) {
    const connectionFailures = (0, import_reporting_connections.validateReportingConnections)(connections30d, {
      newsData: Array.isArray(newsData) ? newsData : null,
      feedInfo: feedInfoRecord,
      repoRoot,
      siteOrigin: import_generated_artifact_contracts.SITE_METADATA_CONTRACT.publicSiteUrl
    });
    failures.push(...connectionFailures);
    if (connectionFailures.length === 0) {
      (0, import_validate_dashboard.validateRenderedPriorCoverage)(
        indexHtml,
        indexMd,
        connections30d,
        failures
      );
    }
  }
  let validatedSignalsSnapshot = null;
  if (cveSignals !== null) {
    const signalFailures = (0, import_exploitation_signals.validateExploitationSignals)(cveSignals, {
      newsData: Array.isArray(newsData) ? newsData : null,
      digestBundle: (0, import_effect_runtime.isPlainObject)(digestBundle) ? digestBundle : null,
      feedInfo: feedInfoRecord,
      siteOrigin: import_generated_artifact_contracts.SITE_METADATA_CONTRACT.publicSiteUrl
    });
    failures.push(...signalFailures);
    if (signalFailures.length === 0) {
      validatedSignalsSnapshot = cveSignals;
      (0, import_validate_dashboard.validateRenderedExploitationSignals)(
        indexHtml,
        indexMd,
        validatedSignalsSnapshot,
        failures
      );
    }
  }
  if (cveDiscoveryLeads !== null) {
    const leadFailures = (0, import_cve_discovery_leads.validateCveDiscoveryLeads)(cveDiscoveryLeads, {
      newsData: Array.isArray(newsData) ? newsData : null,
      digestBundle: (0, import_effect_runtime.isPlainObject)(digestBundle) ? digestBundle : null,
      cveSignals: validatedSignalsSnapshot,
      config: (0, import_effect_runtime.isPlainObject)(config) ? config : null,
      feedInfo: feedInfoRecord
    });
    failures.push(...leadFailures);
    if (leadFailures.length === 0 && validatedSignalsSnapshot) {
      (0, import_validate_dashboard.validateRenderedDiscoveryLeads)(
        indexHtml,
        indexMd,
        validatedSignalsSnapshot,
        cveDiscoveryLeads,
        failures
      );
    }
  }
  validateMarkdownTwin(indexMd, Array.isArray(newsData) ? newsData : null, feedInfoRecord, failures);
  validateLlmsTxt(llmsTxt, failures);
  validateRobotsTxt(robotsTxt, failures);
  const assetsRoot = import_node_path.default.join(repoRoot, "assets");
  const siteWebmanifest = import_node_path.default.join(repoRoot, "site.webmanifest");
  const isDefaultRepoRoot = import_node_path.default.resolve(repoRoot) === import_node_path.default.resolve(__dirname, "..");
  if (isDefaultRepoRoot || import_node_fs.default.existsSync(assetsRoot) || import_node_fs.default.existsSync(siteWebmanifest)) {
    (0, import_validate_social_preview.validateSocialPreviewImage)(import_node_path.default.join(repoRoot, import_validate_social_preview.SOCIAL_PREVIEW_RELATIVE_PATH), failures);
  }
  const itemCount = Array.isArray(newsData) ? newsData.length : 0;
  return {
    valid: failures.length === 0,
    failures,
    itemCount,
    enabledSourceCount: enabledSources.length
  };
}
function runCli() {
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  validateArtifacts,
  validateReaderExperience,
  validateSocialPreviewImage
});
