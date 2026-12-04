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

// src/reporting-identity.ts
var reporting_identity_exports = {};
__export(reporting_identity_exports, {
  ReportingArticleUrlSchema: () => ReportingArticleUrlSchema,
  articleFragment: () => articleFragment,
  articleSourceKey: () => articleSourceKey,
  normalizeArticleUrl: () => normalizeArticleUrl
});
module.exports = __toCommonJS(reporting_identity_exports);
var import_node_crypto = __toESM(require("node:crypto"));
var import_effect_runtime = require("./effect-runtime");
var ReportingArticleUrlSchema = import_effect_runtime.Schema.String.pipe(
  import_effect_runtime.Schema.check(
    import_effect_runtime.Schema.makeFilter((value) => {
      let parsed;
      try {
        parsed = new URL(value.trim());
      } catch {
        return "Reporting links must use an absolute http or https URL";
      }
      if (!["http:", "https:"].includes(parsed.protocol) || !parsed.hostname || parsed.username || parsed.password) {
        return "Reporting links must use an absolute http or https URL without credentials";
      }
      return true;
    })
  )
);
var decodeReportingUrl = import_effect_runtime.Schema.decodeUnknownResult(ReportingArticleUrlSchema);
function normalizeArticleUrl(value) {
  const raw = String(value ?? "").trim();
  const decoded = decodeReportingUrl(raw);
  if (import_effect_runtime.Result.isFailure(decoded)) {
    let parsed2;
    try {
      parsed2 = new URL(raw);
    } catch {
      throw new Error("Reporting links must use an absolute http or https URL");
    }
    if (!["http:", "https:"].includes(parsed2.protocol) || !parsed2.hostname || parsed2.username || parsed2.password) {
      throw new Error("Reporting links must use an absolute http or https URL without credentials");
    }
  }
  const parsed = new URL(raw);
  parsed.hash = "";
  return parsed.toString();
}
function articleFragment(value) {
  const normalized = normalizeArticleUrl(value);
  return `reporting-${import_node_crypto.default.createHash("sha256").update(normalized).digest("hex").slice(0, 12)}`;
}
function articleSourceKey(value) {
  const normalized = normalizeArticleUrl(value);
  return `source-${import_node_crypto.default.createHash("sha256").update(normalized).digest("hex").slice(0, 12)}`;
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  ReportingArticleUrlSchema,
  articleFragment,
  articleSourceKey,
  normalizeArticleUrl
});
