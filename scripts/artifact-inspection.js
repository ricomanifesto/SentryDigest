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

// src/artifact-inspection.ts
var artifact_inspection_exports = {};
__export(artifact_inspection_exports, {
  countMatches: () => countMatches,
  decodeHtmlEntities: () => decodeHtmlEntities,
  extractArticleHrefs: () => extractArticleHrefs,
  fail: () => fail,
  loadPage: () => loadPage,
  normalizeGeneratedArticleLink: () => normalizeGeneratedArticleLink,
  parseArtifactCount: () => parseArtifactCount,
  readJson: () => readJson,
  readText: () => readText,
  validateArticleHrefSafety: () => validateArticleHrefSafety,
  validateHtmlPromotionExclusions: () => validateHtmlPromotionExclusions,
  validateRssPromotionExclusions: () => validateRssPromotionExclusions
});
module.exports = __toCommonJS(artifact_inspection_exports);
var import_node_fs = __toESM(require("node:fs"));
var import_node_path = __toESM(require("node:path"));
var cheerio = __toESM(require("cheerio"));
var import_feed_content_policy = require("./feed-content-policy");
var lastPage = null;
function loadPage(html) {
  if (lastPage?.html !== html) {
    lastPage = { html, $: cheerio.load(html) };
  }
  return lastPage.$;
}
function fail(failures, message) {
  failures.push(message);
}
function readText(label, filePath, repoRoot, failures) {
  if (!import_node_fs.default.existsSync(filePath)) {
    fail(failures, `${label} is missing at ${import_node_path.default.relative(repoRoot, filePath)}`);
    return null;
  }
  return import_node_fs.default.readFileSync(filePath, "utf8");
}
function validateHtmlPromotionExclusions($, label, failures) {
  $("article.news-item, article.reporting-item").each((index, element) => {
    const card = $(element);
    if ((0, import_feed_content_policy.isVirtualEventPromotion)({
      title: card.find("h2").text(),
      summary: card.text(),
      link: card.find("h2 a").first().attr("href")
    })) {
      fail(failures, `${label} article ${index + 1} must exclude virtual event promotions as whole records`);
    }
  });
}
function validateRssPromotionExclusions(feedXml, failures) {
  const $ = cheerio.load(feedXml, { xmlMode: true });
  $("item").each((index, element) => {
    const item = $(element);
    if ((0, import_feed_content_policy.isVirtualEventPromotion)({
      title: item.find("title").text(),
      summary: item.find("description").text(),
      link: item.find("link").text()
    })) {
      fail(failures, `feed.xml item ${index + 1} must exclude virtual event promotions as whole records`);
    }
  });
}
function parseArtifactCount(value) {
  return /^\d+$/.test(value) ? Number.parseInt(value, 10) : null;
}
function readJson(label, filePath, repoRoot, failures) {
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
function countMatches(text, pattern) {
  return (text.match(pattern) || []).length;
}
function decodeCodePoint(value, radix) {
  const codePoint = Number.parseInt(value, radix);
  if (!Number.isInteger(codePoint) || codePoint < 0 || codePoint > 1114111) {
    return null;
  }
  return String.fromCodePoint(codePoint);
}
function decodeHtmlEntities(value) {
  return String(value).replace(/&#x([0-9a-f]+);?/gi, (entity, hex) => decodeCodePoint(hex, 16) ?? entity).replace(/&#([0-9]+);?/g, (entity, decimal) => decodeCodePoint(decimal, 10) ?? entity).replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&apos;/g, "'").replace(/&amp;/g, "&");
}
var RELATIVE_ARCHIVE_FRAGMENT_HREF = /^\.\/archive\/\d{4}-\d{2}-\d{2}\/#reporting-[0-9a-f]{12}$/;
function isSafeGeneratedArticleHref(value) {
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
function normalizeGeneratedArticleLink(value) {
  try {
    const url = new URL(value);
    if (url.protocol === "http:" || url.protocol === "https:") {
      return url.toString();
    }
  } catch {
  }
  return value;
}
function extractArticleHrefs($) {
  return $("article.news-item a[href]").not(".handoff-cue, .item-permalink, .summary-continuation, .prior-coverage-link").map((_, element) => $(element).attr("href") || "").get();
}
function validateArticleHrefSafety($, label, failures) {
  $("article.news-item a[href], article.reporting-item a[href]").each((_, element) => {
    const href = $(element).attr("href");
    if (!isSafeGeneratedArticleHref(href)) {
      fail(failures, `${label} contains unsafe article href ${href}`);
    }
  });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  countMatches,
  decodeHtmlEntities,
  extractArticleHrefs,
  fail,
  loadPage,
  normalizeGeneratedArticleLink,
  parseArtifactCount,
  readJson,
  readText,
  validateArticleHrefSafety,
  validateHtmlPromotionExclusions,
  validateRssPromotionExclusions
});
