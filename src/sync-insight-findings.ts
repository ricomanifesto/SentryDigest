import * as cheerio from "cheerio";
import fs from "node:fs";
import path from "node:path";
import {
  Cause,
  Duration,
  Effect,
  Exit,
  FeedPolicyError,
  FeedTransportError,
  createTransientRetrySchedule,
  extractErrorMessage,
  writeFileAtomicSync,
} from "./effect-runtime";
import {
  assertCurrentInsightFindings,
  CURRENT_FINDINGS_URL,
  insightEditionUrl,
  getCurrentInsightCves,
  type CurrentInsightFindings,
} from "./current-insight-findings";
import {
  createInsightSyncContext,
  loadInsightSyncContext,
  writeInsightSyncContext,
  type InsightSyncContext,
  type InsightSyncMode,
} from "./insight-sync-context";

export type SyncFetchResponse = Pick<Response, "ok" | "status" | "body" | "headers">;

async function readBoundedText(response: SyncFetchResponse, limit: number): Promise<string> {
  if (!response.body) throw new Error("SentryInsight response is missing a body");
  const reader = response.body.getReader();
  const buffer = Buffer.alloc(limit);
  let total = 0;
  try {
    if (Number(response.headers.get("content-length")) > limit) {
      throw new Error("SentryInsight response exceeds byte limit");
    }
    for (;;) {
      const { done, value } = await reader.read();
      if (done) return buffer.toString("utf8", 0, total);
      if (value.byteLength > limit - total) throw new Error("SentryInsight response exceeds byte limit");
      buffer.set(value, total);
      total += value.byteLength;
    }
  } finally {
    await reader.cancel().catch(() => {});
    reader.releaseLock();
  }
}

export type SyncFetchImpl = (
  input: string,
  init?: {
    readonly headers?: Record<string, string>;
    readonly signal?: AbortSignal;
    readonly redirect?: "error";
  },
) => Promise<SyncFetchResponse>;

export interface SyncCurrentInsightFindingsOptions {
  readonly fetchImpl?: SyncFetchImpl;
  readonly outputPath?: string;
  readonly contextPath?: string;
  readonly now?: Date | string | number;
  readonly logger?: {
    log: (...args: unknown[]) => void;
    warn: (...args: unknown[]) => void;
  };
  readonly timeoutMs?: number;
  readonly retries?: number;
  readonly retryBaseDelayMs?: number;
  readonly retryMaxDelayMs?: number;
}

export interface SyncCurrentInsightFindingsResult {
  readonly changed: boolean;
  readonly retained: boolean;
  readonly manifest: CurrentInsightFindings | null;
  readonly context: InsightSyncContext;
}

const DEFAULT_TIMEOUT_MS = 10_000;
const DEFAULT_RETRIES = 2;
const DEFAULT_RETRY_BASE_DELAY_MS = 50;
const DEFAULT_RETRY_MAX_DELAY_MS = 500;

const fetchInsight = Effect.fn("syncInsightFindings.fetch")(
  function* (
    url: string,
    accept: string,
    fetchImpl: SyncFetchImpl,
    timeoutMs: number,
  ): Effect.fn.Return<SyncFetchResponse, FeedTransportError> {
    const response = yield* Effect.tryPromise({
      try: () =>
        fetchImpl(url, {
          headers: {
            accept,
            "cache-control": "no-cache",
          },
          redirect: "error",
          signal: AbortSignal.timeout(timeoutMs),
        }),
      catch: (error) =>
        new FeedTransportError({
          url,
          message: extractErrorMessage(error),
          status: null,
          retryable: true,
        }),
    }).pipe(
      Effect.timeout(Duration.millis(timeoutMs)),
      Effect.catchTag("TimeoutError", () =>
        Effect.fail(
          new FeedTransportError({
            url,
            message: `SentryInsight fetch timed out after ${timeoutMs}ms`,
            status: null,
            retryable: true,
          }),
        ),
      ),
    );

    if (!response.ok) {
      const status = typeof response.status === "number" ? response.status : 0;
      const retryable = status >= 500 || status === 429;
      return yield* new FeedTransportError({
        url,
        message: `SentryInsight returned HTTP ${response.status}`,
        status: Number.isInteger(status) ? status : null,
        retryable,
      });
    }

    return response;
  },
);

function verifyEdition(html: string, manifest: CurrentInsightFindings): void {
  const $ = cheerio.load(html);
  const script = $('[id="report-metadata"]');
  if (script.length !== 1 || !script.is('script[type="application/json"]')) {
    throw new Error("SentryInsight edition must have unique report metadata");
  }
  const metadata = JSON.parse(script.text()) as Record<string, unknown>;
  if (metadata.generated_at !== manifest.generated_at || metadata.report_date !== manifest.report_date
    || metadata.finding_count !== manifest.finding_count || metadata.complete_cve_count !== manifest.complete_cve_count
    || manifest.cve_ids.some((cve) => {
      const target = $(`[id="${cve.toLowerCase()}"]`);
      return target.length !== 1 || !target.is("span.cve-handoff-target");
    })) {
    throw new Error("SentryInsight edition does not match the current findings");
  }
}

const fetchCurrentManifestOnce = Effect.fn("syncInsightFindings.fetchOnce")(
  function* (
    fetchImpl: SyncFetchImpl,
    timeoutMs: number,
  ): Effect.fn.Return<CurrentInsightFindings, FeedPolicyError | FeedTransportError> {
    const response = yield* fetchInsight(CURRENT_FINDINGS_URL, "application/json", fetchImpl, timeoutMs);
    const payload = yield* Effect.tryPromise({
      try: async () => JSON.parse(await readBoundedText(response, 1024 * 1024)) as unknown,
      catch: (error) =>
        new FeedPolicyError({
          url: CURRENT_FINDINGS_URL,
          message: extractErrorMessage(error),
        }),
    });

    const manifest = yield* Effect.try({
      try: () => assertCurrentInsightFindings(payload),
      catch: (error) =>
        new FeedPolicyError({
          url: CURRENT_FINDINGS_URL,
          message: extractErrorMessage(error),
        }),
    });
    const url = insightEditionUrl(manifest.generated_at);
    if (!url) {
      return yield* new FeedPolicyError({ url: CURRENT_FINDINGS_URL, message: "Invalid Insight edition timestamp" });
    }
    const edition = yield* fetchInsight(url, "text/html", fetchImpl, timeoutMs);
    yield* Effect.tryPromise({
      try: async () => verifyEdition(await readBoundedText(edition, 8 * 1024 * 1024), manifest),
      catch: (error) => new FeedPolicyError({ url, message: extractErrorMessage(error) }),
    });
    return manifest;
  },
);

function readExistingManifest(outputPath: string): CurrentInsightFindings | null {
  if (!fs.existsSync(outputPath)) {
    return null;
  }
  try {
    return assertCurrentInsightFindings(JSON.parse(fs.readFileSync(outputPath, "utf8")));
  } catch {
    return null;
  }
}

function retainedEditionVerified(contextPath: string, manifest: CurrentInsightFindings): boolean {
  try {
    const prior = loadInsightSyncContext(contextPath);
    return prior.mode !== "unavailable" && prior.edition_verified === true
      && prior.manifest_generated_at === manifest.generated_at
      && prior.report_date === manifest.report_date && prior.report_url === manifest.report_url;
  } catch {
    // Missing or unreadable provenance never upgrades an older snapshot.
    return false;
  }
}

export const syncCurrentInsightFindingsEffect = Effect.fn("syncCurrentInsightFindings")(
  function* (options: SyncCurrentInsightFindingsOptions = {}) {
    const fetchImpl: SyncFetchImpl = options.fetchImpl || fetch;
    const outputPath = options.outputPath || path.join(__dirname, "../sentryinsight-findings.json");
    const contextPath =
      options.contextPath || path.join(path.dirname(outputPath), "sentryinsight-context.json");
    const now = options.now || new Date();
    const logger = options.logger || console;
    const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
    const retries = options.retries ?? DEFAULT_RETRIES;
    const retryBaseDelayMs = options.retryBaseDelayMs ?? DEFAULT_RETRY_BASE_DELAY_MS;
    const retryMaxDelayMs = options.retryMaxDelayMs ?? DEFAULT_RETRY_MAX_DELAY_MS;

    const persistContext = (
      mode: InsightSyncMode,
      manifest: CurrentInsightFindings | null = null,
    ): InsightSyncContext =>
      writeInsightSyncContext(
        contextPath,
        createInsightSyncContext({
          mode,
          checkedAt: now,
          manifest,
          editionVerified: mode === "current"
            || (mode === "retained" && !!manifest && retainedEditionVerified(contextPath, manifest)),
        }),
      );

    const fetchWithRetry = fetchCurrentManifestOnce(fetchImpl, timeoutMs).pipe(
      retries > 0
        ? Effect.retry(
            createTransientRetrySchedule({
              maxRetries: retries,
              baseDelayMs: retryBaseDelayMs,
              maxDelayMs: retryMaxDelayMs,
            }),
          )
        : (effect) => effect,
    );

    const outcome = yield* Effect.exit(
      Effect.gen(function* () {
        const manifest = yield* fetchWithRetry;
        if (getCurrentInsightCves(manifest, now) === null) {
          return yield* new FeedPolicyError({
            url: CURRENT_FINDINGS_URL,
            message: `SentryInsight report ${manifest.report_date} is not current`,
          });
        }
        return manifest;
      }),
    );

    if (Exit.isSuccess(outcome)) {
      const manifest = outcome.value;
      const existingManifest = readExistingManifest(outputPath);

      if (
        existingManifest
        && (existingManifest.report_date > manifest.report_date
          || (existingManifest.report_date === manifest.report_date
            && existingManifest.generated_at > manifest.generated_at))
      ) {
        logger.warn(
          `Ignoring older SentryInsight findings ${manifest.generated_at}; retaining ${existingManifest.generated_at}`,
        );
        const mode: InsightSyncMode =
          getCurrentInsightCves(existingManifest, now) === null ? "stale" : "retained";
        return {
          changed: false,
          retained: true,
          manifest: existingManifest,
          context: persistContext(mode, existingManifest),
        };
      }

      const content = `${JSON.stringify(manifest, null, 2)}\n`;
      if (fs.existsSync(outputPath) && fs.readFileSync(outputPath, "utf8") === content) {
        logger.log(`Current SentryInsight findings already match ${manifest.report_date}`);
        return {
          changed: false,
          retained: false,
          manifest,
          context: persistContext("current", manifest),
        };
      }

      writeFileAtomicSync(outputPath, content);
      logger.log(`Updated current SentryInsight findings for ${manifest.report_date}`);
      return {
        changed: true,
        retained: false,
        manifest,
        context: persistContext("current", manifest),
      };
    }

    const errorMessage = extractErrorMessage(Cause.squash(outcome.cause));
    const existingManifest = readExistingManifest(outputPath);
    const retained = existingManifest !== null;
    const mode: InsightSyncMode = !existingManifest
      ? "unavailable"
      : getCurrentInsightCves(existingManifest, now) === null
        ? "stale"
        : "retained";
    logger.warn(
      retained
        ? `Could not refresh current SentryInsight findings; retaining last-known-good snapshot: ${errorMessage}`
        : `Could not load current SentryInsight findings; CVE handoffs will use the established fallback: ${errorMessage}`,
    );
    return {
      changed: false,
      retained,
      manifest: existingManifest,
      context: persistContext(mode, existingManifest),
    };
  },
);

export async function syncCurrentInsightFindings(
  options: SyncCurrentInsightFindingsOptions = {},
): Promise<SyncCurrentInsightFindingsResult> {
  return Effect.runPromise(syncCurrentInsightFindingsEffect(options));
}

async function main(): Promise<void> {
  await syncCurrentInsightFindings();
}

if (require.main === module) {
  main().catch((error: unknown) => {
    console.error(`Error syncing SentryInsight findings: ${extractErrorMessage(error)}`);
    process.exit(1);
  });
}
