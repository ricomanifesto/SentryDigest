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

// src/sync-grc-findings.ts
var sync_grc_findings_exports = {};
__export(sync_grc_findings_exports, {
  syncCurrentGrcFindings: () => syncCurrentGrcFindings,
  syncCurrentGrcFindingsEffect: () => syncCurrentGrcFindingsEffect
});
module.exports = __toCommonJS(sync_grc_findings_exports);
var import_node_fs = __toESM(require("node:fs"));
var import_node_path = __toESM(require("node:path"));
var import_effect_runtime = require("./effect-runtime");
var import_current_grc_findings = require("./current-grc-findings");
var import_grc_sync_context = require("./grc-sync-context");
var DEFAULT_TIMEOUT_MS = 1e4;
var DEFAULT_RETRIES = 2;
var DEFAULT_RETRY_BASE_DELAY_MS = 50;
var DEFAULT_RETRY_MAX_DELAY_MS = 500;
var MAX_GRC_MANIFEST_BYTES = 1024 * 1024;
function remainingBudgetMs(deadlineMs, perHopTimeoutMs, monotonicNow) {
  return Math.min(perHopTimeoutMs, Math.max(0, Math.ceil(deadlineMs - monotonicNow())));
}
function compareIsoTimestamps(left, right) {
  const leftMs = Date.parse(left);
  const rightMs = Date.parse(right);
  if (leftMs !== rightMs) {
    return leftMs - rightMs;
  }
  const leftFrac = (left.match(/\.(\d+)Z$/)?.[1] ?? "").padEnd(9, "0").slice(0, 9);
  const rightFrac = (right.match(/\.(\d+)Z$/)?.[1] ?? "").padEnd(9, "0").slice(0, 9);
  return leftFrac.localeCompare(rightFrac);
}
var fetchCurrentGrcManifestOnce = import_effect_runtime.Effect.fn("syncGrcFindings.fetchOnce")(
  function* (fetchImpl, timeoutMs, deadlineMs, monotonicNow) {
    const fetchBudgetMs = remainingBudgetMs(deadlineMs, timeoutMs, monotonicNow);
    if (fetchBudgetMs <= 0) {
      return yield* new import_effect_runtime.FeedTransportError({
        url: import_current_grc_findings.CURRENT_GRC_FINDINGS_URL,
        message: "GRCInsight sync deadline exceeded",
        status: null,
        retryable: false
      });
    }
    const response = yield* import_effect_runtime.Effect.tryPromise({
      try: (fiberSignal) => fetchImpl(import_current_grc_findings.CURRENT_GRC_FINDINGS_URL, {
        headers: {
          accept: "application/json",
          "cache-control": "no-cache"
        },
        redirect: "error",
        signal: (0, import_effect_runtime.linkAbortSignal)(fiberSignal, fetchBudgetMs)
      }),
      catch: (error) => new import_effect_runtime.FeedTransportError({
        url: import_current_grc_findings.CURRENT_GRC_FINDINGS_URL,
        message: (0, import_effect_runtime.extractErrorMessage)(error),
        status: null,
        retryable: true
      })
    }).pipe(
      import_effect_runtime.Effect.timeout(import_effect_runtime.Duration.millis(fetchBudgetMs)),
      import_effect_runtime.Effect.catchTag(
        "TimeoutError",
        () => import_effect_runtime.Effect.fail(
          new import_effect_runtime.FeedTransportError({
            url: import_current_grc_findings.CURRENT_GRC_FINDINGS_URL,
            message: `GRCInsight fetch timed out after ${fetchBudgetMs}ms`,
            status: null,
            retryable: true
          })
        )
      )
    );
    if (!response.ok) {
      const status = typeof response.status === "number" ? response.status : 0;
      const retryable = status >= 500 || status === 429;
      const retryAfterMs = retryable ? (0, import_effect_runtime.parseRetryAfterMs)(response.headers?.get?.("retry-after")) : null;
      return yield* new import_effect_runtime.FeedTransportError({
        url: import_current_grc_findings.CURRENT_GRC_FINDINGS_URL,
        message: `GRCInsight returned HTTP ${response.status}`,
        status: Number.isInteger(status) ? status : null,
        retryable,
        retryAfterMs
      });
    }
    const bodyBudgetMs = remainingBudgetMs(deadlineMs, timeoutMs, monotonicNow);
    if (bodyBudgetMs <= 0) {
      if (response.body) {
        yield* import_effect_runtime.Effect.promise(() => response.body.cancel().catch(() => {
        }));
      }
      return yield* new import_effect_runtime.FeedTransportError({
        url: import_current_grc_findings.CURRENT_GRC_FINDINGS_URL,
        message: "GRCInsight sync deadline exceeded before body read",
        status: null,
        retryable: false
      });
    }
    const payload = yield* import_effect_runtime.Effect.tryPromise({
      try: async (fiberSignal) => {
        if (response.body === void 0 && typeof response.json === "function") {
          const contentLength = response.headers?.get?.("content-length");
          if (contentLength !== null && contentLength !== void 0 && Number(contentLength) > MAX_GRC_MANIFEST_BYTES) {
            throw new Error("GRCInsight response exceeds byte limit");
          }
          return response.json();
        }
        const text = await (0, import_effect_runtime.readBoundedResponseText)(
          response,
          MAX_GRC_MANIFEST_BYTES,
          "GRCInsight",
          fiberSignal
        );
        return JSON.parse(text);
      },
      catch: (error) => (0, import_effect_runtime.classifyBodyReadError)(import_current_grc_findings.CURRENT_GRC_FINDINGS_URL, error)
    }).pipe(
      import_effect_runtime.Effect.timeout(import_effect_runtime.Duration.millis(bodyBudgetMs)),
      import_effect_runtime.Effect.catchTag(
        "TimeoutError",
        () => import_effect_runtime.Effect.fail(
          new import_effect_runtime.FeedTransportError({
            url: import_current_grc_findings.CURRENT_GRC_FINDINGS_URL,
            message: `GRCInsight body read timed out after ${bodyBudgetMs}ms`,
            status: null,
            retryable: true
          })
        )
      )
    );
    return yield* import_effect_runtime.Effect.try({
      try: () => (0, import_current_grc_findings.assertCurrentGrcFindings)(payload),
      catch: (error) => new import_effect_runtime.FeedPolicyError({
        url: import_current_grc_findings.CURRENT_GRC_FINDINGS_URL,
        message: (0, import_effect_runtime.extractErrorMessage)(error)
      })
    });
  }
);
function readExistingGrcManifest(outputPath) {
  if (!import_node_fs.default.existsSync(outputPath)) {
    return null;
  }
  try {
    return (0, import_current_grc_findings.assertCurrentGrcFindings)(JSON.parse(import_node_fs.default.readFileSync(outputPath, "utf8")));
  } catch {
    return null;
  }
}
var syncCurrentGrcFindingsEffect = import_effect_runtime.Effect.fn("syncCurrentGrcFindings")(
  function* (options = {}) {
    const fetchImpl = options.fetchImpl || fetch;
    const outputPath = options.outputPath || import_node_path.default.join(__dirname, "../grcinsight-findings.json");
    const contextPath = options.contextPath || import_node_path.default.join(import_node_path.default.dirname(outputPath), "grcinsight-context.json");
    const now = options.now || /* @__PURE__ */ new Date();
    const logger = options.logger || console;
    const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
    const retries = options.retries ?? DEFAULT_RETRIES;
    const retryBaseDelayMs = options.retryBaseDelayMs ?? DEFAULT_RETRY_BASE_DELAY_MS;
    const retryMaxDelayMs = options.retryMaxDelayMs ?? DEFAULT_RETRY_MAX_DELAY_MS;
    const monotonicNow = options.monotonicNow ?? (() => performance.now());
    const totalTimeoutMs = options.totalTimeoutMs ?? Math.max(timeoutMs, timeoutMs * (retries + 1) + retries * retryMaxDelayMs);
    const deadlineMs = monotonicNow() + totalTimeoutMs;
    const persistContext = (mode2, manifest = null) => (0, import_grc_sync_context.writeGrcSyncContext)(
      contextPath,
      (0, import_grc_sync_context.createGrcSyncContext)({ mode: mode2, checkedAt: now, manifest })
    );
    const fetchWithRetry = fetchCurrentGrcManifestOnce(
      fetchImpl,
      timeoutMs,
      deadlineMs,
      monotonicNow
    ).pipe(
      retries > 0 ? import_effect_runtime.Effect.retry(
        (0, import_effect_runtime.createTransientRetrySchedule)({
          maxRetries: retries,
          baseDelayMs: retryBaseDelayMs,
          maxDelayMs: retryMaxDelayMs,
          maxRetryAfterMs: options.maxRetryAfterMs,
          deadlineMs,
          monotonicNow
        })
      ) : (effect) => effect
    );
    const outcome = yield* import_effect_runtime.Effect.exit(
      import_effect_runtime.Effect.gen(function* () {
        const manifest = yield* fetchWithRetry;
        if ((0, import_current_grc_findings.getCurrentGrcFragments)(manifest, now) === null) {
          return yield* new import_effect_runtime.FeedPolicyError({
            url: import_current_grc_findings.CURRENT_GRC_FINDINGS_URL,
            message: `GRCInsight report ${manifest.report_date} is not current`
          });
        }
        return manifest;
      })
    );
    if (import_effect_runtime.Exit.isSuccess(outcome)) {
      const manifest = outcome.value;
      const existingManifest2 = readExistingGrcManifest(outputPath);
      if (existingManifest2 && (existingManifest2.report_date > manifest.report_date || existingManifest2.report_date === manifest.report_date && compareIsoTimestamps(existingManifest2.generated_at, manifest.generated_at) > 0)) {
        logger.warn(
          `Ignoring older GRCInsight findings ${manifest.generated_at}; retaining ${existingManifest2.generated_at}`
        );
        const mode2 = (0, import_current_grc_findings.getCurrentGrcFragments)(existingManifest2, now) === null ? "stale" : "retained";
        return {
          changed: false,
          retained: true,
          manifest: existingManifest2,
          context: persistContext(mode2, existingManifest2)
        };
      }
      const content = `${JSON.stringify(manifest, null, 2)}
`;
      if (import_node_fs.default.existsSync(outputPath) && import_node_fs.default.readFileSync(outputPath, "utf8") === content) {
        logger.log(`Current GRCInsight findings already match ${manifest.report_date}`);
        return {
          changed: false,
          retained: false,
          manifest,
          context: persistContext("current", manifest)
        };
      }
      (0, import_effect_runtime.writeFileAtomicSync)(outputPath, content);
      logger.log(`Updated current GRCInsight findings for ${manifest.report_date}`);
      return {
        changed: true,
        retained: false,
        manifest,
        context: persistContext("current", manifest)
      };
    }
    const errorMessage = (0, import_effect_runtime.extractErrorMessage)(import_effect_runtime.Cause.squash(outcome.cause));
    const existingManifest = readExistingGrcManifest(outputPath);
    const retained = existingManifest !== null;
    const mode = !existingManifest ? "unavailable" : (0, import_current_grc_findings.getCurrentGrcFragments)(existingManifest, now) === null ? "stale" : "retained";
    logger.warn(
      retained ? `Could not refresh current GRCInsight findings; retaining last-known-good snapshot: ${errorMessage}` : `Could not load current GRCInsight findings; governance handoffs will use keyword matching: ${errorMessage}`
    );
    return {
      changed: false,
      retained,
      manifest: existingManifest,
      context: persistContext(mode, existingManifest)
    };
  }
);
async function syncCurrentGrcFindings(options = {}) {
  return import_effect_runtime.Effect.runPromise(syncCurrentGrcFindingsEffect(options));
}
async function main() {
  await syncCurrentGrcFindings();
}
if (require.main === module) {
  main().catch((error) => {
    console.error(`Error syncing GRCInsight findings: ${(0, import_effect_runtime.extractErrorMessage)(error)}`);
    process.exit(1);
  });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  syncCurrentGrcFindings,
  syncCurrentGrcFindingsEffect
});
