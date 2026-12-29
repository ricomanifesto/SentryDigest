import fs from "node:fs";
import path from "node:path";
import {
  Cause,
  Duration,
  Effect,
  Exit,
  FeedPolicyError,
  FeedTransportError,
  classifyBodyReadError,
  createTransientRetrySchedule,
  extractErrorMessage,
  linkAbortSignal,
  parseRetryAfterMs,
  readBoundedResponseText,
  writeFileAtomicSync,
} from "./effect-runtime";
import {
  assertCurrentGrcFindings,
  CURRENT_GRC_FINDINGS_URL,
  getCurrentGrcFragments,
  readPublishedGrcFindings,
  type CurrentGrcFindings,
} from "./current-grc-findings";
import {
  createGrcSyncContext,
  writeGrcSyncContext,
  type GrcSyncContext,
  type GrcSyncMode,
} from "./grc-sync-context";

export interface SyncGrcFetchResponse {
  readonly ok: boolean;
  readonly status?: number;
  readonly body?: ReadableStream<Uint8Array> | null;
  readonly headers?: { get(name: string): string | null | undefined } | null;
  json?(): Promise<unknown>;
}

export type SyncGrcFetchImpl = (
  input: string,
  init?: {
    readonly headers?: Record<string, string>;
    readonly signal?: AbortSignal;
    readonly redirect?: "error";
  },
) => Promise<SyncGrcFetchResponse>;

export interface SyncCurrentGrcFindingsOptions {
  readonly fetchImpl?: SyncGrcFetchImpl;
  readonly outputPath?: string;
  readonly contextPath?: string;
  readonly now?: Date | string | number;
  readonly logger?: {
    log: (...args: unknown[]) => void;
    warn: (...args: unknown[]) => void;
  };
  readonly timeoutMs?: number;
  readonly totalTimeoutMs?: number;
  readonly monotonicNow?: () => number;
  readonly retries?: number;
  readonly retryBaseDelayMs?: number;
  readonly retryMaxDelayMs?: number;
  readonly maxRetryAfterMs?: number;
}

export interface SyncCurrentGrcFindingsResult {
  readonly changed: boolean;
  readonly retained: boolean;
  readonly manifest: CurrentGrcFindings | null;
  readonly context: GrcSyncContext;
}

const DEFAULT_TIMEOUT_MS = 10_000;
const DEFAULT_RETRIES = 2;
const DEFAULT_RETRY_BASE_DELAY_MS = 50;
const DEFAULT_RETRY_MAX_DELAY_MS = 500;
const MAX_GRC_MANIFEST_BYTES = 1024 * 1024;

function remainingBudgetMs(
  deadlineMs: number,
  perHopTimeoutMs: number,
  monotonicNow: () => number,
): number {
  return Math.min(perHopTimeoutMs, Math.max(0, Math.ceil(deadlineMs - monotonicNow())));
}

function compareIsoTimestamps(left: string, right: string): number {
  const leftMs = Date.parse(left);
  const rightMs = Date.parse(right);
  if (leftMs !== rightMs) {
    return leftMs - rightMs;
  }
  const leftFrac = (left.match(/\.(\d+)Z$/)?.[1] ?? "").padEnd(9, "0").slice(0, 9);
  const rightFrac = (right.match(/\.(\d+)Z$/)?.[1] ?? "").padEnd(9, "0").slice(0, 9);
  return leftFrac.localeCompare(rightFrac);
}

const fetchCurrentGrcManifestOnce = Effect.fn("syncGrcFindings.fetchOnce")(
  function* (
    fetchImpl: SyncGrcFetchImpl,
    timeoutMs: number,
    deadlineMs: number,
    monotonicNow: () => number,
  ): Effect.fn.Return<CurrentGrcFindings, FeedPolicyError | FeedTransportError> {
    const fetchBudgetMs = remainingBudgetMs(deadlineMs, timeoutMs, monotonicNow);
    if (fetchBudgetMs <= 0) {
      return yield* new FeedTransportError({
        url: CURRENT_GRC_FINDINGS_URL,
        message: "GRCInsight sync deadline exceeded",
        status: null,
        retryable: false,
      });
    }

    const response = yield* Effect.tryPromise({
      try: (fiberSignal) =>
        fetchImpl(CURRENT_GRC_FINDINGS_URL, {
          headers: {
            accept: "application/json",
            "cache-control": "no-cache",
          },
          redirect: "error",
          signal: linkAbortSignal(fiberSignal, fetchBudgetMs),
        }),
      catch: (error) =>
        new FeedTransportError({
          url: CURRENT_GRC_FINDINGS_URL,
          message: extractErrorMessage(error),
          status: null,
          retryable: true,
        }),
    }).pipe(
      Effect.timeout(Duration.millis(fetchBudgetMs)),
      Effect.catchTag("TimeoutError", () =>
        Effect.fail(
          new FeedTransportError({
            url: CURRENT_GRC_FINDINGS_URL,
            message: `GRCInsight fetch timed out after ${fetchBudgetMs}ms`,
            status: null,
            retryable: true,
          }),
        ),
      ),
    );

    if (!response.ok) {
      const status = typeof response.status === "number" ? response.status : 0;
      const retryable = status >= 500 || status === 429;
      const retryAfterMs = retryable ? parseRetryAfterMs(response.headers?.get?.("retry-after")) : null;
      return yield* new FeedTransportError({
        url: CURRENT_GRC_FINDINGS_URL,
        message: `GRCInsight returned HTTP ${response.status}`,
        status: Number.isInteger(status) ? status : null,
        retryable,
        retryAfterMs,
      });
    }

    const bodyBudgetMs = remainingBudgetMs(deadlineMs, timeoutMs, monotonicNow);
    if (bodyBudgetMs <= 0) {
      if (response.body) {
        yield* Effect.promise(() => response.body!.cancel().catch(() => {}));
      }
      return yield* new FeedTransportError({
        url: CURRENT_GRC_FINDINGS_URL,
        message: "GRCInsight sync deadline exceeded before body read",
        status: null,
        retryable: false,
      });
    }

    const payload = yield* Effect.tryPromise({
      try: async (fiberSignal) => {
        if (response.body === undefined && typeof response.json === "function") {
          const contentLength = response.headers?.get?.("content-length");
          if (contentLength !== null && contentLength !== undefined && Number(contentLength) > MAX_GRC_MANIFEST_BYTES) {
            throw new Error("GRCInsight response exceeds byte limit");
          }
          return response.json();
        }
        const text = await readBoundedResponseText(
          response,
          MAX_GRC_MANIFEST_BYTES,
          "GRCInsight",
          fiberSignal,
        );
        return JSON.parse(text) as unknown;
      },
      catch: (error) => classifyBodyReadError(CURRENT_GRC_FINDINGS_URL, error),
    }).pipe(
      Effect.timeout(Duration.millis(bodyBudgetMs)),
      Effect.catchTag("TimeoutError", () =>
        Effect.fail(
          new FeedTransportError({
            url: CURRENT_GRC_FINDINGS_URL,
            message: `GRCInsight body read timed out after ${bodyBudgetMs}ms`,
            status: null,
            retryable: true,
          }),
        ),
      ),
    );

    return yield* Effect.try({
      try: () => readPublishedGrcFindings(payload),
      catch: (error) =>
        new FeedPolicyError({
          url: CURRENT_GRC_FINDINGS_URL,
          message: extractErrorMessage(error),
        }),
    });
  },
);

function readExistingGrcManifest(outputPath: string): CurrentGrcFindings | null {
  if (!fs.existsSync(outputPath)) {
    return null;
  }
  try {
    return assertCurrentGrcFindings(JSON.parse(fs.readFileSync(outputPath, "utf8")));
  } catch {
    return null;
  }
}

export const syncCurrentGrcFindingsEffect = Effect.fn("syncCurrentGrcFindings")(
  function* (options: SyncCurrentGrcFindingsOptions = {}) {
    const fetchImpl: SyncGrcFetchImpl = options.fetchImpl || (fetch as unknown as SyncGrcFetchImpl);
    const outputPath = options.outputPath || path.join(__dirname, "../grcinsight-findings.json");
    const contextPath =
      options.contextPath || path.join(path.dirname(outputPath), "grcinsight-context.json");
    const now = options.now || new Date();
    const logger = options.logger || console;
    const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
    const retries = options.retries ?? DEFAULT_RETRIES;
    const retryBaseDelayMs = options.retryBaseDelayMs ?? DEFAULT_RETRY_BASE_DELAY_MS;
    const retryMaxDelayMs = options.retryMaxDelayMs ?? DEFAULT_RETRY_MAX_DELAY_MS;
    const monotonicNow = options.monotonicNow ?? (() => performance.now());
    const totalTimeoutMs =
      options.totalTimeoutMs ?? Math.max(timeoutMs, timeoutMs * (retries + 1) + retries * retryMaxDelayMs);
    const deadlineMs = monotonicNow() + totalTimeoutMs;

    const persistContext = (
      mode: GrcSyncMode,
      manifest: CurrentGrcFindings | null = null,
    ): GrcSyncContext =>
      writeGrcSyncContext(
        contextPath,
        createGrcSyncContext({ mode, checkedAt: now, manifest }),
      );

    const fetchWithRetry = fetchCurrentGrcManifestOnce(
      fetchImpl,
      timeoutMs,
      deadlineMs,
      monotonicNow,
    ).pipe(
      retries > 0
        ? Effect.retry(
            createTransientRetrySchedule({
              maxRetries: retries,
              baseDelayMs: retryBaseDelayMs,
              maxDelayMs: retryMaxDelayMs,
              maxRetryAfterMs: options.maxRetryAfterMs,
              deadlineMs,
              monotonicNow,
            }),
          )
        : (effect) => effect,
    );

    const outcome = yield* Effect.exit(
      Effect.gen(function* () {
        const manifest = yield* fetchWithRetry;
        if (getCurrentGrcFragments(manifest, now) === null) {
          return yield* new FeedPolicyError({
            url: CURRENT_GRC_FINDINGS_URL,
            message: `GRCInsight report ${manifest.report_date} is not current`,
          });
        }
        return manifest;
      }),
    );

    if (Exit.isSuccess(outcome)) {
      const manifest = outcome.value;
      const existingManifest = readExistingGrcManifest(outputPath);

      if (
        existingManifest
        && (existingManifest.report_date > manifest.report_date
          || (existingManifest.report_date === manifest.report_date
            && compareIsoTimestamps(existingManifest.generated_at, manifest.generated_at) > 0))
      ) {
        logger.warn(
          `Ignoring older GRCInsight findings ${manifest.generated_at}; retaining ${existingManifest.generated_at}`,
        );
        const mode: GrcSyncMode =
          getCurrentGrcFragments(existingManifest, now) === null ? "stale" : "retained";
        return {
          changed: false,
          retained: true,
          manifest: existingManifest,
          context: persistContext(mode, existingManifest),
        };
      }

      const content = `${JSON.stringify(manifest, null, 2)}\n`;
      if (fs.existsSync(outputPath) && fs.readFileSync(outputPath, "utf8") === content) {
        logger.log(`Current GRCInsight findings already match ${manifest.report_date}`);
        return {
          changed: false,
          retained: false,
          manifest,
          context: persistContext("current", manifest),
        };
      }

      writeFileAtomicSync(outputPath, content);
      logger.log(`Updated current GRCInsight findings for ${manifest.report_date}`);
      return {
        changed: true,
        retained: false,
        manifest,
        context: persistContext("current", manifest),
      };
    }

    const errorMessage = extractErrorMessage(Cause.squash(outcome.cause));
    const existingManifest = readExistingGrcManifest(outputPath);
    const retained = existingManifest !== null;
    const mode: GrcSyncMode = !existingManifest
      ? "unavailable"
      : getCurrentGrcFragments(existingManifest, now) === null
        ? "stale"
        : "retained";
    logger.warn(
      retained
        ? `Could not refresh current GRCInsight findings; retaining last-known-good snapshot: ${errorMessage}`
        : `Could not load current GRCInsight findings; governance handoffs will use keyword matching: ${errorMessage}`,
    );
    return {
      changed: false,
      retained,
      manifest: existingManifest,
      context: persistContext(mode, existingManifest),
    };
  },
);

export async function syncCurrentGrcFindings(
  options: SyncCurrentGrcFindingsOptions = {},
): Promise<SyncCurrentGrcFindingsResult> {
  return Effect.runPromise(syncCurrentGrcFindingsEffect(options));
}

async function main(): Promise<void> {
  await syncCurrentGrcFindings();
}

if (require.main === module) {
  main().catch((error: unknown) => {
    console.error(`Error syncing GRCInsight findings: ${extractErrorMessage(error)}`);
    process.exit(1);
  });
}
