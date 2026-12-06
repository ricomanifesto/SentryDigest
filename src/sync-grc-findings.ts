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
  assertCurrentGrcFindings,
  CURRENT_GRC_FINDINGS_URL,
  getCurrentGrcFragments,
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
  json(): Promise<unknown>;
}

export type SyncGrcFetchImpl = (
  input: string,
  init?: {
    readonly headers?: Record<string, string>;
    readonly signal?: AbortSignal;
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
  readonly retries?: number;
  readonly retryBaseDelayMs?: number;
  readonly retryMaxDelayMs?: number;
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
  ): Effect.fn.Return<CurrentGrcFindings, FeedPolicyError | FeedTransportError> {
    const response = yield* Effect.tryPromise({
      try: () =>
        fetchImpl(CURRENT_GRC_FINDINGS_URL, {
          headers: {
            accept: "application/json",
            "cache-control": "no-cache",
          },
          signal: AbortSignal.timeout(timeoutMs),
        }),
      catch: (error) =>
        new FeedTransportError({
          url: CURRENT_GRC_FINDINGS_URL,
          message: extractErrorMessage(error),
          status: null,
          retryable: true,
        }),
    }).pipe(
      Effect.timeout(Duration.millis(timeoutMs)),
      Effect.catchTag("TimeoutError", () =>
        Effect.fail(
          new FeedTransportError({
            url: CURRENT_GRC_FINDINGS_URL,
            message: `GRCInsight fetch timed out after ${timeoutMs}ms`,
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
        url: CURRENT_GRC_FINDINGS_URL,
        message: `GRCInsight returned HTTP ${response.status}`,
        status: Number.isInteger(status) ? status : null,
        retryable,
      });
    }

    const payload = yield* Effect.tryPromise({
      try: () => response.json(),
      catch: (error) =>
        new FeedPolicyError({
          url: CURRENT_GRC_FINDINGS_URL,
          message: extractErrorMessage(error),
        }),
    });

    return yield* Effect.try({
      try: () => assertCurrentGrcFindings(payload),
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

    const persistContext = (
      mode: GrcSyncMode,
      manifest: CurrentGrcFindings | null = null,
    ): GrcSyncContext =>
      writeGrcSyncContext(
        contextPath,
        createGrcSyncContext({ mode, checkedAt: now, manifest }),
      );

    const fetchWithRetry = fetchCurrentGrcManifestOnce(fetchImpl, timeoutMs).pipe(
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
