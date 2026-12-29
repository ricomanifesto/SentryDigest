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

// src/current-insight-findings.ts
var current_insight_findings_exports = {};
__export(current_insight_findings_exports, {
  CURRENT_FINDINGS_URL: () => CURRENT_FINDINGS_URL,
  CurrentInsightFindingsSchema: () => CurrentInsightFindingsSchema,
  INSIGHT_REPORT_URL: () => INSIGHT_REPORT_URL,
  INSIGHT_REPORT_URLS: () => INSIGHT_REPORT_URLS,
  assertCurrentInsightFindings: () => assertCurrentInsightFindings,
  assertInsightEditions: () => assertInsightEditions,
  getCurrentInsightCves: () => getCurrentInsightCves,
  insightEditionHref: () => insightEditionHref,
  insightEditionUrl: () => insightEditionUrl,
  loadCurrentInsightFindings: () => loadCurrentInsightFindings,
  readPublishedInsightFindings: () => readPublishedInsightFindings
});
module.exports = __toCommonJS(current_insight_findings_exports);
var import_node_fs = __toESM(require("node:fs"));
var import_effect_runtime = require("./effect-runtime");
var import_public_site = require("./public-site");
var CURRENT_FINDINGS_SCHEMA_VERSION = 1;
var INSIGHT_REPORT_URL = (0, import_public_site.emittedOrigin)("SentryInsight");
var INSIGHT_REPORT_URLS = Object.freeze((0, import_public_site.acceptedOrigins)("SentryInsight"));
var CURRENT_FINDINGS_URL = `${INSIGHT_REPORT_URL}current-findings.json`;
var MAX_REPORT_AGE_DAYS = 2;
var MAX_CLOCK_SKEW_MS = 5 * 60 * 1e3;
var CVE_PATTERN = /^CVE-\d{4}-\d{4,}$/;
var UtcDateStringSchema = import_effect_runtime.Schema.String.pipe(
  import_effect_runtime.Schema.check(
    import_effect_runtime.Schema.makeFilter((value) => {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
        return false;
      }
      const parsed = /* @__PURE__ */ new Date(`${value}T00:00:00Z`);
      return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
    })
  )
);
var UtcTimestampStringSchema = import_effect_runtime.Schema.String.pipe(
  import_effect_runtime.Schema.check(
    import_effect_runtime.Schema.makeFilter((value) => value.endsWith("Z") && !Number.isNaN(Date.parse(value)))
  )
);
var CveIdSchema = import_effect_runtime.Schema.String.pipe(import_effect_runtime.Schema.check(import_effect_runtime.Schema.isPattern(CVE_PATTERN)));
var CurrentInsightFindingsSchema = import_effect_runtime.Schema.Struct({
  schema_version: import_effect_runtime.Schema.Literal(CURRENT_FINDINGS_SCHEMA_VERSION),
  report_date: UtcDateStringSchema,
  generated_at: UtcTimestampStringSchema,
  report_url: import_effect_runtime.Schema.String.pipe(
    import_effect_runtime.Schema.check(import_effect_runtime.Schema.makeFilter((value) => INSIGHT_REPORT_URLS.includes(value)))
  ),
  finding_count: import_effect_runtime.Schema.Int.pipe(import_effect_runtime.Schema.check(import_effect_runtime.Schema.isGreaterThanOrEqualTo(1))),
  complete_cve_count: import_effect_runtime.Schema.Int.pipe(import_effect_runtime.Schema.check(import_effect_runtime.Schema.isGreaterThanOrEqualTo(0))),
  cve_ids: import_effect_runtime.Schema.Array(CveIdSchema)
}).pipe(
  import_effect_runtime.Schema.check(
    import_effect_runtime.Schema.makeFilter(
      (manifest) => new Set(manifest.cve_ids).size === manifest.cve_ids.length && manifest.cve_ids.length === manifest.complete_cve_count
    )
  )
);
var EXPECTED_KEYS = [
  "complete_cve_count",
  "cve_ids",
  "finding_count",
  "generated_at",
  "report_date",
  "report_url",
  "schema_version"
];
var decodeReportDate = import_effect_runtime.Schema.decodeUnknownResult(UtcDateStringSchema);
var decodeGeneratedAt = import_effect_runtime.Schema.decodeUnknownResult(UtcTimestampStringSchema);
var decodeFindingCount = import_effect_runtime.Schema.decodeUnknownResult(
  import_effect_runtime.Schema.Int.pipe(import_effect_runtime.Schema.check(import_effect_runtime.Schema.isGreaterThanOrEqualTo(1)))
);
var decodeCompleteCveCount = import_effect_runtime.Schema.decodeUnknownResult(
  import_effect_runtime.Schema.Int.pipe(import_effect_runtime.Schema.check(import_effect_runtime.Schema.isGreaterThanOrEqualTo(0)))
);
var decodeFindings = import_effect_runtime.Schema.decodeUnknownResult(CurrentInsightFindingsSchema);
function assertCurrentInsightFindings(value) {
  if (!(0, import_effect_runtime.isPlainObject)(value)) {
    throw new Error("Current SentryInsight findings must be a JSON object");
  }
  const actualKeys = Object.keys(value).sort();
  if (JSON.stringify(actualKeys) !== JSON.stringify(EXPECTED_KEYS)) {
    throw new Error("Current SentryInsight findings has an unexpected shape");
  }
  if (value.schema_version !== CURRENT_FINDINGS_SCHEMA_VERSION) {
    throw new Error("Current SentryInsight findings must satisfy schema version 1");
  }
  if (import_effect_runtime.Result.isFailure(decodeReportDate(value.report_date))) {
    throw new Error("Current SentryInsight findings report_date must be a UTC date");
  }
  if (import_effect_runtime.Result.isFailure(decodeGeneratedAt(value.generated_at))) {
    throw new Error("Current SentryInsight findings generated_at must be a UTC timestamp");
  }
  if (!import_effect_runtime.Predicate.isString(value.report_url) || !INSIGHT_REPORT_URLS.includes(value.report_url)) {
    throw new Error("Current SentryInsight findings report_url must use the canonical report");
  }
  if (import_effect_runtime.Result.isFailure(decodeFindingCount(value.finding_count))) {
    throw new Error("Current SentryInsight findings finding_count must be positive");
  }
  if (import_effect_runtime.Result.isFailure(decodeCompleteCveCount(value.complete_cve_count))) {
    throw new Error("Current SentryInsight findings complete_cve_count must be non-negative");
  }
  if (import_effect_runtime.Result.isFailure(decodeFindings(value))) {
    throw new Error("Current SentryInsight findings cve_ids must be unique complete CVE IDs matching the count");
  }
  return value;
}
function readPublishedInsightFindings(value) {
  return assertCurrentInsightFindings((0, import_effect_runtime.keepKeys)(value, EXPECTED_KEYS));
}
function getCurrentInsightCves(value, generatedAt = /* @__PURE__ */ new Date()) {
  const manifest = assertCurrentInsightFindings(value);
  const generatedDate = new Date(generatedAt);
  if (Number.isNaN(generatedDate.getTime())) {
    throw new Error("Digest generatedAt must be a valid timestamp");
  }
  if (Date.parse(manifest.generated_at) > generatedDate.getTime() + MAX_CLOCK_SKEW_MS) {
    return null;
  }
  const reportDay = Date.parse(`${manifest.report_date}T00:00:00Z`);
  const digestDay = Date.UTC(
    generatedDate.getUTCFullYear(),
    generatedDate.getUTCMonth(),
    generatedDate.getUTCDate()
  );
  const ageDays = Math.floor((digestDay - reportDay) / (24 * 60 * 60 * 1e3));
  if (ageDays < 0 || ageDays > MAX_REPORT_AGE_DAYS) {
    return null;
  }
  return new Set(manifest.cve_ids);
}
function loadCurrentInsightFindings(filePath) {
  return assertCurrentInsightFindings(JSON.parse(import_node_fs.default.readFileSync(filePath, "utf8")));
}
function insightEditionUrl(generatedAt) {
  if (typeof generatedAt !== "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(generatedAt) || !Number.isFinite(Date.parse(generatedAt)) || new Date(generatedAt).toISOString() !== generatedAt.replace("Z", ".000Z")) {
    return void 0;
  }
  return `${INSIGHT_REPORT_URL}reports/${generatedAt.replaceAll(":", "")}.html`;
}
function assertInsightEditions(value, issueGeneratedAt) {
  const published = Date.parse(issueGeneratedAt);
  if (!Number.isFinite(published) || !(0, import_effect_runtime.isPlainObject)(value) || Object.entries(value).some(
    ([cve, stamp]) => !CVE_PATTERN.test(cve) || typeof stamp !== "string" || !insightEditionUrl(stamp) || Date.parse(stamp) > published + MAX_CLOCK_SKEW_MS
  )) {
    throw new Error("Invalid SentryInsight edition mapping");
  }
  return value;
}
function insightEditionHref(destination, editions) {
  if (!editions || !destination?.startsWith(`${INSIGHT_REPORT_URL}#`)) return destination;
  const anchor = destination.slice(INSIGHT_REPORT_URL.length + 1);
  const edition = insightEditionUrl(editions[anchor.toUpperCase()]);
  return edition ? `${edition}#${anchor}` : INSIGHT_REPORT_URL;
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  CURRENT_FINDINGS_URL,
  CurrentInsightFindingsSchema,
  INSIGHT_REPORT_URL,
  INSIGHT_REPORT_URLS,
  assertCurrentInsightFindings,
  assertInsightEditions,
  getCurrentInsightCves,
  insightEditionHref,
  insightEditionUrl,
  loadCurrentInsightFindings,
  readPublishedInsightFindings
});
