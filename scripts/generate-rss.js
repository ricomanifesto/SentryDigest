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

// src/generate-rss.ts
var generate_rss_exports = {};
__export(generate_rss_exports, {
  formatFeedItemDate: () => formatFeedItemDate,
  generateRSSFeed: () => generateRSSFeed,
  getGenerationDate: () => getGenerationDate
});
module.exports = __toCommonJS(generate_rss_exports);
var import_node_fs = __toESM(require("node:fs"));
var import_node_path = __toESM(require("node:path"));
var import_rss = __toESM(require("rss"));
var import_effect_runtime = require("./effect-runtime");
var import_generated_artifact_contracts = require("./generated-artifact-contracts");
var import_source_config_contract = require("./source-config-contract");
var import_news_data_contract = require("./news-data-contract");
var import_source_health = require("./source-health");
var defaultNewsDataPath = import_node_path.default.join(__dirname, "../news-data.json");
var defaultConfigPath = import_node_path.default.join(__dirname, "../config/news-sources.json");
var defaultRssOutputPath = import_node_path.default.join(__dirname, "../feed.xml");
var defaultFeedInfoPath = import_node_path.default.join(__dirname, "../feed-info.json");
function formatFeedItemDate(date) {
  return new Date(date).toISOString().slice(0, 10);
}
function getGenerationDate(now) {
  return now instanceof Date ? new Date(now.getTime()) : new Date(now);
}
function generateRSSFeed(options = {}) {
  const {
    newsDataPath = defaultNewsDataPath,
    configPath = defaultConfigPath,
    rssOutputPath = defaultRssOutputPath,
    feedInfoPath = defaultFeedInfoPath,
    now = /* @__PURE__ */ new Date(),
    logger = console
  } = options;
  if (!import_node_fs.default.existsSync(newsDataPath)) {
    throw new Error("News data file not found. Run fetch-news.js first.");
  }
  const generatedAt = getGenerationDate(now);
  const newsData = JSON.parse(import_node_fs.default.readFileSync(newsDataPath, "utf8"));
  const config = JSON.parse(import_node_fs.default.readFileSync(configPath, "utf8"));
  const { enabledRssSources, maxNewsItems } = (0, import_source_config_contract.assertSourceConfigContract)(config);
  (0, import_news_data_contract.assertNewsDataContract)(newsData, enabledRssSources, maxNewsItems);
  const feed = new import_rss.default({
    title: import_generated_artifact_contracts.RSS_CHANNEL_CONTRACT.title,
    description: import_generated_artifact_contracts.RSS_CHANNEL_CONTRACT.description,
    feed_url: import_generated_artifact_contracts.RSS_CHANNEL_CONTRACT.publicFeedUrl,
    site_url: import_generated_artifact_contracts.RSS_CHANNEL_CONTRACT.publicSiteUrl,
    image_url: import_generated_artifact_contracts.RSS_CHANNEL_CONTRACT.imageUrl,
    language: "en",
    pubDate: generatedAt,
    ttl: String(import_generated_artifact_contracts.ISSUE_TRAIL_CONTRACT.cadenceHours * 60),
    custom_namespaces: {
      dc: "http://purl.org/dc/elements/1.1/"
    },
    custom_elements: [
      { "dc:creator": import_generated_artifact_contracts.RSS_CHANNEL_CONTRACT.creator }
    ]
  });
  const activeSources = Array.from(new Set(newsData.map((item) => item.source)));
  feed.custom_elements.push({
    comment: `News aggregated from: ${activeSources.join(", ")}`
  });
  newsData.forEach((item) => {
    feed.item({
      title: item.title,
      description: item.summary || "No summary available",
      url: item.link,
      guid: item.link,
      categories: [item.source],
      author: item.source,
      date: item.date,
      custom_elements: [
        { "dc:source": item.source },
        { "dc:date": formatFeedItemDate(item.date) }
      ]
    });
  });
  const xml = feed.xml({ indent: true });
  (0, import_effect_runtime.writeFileAtomicSync)(rssOutputPath, xml);
  logger.log(`Generated RSS feed at ${rssOutputPath}`);
  const feedInfo = import_effect_runtime.Schema.decodeUnknownSync(import_generated_artifact_contracts.FeedInfoSchema)({
    schema_version: import_generated_artifact_contracts.FEED_INFO_CONTRACT.schemaVersion,
    title: import_generated_artifact_contracts.FEED_INFO_CONTRACT.title,
    url: import_generated_artifact_contracts.FEED_INFO_CONTRACT.publicFeedUrl,
    itemCount: newsData.length,
    sources: activeSources,
    sourceHealth: (0, import_source_health.describeSourceHealth)(
      (0, import_source_health.collectSourceHealth)(newsData, enabledRssSources),
      generatedAt
    ),
    lastUpdated: generatedAt.toISOString()
  });
  (0, import_effect_runtime.writeFileAtomicSync)(feedInfoPath, JSON.stringify(feedInfo, null, 2));
  logger.log("Generated feed-info.json");
  return {
    feedInfo,
    feedInfoPath,
    itemCount: newsData.length,
    rssOutputPath
  };
}
if (require.main === module) {
  try {
    generateRSSFeed();
  } catch (error) {
    console.error("Error generating RSS feed:", error instanceof Error ? error.message : String(error));
    process.exit(1);
  }
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  formatFeedItemDate,
  generateRSSFeed,
  getGenerationDate
});
