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

// src/sync-insight-findings.ts
var sync_insight_findings_exports = {};
__export(sync_insight_findings_exports, {
  syncCurrentInsightFindings: () => syncCurrentInsightFindings,
  syncCurrentInsightFindingsEffect: () => syncCurrentInsightFindingsEffect
});
module.exports = __toCommonJS(sync_insight_findings_exports);
var cheerio = __toESM(require("cheerio"));
var import_node_fs = __toESM(require("node:fs"));
var import_node_path = __toESM(require("node:path"));
var import_effect_runtime = require("./effect-runtime");
var import_current_insight_findings = require("./current-insight-findings");
var import_insight_sync_context = require("./insight-sync-context");
var DEFAULT_TIMEOUT_MS = 1e4;
var DEFAULT_RETRIES = 2;
var DEFAULT_RETRY_BASE_DELAY_MS = 50;
var DEFAULT_RETRY_MAX_DELAY_MS = 500;
function remainingBudgetMs(deadlineMs, perHopTimeoutMs, monotonicNow) {
  return Math.min(perHopTimeoutMs, Math.max(0, Math.ceil(deadlineMs - monotonicNow())));
}
var fetchInsightText = import_effect_runtime.Effect.fn("syncInsightFindings.fetch")(
  function* (url, accept, limit, fetchImpl, timeoutMs, deadlineMs, monotonicNow) {
    const fetchBudgetMs = remainingBudgetMs(deadlineMs, timeoutMs, monotonicNow);
    if (fetchBudgetMs <= 0) {
      return yield* new import_effect_runtime.FeedTransportError({
        url,
        message: "SentryInsight sync deadline exceeded",
        status: null,
        retryable: false
      });
    }
    const response = yield* import_effect_runtime.Effect.tryPromise({
      try: (fiberSignal) => fetchImpl(url, {
        headers: {
          accept,
          "cache-control": "no-cache"
        },
        redirect: "error",
        signal: (0, import_effect_runtime.linkAbortSignal)(fiberSignal, fetchBudgetMs)
      }),
      catch: (error) => new import_effect_runtime.FeedTransportError({
        url,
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
            url,
            message: `SentryInsight fetch timed out after ${fetchBudgetMs}ms`,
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
        url,
        message: `SentryInsight returned HTTP ${response.status}`,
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
        url,
        message: "SentryInsight sync deadline exceeded before body read",
        status: null,
        retryable: false
      });
    }
    return yield* import_effect_runtime.Effect.tryPromise({
      try: (fiberSignal) => (0, import_effect_runtime.readBoundedResponseText)(
        response,
        limit,
        "SentryInsight",
        fiberSignal
      ),
      catch: (error) => (0, import_effect_runtime.classifyBodyReadError)(url, error)
    }).pipe(
      import_effect_runtime.Effect.timeout(import_effect_runtime.Duration.millis(bodyBudgetMs)),
      import_effect_runtime.Effect.catchTag(
        "TimeoutError",
        () => import_effect_runtime.Effect.fail(
          new import_effect_runtime.FeedTransportError({
            url,
            message: `SentryInsight body read timed out after ${bodyBudgetMs}ms`,
            status: null,
            retryable: true
          })
        )
      )
    );
  }
);
function verifyEdition(html, manifest) {
  const $ = cheerio.load(html);
  const script = $('[id="report-metadata"]');
  if (script.length !== 1 || !script.is('script[type="application/json"]')) {
    throw new Error("SentryInsight edition must have unique report metadata");
  }
  const metadata = JSON.parse(script.text());
  if (metadata.generated_at !== manifest.generated_at || metadata.report_date !== manifest.report_date || metadata.finding_count !== manifest.finding_count || metadata.complete_cve_count !== manifest.complete_cve_count || manifest.cve_ids.some((cve) => {
    const target = $(`[id="${cve.toLowerCase()}"]`);
    return target.length !== 1 || !target.is("span.cve-handoff-target");
  })) {
    throw new Error("SentryInsight edition does not match the current findings");
  }
}
var fetchCurrentManifestOnce = import_effect_runtime.Effect.fn("syncInsightFindings.fetchOnce")(
  function* (fetchImpl, timeoutMs, deadlineMs, monotonicNow) {
    const manifestText = yield* fetchInsightText(
      import_current_insight_findings.CURRENT_FINDINGS_URL,
      "application/json",
      1024 * 1024,
      fetchImpl,
      timeoutMs,
      deadlineMs,
      monotonicNow
    );
    const manifest = yield* import_effect_runtime.Effect.try({
      try: () => (0, import_current_insight_findings.readPublishedInsightFindings)(JSON.parse(manifestText)),
      catch: (error) => new import_effect_runtime.FeedPolicyError({
        url: import_current_insight_findings.CURRENT_FINDINGS_URL,
        message: (0, import_effect_runtime.extractErrorMessage)(error)
      })
    });
    const url = (0, import_current_insight_findings.insightEditionUrl)(manifest.generated_at);
    if (!url) {
      return yield* new import_effect_runtime.FeedPolicyError({ url: import_current_insight_findings.CURRENT_FINDINGS_URL, message: "Invalid Insight edition timestamp" });
    }
    const editionHtml = yield* fetchInsightText(
      url,
      "text/html",
      8 * 1024 * 1024,
      fetchImpl,
      timeoutMs,
      deadlineMs,
      monotonicNow
    );
    yield* import_effect_runtime.Effect.try({
      try: () => verifyEdition(editionHtml, manifest),
      catch: (error) => new import_effect_runtime.FeedPolicyError({ url, message: (0, import_effect_runtime.extractErrorMessage)(error) })
    });
    return manifest;
  }
);
function readExistingManifest(outputPath) {
  if (!import_node_fs.default.existsSync(outputPath)) {
    return null;
  }
  try {
    return (0, import_current_insight_findings.assertCurrentInsightFindings)(JSON.parse(import_node_fs.default.readFileSync(outputPath, "utf8")));
  } catch {
    return null;
  }
}
function retainedEditionVerified(contextPath, manifest) {
  try {
    const prior = (0, import_insight_sync_context.loadInsightSyncContext)(contextPath);
    return prior.mode !== "unavailable" && prior.edition_verified === true && prior.manifest_generated_at === manifest.generated_at && prior.report_date === manifest.report_date && prior.report_url === manifest.report_url;
  } catch {
    return false;
  }
}
var syncCurrentInsightFindingsEffect = import_effect_runtime.Effect.fn("syncCurrentInsightFindings")(
  function* (options = {}) {
    const fetchImpl = options.fetchImpl || fetch;
    const outputPath = options.outputPath || import_node_path.default.join(__dirname, "../sentryinsight-findings.json");
    const contextPath = options.contextPath || import_node_path.default.join(import_node_path.default.dirname(outputPath), "sentryinsight-context.json");
    const now = options.now || /* @__PURE__ */ new Date();
    const logger = options.logger || console;
    const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
    const retries = options.retries ?? DEFAULT_RETRIES;
    const retryBaseDelayMs = options.retryBaseDelayMs ?? DEFAULT_RETRY_BASE_DELAY_MS;
    const retryMaxDelayMs = options.retryMaxDelayMs ?? DEFAULT_RETRY_MAX_DELAY_MS;
    const monotonicNow = options.monotonicNow ?? (() => performance.now());
    const totalTimeoutMs = options.totalTimeoutMs ?? Math.max(timeoutMs * 2, timeoutMs * 2 * (retries + 1) + retries * retryMaxDelayMs);
    const deadlineMs = monotonicNow() + totalTimeoutMs;
    const persistContext = (mode2, manifest = null) => (0, import_insight_sync_context.writeInsightSyncContext)(
      contextPath,
      (0, import_insight_sync_context.createInsightSyncContext)({
        mode: mode2,
        checkedAt: now,
        manifest,
        editionVerified: mode2 === "current" || mode2 === "retained" && !!manifest && retainedEditionVerified(contextPath, manifest)
      })
    );
    const fetchWithRetry = fetchCurrentManifestOnce(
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
        if ((0, import_current_insight_findings.getCurrentInsightCves)(manifest, now) === null) {
          return yield* new import_effect_runtime.FeedPolicyError({
            url: import_current_insight_findings.CURRENT_FINDINGS_URL,
            message: `SentryInsight report ${manifest.report_date} is not current`
          });
        }
        return manifest;
      })
    );
    if (import_effect_runtime.Exit.isSuccess(outcome)) {
      const manifest = outcome.value;
      const existingManifest2 = readExistingManifest(outputPath);
      if (existingManifest2 && (existingManifest2.report_date > manifest.report_date || existingManifest2.report_date === manifest.report_date && existingManifest2.generated_at > manifest.generated_at)) {
        logger.warn(
          `Ignoring older SentryInsight findings ${manifest.generated_at}; retaining ${existingManifest2.generated_at}`
        );
        const mode2 = (0, import_current_insight_findings.getCurrentInsightCves)(existingManifest2, now) === null ? "stale" : "retained";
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
        logger.log(`Current SentryInsight findings already match ${manifest.report_date}`);
        return {
          changed: false,
          retained: false,
          manifest,
          context: persistContext("current", manifest)
        };
      }
      (0, import_effect_runtime.writeFileAtomicSync)(outputPath, content);
      logger.log(`Updated current SentryInsight findings for ${manifest.report_date}`);
      return {
        changed: true,
        retained: false,
        manifest,
        context: persistContext("current", manifest)
      };
    }
    const errorMessage = (0, import_effect_runtime.extractErrorMessage)(import_effect_runtime.Cause.squash(outcome.cause));
    const existingManifest = readExistingManifest(outputPath);
    const retained = existingManifest !== null;
    const mode = !existingManifest ? "unavailable" : (0, import_current_insight_findings.getCurrentInsightCves)(existingManifest, now) === null ? "stale" : "retained";
    logger.warn(
      retained ? `Could not refresh current SentryInsight findings; retaining last-known-good snapshot: ${errorMessage}` : `Could not load current SentryInsight findings; CVE handoffs will use the established fallback: ${errorMessage}`
    );
    return {
      changed: false,
      retained,
      manifest: existingManifest,
      context: persistContext(mode, existingManifest)
    };
  }
);
async function syncCurrentInsightFindings(options = {}) {
  return import_effect_runtime.Effect.runPromise(syncCurrentInsightFindingsEffect(options));
}
async function main() {
  await syncCurrentInsightFindings();
}
if (require.main === module) {
  main().catch((error) => {
    console.error(`Error syncing SentryInsight findings: ${(0, import_effect_runtime.extractErrorMessage)(error)}`);
    process.exit(1);
  });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  syncCurrentInsightFindings,
  syncCurrentInsightFindingsEffect
});
