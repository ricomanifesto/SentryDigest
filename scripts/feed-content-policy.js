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

// src/feed-content-policy.ts
var feed_content_policy_exports = {};
__export(feed_content_policy_exports, {
  assertNoVirtualEventPromotions: () => assertNoVirtualEventPromotions,
  isVirtualEventPromotion: () => isVirtualEventPromotion,
  normalizeFeedText: () => normalizeFeedText
});
module.exports = __toCommonJS(feed_content_policy_exports);
var cheerio = __toESM(require("cheerio"));
function normalizeFeedText(value, maxPasses = 3) {
  let normalized = String(value ?? "");
  if (!normalized.includes("<") && !normalized.includes("&") && !normalized.includes("\0")) {
    return normalized.replace(/\s+/g, " ").trim();
  }
  for (let pass = 0; pass < maxPasses; pass += 1) {
    if (!normalized.includes("<") && !normalized.includes("&") && !normalized.includes("\0")) {
      break;
    }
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
function hasVirtualEventMarker(value) {
  const raw = String(value ?? "");
  if (raw.length < 15) {
    return false;
  }
  if ((!raw.includes("[") || !raw.includes("]")) && !raw.includes("&")) {
    return false;
  }
  const visibleText = normalizeFeedText(raw).replace(/\\([\\[\]])/g, "$1");
  return /\[\s*virtual\s+event\s*\]/i.test(visibleText);
}
function isVirtualEventPromotion(article) {
  if (hasVirtualEventMarker(article?.title) || hasVirtualEventMarker(article?.summary)) {
    return true;
  }
  try {
    const url = new URL(String(article?.link));
    return ["http:", "https:"].includes(url.protocol) && ["darkreading.com", "www.darkreading.com"].includes(url.hostname) && /^\/events\/virtual-event(?:-|\/|$)/i.test(decodeURIComponent(url.pathname));
  } catch {
    return false;
  }
}
function assertNoVirtualEventPromotions(articles) {
  if (articles.some(isVirtualEventPromotion)) {
    throw new Error("Virtual event promotions must be excluded as whole records");
  }
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  assertNoVirtualEventPromotions,
  isVirtualEventPromotion,
  normalizeFeedText
});
