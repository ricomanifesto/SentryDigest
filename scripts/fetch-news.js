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

// src/fetch-news.ts
var fetch_news_exports = {};
__export(fetch_news_exports, {
  DEFAULT_FETCH_CONCURRENCY: () => DEFAULT_FETCH_CONCURRENCY,
  FEED_FETCH_LIMITS: () => FEED_FETCH_LIMITS,
  INVALID_FEED_DATE_FALLBACK: () => INVALID_FEED_DATE_FALLBACK,
  assignFirstSeen: () => assignFirstSeen,
  createDefaultSourceConfig: () => createDefaultSourceConfig,
  fetchAllNews: () => fetchAllNews,
  fetchFeedXml: () => fetchFeedXml,
  fetchFeedXmlEffect: () => fetchFeedXmlEffect,
  fetchNewsSnapshot: () => fetchNewsSnapshot,
  fetchNewsSnapshotEffect: () => fetchNewsSnapshotEffect,
  fetchRSSFeed: () => fetchRSSFeed,
  fetchRSSFeedEffect: () => fetchRSSFeedEffect,
  loadSourceConfig: () => loadSourceConfig,
  normalizeArticleDate: () => normalizeArticleDate,
  normalizeFeedDate: () => normalizeFeedDate,
  normalizeFeedText: () => import_feed_content_policy.normalizeFeedText,
  normalizeSummary: () => normalizeSummary,
  updateConfigLastUpdated: () => updateConfigLastUpdated,
  writeGeneratedNewsArtifacts: () => writeGeneratedNewsArtifacts
});
module.exports = __toCommonJS(fetch_news_exports);
var import_node_fs = __toESM(require("node:fs"));
var import_node_path = __toESM(require("node:path"));
var import_node_dns = __toESM(require("node:dns"));
var import_node_http = __toESM(require("node:http"));
var import_node_https = __toESM(require("node:https"));
var import_node_zlib = __toESM(require("node:zlib"));
var import_rss_parser = __toESM(require("rss-parser"));
var import_sax = require("sax");
var import_effect_runtime = require("./effect-runtime");
var import_feed_content_policy = require("./feed-content-policy");
var import_feed_item_text = require("./feed-item-text");
var import_reporting_identity = require("./reporting-identity");
var import_render_news_html = require("./render-news-html");
var import_news_data_contract = require("./news-data-contract");
var import_source_config_contract = require("./source-config-contract");
var import_current_insight_findings = require("./current-insight-findings");
var import_insight_sync_context = require("./insight-sync-context");
var import_current_grc_findings = require("./current-grc-findings");
var import_grc_sync_context = require("./grc-sync-context");
var import_digest_archive = require("./digest-archive");
var import_source_health = require("./source-health");
var import_digest_bundle = require("./digest-bundle");
var import_reporting_connections = require("./reporting-connections");
var import_exploitation_signals = require("./exploitation-signals");
var import_cve_discovery_leads = require("./cve-discovery-leads");
var indexHtmlPath = import_node_path.default.join(__dirname, "../index.html");
var newsDataPath = import_node_path.default.join(__dirname, "../news-data.json");
var configPath = import_node_path.default.join(__dirname, "../config/news-sources.json");
var INVALID_FEED_DATE_FALLBACK = /* @__PURE__ */ new Date("1970-01-01T00:00:00.000Z");
var FEED_FETCH_LIMITS = Object.freeze({
  timeoutMs: 1e4,
  maxRedirects: 5,
  maxBytes: 5 * 1024 * 1024,
  maxElements: 25e3,
  maxDepth: 64,
  maxItems: 500,
  maxFieldLength: 128 * 1024
});
var FEED_DECODERS = /* @__PURE__ */ new Map([
  ["gzip", () => import_node_zlib.default.createGunzip()],
  ["x-gzip", () => import_node_zlib.default.createGunzip()],
  ["br", () => import_node_zlib.default.createBrotliDecompress()]
]);
var DEFAULT_FETCH_CONCURRENCY = 6;
function createDefaultSourceConfig(now = /* @__PURE__ */ new Date()) {
  return {
    sources: [
      {
        name: "Krebs on Security",
        url: "https://krebsonsecurity.com/feed/",
        enabled: true,
        lastContributedAt: null
      },
      {
        name: "The Hacker News",
        url: "https://feeds.feedburner.com/TheHackersNews",
        enabled: true,
        lastContributedAt: null
      },
      {
        name: "Bleeping Computer",
        url: "https://www.bleepingcomputer.com/feed/",
        enabled: true,
        lastContributedAt: null
      },
      {
        name: "Dark Reading",
        url: "https://www.darkreading.com/rss.xml",
        enabled: true,
        lastContributedAt: null
      },
      {
        name: "ZDNet Security",
        url: "https://www.zdnet.com/topic/security/rss.xml",
        enabled: true,
        lastContributedAt: null
      }
    ],
    settings: {
      maxNewsItems: 30,
      lastUpdated: now.toISOString()
    }
  };
}
function loadSourceConfig(options = {}) {
  const {
    configPath: sourceConfigPath = configPath,
    logger = console,
    now = /* @__PURE__ */ new Date()
  } = options;
  const log = logger.log ? logger.log.bind(logger) : console.log.bind(console);
  const configDir = import_node_path.default.dirname(sourceConfigPath);
  let loadedConfig;
  if (!import_node_fs.default.existsSync(configDir)) {
    import_node_fs.default.mkdirSync(configDir, { recursive: true });
  }
  if (import_node_fs.default.existsSync(sourceConfigPath)) {
    const configData = import_node_fs.default.readFileSync(sourceConfigPath, "utf8");
    loadedConfig = JSON.parse(configData);
    const sourceCount = Array.isArray(loadedConfig.sources) ? loadedConfig.sources.length : 0;
    log(`Loaded configuration with ${sourceCount} sources`);
  } else {
    log("No configuration found, creating default config");
    loadedConfig = createDefaultSourceConfig(now);
    (0, import_effect_runtime.writeFileAtomicSync)(sourceConfigPath, JSON.stringify(loadedConfig, null, 2));
  }
  const sourceConfig = (0, import_source_config_contract.assertSourceConfigContract)(loadedConfig);
  return {
    config: loadedConfig,
    configPath: sourceConfigPath,
    enabledRssSources: sourceConfig.enabledRssSources,
    maxNewsItems: sourceConfig.maxNewsItems
  };
}
function updateConfigLastUpdated(config, now = /* @__PURE__ */ new Date()) {
  if (!config.settings) {
    config.settings = {};
  }
  config.settings.lastUpdated = now.toISOString();
  return config;
}
function parseFeedDate(value) {
  if (!value) {
    return null;
  }
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}
function normalizeFeedDate(value, fallback = INVALID_FEED_DATE_FALLBACK) {
  return parseFeedDate(value) || fallback;
}
function normalizeArticleDate(article) {
  const candidates = [article.pubDate, article.isoDate, article.date];
  for (const candidate of candidates) {
    const date = parseFeedDate(candidate);
    if (date) {
      return date;
    }
  }
  return INVALID_FEED_DATE_FALLBACK;
}
function trimTrailingEllipses(text) {
  let end = text.length;
  while (end > 0) {
    if (text[end - 1] === "…") end -= 1;
    else if (text.endsWith("...", end)) end -= 3;
    else break;
  }
  return text.slice(0, end).trimEnd();
}
function trimTrailingPunctuation(text) {
  return text.replace(/(?<![.,;:!?])[.,;:!?]+\s*$/, "").trim();
}
function normalizeSummary(value) {
  const normalized = (0, import_feed_content_policy.normalizeFeedText)(value);
  const truncationMarker = /\[(?:\.{3}|…)]/g;
  const hadTruncationMarker = truncationMarker.test(normalized);
  truncationMarker.lastIndex = 0;
  let summary = normalized.replace(truncationMarker, " ").replace(/\s+/g, " ").trim();
  if (hadTruncationMarker) {
    summary = trimTrailingPunctuation(trimTrailingEllipses(summary));
    return summary ? `${summary}…` : "";
  }
  if (summary.length > 160 && !/[.!?…](?:["'’”)\]}]*)$/.test(summary)) {
    return `${trimTrailingPunctuation(summary)}…`;
  }
  return summary;
}
var MAX_SUMMARY_LENGTH = 4096;
var summaryGraphemes = new Intl.Segmenter("en", { granularity: "grapheme" });
function limitSnapshotSummary(article) {
  const { summary } = article;
  if (summary.length <= MAX_SUMMARY_LENGTH) return article;
  const prefix = summary.slice(0, MAX_SUMMARY_LENGTH + 1);
  const end = summaryGraphemes.segment(prefix).containing(MAX_SUMMARY_LENGTH - 1).index;
  const retained = prefix.slice(0, end);
  const text = /\w/.test(summary[end]) ? retained.replace(/\bCVE-\d{4}-\d+$/i, "") : retained;
  return { ...article, summary: `${text.trimEnd()}…` };
}
function assignFirstSeen(newsItems, previousNewsItems = [], generatedAt = /* @__PURE__ */ new Date()) {
  const generatedAtIso = new Date(generatedAt).toISOString();
  const previousByLink = new Map(
    previousNewsItems.filter((item) => (0, import_effect_runtime.isPlainObject)(item) && import_effect_runtime.Predicate.isString(item.link)).map((item) => [item.link, item])
  );
  return newsItems.map((article) => {
    const previous = previousByLink.get(article.link);
    const candidates = [article.firstSeen, previous?.firstSeen, previous?.date];
    const firstSeen = candidates.find(
      (value) => value && !Number.isNaN(new Date(value).getTime())
    );
    return {
      ...article,
      firstSeen: firstSeen ? new Date(firstSeen).toISOString() : generatedAtIso
    };
  });
}
function publicFeedLookup(hostname, options, callback) {
  import_node_dns.default.lookup(hostname, { all: true, verbatim: true }, (error, addresses) => {
    if (error) {
      callback(error, "");
      return;
    }
    if (!addresses.length || addresses.some(({ address }) => !(0, import_source_config_contract.isPublicIpAddress)(address))) {
      const policyError = new Error("Feed destination did not resolve exclusively to public addresses");
      policyError.isFeedPolicyError = true;
      callback(policyError, "");
      return;
    }
    if (options.all) {
      callback(null, addresses);
    } else {
      callback(null, addresses[0].address, addresses[0].family);
    }
  });
}
var fetchFeedXmlEffect = import_effect_runtime.Effect.fn("fetchFeedXml")(function* (value, options = {}) {
  const timeoutMs = options.timeoutMs ?? FEED_FETCH_LIMITS.timeoutMs;
  const maxRedirects = options.maxRedirects ?? FEED_FETCH_LIMITS.maxRedirects;
  const maxBytes = options.maxBytes ?? FEED_FETCH_LIMITS.maxBytes;
  if (!Number.isInteger(timeoutMs) || timeoutMs <= 0 || !Number.isInteger(maxBytes) || maxBytes <= 0 || !Number.isInteger(maxRedirects) || maxRedirects < 0) {
    return yield* new import_effect_runtime.FeedPolicyError({
      url: String(value ?? ""),
      message: "Invalid feed fetch limits"
    });
  }
  return yield* import_effect_runtime.Effect.callback((resume) => {
    let activeRequest;
    let activeResponse;
    let activeDecoder;
    let settled = false;
    const cleanup = () => {
      clearTimeout(deadline);
      activeResponse?.destroy();
      activeDecoder?.destroy();
      activeRequest?.destroy();
    };
    const failWith = (error) => {
      if (settled) return;
      settled = true;
      cleanup();
      resume(import_effect_runtime.Effect.fail(error));
    };
    const succeedWith = (xml) => {
      if (settled) return;
      settled = true;
      cleanup();
      resume(import_effect_runtime.Effect.succeed(xml));
    };
    const deadline = setTimeout(() => {
      failWith(
        new import_effect_runtime.FeedTransportError({
          url: value,
          message: `Feed fetch timed out after ${timeoutMs}ms`,
          status: null,
          retryable: true
        })
      );
    }, timeoutMs);
    const visit = (next, redirects) => {
      let url;
      try {
        url = (0, import_source_config_contract.assertPublicFeedUrl)(next);
      } catch (error) {
        failWith(new import_effect_runtime.FeedPolicyError({ url: next, message: (0, import_effect_runtime.extractErrorMessage)(error) }));
        return;
      }
      const transport = url.protocol === "https:" ? import_node_https.default : import_node_http.default;
      let disposed = false;
      const failCurrentHop = (error) => {
        if (disposed) return;
        const taggedPolicy = (0, import_effect_runtime.isPlainObject)(error) && error.isFeedPolicyError === true;
        if (taggedPolicy) {
          failWith(new import_effect_runtime.FeedPolicyError({ url: url.toString(), message: (0, import_effect_runtime.extractErrorMessage)(error) }));
        } else {
          failWith(
            new import_effect_runtime.FeedTransportError({
              url: url.toString(),
              message: (0, import_effect_runtime.extractErrorMessage)(error),
              status: null,
              retryable: true
            })
          );
        }
      };
      try {
        activeRequest = transport.request(
          url,
          {
            agent: false,
            lookup: publicFeedLookup,
            headers: {
              "User-Agent": "rss-parser",
              Accept: "application/rss+xml",
              "Accept-Encoding": "identity"
            }
          },
          (response) => {
            if (settled) {
              response.destroy();
              return;
            }
            activeResponse = response;
            response.on("error", failCurrentHop);
            const statusCode = response.statusCode ?? 0;
            if ([301, 302, 303, 307, 308].includes(statusCode) && response.headers.location) {
              disposed = true;
              response.destroy();
              if (redirects >= maxRedirects) {
                failWith(
                  new import_effect_runtime.FeedPolicyError({
                    url: url.toString(),
                    message: "Feed exceeded redirect limit"
                  })
                );
                return;
              }
              try {
                visit(new URL(response.headers.location, url).toString(), redirects + 1);
              } catch (error) {
                failWith(new import_effect_runtime.FeedPolicyError({ url: url.toString(), message: (0, import_effect_runtime.extractErrorMessage)(error) }));
              }
              return;
            }
            response.on("aborted", () => {
              failWith(
                new import_effect_runtime.FeedTransportError({
                  url: url.toString(),
                  message: "Feed response was aborted",
                  status: null,
                  retryable: true
                })
              );
            });
            if (statusCode < 200 || statusCode >= 300) {
              const retryable = statusCode >= 500 || statusCode === 429;
              failWith(
                new import_effect_runtime.FeedTransportError({
                  url: url.toString(),
                  message: `Feed returned status ${statusCode}`,
                  status: statusCode,
                  retryable
                })
              );
              return;
            }
            const encoding = response.headers["content-encoding"]?.toLowerCase() || "identity";
            const createDecoder = FEED_DECODERS.get(encoding);
            if (encoding !== "identity" && !createDecoder) {
              const shown = encoding.replace(/[^a-z0-9,. _-]+/g, "?").slice(0, 40);
              failWith(
                new import_effect_runtime.FeedPolicyError({
                  url: url.toString(),
                  message: `Feed returned unsupported content encoding "${shown}"`
                })
              );
              return;
            }
            if (Number(response.headers["content-length"]) > maxBytes) {
              failWith(
                new import_effect_runtime.FeedPolicyError({
                  url: url.toString(),
                  message: `Feed body exceeds ${maxBytes} bytes`
                })
              );
              return;
            }
            const limitBytes = (stream) => {
              let bytes = 0;
              stream.on("data", (chunk) => {
                bytes += chunk.length;
                if (bytes > maxBytes) {
                  failWith(
                    new import_effect_runtime.FeedPolicyError({
                      url: url.toString(),
                      message: `Feed body exceeds ${maxBytes} bytes`
                    })
                  );
                }
              });
            };
            limitBytes(response);
            let body = response;
            if (createDecoder) {
              const decoder = createDecoder();
              activeDecoder = decoder;
              const failDecoding = (reason) => {
                failWith(
                  new import_effect_runtime.FeedPolicyError({
                    url: url.toString(),
                    message: `Feed body could not be decoded: ${reason}`
                  })
                );
              };
              let bytesReceived = 0;
              response.on("data", (chunk) => {
                bytesReceived += chunk.length;
              });
              decoder.on("error", (error) => failDecoding((0, import_effect_runtime.extractErrorMessage)(error)));
              decoder.on("end", () => {
                if (decoder.bytesWritten !== bytesReceived) failDecoding("unexpected data after the feed");
              });
              body = response.pipe(decoder);
              limitBytes(body);
            }
            const chunks = [];
            body.on("data", (chunk) => {
              if (!settled) chunks.push(chunk);
            });
            body.on("end", () => {
              if (settled) return;
              try {
                const contentType = response.headers["content-type"];
                const charset = (import_effect_runtime.Predicate.isString(contentType) ? contentType.match(/charset\s*=\s*["']?([^\s;"']+)/i)?.[1] : void 0) || "utf-8";
                succeedWith(new TextDecoder(charset).decode(Buffer.concat(chunks)));
              } catch (error) {
                failWith(
                  new import_effect_runtime.FeedPolicyError({
                    url: url.toString(),
                    message: (0, import_effect_runtime.extractErrorMessage)(error)
                  })
                );
              }
            });
          }
        );
        activeRequest.on("error", failCurrentHop);
        activeRequest.on("socket", (socket) => {
          socket.prependOnceListener("connect", () => {
            if (!(0, import_source_config_contract.isPublicIpAddress)(socket.remoteAddress)) {
              failWith(
                new import_effect_runtime.FeedPolicyError({
                  url: url.toString(),
                  message: "Feed connected to a nonpublic destination"
                })
              );
            }
          });
        });
        activeRequest.end();
      } catch (error) {
        failWith(new import_effect_runtime.FeedPolicyError({ url: url.toString(), message: (0, import_effect_runtime.extractErrorMessage)(error) }));
      }
    };
    visit(value, 0);
    return import_effect_runtime.Effect.sync(() => {
      if (!settled) {
        settled = true;
        cleanup();
      }
    });
  });
});
async function fetchFeedXml(value, options = {}) {
  const baseEffect = fetchFeedXmlEffect(value, options);
  const retries = options.retries ?? 0;
  const program = retries > 0 ? baseEffect.pipe(
    import_effect_runtime.Effect.retry(
      (0, import_effect_runtime.createTransientRetrySchedule)({
        maxRetries: retries,
        baseDelayMs: options.retryBaseDelayMs ?? 150,
        maxDelayMs: options.retryMaxDelayMs ?? 2e3
      })
    )
  ) : baseEffect;
  const exit = await import_effect_runtime.Effect.runPromiseExit(program);
  if (import_effect_runtime.Exit.isFailure(exit)) {
    const squashed = import_effect_runtime.Cause.squash(exit.cause);
    if (squashed instanceof Error) {
      throw squashed;
    }
    throw new Error((0, import_effect_runtime.extractErrorMessage)(squashed));
  }
  return exit.value;
}
function checkFeedStructure(xml) {
  let depth = 0;
  let elements = 0;
  const parser = (0, import_sax.parser)(true);
  parser.ondoctype = () => {
    throw new Error("Feed document types are not supported");
  };
  parser.onopentag = () => {
    if (++depth > FEED_FETCH_LIMITS.maxDepth || ++elements > FEED_FETCH_LIMITS.maxElements) {
      throw new Error("Feed XML structure exceeds limit");
    }
  };
  parser.onclosetag = () => {
    depth -= 1;
  };
  parser.write(xml).close();
}
function isPublicArticleLink(link) {
  try {
    (0, import_source_config_contract.assertPublicFeedUrl)(link);
    return true;
  } catch {
    return false;
  }
}
var fetchRSSFeedEffect = import_effect_runtime.Effect.fn("fetchRSSFeed")(function* (source, options = {}) {
  const retries = options.retries ?? 2;
  const xml = yield* fetchFeedXmlEffect(source.url, options).pipe(
    retries > 0 ? import_effect_runtime.Effect.retry(
      (0, import_effect_runtime.createTransientRetrySchedule)({
        maxRetries: retries,
        baseDelayMs: options.retryBaseDelayMs ?? 150,
        maxDelayMs: options.retryMaxDelayMs ?? 2e3
      })
    ) : (effect) => effect
  );
  const feed = yield* import_effect_runtime.Effect.tryPromise({
    try: async () => {
      checkFeedStructure(xml);
      return new import_rss_parser.default().parseString(xml);
    },
    catch: (error) => new import_effect_runtime.FeedPolicyError({
      url: source.url,
      message: (0, import_effect_runtime.extractErrorMessage)(error)
    })
  });
  const candidates = (feed.items || []).flatMap((article) => {
    const raw = article;
    if (!article || !isPublicArticleLink(article.link) || !article.title || [article.title, article.link, article.contentSnippet, article.content, raw["content:encoded"], raw.description].some((field) => field != null && (typeof field !== "string" || field.length > FEED_FETCH_LIMITS.maxFieldLength))) {
      return [];
    }
    const date = normalizeArticleDate({
      pubDate: article.pubDate,
      isoDate: article.isoDate,
      date: raw.date
    });
    return [{ article, raw, title: article.title, link: article.link, date }];
  });
  const newest = candidates.length > FEED_FETCH_LIMITS.maxItems ? candidates.sort((a, b) => b.date.getTime() - a.date.getTime()).slice(0, FEED_FETCH_LIMITS.maxItems) : candidates;
  return newest.flatMap(({ article, raw, title: rawTitle, link, date }) => {
    const title = (0, import_feed_content_policy.normalizeFeedText)(rawTitle);
    if (!title) return [];
    const outboundLinks = (0, import_cve_discovery_leads.extractOutboundLinksFromHtml)([
      raw["content:encoded"],
      article.content,
      raw.description
    ]);
    return [{
      title,
      link,
      date,
      source: source.name,
      summary: normalizeSummary(
        article.contentSnippet || article.content || raw.description || ""
      ),
      ...outboundLinks.length > 0 ? { outboundLinks } : {}
    }];
  });
});
async function fetchRSSFeed(source, options = {}) {
  const exit = await import_effect_runtime.Effect.runPromiseExit(fetchRSSFeedEffect(source, options));
  if (import_effect_runtime.Exit.isFailure(exit)) {
    const squashed = import_effect_runtime.Cause.squash(exit.cause);
    if (squashed instanceof Error) {
      throw squashed;
    }
    throw new Error((0, import_effect_runtime.extractErrorMessage)(squashed));
  }
  return exit.value;
}
var fetchNewsSnapshotEffect = import_effect_runtime.Effect.fn("fetchNewsSnapshot")(function* (options = {}) {
  const {
    sourceConfig = loadSourceConfig(options),
    fetchFeed = fetchRSSFeed,
    previousNewsItems = [],
    logger = console,
    concurrency = DEFAULT_FETCH_CONCURRENCY
  } = options;
  const sources = sourceConfig.enabledRssSources;
  const latestDate = (options.now ?? /* @__PURE__ */ new Date()).getTime() + 5 * 6e4;
  const eligible = (article) => {
    if (typeof article?.title !== "string" || !article.title.trim() || !isPublicArticleLink(article.link)) {
      return false;
    }
    const date = parseFeedDate(article.date);
    return date !== null && date.getTime() <= latestDate && !(0, import_feed_content_policy.isVirtualEventPromotion)(article);
  };
  const fetchResults = yield* import_effect_runtime.Effect.forEach(
    sources,
    (source) => import_effect_runtime.Effect.tryPromise({
      try: () => fetchFeed(source),
      catch: (error) => error
    }).pipe(import_effect_runtime.Effect.result),
    { concurrency }
  );
  const allNewsArrays = [];
  const sourceContributions = [];
  const rawObservations = [];
  let successfulLiveFetchCount = 0;
  fetchResults.forEach((result, index) => {
    const sourceName = sources[index].name;
    if (import_effect_runtime.Result.isSuccess(result)) {
      successfulLiveFetchCount += 1;
      const eligibleArticles = result.success.filter(eligible);
      allNewsArrays.push(eligibleArticles);
      sourceContributions.push({
        name: sourceName,
        lastContributedAt: (0, import_source_health.newestContributionTimestamp)(
          eligibleArticles.map((article) => article?.date)
        )
      });
      rawObservations.push({
        name: sourceName,
        fetchSucceeded: true,
        error: null,
        fetchedEligibleCount: eligibleArticles.length,
        retainedFallbackCount: 0
      });
      return;
    }
    const reason = result.failure;
    const errorMessage = (0, import_effect_runtime.extractErrorMessage)(reason);
    logger.error(
      `Error fetching from ${sourceName}:`,
      errorMessage
    );
    const retainedArticles = previousNewsItems.filter(
      (article) => Boolean(article) && article.source === sourceName && eligible(article)
    );
    if (retainedArticles.length > 0) {
      allNewsArrays.push(retainedArticles);
    }
    rawObservations.push({
      name: sourceName,
      fetchSucceeded: false,
      error: errorMessage,
      fetchedEligibleCount: 0,
      retainedFallbackCount: retainedArticles.length
    });
  });
  if (successfulLiveFetchCount === 0) {
    return yield* import_effect_runtime.Effect.fail(
      new Error(`Failed to fetch all ${sources.length} enabled RSS sources`)
    );
  }
  const allNews = allNewsArrays.flat();
  if (allNews.length === 0) {
    return yield* import_effect_runtime.Effect.fail(
      new Error("No publishable news remains after feed content exclusions; retaining existing artifacts")
    );
  }
  const canonicalLinkKey = (link) => {
    try {
      return (0, import_reporting_identity.normalizeArticleUrl)(link);
    } catch {
      return link;
    }
  };
  const compareAscii = (left, right) => left < right ? -1 : left > right ? 1 : 0;
  allNews.sort((a, b) => {
    const timeDiff = new Date(b.date).getTime() - new Date(a.date).getTime();
    if (timeDiff !== 0) return timeDiff;
    const urlDiff = compareAscii(canonicalLinkKey(a.link), canonicalLinkKey(b.link));
    if (urlDiff !== 0) return urlDiff;
    const sourceDiff = compareAscii(a.source, b.source);
    if (sourceDiff !== 0) return sourceDiff;
    const titleDiff = compareAscii(a.title, b.title);
    if (titleDiff !== 0) return titleDiff;
    return compareAscii(a.link, b.link);
  });
  const seen = /* @__PURE__ */ new Set();
  const newsItems = allNews.filter(({ link }) => {
    const key = canonicalLinkKey(link);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  }).slice(0, sourceConfig.maxNewsItems).map(limitSnapshotSummary);
  const selectedCounts = /* @__PURE__ */ new Map();
  for (const item of newsItems) {
    selectedCounts.set(item.source, (selectedCounts.get(item.source) || 0) + 1);
  }
  const sourceObservations = rawObservations.map((observation) => ({
    ...observation,
    selectedItemCount: selectedCounts.get(observation.name) || 0
  }));
  return {
    newsItems,
    sourceContributions,
    sourceObservations
  };
});
async function fetchNewsSnapshot(options = {}) {
  const exit = await import_effect_runtime.Effect.runPromiseExit(fetchNewsSnapshotEffect(options));
  if (import_effect_runtime.Exit.isFailure(exit)) {
    const squashed = import_effect_runtime.Cause.squash(exit.cause);
    if (squashed instanceof Error) {
      throw squashed;
    }
    throw new Error((0, import_effect_runtime.extractErrorMessage)(squashed));
  }
  return exit.value;
}
async function fetchAllNews(options = {}) {
  const snapshot = await fetchNewsSnapshot(options);
  return snapshot.newsItems;
}
function writeGeneratedNewsArtifacts(options) {
  const {
    newsItems,
    sourceConfig,
    indexHtmlPath: outputIndexHtmlPath = indexHtmlPath,
    newsDataPath: outputNewsDataPath = newsDataPath,
    configPath: outputConfigPath = configPath,
    digestBundlePath: outputDigestBundlePath,
    indexMdPath: outputIndexMdPath,
    llmsTxtPath: outputLlmsTxtPath,
    robotsTxtPath: outputRobotsTxtPath,
    logger = console,
    now = /* @__PURE__ */ new Date(),
    previousNewsItems,
    sourceContributions = [],
    currentInsightCves = null,
    insightContext = null,
    currentGrcFragments = null,
    grcSyncContext = null,
    retainedIssueDates = [],
    exploitationTelemetry = null
  } = options;
  const config = sourceConfig.config;
  const sources = sourceConfig.enabledRssSources;
  let previousItems = previousNewsItems;
  if (!Array.isArray(previousItems)) {
    try {
      previousItems = import_node_fs.default.existsSync(outputNewsDataPath) ? JSON.parse(import_node_fs.default.readFileSync(outputNewsDataPath, "utf8")) : [];
    } catch {
      previousItems = [];
    }
  }
  const generatedNewsItems = assignFirstSeen(newsItems, previousItems, now);
  const serializableNewsItems = generatedNewsItems.map((item) => {
    const { outboundLinks: _outboundLinks, ...rest } = item;
    return rest;
  });
  (0, import_news_data_contract.assertNewsDataContract)(serializableNewsItems, sources, sourceConfig.maxNewsItems);
  (0, import_source_health.updateSourceContributionHistory)(
    config,
    sourceContributions,
    serializableNewsItems
  );
  const sourceHealth = (0, import_source_health.collectSourceHealth)(serializableNewsItems, sources);
  const outputRoot = import_node_path.default.dirname(outputIndexHtmlPath);
  const connectionsSnapshot = (0, import_reporting_connections.buildReportingConnections)({
    outputRoot,
    newsItems: serializableNewsItems,
    generatedAt: now
  });
  const priorConnectionsByFragment = (0, import_reporting_connections.groupConnectionsBySourceFragment)(connectionsSnapshot);
  const exploitationSignals = (0, import_exploitation_signals.buildExploitationSignals)({
    outputRoot,
    newsItems: generatedNewsItems,
    generatedAt: now,
    telemetry: exploitationTelemetry
  });
  const cveDiscoveryLeads = (0, import_cve_discovery_leads.buildCveDiscoveryLeads)({
    outputRoot,
    newsItems: generatedNewsItems,
    cveSignals: exploitationSignals,
    config,
    generatedAt: now
  });
  const html = (0, import_render_news_html.generateHTML)(serializableNewsItems, {
    currentInsightCves,
    currentGrcFragments,
    exploitationSignals,
    cveDiscoveryLeads,
    generatedAt: now,
    insightContext,
    grcSyncContext,
    priorConnectionsByFragment,
    retainedIssueDates,
    sourceHealth
  });
  (0, import_effect_runtime.writeFileAtomicSync)(outputIndexHtmlPath, html);
  logger.log("Generated index.html");
  (0, import_effect_runtime.writeFileAtomicSync)(outputNewsDataPath, JSON.stringify(serializableNewsItems, null, 2));
  logger.log("Generated news-data.json");
  updateConfigLastUpdated(config, now);
  import_node_fs.default.mkdirSync(import_node_path.default.dirname(outputConfigPath), { recursive: true });
  (0, import_effect_runtime.writeFileAtomicSync)(outputConfigPath, JSON.stringify(config, null, 2));
  logger.log("Updated config file with timestamp");
  (0, import_reporting_connections.writeReportingConnectionsArtifact)({
    outputRoot,
    newsItems: serializableNewsItems,
    generatedAt: now,
    snapshot: connectionsSnapshot
  });
  (0, import_exploitation_signals.writeExploitationSignalsArtifact)({
    outputRoot,
    snapshot: exploitationSignals
  });
  (0, import_cve_discovery_leads.writeCveDiscoveryLeadsArtifact)({
    outputRoot,
    snapshot: cveDiscoveryLeads
  });
  (0, import_digest_bundle.writeDigestBundleArtifacts)({
    outputRoot,
    digestBundlePath: outputDigestBundlePath,
    indexMdPath: outputIndexMdPath,
    llmsTxtPath: outputLlmsTxtPath,
    robotsTxtPath: outputRobotsTxtPath,
    newsItems: serializableNewsItems,
    config,
    generatedAt: now,
    insightContext,
    grcSyncContext,
    currentInsightCves,
    currentGrcFragments,
    connections: connectionsSnapshot,
    exploitationSignals,
    cveDiscoveryLeads
  });
  logger.log(
    "Generated connections-30d.json, cve-signals.json, cve-discovery-leads.json, digest-bundle.json, index.md, llms.txt, and robots.txt"
  );
}
async function main() {
  try {
    const now = /* @__PURE__ */ new Date();
    const sourceConfig = loadSourceConfig();
    const sources = sourceConfig.enabledRssSources;
    console.log("Fetching news...");
    let existingNewsItems = [];
    try {
      if (import_node_fs.default.existsSync(newsDataPath)) {
        const parsed = JSON.parse(import_node_fs.default.readFileSync(newsDataPath, "utf8"));
        if (Array.isArray(parsed)) {
          existingNewsItems = parsed.filter((item) => (0, import_effect_runtime.isPlainObject)(item) && import_effect_runtime.Predicate.isString(item.source)).map((item) => ({
            title: String(item.title ?? ""),
            link: String(item.link ?? ""),
            date: normalizeFeedDate(item.date),
            source: String(item.source),
            summary: String(item.summary ?? ""),
            ...import_effect_runtime.Predicate.isString(item.firstSeen) ? { firstSeen: item.firstSeen } : {}
          }));
        }
      }
    } catch {
      existingNewsItems = [];
    }
    const snapshot = await fetchNewsSnapshot({
      sourceConfig,
      previousNewsItems: existingNewsItems,
      now
    });
    console.log(`Fetched ${snapshot.newsItems.length} news items from ${sources.length} active sources`);
    const insightSnapshotPath = import_node_path.default.join(__dirname, "../sentryinsight-findings.json");
    const insightContextPath = import_node_path.default.join(__dirname, "../sentryinsight-context.json");
    const grcSnapshotPath = import_node_path.default.join(__dirname, "../grcinsight-findings.json");
    const grcContextPath = import_node_path.default.join(__dirname, "../grcinsight-context.json");
    const currentInsightCves = import_node_fs.default.existsSync(insightSnapshotPath) ? (0, import_current_insight_findings.getCurrentInsightCves)((0, import_current_insight_findings.loadCurrentInsightFindings)(insightSnapshotPath), now) : null;
    const grcSyncContext = import_node_fs.default.existsSync(grcContextPath) ? (0, import_grc_sync_context.loadGrcSyncContext)(grcContextPath) : null;
    const currentGrcFragments = import_node_fs.default.existsSync(grcSnapshotPath) ? (0, import_current_grc_findings.getCurrentGrcFragments)((0, import_current_grc_findings.loadCurrentGrcFindings)(grcSnapshotPath), now) : null;
    const currentCves = Array.from(
      new Set(snapshot.newsItems.flatMap((item) => (0, import_exploitation_signals.extractValidCvesFromItem)(item)))
    );
    const exploitationTelemetry = await (0, import_exploitation_signals.fetchLiveExploitationTelemetry)(currentCves, { now });
    writeGeneratedNewsArtifacts({
      currentInsightCves,
      currentGrcFragments,
      exploitationTelemetry,
      insightContext: import_node_fs.default.existsSync(insightContextPath) ? (0, import_insight_sync_context.loadInsightSyncContext)(insightContextPath) : null,
      grcSyncContext,
      newsItems: snapshot.newsItems,
      now,
      retainedIssueDates: (0, import_digest_archive.listDigestIssueDates)(import_node_path.default.resolve(__dirname, "..")),
      sourceConfig,
      sourceContributions: snapshot.sourceContributions
    });
  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  }
}
if (require.main === module) {
  main();
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  DEFAULT_FETCH_CONCURRENCY,
  FEED_FETCH_LIMITS,
  INVALID_FEED_DATE_FALLBACK,
  assignFirstSeen,
  createDefaultSourceConfig,
  fetchAllNews,
  fetchFeedXml,
  fetchFeedXmlEffect,
  fetchNewsSnapshot,
  fetchNewsSnapshotEffect,
  fetchRSSFeed,
  fetchRSSFeedEffect,
  loadSourceConfig,
  normalizeArticleDate,
  normalizeFeedDate,
  normalizeFeedText,
  normalizeSummary,
  updateConfigLastUpdated,
  writeGeneratedNewsArtifacts
});
