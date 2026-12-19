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

// src/insight-sync-context.ts
var insight_sync_context_exports = {};
__export(insight_sync_context_exports, {
  InsightSyncContextSchema: () => InsightSyncContextSchema,
  InsightSyncModeSchema: () => InsightSyncModeSchema,
  assertInsightSyncContext: () => assertInsightSyncContext,
  createInsightSyncContext: () => createInsightSyncContext,
  currentInsightEditions: () => currentInsightEditions,
  loadInsightSyncContext: () => loadInsightSyncContext,
  writeInsightSyncContext: () => writeInsightSyncContext
});
module.exports = __toCommonJS(insight_sync_context_exports);
var import_node_fs = __toESM(require("node:fs"));
var import_effect_runtime = require("./effect-runtime");
var import_current_insight_findings = require("./current-insight-findings");
var SCHEMA_VERSION = 2;
var InsightSyncModeSchema = import_effect_runtime.Schema.Literals([
  "current",
  "retained",
  "stale",
  "unavailable"
]);
var UtcTimestampSchema = import_effect_runtime.Schema.String.pipe(
  import_effect_runtime.Schema.check(
    import_effect_runtime.Schema.makeFilter((value) => value.endsWith("Z") && Number.isFinite(Date.parse(value)))
  )
);
var ReportDateSchema = import_effect_runtime.Schema.String.pipe(
  import_effect_runtime.Schema.check(import_effect_runtime.Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/))
);
var SnapshotInsightSyncContextSchema = import_effect_runtime.Schema.Struct({
  schema_version: import_effect_runtime.Schema.Literal(SCHEMA_VERSION),
  mode: import_effect_runtime.Schema.Literals(["current", "retained", "stale"]),
  checked_at: UtcTimestampSchema,
  report_date: ReportDateSchema,
  manifest_generated_at: UtcTimestampSchema,
  edition_verified: import_effect_runtime.Schema.optionalKey(import_effect_runtime.Schema.Literal(true)),
  report_url: import_effect_runtime.Schema.String.pipe(
    import_effect_runtime.Schema.check(import_effect_runtime.Schema.makeFilter((value) => import_current_insight_findings.INSIGHT_REPORT_URLS.includes(value)))
  )
});
var UnavailableInsightSyncContextSchema = import_effect_runtime.Schema.Struct({
  schema_version: import_effect_runtime.Schema.Literal(SCHEMA_VERSION),
  mode: import_effect_runtime.Schema.Literal("unavailable"),
  checked_at: UtcTimestampSchema,
  report_date: import_effect_runtime.Schema.Null,
  manifest_generated_at: import_effect_runtime.Schema.Null,
  report_url: import_effect_runtime.Schema.Null
});
var InsightSyncContextSchema = import_effect_runtime.Schema.Union([
  SnapshotInsightSyncContextSchema,
  UnavailableInsightSyncContextSchema
]);
var EXPECTED_KEYS = [
  "checked_at",
  "manifest_generated_at",
  "mode",
  "report_date",
  "report_url",
  "schema_version"
];
var decodeMode = import_effect_runtime.Schema.decodeUnknownResult(InsightSyncModeSchema);
var decodeUtcTimestamp = import_effect_runtime.Schema.decodeUnknownResult(UtcTimestampSchema);
var decodeReportDate = import_effect_runtime.Schema.decodeUnknownResult(ReportDateSchema);
var decodeContext = import_effect_runtime.Schema.decodeUnknownResult(InsightSyncContextSchema);
function assertInsightSyncContext(value) {
  if (!(0, import_effect_runtime.isPlainObject)(value)) {
    throw new Error("SentryInsight sync context must be a JSON object");
  }
  const expectedKeys = value.edition_verified === true && value.mode !== "unavailable" ? [...EXPECTED_KEYS, "edition_verified"].sort() : EXPECTED_KEYS;
  if (JSON.stringify(Object.keys(value).sort()) !== JSON.stringify(expectedKeys)) {
    throw new Error("SentryInsight sync context has an unexpected shape");
  }
  if (value.schema_version !== SCHEMA_VERSION || import_effect_runtime.Result.isFailure(decodeMode(value.mode))) {
    throw new Error("SentryInsight sync context must use schema version 2 and a known mode");
  }
  if (import_effect_runtime.Result.isFailure(decodeUtcTimestamp(value.checked_at))) {
    throw new Error("SentryInsight sync context checked_at must be a UTC timestamp");
  }
  const hasSnapshot = value.mode !== "unavailable";
  if (hasSnapshot) {
    if (import_effect_runtime.Result.isFailure(decodeUtcTimestamp(value.manifest_generated_at)) || import_effect_runtime.Result.isFailure(decodeReportDate(value.report_date)) || value.edition_verified === true && !(0, import_current_insight_findings.insightEditionUrl)(value.manifest_generated_at)) {
      throw new Error("SentryInsight sync context snapshot provenance is invalid");
    }
    if (!import_effect_runtime.Predicate.isString(value.report_url)) {
      throw new Error("SentryInsight sync context snapshot provenance is invalid");
    }
    if (!import_current_insight_findings.INSIGHT_REPORT_URLS.includes(value.report_url)) {
      throw new Error("SentryInsight sync context snapshot provenance must include the canonical SentryInsight report");
    }
  } else if (value.manifest_generated_at !== null || value.report_date !== null || value.report_url !== null) {
    throw new Error("Unavailable SentryInsight sync context cannot claim snapshot provenance");
  }
  if (import_effect_runtime.Result.isFailure(decodeContext(value))) {
    throw new Error("SentryInsight sync context has an unexpected shape");
  }
  return value;
}
function createInsightSyncContext(options) {
  const { mode, checkedAt, manifest = null } = options;
  return assertInsightSyncContext({
    schema_version: SCHEMA_VERSION,
    mode,
    checked_at: new Date(checkedAt).toISOString(),
    report_date: manifest?.report_date ?? null,
    manifest_generated_at: manifest?.generated_at ?? null,
    report_url: manifest?.report_url ?? null,
    ...options.editionVerified && { edition_verified: true }
  });
}
function loadInsightSyncContext(filePath) {
  return assertInsightSyncContext(JSON.parse(import_node_fs.default.readFileSync(filePath, "utf8")));
}
function writeInsightSyncContext(filePath, context) {
  const validated = assertInsightSyncContext(context);
  (0, import_effect_runtime.writeFileAtomicSync)(filePath, `${JSON.stringify(validated, null, 2)}
`);
  return validated;
}
function currentInsightEditions(context, cves) {
  if (!context || !cves || context.mode === "unavailable" || context.mode === "stale" || !context.edition_verified || !(0, import_current_insight_findings.insightEditionUrl)(context.manifest_generated_at)) return {};
  return Object.fromEntries(Array.from(cves, (cve) => [cve, context.manifest_generated_at]));
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  InsightSyncContextSchema,
  InsightSyncModeSchema,
  assertInsightSyncContext,
  createInsightSyncContext,
  currentInsightEditions,
  loadInsightSyncContext,
  writeInsightSyncContext
});
