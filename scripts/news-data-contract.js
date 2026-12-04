"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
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
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/news-data-contract.ts
var news_data_contract_exports = {};
__export(news_data_contract_exports, {
  NewsArticleSchema: () => NewsArticleSchema,
  NewsDataSchema: () => NewsDataSchema,
  ValidDateValueSchema: () => ValidDateValueSchema,
  assertNewsDataContract: () => assertNewsDataContract,
  collectNewsDataFailures: () => collectNewsDataFailures,
  isValidDate: () => isValidDate
});
module.exports = __toCommonJS(news_data_contract_exports);
var import_effect_runtime = require("./effect-runtime");
var import_source_config_contract = require("./source-config-contract");
var import_feed_content_policy = require("./feed-content-policy");
function isValidDate(value) {
  if (value === null || value === void 0 || value === "") {
    return false;
  }
  return !Number.isNaN(new Date(value).getTime());
}
var ValidDateValueSchema = import_effect_runtime.Schema.Union([
  import_effect_runtime.Schema.String,
  import_effect_runtime.Schema.Date,
  import_effect_runtime.Schema.Number
]).pipe(
  import_effect_runtime.Schema.check(import_effect_runtime.Schema.makeFilter((value) => isValidDate(value)))
);
var NewsArticleSchema = import_effect_runtime.Schema.Struct({
  title: import_effect_runtime.Schema.NonEmptyString,
  link: import_effect_runtime.Schema.String.pipe(import_effect_runtime.Schema.check(import_effect_runtime.Schema.makeFilter((value) => (0, import_source_config_contract.isValidHttpUrl)(value)))),
  date: ValidDateValueSchema,
  source: import_effect_runtime.Schema.String.pipe(
    import_effect_runtime.Schema.check(import_effect_runtime.Schema.makeFilter((value) => (0, import_source_config_contract.normalizeSourceName)(value) !== null))
  ),
  summary: import_effect_runtime.Schema.optionalKey(import_effect_runtime.Schema.String),
  firstSeen: import_effect_runtime.Schema.optionalKey(ValidDateValueSchema)
});
var NewsDataSchema = import_effect_runtime.Schema.NonEmptyArray(NewsArticleSchema);
var decodeValidDate = import_effect_runtime.Schema.decodeUnknownResult(ValidDateValueSchema);
function collectNewsDataCollectionFailures(newsData, maxNewsItems) {
  const failures = [];
  if (newsData.length === 0) {
    failures.push("news-data.json must be a non-empty array");
  }
  if (newsData.length > maxNewsItems) {
    failures.push(`news-data.json has ${newsData.length} items, which exceeds maxNewsItems ${maxNewsItems}`);
  }
  const links = /* @__PURE__ */ new Set();
  newsData.forEach((item, index) => {
    const label = `news-data.json item ${index + 1}`;
    if (!(0, import_effect_runtime.isPlainObject)(item)) {
      return;
    }
    if (import_effect_runtime.Predicate.isString(item.link) && item.link && (0, import_source_config_contract.isValidHttpUrl)(item.link)) {
      if (links.has(item.link)) {
        failures.push(`${label} duplicates link ${item.link}`);
      } else {
        links.add(item.link);
      }
    }
    const previousItem = newsData[index - 1];
    if (index > 0 && (0, import_effect_runtime.isPlainObject)(previousItem) && isValidDate(previousItem.date) && isValidDate(item.date) && new Date(item.date).getTime() > new Date(previousItem.date).getTime()) {
      failures.push(`${label} is newer than the previous item; news-data.json must be newest-first`);
    }
  });
  return failures;
}
function collectNewsDataItemFailures(item, index, enabledSourceNames) {
  const failures = [];
  const label = `news-data.json item ${index + 1}`;
  if (!(0, import_effect_runtime.isPlainObject)(item)) {
    failures.push(`${label} must be an object`);
    return failures;
  }
  if (!item.title || !import_effect_runtime.Predicate.isString(item.title)) {
    failures.push(`${label} must have a string title`);
  }
  if ((0, import_feed_content_policy.isVirtualEventPromotion)(item)) {
    failures.push(`${label} is a virtual event promotion and must be excluded as a whole record`);
  }
  if (!item.link || !(0, import_source_config_contract.isValidHttpUrl)(item.link)) {
    failures.push(`${label} must have an http(s) link`);
  }
  if (!item.date || import_effect_runtime.Result.isFailure(decodeValidDate(item.date))) {
    failures.push(`${label} must have a valid date`);
  }
  if (item.firstSeen !== void 0 && import_effect_runtime.Result.isFailure(decodeValidDate(item.firstSeen))) {
    failures.push(`${label} firstSeen must be a valid timestamp when present`);
  }
  const normalizedSourceName = (0, import_source_config_contract.normalizeSourceName)(item.source);
  if (!item.source || !import_effect_runtime.Predicate.isString(item.source)) {
    failures.push(`${label} must have a string source`);
  } else if (!normalizedSourceName) {
    failures.push(`${label} must have a non-empty string source`);
  } else if (enabledSourceNames.size > 0 && !enabledSourceNames.has(item.source)) {
    failures.push(`${label} source "${item.source}" must match an enabled RSS source`);
  }
  if (item.summary !== void 0 && !import_effect_runtime.Predicate.isString(item.summary)) {
    failures.push(`${label} summary must be a string when present`);
  }
  return failures;
}
function collectNewsDataFailures(newsData, enabledRssSources = [], maxNewsItems = Number.POSITIVE_INFINITY) {
  if (!Array.isArray(newsData)) {
    return ["news-data.json must be an array"];
  }
  const enabledSourceNames = new Set(enabledRssSources.map((source) => source.name));
  return [
    ...collectNewsDataCollectionFailures(newsData, maxNewsItems),
    ...newsData.flatMap(
      (item, index) => collectNewsDataItemFailures(item, index, enabledSourceNames)
    )
  ];
}
function assertNewsDataContract(newsData, enabledRssSources = [], maxNewsItems = Number.POSITIVE_INFINITY) {
  const failures = collectNewsDataFailures(newsData, enabledRssSources, maxNewsItems);
  if (failures.length > 0) {
    throw new Error(failures.join("; "));
  }
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  NewsArticleSchema,
  NewsDataSchema,
  ValidDateValueSchema,
  assertNewsDataContract,
  collectNewsDataFailures,
  isValidDate
});
