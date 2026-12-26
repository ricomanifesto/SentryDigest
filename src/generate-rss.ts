import fs from "node:fs";
import path from "node:path";
import RSS from "rss";
import { Schema, writeFileAtomicSync } from "./effect-runtime";
import {
  FEED_INFO_CONTRACT,
  FeedInfoSchema,
  ISSUE_TRAIL_CONTRACT,
  RSS_CHANNEL_CONTRACT,
  type FeedInfo,
} from "./generated-artifact-contracts";
import { assertSourceConfigContract } from "./source-config-contract";
import { assertNewsDataContract, type NewsArticle } from "./news-data-contract";
import { collectSourceHealth, describeSourceHealth } from "./source-health";

// Default generated artifact paths
const defaultNewsDataPath = path.join(__dirname, "../news-data.json");
const defaultConfigPath = path.join(__dirname, "../config/news-sources.json");
const defaultRssOutputPath = path.join(__dirname, "../feed.xml");
const defaultFeedInfoPath = path.join(__dirname, "../feed-info.json");

export interface GenerateRssOptions {
  readonly newsDataPath?: string;
  readonly configPath?: string;
  readonly rssOutputPath?: string;
  readonly feedInfoPath?: string;
  readonly now?: Date | string | number;
  readonly logger?: { log: (...args: unknown[]) => void; error?: (...args: unknown[]) => void };
}

export interface GenerateRssResult {
  readonly feedInfo: FeedInfo;
  readonly feedInfoPath: string;
  readonly itemCount: number;
  readonly rssOutputPath: string;
}

export function formatFeedItemDate(date: Date | string | number): string {
  return new Date(date).toISOString().slice(0, 10);
}

export function getGenerationDate(now: Date | string | number): Date {
  return now instanceof Date ? new Date(now.getTime()) : new Date(now);
}

export function generateRSSFeed(options: GenerateRssOptions = {}): GenerateRssResult {
  const {
    newsDataPath = defaultNewsDataPath,
    configPath = defaultConfigPath,
    rssOutputPath = defaultRssOutputPath,
    feedInfoPath = defaultFeedInfoPath,
    now = new Date(),
    logger = console,
  } = options;

  if (!fs.existsSync(newsDataPath)) {
    throw new Error("News data file not found. Run fetch-news.js first.");
  }

  const generatedAt = getGenerationDate(now);
  const newsData = JSON.parse(fs.readFileSync(newsDataPath, "utf8")) as NewsArticle[];
  const config = JSON.parse(fs.readFileSync(configPath, "utf8")) as unknown;
  const { enabledRssSources, maxNewsItems } = assertSourceConfigContract(config);
  assertNewsDataContract(newsData, enabledRssSources, maxNewsItems);

  const feed = new RSS({
    title: RSS_CHANNEL_CONTRACT.title,
    description: RSS_CHANNEL_CONTRACT.description,
    feed_url: RSS_CHANNEL_CONTRACT.publicFeedUrl,
    site_url: RSS_CHANNEL_CONTRACT.publicSiteUrl,
    image_url: RSS_CHANNEL_CONTRACT.imageUrl,
    language: "en",
    pubDate: generatedAt,
    ttl: String(ISSUE_TRAIL_CONTRACT.cadenceHours * 60),
    custom_namespaces: {
      dc: "http://purl.org/dc/elements/1.1/",
    },
    custom_elements: [
      { "dc:creator": RSS_CHANNEL_CONTRACT.creator },
    ],
  });

  // Describe the sources represented in this rolling feed, not every configured input.
  const activeSources = Array.from(new Set(newsData.map((item) => item.source)));

  feed.custom_elements.push({
    comment: `News aggregated from: ${activeSources.join(", ")}`,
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
        { "dc:date": formatFeedItemDate(item.date) },
      ],
    });
  });

  const xml = feed.xml({ indent: true });
  writeFileAtomicSync(rssOutputPath, xml);
  logger.log(`Generated RSS feed at ${rssOutputPath}`);

  const feedInfo = Schema.decodeUnknownSync(FeedInfoSchema)({
    schema_version: FEED_INFO_CONTRACT.schemaVersion,
    title: FEED_INFO_CONTRACT.title,
    url: FEED_INFO_CONTRACT.publicFeedUrl,
    itemCount: newsData.length,
    sources: activeSources,
    sourceHealth: describeSourceHealth(
      collectSourceHealth(newsData, enabledRssSources),
      generatedAt,
    ),
    lastUpdated: generatedAt.toISOString(),
  });

  writeFileAtomicSync(feedInfoPath, JSON.stringify(feedInfo, null, 2));
  logger.log("Generated feed-info.json");

  return {
    feedInfo,
    feedInfoPath,
    itemCount: newsData.length,
    rssOutputPath,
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
