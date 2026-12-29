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

// src/current-grc-findings.ts
var current_grc_findings_exports = {};
__export(current_grc_findings_exports, {
  CURRENT_GRC_FINDINGS_URL: () => CURRENT_GRC_FINDINGS_URL,
  CurrentGrcFindingsSchema: () => CurrentGrcFindingsSchema,
  GRC_REPORT_URL: () => GRC_REPORT_URL,
  GRC_REPORT_URLS: () => GRC_REPORT_URLS,
  assertCurrentGrcFindings: () => assertCurrentGrcFindings,
  getCurrentGrcFragments: () => getCurrentGrcFragments,
  loadCurrentGrcFindings: () => loadCurrentGrcFindings,
  readPublishedGrcFindings: () => readPublishedGrcFindings
});
module.exports = __toCommonJS(current_grc_findings_exports);
var import_node_fs = __toESM(require("node:fs"));
var import_effect_runtime = require("./effect-runtime");
var import_public_site = require("./public-site");
var CURRENT_GRC_FINDINGS_SCHEMA_VERSION = 1;
var GRC_REPORT_URL = (0, import_public_site.emittedOrigin)("GRCInsight");
var GRC_REPORT_URLS = Object.freeze((0, import_public_site.acceptedOrigins)("GRCInsight"));
var CURRENT_GRC_FINDINGS_URL = `${GRC_REPORT_URL}current-findings.json`;
var MAX_REPORT_AGE_DAYS = 2;
var MAX_CLOCK_SKEW_MS = 5 * 60 * 1e3;
var CONTROL_ID_PATTERN = /^[a-z0-9_]+$/;
var REPORTING_FRAGMENT_PATTERN = /^reporting-[0-9a-f]{12}$/;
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
var ControlIdSchema = import_effect_runtime.Schema.String.pipe(import_effect_runtime.Schema.check(import_effect_runtime.Schema.isPattern(CONTROL_ID_PATTERN)));
var ControlsSchema = import_effect_runtime.Schema.Array(ControlIdSchema).pipe(
  import_effect_runtime.Schema.check(import_effect_runtime.Schema.makeFilter((controls) => new Set(controls).size === controls.length))
);
var ReportingFragmentSchema = import_effect_runtime.Schema.String.pipe(
  import_effect_runtime.Schema.check(import_effect_runtime.Schema.isPattern(REPORTING_FRAGMENT_PATTERN))
);
var CurrentGrcFindingsSchema = import_effect_runtime.Schema.Struct({
  schema_version: import_effect_runtime.Schema.Literal(CURRENT_GRC_FINDINGS_SCHEMA_VERSION),
  report_date: UtcDateStringSchema,
  generated_at: UtcTimestampStringSchema,
  report_url: import_effect_runtime.Schema.String.pipe(
    import_effect_runtime.Schema.check(import_effect_runtime.Schema.makeFilter((value) => GRC_REPORT_URLS.includes(value)))
  ),
  finding_count: import_effect_runtime.Schema.Int.pipe(import_effect_runtime.Schema.check(import_effect_runtime.Schema.isGreaterThanOrEqualTo(1))),
  cited_article_count: import_effect_runtime.Schema.Int.pipe(import_effect_runtime.Schema.check(import_effect_runtime.Schema.isGreaterThanOrEqualTo(0))),
  controls: ControlsSchema,
  reporting_fragments: import_effect_runtime.Schema.Array(ReportingFragmentSchema)
}).pipe(
  import_effect_runtime.Schema.check(
    import_effect_runtime.Schema.makeFilter(
      (manifest) => new Set(manifest.reporting_fragments).size === manifest.reporting_fragments.length && manifest.reporting_fragments.length === manifest.cited_article_count
    )
  )
);
var EXPECTED_KEYS = [
  "cited_article_count",
  "controls",
  "finding_count",
  "generated_at",
  "report_date",
  "report_url",
  "reporting_fragments",
  "schema_version"
];
var decodeReportDate = import_effect_runtime.Schema.decodeUnknownResult(UtcDateStringSchema);
var decodeGeneratedAt = import_effect_runtime.Schema.decodeUnknownResult(UtcTimestampStringSchema);
var decodeFindingCount = import_effect_runtime.Schema.decodeUnknownResult(
  import_effect_runtime.Schema.Int.pipe(import_effect_runtime.Schema.check(import_effect_runtime.Schema.isGreaterThanOrEqualTo(1)))
);
var decodeCitedArticleCount = import_effect_runtime.Schema.decodeUnknownResult(
  import_effect_runtime.Schema.Int.pipe(import_effect_runtime.Schema.check(import_effect_runtime.Schema.isGreaterThanOrEqualTo(0)))
);
var decodeControls = import_effect_runtime.Schema.decodeUnknownResult(ControlsSchema);
var decodeFindings = import_effect_runtime.Schema.decodeUnknownResult(CurrentGrcFindingsSchema);
function assertCurrentGrcFindings(value) {
  if (!(0, import_effect_runtime.isPlainObject)(value)) {
    throw new Error("Current GRCInsight findings must be a JSON object");
  }
  const actualKeys = Object.keys(value).sort();
  if (JSON.stringify(actualKeys) !== JSON.stringify(EXPECTED_KEYS)) {
    throw new Error("Current GRCInsight findings has an unexpected shape");
  }
  if (value.schema_version !== CURRENT_GRC_FINDINGS_SCHEMA_VERSION) {
    throw new Error("Current GRCInsight findings must satisfy schema version 1");
  }
  if (import_effect_runtime.Result.isFailure(decodeReportDate(value.report_date))) {
    throw new Error("Current GRCInsight findings report_date must be a UTC date");
  }
  if (import_effect_runtime.Result.isFailure(decodeGeneratedAt(value.generated_at))) {
    throw new Error("Current GRCInsight findings generated_at must be a UTC timestamp");
  }
  if (!import_effect_runtime.Predicate.isString(value.report_url) || !GRC_REPORT_URLS.includes(value.report_url)) {
    throw new Error("Current GRCInsight findings report_url must use the canonical report");
  }
  if (import_effect_runtime.Result.isFailure(decodeFindingCount(value.finding_count))) {
    throw new Error("Current GRCInsight findings finding_count must be positive");
  }
  if (import_effect_runtime.Result.isFailure(decodeCitedArticleCount(value.cited_article_count))) {
    throw new Error("Current GRCInsight findings cited_article_count must be non-negative");
  }
  if (import_effect_runtime.Result.isFailure(decodeControls(value.controls))) {
    throw new Error("Current GRCInsight findings controls must be unique lowercase control IDs");
  }
  if (import_effect_runtime.Result.isFailure(decodeFindings(value))) {
    throw new Error("Current GRCInsight findings reporting_fragments must be unique reporting fragments matching the count");
  }
  return value;
}
function readPublishedGrcFindings(value) {
  return assertCurrentGrcFindings((0, import_effect_runtime.keepKeys)(value, EXPECTED_KEYS));
}
function getCurrentGrcFragments(value, generatedAt = /* @__PURE__ */ new Date()) {
  const manifest = assertCurrentGrcFindings(value);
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
  return new Set(manifest.reporting_fragments);
}
function loadCurrentGrcFindings(filePath) {
  return assertCurrentGrcFindings(JSON.parse(import_node_fs.default.readFileSync(filePath, "utf8")));
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  CURRENT_GRC_FINDINGS_URL,
  CurrentGrcFindingsSchema,
  GRC_REPORT_URL,
  GRC_REPORT_URLS,
  assertCurrentGrcFindings,
  getCurrentGrcFragments,
  loadCurrentGrcFindings,
  readPublishedGrcFindings
});
