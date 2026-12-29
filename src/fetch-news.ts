import fs from "node:fs";
import path from "node:path";
import dns from "node:dns";
import http from "node:http";
import https from "node:https";
import zlib from "node:zlib";
import Parser from "rss-parser";
import { parser as xmlParser } from "sax";
import {
  Cause,
  Effect,
  Exit,
  FeedPolicyError,
  FeedTransportError,
  Predicate,
  Result,
  createTransientRetrySchedule,
  extractErrorMessage,
  isPlainObject,
  writeFileAtomicSync,
} from "./effect-runtime";
import { isVirtualEventPromotion, normalizeFeedText } from "./feed-content-policy";
import "./feed-item-text";
import { normalizeArticleUrl } from "./reporting-identity";
import { generateHTML, type RenderableArticle } from "./render-news-html";
import { assertNewsDataContract } from "./news-data-contract";
import {
  assertPublicFeedUrl,
  assertSourceConfigContract,
  isPublicIpAddress,
  type EnabledRssSource,
} from "./source-config-contract";
import {
  getCurrentInsightCves,
  loadCurrentInsightFindings,
} from "./current-insight-findings";
import { loadInsightSyncContext, type InsightSyncContext } from "./insight-sync-context";
import {
  getCurrentGrcFragments,
  loadCurrentGrcFindings,
} from "./current-grc-findings";
import { loadGrcSyncContext, type GrcSyncContext } from "./grc-sync-context";
import { listDigestIssueDates } from "./digest-archive";
import {
  newestContributionTimestamp,
  updateSourceContributionHistory,
  collectSourceHealth,
  type SourceContribution,
} from "./source-health";
import { writeDigestBundleArtifacts } from "./digest-bundle";
import {
  buildReportingConnections,
  groupConnectionsBySourceFragment,
  writeReportingConnectionsArtifact,
} from "./reporting-connections";
import {
  buildExploitationSignals,
  extractValidCvesFromItem,
  fetchLiveExploitationTelemetry,
  writeExploitationSignalsArtifact,
  type ExploitationTelemetryInput,
  type ExploitationTelemetrySnapshot,
} from "./exploitation-signals";
import {
  buildCveDiscoveryLeads,
  extractOutboundLinksFromHtml,
  writeCveDiscoveryLeadsArtifact,
  type OutboundLinkCandidate,
} from "./cve-discovery-leads";

export { normalizeFeedText };

// Path to the index.html file
const indexHtmlPath = path.join(__dirname, "../index.html");
const newsDataPath = path.join(__dirname, "../news-data.json");

// Load configuration from file
const configPath = path.join(__dirname, "../config/news-sources.json");

export const INVALID_FEED_DATE_FALLBACK = new Date("1970-01-01T00:00:00.000Z");

export const FEED_FETCH_LIMITS = Object.freeze({
  timeoutMs: 10000,
  maxRedirects: 5,
  maxBytes: 5 * 1024 * 1024,
  maxElements: 25_000,
  maxDepth: 64,
  maxItems: 500,
  maxFieldLength: 128 * 1024,
});

// The request asks for an uncompressed feed, but some servers compress anyway.
const FEED_DECODERS = new Map([
  ["gzip", () => zlib.createGunzip()],
  ["x-gzip", () => zlib.createGunzip()],
  ["br", () => zlib.createBrotliDecompress()],
]);

export const DEFAULT_FETCH_CONCURRENCY = 6;

export interface FetchFeedXmlOptions {
  readonly timeoutMs?: number;
  readonly maxRedirects?: number;
  readonly maxBytes?: number;
  readonly retries?: number;
  readonly retryBaseDelayMs?: number;
  readonly retryMaxDelayMs?: number;
}

export interface FetchedNewsArticle {
  readonly title: string;
  readonly link: string;
  readonly date: Date;
  readonly source: string;
  readonly summary: string;
  readonly firstSeen?: string;
  readonly outboundLinks?: ReadonlyArray<OutboundLinkCandidate>;
}

export interface LoadedSourceConfig {
  readonly config: {
    sources: Array<Record<string, unknown>>;
    settings?: Record<string, unknown>;
  };
  readonly configPath?: string;
  readonly enabledRssSources: EnabledRssSource[];
  readonly maxNewsItems: number;
}

export function createDefaultSourceConfig(now: Date = new Date()) {
  return {
    sources: [
      {
        name: "Krebs on Security",
        url: "https://krebsonsecurity.com/feed/",
        enabled: true,
        lastContributedAt: null as string | null,
      },
      {
        name: "The Hacker News",
        url: "https://feeds.feedburner.com/TheHackersNews",
        enabled: true,
        lastContributedAt: null as string | null,
      },
      {
        name: "Bleeping Computer",
        url: "https://www.bleepingcomputer.com/feed/",
        enabled: true,
        lastContributedAt: null as string | null,
      },
      {
        name: "Dark Reading",
        url: "https://www.darkreading.com/rss.xml",
        enabled: true,
        lastContributedAt: null as string | null,
      },
      {
        name: "ZDNet Security",
        url: "https://www.zdnet.com/topic/security/rss.xml",
        enabled: true,
        lastContributedAt: null as string | null,
      },
    ],
    settings: {
      maxNewsItems: 30,
      lastUpdated: now.toISOString(),
    },
  };
}

export function loadSourceConfig(options: {
  readonly configPath?: string;
  readonly logger?: { log?: (...args: unknown[]) => void };
  readonly now?: Date;
} = {}): LoadedSourceConfig {
  const {
    configPath: sourceConfigPath = configPath,
    logger = console,
    now = new Date(),
  } = options;
  const log = logger.log ? logger.log.bind(logger) : console.log.bind(console);
  const configDir = path.dirname(sourceConfigPath);
  let loadedConfig: { sources: Array<Record<string, unknown>>; settings?: Record<string, unknown> };

  if (!fs.existsSync(configDir)) {
    fs.mkdirSync(configDir, { recursive: true });
  }

  if (fs.existsSync(sourceConfigPath)) {
    const configData = fs.readFileSync(sourceConfigPath, "utf8");
    loadedConfig = JSON.parse(configData);
    const sourceCount = Array.isArray(loadedConfig.sources) ? loadedConfig.sources.length : 0;
    log(`Loaded configuration with ${sourceCount} sources`);
  } else {
    log("No configuration found, creating default config");
    loadedConfig = createDefaultSourceConfig(now);
    writeFileAtomicSync(sourceConfigPath, JSON.stringify(loadedConfig, null, 2));
  }

  const sourceConfig = assertSourceConfigContract(loadedConfig);
  return {
    config: loadedConfig,
    configPath: sourceConfigPath,
    enabledRssSources: sourceConfig.enabledRssSources,
    maxNewsItems: sourceConfig.maxNewsItems,
  };
}

export function updateConfigLastUpdated<T extends { settings?: Record<string, unknown> }>(
  config: T,
  now: Date = new Date(),
): T {
  if (!config.settings) {
    config.settings = {};
  }

  config.settings.lastUpdated = now.toISOString();
  return config;
}

function parseFeedDate(value: unknown): Date | null {
  if (!value) {
    return null;
  }

  const date = new Date(value as string | number | Date);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function normalizeFeedDate(
  value: unknown,
  fallback: Date = INVALID_FEED_DATE_FALLBACK,
): Date {
  return parseFeedDate(value) || fallback;
}

export function normalizeArticleDate(article: {
  readonly pubDate?: unknown;
  readonly isoDate?: unknown;
  readonly date?: unknown;
}): Date {
  const candidates = [article.pubDate, article.isoDate, article.date];

  for (const candidate of candidates) {
    const date = parseFeedDate(candidate);
    if (date) {
      return date;
    }
  }

  return INVALID_FEED_DATE_FALLBACK;
}

function trimTrailingEllipses(text: string): string {
  let end = text.length;
  while (end > 0) {
    if (text[end - 1] === "…") end -= 1;
    else if (text.endsWith("...", end)) end -= 3;
    else break;
  }
  return text.slice(0, end).trimEnd();
}

// The lookbehind starts one match per run of punctuation, not one per character.
function trimTrailingPunctuation(text: string): string {
  return text.replace(/(?<![.,;:!?])[.,;:!?]+\s*$/, "").trim();
}

export function normalizeSummary(value: unknown): string {
  const normalized = normalizeFeedText(value);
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

const MAX_SUMMARY_LENGTH = 4096;
const summaryGraphemes = new Intl.Segmenter("en", { granularity: "grapheme" });

function limitSnapshotSummary(article: FetchedNewsArticle): FetchedNewsArticle {
  const { summary } = article;
  if (summary.length <= MAX_SUMMARY_LENGTH) return article;

  // Reserve one code unit for the ellipsis. Include the next full code point
  // when checking the boundary, without segmenting a potentially huge advisory.
  const prefix = summary.slice(0, MAX_SUMMARY_LENGTH + 1);
  const end = summaryGraphemes.segment(prefix).containing(MAX_SUMMARY_LENGTH - 1)!.index;
  // An ellipsis creates a word boundary. Don't let the signal extractor
  // mistake the leading digits of a longer token for a complete CVE.
  const retained = prefix.slice(0, end);
  const text = /\w/.test(summary[end]) ? retained.replace(/\bCVE-\d{4}-\d+$/i, "") : retained;
  return { ...article, summary: `${text.trimEnd()}…` };
}

export function assignFirstSeen<T extends { link: string; firstSeen?: unknown; date?: unknown }>(
  newsItems: ReadonlyArray<T>,
  previousNewsItems: ReadonlyArray<unknown> = [],
  generatedAt: Date | string | number = new Date(),
): Array<T & { firstSeen: string }> {
  const generatedAtIso = new Date(generatedAt).toISOString();
  const previousByLink = new Map<string, Record<string, unknown>>(
    previousNewsItems
      .filter((item): item is Record<string, unknown> => isPlainObject(item) && Predicate.isString(item.link))
      .map((item) => [item.link as string, item]),
  );

  return newsItems.map((article) => {
    const previous = previousByLink.get(article.link);
    const candidates = [article.firstSeen, previous?.firstSeen, previous?.date];
    const firstSeen = candidates.find(
      (value) => value && !Number.isNaN(new Date(value as string | number | Date).getTime()),
    );

    return {
      ...article,
      firstSeen: firstSeen ? new Date(firstSeen as string | number | Date).toISOString() : generatedAtIso,
    };
  });
}

// Validate the answers used by the connection itself, rather than resolving
// once for a preflight and letting the HTTP client resolve a second time.
function publicFeedLookup(
  hostname: string,
  options: dns.LookupOptions,
  callback: (err: NodeJS.ErrnoException | null, address: string | dns.LookupAddress[], family?: number) => void,
): void {
  dns.lookup(hostname, { all: true, verbatim: true }, (error, addresses) => {
    if (error) {
      callback(error, "");
      return;
    }
    if (!addresses.length || addresses.some(({ address }) => !isPublicIpAddress(address))) {
      const policyError = new Error("Feed destination did not resolve exclusively to public addresses") as NodeJS.ErrnoException & {
        isFeedPolicyError?: boolean;
      };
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

export const fetchFeedXmlEffect = Effect.fn("fetchFeedXml")(function* (
  value: string,
  options: FetchFeedXmlOptions = {},
): Effect.fn.Return<string, FeedPolicyError | FeedTransportError> {
  const timeoutMs = options.timeoutMs ?? FEED_FETCH_LIMITS.timeoutMs;
  const maxRedirects = options.maxRedirects ?? FEED_FETCH_LIMITS.maxRedirects;
  const maxBytes = options.maxBytes ?? FEED_FETCH_LIMITS.maxBytes;

  if (
    !Number.isInteger(timeoutMs)
    || timeoutMs <= 0
    || !Number.isInteger(maxBytes)
    || maxBytes <= 0
    || !Number.isInteger(maxRedirects)
    || maxRedirects < 0
  ) {
    return yield* new FeedPolicyError({
      url: String(value ?? ""),
      message: "Invalid feed fetch limits",
    });
  }

  return yield* Effect.callback<string, FeedPolicyError | FeedTransportError>((resume) => {
    let activeRequest: http.ClientRequest | undefined;
    let activeResponse: http.IncomingMessage | undefined;
    let activeDecoder: zlib.Gunzip | zlib.BrotliDecompress | undefined;
    let settled = false;

    const cleanup = () => {
      clearTimeout(deadline);
      activeResponse?.destroy();
      activeDecoder?.destroy();
      activeRequest?.destroy();
    };

    const failWith = (error: FeedPolicyError | FeedTransportError) => {
      if (settled) return;
      settled = true;
      cleanup();
      resume(Effect.fail(error));
    };

    const succeedWith = (xml: string) => {
      if (settled) return;
      settled = true;
      cleanup();
      resume(Effect.succeed(xml));
    };

    // One wall-clock budget covers DNS, headers, redirects and response body.
    const deadline = setTimeout(() => {
      failWith(
        new FeedTransportError({
          url: value,
          message: `Feed fetch timed out after ${timeoutMs}ms`,
          status: null,
          retryable: true,
        }),
      );
    }, timeoutMs);

    const visit = (next: string, redirects: number) => {
      let url: URL;
      try {
        url = assertPublicFeedUrl(next);
      } catch (error) {
        failWith(new FeedPolicyError({ url: next, message: extractErrorMessage(error) }));
        return;
      }

      const transport = url.protocol === "https:" ? https : http;
      let disposed = false;
      const failCurrentHop = (error: unknown) => {
        if (disposed) return;
        const taggedPolicy =
          isPlainObject(error) && error.isFeedPolicyError === true;
        if (taggedPolicy) {
          failWith(new FeedPolicyError({ url: url.toString(), message: extractErrorMessage(error) }));
        } else {
          failWith(
            new FeedTransportError({
              url: url.toString(),
              message: extractErrorMessage(error),
              status: null,
              retryable: true,
            }),
          );
        }
      };

      try {
        activeRequest = transport.request(
          url,
          {
            agent: false,
            lookup: publicFeedLookup as unknown as http.RequestOptions["lookup"],
            headers: {
              "User-Agent": "rss-parser",
              Accept: "application/rss+xml",
              "Accept-Encoding": "identity",
            },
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
                  new FeedPolicyError({
                    url: url.toString(),
                    message: "Feed exceeded redirect limit",
                  }),
                );
                return;
              }
              try {
                visit(new URL(response.headers.location, url).toString(), redirects + 1);
              } catch (error) {
                failWith(new FeedPolicyError({ url: url.toString(), message: extractErrorMessage(error) }));
              }
              return;
            }

            response.on("aborted", () => {
              failWith(
                new FeedTransportError({
                  url: url.toString(),
                  message: "Feed response was aborted",
                  status: null,
                  retryable: true,
                }),
              );
            });

            if (statusCode < 200 || statusCode >= 300) {
              const retryable = statusCode >= 500 || statusCode === 429;
              failWith(
                new FeedTransportError({
                  url: url.toString(),
                  message: `Feed returned status ${statusCode}`,
                  status: statusCode,
                  retryable,
                }),
              );
              return;
            }

            const encoding = response.headers["content-encoding"]?.toLowerCase() || "identity";
            const createDecoder = FEED_DECODERS.get(encoding);
            if (encoding !== "identity" && !createDecoder) {
              // The server chooses this value, so only plain characters reach the log.
              const shown = encoding.replace(/[^a-z0-9,. _-]+/g, "?").slice(0, 40);
              failWith(
                new FeedPolicyError({
                  url: url.toString(),
                  message: `Feed returned unsupported content encoding "${shown}"`,
                }),
              );
              return;
            }

            if (Number(response.headers["content-length"]) > maxBytes) {
              failWith(
                new FeedPolicyError({
                  url: url.toString(),
                  message: `Feed body exceeds ${maxBytes} bytes`,
                }),
              );
              return;
            }

            // The limit covers the bytes received and, when decoding, the bytes produced.
            const limitBytes = (stream: NodeJS.ReadableStream) => {
              let bytes = 0;
              stream.on("data", (chunk: Buffer) => {
                bytes += chunk.length;
                if (bytes > maxBytes) {
                  failWith(
                    new FeedPolicyError({
                      url: url.toString(),
                      message: `Feed body exceeds ${maxBytes} bytes`,
                    }),
                  );
                }
              });
            };

            limitBytes(response);
            let body: NodeJS.ReadableStream = response;
            if (createDecoder) {
              const decoder = createDecoder();
              activeDecoder = decoder;
              const failDecoding = (reason: string) => {
                failWith(
                  new FeedPolicyError({
                    url: url.toString(),
                    message: `Feed body could not be decoded: ${reason}`,
                  }),
                );
              };
              let bytesReceived = 0;
              response.on("data", (chunk: Buffer) => {
                bytesReceived += chunk.length;
              });
              decoder.on("error", (error) => failDecoding(extractErrorMessage(error)));
              // A decoder can end before the response does, leaving any later data unread.
              decoder.on("end", () => {
                if (decoder.bytesWritten !== bytesReceived) failDecoding("unexpected data after the feed");
              });
              body = response.pipe(decoder);
              limitBytes(body);
            }

            const chunks: Buffer[] = [];
            body.on("data", (chunk: Buffer) => {
              if (!settled) chunks.push(chunk);
            });

            body.on("end", () => {
              if (settled) return;
              try {
                const contentType = response.headers["content-type"];
                const charset =
                  (Predicate.isString(contentType)
                    ? contentType.match(/charset\s*=\s*["']?([^\s;"']+)/i)?.[1]
                    : undefined) || "utf-8";
                succeedWith(new TextDecoder(charset).decode(Buffer.concat(chunks)));
              } catch (error) {
                failWith(
                  new FeedPolicyError({
                    url: url.toString(),
                    message: extractErrorMessage(error),
                  }),
                );
              }
            });
          },
        );

        activeRequest.on("error", failCurrentHop);
        activeRequest.on("socket", (socket) => {
          // Literal IPs bypass lookup. Check the actual peer as well, before
          // Node flushes the request on connect; agent:false prevents reuse.
          socket.prependOnceListener("connect", () => {
            if (!isPublicIpAddress(socket.remoteAddress)) {
              failWith(
                new FeedPolicyError({
                  url: url.toString(),
                  message: "Feed connected to a nonpublic destination",
                }),
              );
            }
          });
        });
        activeRequest.end();
      } catch (error) {
        failWith(new FeedPolicyError({ url: url.toString(), message: extractErrorMessage(error) }));
      }
    };

    visit(value, 0);

    return Effect.sync(() => {
      if (!settled) {
        settled = true;
        cleanup();
      }
    });
  });
});

export async function fetchFeedXml(
  value: string,
  options: FetchFeedXmlOptions = {},
): Promise<string> {
  const baseEffect = fetchFeedXmlEffect(value, options);
  const retries = options.retries ?? 0;
  const program = retries > 0
    ? baseEffect.pipe(
        Effect.retry(
          createTransientRetrySchedule({
            maxRetries: retries,
            baseDelayMs: options.retryBaseDelayMs ?? 150,
            maxDelayMs: options.retryMaxDelayMs ?? 2000,
          }),
        ),
      )
    : baseEffect;

  const exit = await Effect.runPromiseExit(program);
  if (Exit.isFailure(exit)) {
    const squashed = Cause.squash(exit.cause);
    if (squashed instanceof Error) {
      throw squashed;
    }
    throw new Error(extractErrorMessage(squashed));
  }
  return exit.value;
}

// Count structure without allocating a complete object tree or parsing item HTML.
function checkFeedStructure(xml: string): void {
  let depth = 0;
  let elements = 0;
  const parser = xmlParser(true);
  parser.ondoctype = () => { throw new Error("Feed document types are not supported"); };
  parser.onopentag = () => {
    if (++depth > FEED_FETCH_LIMITS.maxDepth || ++elements > FEED_FETCH_LIMITS.maxElements) {
      throw new Error("Feed XML structure exceeds limit");
    }
  };
  parser.onclosetag = () => { depth -= 1; };
  parser.write(xml).close();
}

function isPublicArticleLink(link: unknown): link is string {
  try {
    assertPublicFeedUrl(link);
    return true;
  } catch {
    return false;
  }
}

// Parse only XML returned by the bounded, public-destination transport.
export const fetchRSSFeedEffect = Effect.fn("fetchRSSFeed")(function* (
  source: { readonly name: string; readonly url: string },
  options: FetchFeedXmlOptions = {},
) {
  const retries = options.retries ?? 2;
  const xml = yield* fetchFeedXmlEffect(source.url, options).pipe(
    retries > 0
      ? Effect.retry(
          createTransientRetrySchedule({
            maxRetries: retries,
            baseDelayMs: options.retryBaseDelayMs ?? 150,
            maxDelayMs: options.retryMaxDelayMs ?? 2000,
          }),
        )
      : (effect) => effect,
  );

  const feed = yield* Effect.tryPromise({
    try: async () => {
      checkFeedStructure(xml);
      return new Parser().parseString(xml);
    },
    catch: (error) =>
      new FeedPolicyError({
        url: source.url,
        message: extractErrorMessage(error),
      }),
  });

  const candidates = (feed.items || []).flatMap((article) => {
    const raw = article as unknown as Record<string, unknown>;
    if (!article || !isPublicArticleLink(article.link) || !article.title ||
        [article.title, article.link, article.contentSnippet, article.content, raw["content:encoded"], raw.description]
          .some(field => field != null && (typeof field !== "string" || field.length > FEED_FETCH_LIMITS.maxFieldLength))) {
      return [];
    }
    const date = normalizeArticleDate({
      pubDate: article.pubDate,
      isoDate: article.isoDate,
      date: raw.date,
    });
    return [{ article, raw, title: article.title, link: article.link, date }];
  });

  // Some feeds list a publisher's whole history, in any order. Keep the newest
  // entries before parsing their HTML. Undated entries go last and ties keep
  // feed order.
  const newest = candidates.length > FEED_FETCH_LIMITS.maxItems
    ? candidates
        .sort((a, b) => b.date.getTime() - a.date.getTime())
        .slice(0, FEED_FETCH_LIMITS.maxItems)
    : candidates;

  return newest.flatMap(({ article, raw, title: rawTitle, link, date }): FetchedNewsArticle[] => {
    const title = normalizeFeedText(rawTitle);
    if (!title) return [];
    const outboundLinks = extractOutboundLinksFromHtml([
      raw["content:encoded"],
      article.content,
      raw.description,
    ]);
    return [{
      title,
      link,
      date,
      source: source.name,
      summary: normalizeSummary(
        article.contentSnippet || article.content || raw.description || "",
      ),
      ...(outboundLinks.length > 0 ? { outboundLinks } : {}),
    }];
  });
});

export async function fetchRSSFeed(
  source: { readonly name: string; readonly url: string },
  options: FetchFeedXmlOptions = {},
): Promise<FetchedNewsArticle[]> {
  const exit = await Effect.runPromiseExit(fetchRSSFeedEffect(source, options));
  if (Exit.isFailure(exit)) {
    const squashed = Cause.squash(exit.cause);
    if (squashed instanceof Error) {
      throw squashed;
    }
    throw new Error(extractErrorMessage(squashed));
  }
  return exit.value;
}

export interface FetchNewsSnapshotOptions {
  readonly sourceConfig?: {
    readonly enabledRssSources: ReadonlyArray<EnabledRssSource>;
    readonly maxNewsItems: number;
  };
  readonly fetchFeed?: (source: EnabledRssSource) => Promise<FetchedNewsArticle[]>;
  readonly previousNewsItems?: ReadonlyArray<FetchedNewsArticle>;
  readonly logger?: { error: (...args: unknown[]) => void; log?: (...args: unknown[]) => void };
  readonly concurrency?: number;
  readonly configPath?: string;
  readonly now?: Date;
}

export interface SourceFetchObservation {
  readonly name: string;
  readonly fetchSucceeded: boolean;
  readonly error: string | null;
  readonly fetchedEligibleCount: number;
  readonly retainedFallbackCount: number;
  readonly selectedItemCount: number;
}

export const fetchNewsSnapshotEffect = Effect.fn("fetchNewsSnapshot")(function* (
  options: FetchNewsSnapshotOptions = {},
) {
  const {
    sourceConfig = loadSourceConfig(options),
    fetchFeed = fetchRSSFeed,
    previousNewsItems = [],
    logger = console,
    concurrency = DEFAULT_FETCH_CONCURRENCY,
  } = options;
  const sources = sourceConfig.enabledRssSources;
  const latestDate = (options.now ?? new Date()).getTime() + 5 * 60_000;
  const eligible = (article: FetchedNewsArticle) => {
    if (typeof article?.title !== "string" || !article.title.trim() || !isPublicArticleLink(article.link)) {
      return false;
    }
    const date = parseFeedDate(article.date);
    return date !== null && date.getTime() <= latestDate && !isVirtualEventPromotion(article);
  };

  const fetchResults = yield* Effect.forEach(
    sources,
    (source) =>
      Effect.tryPromise({
        try: () => fetchFeed(source),
        catch: (error) => error,
      }).pipe(Effect.result),
    { concurrency },
  );

  const allNewsArrays: FetchedNewsArticle[][] = [];
  const sourceContributions: SourceContribution[] = [];
  const rawObservations: Array<{
    readonly name: string;
    readonly fetchSucceeded: boolean;
    readonly error: string | null;
    readonly fetchedEligibleCount: number;
    readonly retainedFallbackCount: number;
  }> = [];
  let successfulLiveFetchCount = 0;

  fetchResults.forEach((result, index) => {
    const sourceName = sources[index].name;
    if (Result.isSuccess(result)) {
      successfulLiveFetchCount += 1;
      const eligibleArticles = result.success.filter(eligible);
      allNewsArrays.push(eligibleArticles);
      sourceContributions.push({
        name: sourceName,
        lastContributedAt: newestContributionTimestamp(
          eligibleArticles.map((article) => article?.date),
        ),
      });
      rawObservations.push({
        name: sourceName,
        fetchSucceeded: true,
        error: null,
        fetchedEligibleCount: eligibleArticles.length,
        retainedFallbackCount: 0,
      });
      return;
    }

    const reason = result.failure;
    const errorMessage = extractErrorMessage(reason);
    logger.error(
      `Error fetching from ${sourceName}:`,
      errorMessage,
    );
    const retainedArticles = previousNewsItems.filter(
      (article) =>
        Boolean(article)
        && article.source === sourceName
        && eligible(article),
    );
    if (retainedArticles.length > 0) {
      allNewsArrays.push(retainedArticles);
    }
    rawObservations.push({
      name: sourceName,
      fetchSucceeded: false,
      error: errorMessage,
      fetchedEligibleCount: 0,
      retainedFallbackCount: retainedArticles.length,
    });
  });

  if (successfulLiveFetchCount === 0) {
    return yield* Effect.fail(
      new Error(`Failed to fetch all ${sources.length} enabled RSS sources`),
    );
  }

  const allNews = allNewsArrays.flat();

  if (allNews.length === 0) {
    return yield* Effect.fail(
      new Error("No publishable news remains after feed content exclusions; retaining existing artifacts"),
    );
  }

  // Keep full text for exclusions above. Only shorten the selected articles.
  const canonicalLinkKey = (link: string): string => {
    try {
      return normalizeArticleUrl(link);
    } catch {
      return link;
    }
  };
  const compareAscii = (left: string, right: string): number =>
    left < right ? -1 : left > right ? 1 : 0;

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

  const seen = new Set<string>();
  const newsItems = allNews.filter(({ link }) => {
    const key = canonicalLinkKey(link);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  }).slice(0, sourceConfig.maxNewsItems).map(limitSnapshotSummary);
  const selectedCounts = new Map<string, number>();
  for (const item of newsItems) {
    selectedCounts.set(item.source, (selectedCounts.get(item.source) || 0) + 1);
  }
  const sourceObservations: SourceFetchObservation[] = rawObservations.map((observation) => ({
    ...observation,
    selectedItemCount: selectedCounts.get(observation.name) || 0,
  }));

  return {
    newsItems,
    sourceContributions,
    sourceObservations,
  };
});

export async function fetchNewsSnapshot(options: FetchNewsSnapshotOptions = {}): Promise<{
  readonly newsItems: FetchedNewsArticle[];
  readonly sourceContributions: SourceContribution[];
  readonly sourceObservations: SourceFetchObservation[];
}> {
  const exit = await Effect.runPromiseExit(fetchNewsSnapshotEffect(options));
  if (Exit.isFailure(exit)) {
    const squashed = Cause.squash(exit.cause);
    if (squashed instanceof Error) {
      throw squashed;
    }
    throw new Error(extractErrorMessage(squashed));
  }
  return exit.value;
}

// Compatibility helper for callers that only need the rolling article list.
export async function fetchAllNews(
  options: FetchNewsSnapshotOptions = {},
): Promise<FetchedNewsArticle[]> {
  const snapshot = await fetchNewsSnapshot(options);
  return snapshot.newsItems;
}

export function writeGeneratedNewsArtifacts(options: {
  readonly newsItems: ReadonlyArray<
    RenderableArticle & {
      link: string;
      outboundLinks?: ReadonlyArray<OutboundLinkCandidate>;
    }
  >;
  readonly sourceConfig: LoadedSourceConfig;
  readonly indexHtmlPath?: string;
  readonly newsDataPath?: string;
  readonly configPath?: string;
  readonly digestBundlePath?: string;
  readonly indexMdPath?: string;
  readonly llmsTxtPath?: string;
  readonly robotsTxtPath?: string;
  readonly logger?: { log: (...args: unknown[]) => void };
  readonly now?: Date;
  readonly previousNewsItems?: ReadonlyArray<unknown>;
  readonly sourceContributions?: ReadonlyArray<SourceContribution>;
  readonly currentInsightCves?: Iterable<string> | null;
  readonly insightContext?: InsightSyncContext | null;
  readonly currentGrcFragments?: Iterable<string> | null;
  readonly grcSyncContext?: GrcSyncContext | null;
  readonly retainedIssueDates?: ReadonlyArray<string>;
  readonly exploitationTelemetry?: ExploitationTelemetrySnapshot | ExploitationTelemetryInput | null;
}): void {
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
    now = new Date(),
    previousNewsItems,
    sourceContributions = [],
    currentInsightCves = null,
    insightContext = null,
    currentGrcFragments = null,
    grcSyncContext = null,
    retainedIssueDates = [],
    exploitationTelemetry = null,
  } = options;
  const config = sourceConfig.config;
  const sources = sourceConfig.enabledRssSources;
  let previousItems = previousNewsItems;

  if (!Array.isArray(previousItems)) {
    try {
      previousItems = fs.existsSync(outputNewsDataPath)
        ? (JSON.parse(fs.readFileSync(outputNewsDataPath, "utf8")) as unknown[])
        : [];
    } catch {
      previousItems = [];
    }
  }

  const generatedNewsItems = assignFirstSeen(newsItems, previousItems, now);
  const serializableNewsItems = generatedNewsItems.map((item) => {
    const { outboundLinks: _outboundLinks, ...rest } = item;
    return rest;
  });

  assertNewsDataContract(serializableNewsItems, sources, sourceConfig.maxNewsItems);

  updateSourceContributionHistory(
    config as { sources?: Array<{ name: string; enabled?: boolean; lastContributedAt?: string | null }> },
    sourceContributions,
    serializableNewsItems,
  );
  const sourceHealth = collectSourceHealth(serializableNewsItems, sources);

  const outputRoot = path.dirname(outputIndexHtmlPath);
  const connectionsSnapshot = buildReportingConnections({
    outputRoot,
    newsItems: serializableNewsItems,
    generatedAt: now,
  });
  const priorConnectionsByFragment = groupConnectionsBySourceFragment(connectionsSnapshot);
  const exploitationSignals = buildExploitationSignals({
    outputRoot,
    newsItems: generatedNewsItems,
    generatedAt: now,
    telemetry: exploitationTelemetry,
  });
  const cveDiscoveryLeads = buildCveDiscoveryLeads({
    outputRoot,
    newsItems: generatedNewsItems,
    cveSignals: exploitationSignals,
    config,
    generatedAt: now,
  });

  const html = generateHTML(serializableNewsItems, {
    currentInsightCves,
    currentGrcFragments,
    exploitationSignals,
    cveDiscoveryLeads,
    generatedAt: now,
    insightContext,
    grcSyncContext,
    priorConnectionsByFragment,
    retainedIssueDates,
    sourceHealth,
  });

  writeFileAtomicSync(outputIndexHtmlPath, html);
  logger.log("Generated index.html");

  writeFileAtomicSync(outputNewsDataPath, JSON.stringify(serializableNewsItems, null, 2));
  logger.log("Generated news-data.json");

  updateConfigLastUpdated(config, now);
  fs.mkdirSync(path.dirname(outputConfigPath), { recursive: true });
  writeFileAtomicSync(outputConfigPath, JSON.stringify(config, null, 2));
  logger.log("Updated config file with timestamp");

  writeReportingConnectionsArtifact({
    outputRoot,
    newsItems: serializableNewsItems,
    generatedAt: now,
    snapshot: connectionsSnapshot,
  });
  writeExploitationSignalsArtifact({
    outputRoot,
    snapshot: exploitationSignals,
  });
  writeCveDiscoveryLeadsArtifact({
    outputRoot,
    snapshot: cveDiscoveryLeads,
  });
  writeDigestBundleArtifacts({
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
    cveDiscoveryLeads,
  });
  logger.log(
    "Generated connections-30d.json, cve-signals.json, cve-discovery-leads.json, digest-bundle.json, index.md, llms.txt, and robots.txt",
  );
}

async function main(): Promise<void> {
  try {
    const now = new Date();
    const sourceConfig = loadSourceConfig();
    const sources = sourceConfig.enabledRssSources;

    console.log("Fetching news...");
    let existingNewsItems: FetchedNewsArticle[] = [];
    try {
      if (fs.existsSync(newsDataPath)) {
        const parsed = JSON.parse(fs.readFileSync(newsDataPath, "utf8")) as unknown;
        if (Array.isArray(parsed)) {
          existingNewsItems = parsed
            .filter((item): item is Record<string, unknown> => isPlainObject(item) && Predicate.isString(item.source))
            .map((item) => ({
              title: String(item.title ?? ""),
              link: String(item.link ?? ""),
              date: normalizeFeedDate(item.date),
              source: String(item.source),
              summary: String(item.summary ?? ""),
              ...(Predicate.isString(item.firstSeen) ? { firstSeen: item.firstSeen } : {}),
            }));
        }
      }
    } catch {
      existingNewsItems = [];
    }
    const snapshot = await fetchNewsSnapshot({
      sourceConfig,
      previousNewsItems: existingNewsItems,
      now,
    });
    console.log(`Fetched ${snapshot.newsItems.length} news items from ${sources.length} active sources`);

    const insightSnapshotPath = path.join(__dirname, "../sentryinsight-findings.json");
    const insightContextPath = path.join(__dirname, "../sentryinsight-context.json");
    const grcSnapshotPath = path.join(__dirname, "../grcinsight-findings.json");
    const grcContextPath = path.join(__dirname, "../grcinsight-context.json");
    const currentInsightCves = fs.existsSync(insightSnapshotPath)
      ? getCurrentInsightCves(loadCurrentInsightFindings(insightSnapshotPath), now)
      : null;
    const grcSyncContext = fs.existsSync(grcContextPath)
      ? loadGrcSyncContext(grcContextPath)
      : null;
    const currentGrcFragments = fs.existsSync(grcSnapshotPath)
      ? getCurrentGrcFragments(loadCurrentGrcFindings(grcSnapshotPath), now)
      : null;
    const currentCves = Array.from(
      new Set(snapshot.newsItems.flatMap((item) => extractValidCvesFromItem(item))),
    );
    const exploitationTelemetry = await fetchLiveExploitationTelemetry(currentCves, { now });
    writeGeneratedNewsArtifacts({
      currentInsightCves,
      currentGrcFragments,
      exploitationTelemetry,
      insightContext: fs.existsSync(insightContextPath)
        ? loadInsightSyncContext(insightContextPath)
        : null,
      grcSyncContext,
      newsItems: snapshot.newsItems,
      now,
      retainedIssueDates: listDigestIssueDates(path.resolve(__dirname, "..")),
      sourceConfig,
      sourceContributions: snapshot.sourceContributions,
    });
  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}
