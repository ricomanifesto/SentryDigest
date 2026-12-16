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

// src/source-health.ts
var source_health_exports = {};
__export(source_health_exports, {
  DescribedSourceHealthSchema: () => DescribedSourceHealthSchema,
  SOURCE_STALE_AFTER_DAYS: () => SOURCE_STALE_AFTER_DAYS,
  SourceHealthEntrySchema: () => SourceHealthEntrySchema,
  SourceHealthStatusSchema: () => SourceHealthStatusSchema,
  SourceObservationStateSchema: () => SourceObservationStateSchema,
  collectSourceHealth: () => collectSourceHealth,
  deriveSourceObservationStates: () => deriveSourceObservationStates,
  describeSourceHealth: () => describeSourceHealth,
  newestContributionTimestamp: () => newestContributionTimestamp,
  normalizeContributionTimestamp: () => normalizeContributionTimestamp,
  updateSourceContributionHistory: () => updateSourceContributionHistory
});
module.exports = __toCommonJS(source_health_exports);
var import_effect_runtime = require("./effect-runtime");
var DAY_MS = 24 * 60 * 60 * 1e3;
var SOURCE_STALE_AFTER_DAYS = 30;
var SourceHealthStatusSchema = import_effect_runtime.Schema.Literals([
  "active",
  "quiet",
  "stale",
  "unobserved"
]);
var SourceHealthEntrySchema = import_effect_runtime.Schema.Struct({
  name: import_effect_runtime.Schema.String,
  itemCount: import_effect_runtime.Schema.Int,
  lastContributedAt: import_effect_runtime.Schema.NullOr(import_effect_runtime.Schema.String)
});
var DescribedSourceHealthSchema = import_effect_runtime.Schema.Struct({
  name: import_effect_runtime.Schema.String,
  itemCount: import_effect_runtime.Schema.Int,
  lastContributedAt: import_effect_runtime.Schema.NullOr(import_effect_runtime.Schema.String),
  status: SourceHealthStatusSchema,
  quietForDays: import_effect_runtime.Schema.NullOr(import_effect_runtime.Schema.Int)
});
var SourceObservationStateSchema = import_effect_runtime.Schema.Union([
  import_effect_runtime.Schema.Struct({
    state: import_effect_runtime.Schema.Literal("active"),
    name: import_effect_runtime.Schema.String,
    fetchedEligibleCount: import_effect_runtime.Schema.Int,
    selectedItemCount: import_effect_runtime.Schema.Int,
    lastContributedAt: import_effect_runtime.Schema.NullOr(import_effect_runtime.Schema.String),
    quietForDays: import_effect_runtime.Schema.Literal(0)
  }),
  import_effect_runtime.Schema.Struct({
    state: import_effect_runtime.Schema.Literal("evicted_by_top_n"),
    name: import_effect_runtime.Schema.String,
    fetchedEligibleCount: import_effect_runtime.Schema.Int,
    selectedItemCount: import_effect_runtime.Schema.Literal(0),
    lastContributedAt: import_effect_runtime.Schema.NullOr(import_effect_runtime.Schema.String),
    quietForDays: import_effect_runtime.Schema.NullOr(import_effect_runtime.Schema.Int)
  }),
  import_effect_runtime.Schema.Struct({
    state: import_effect_runtime.Schema.Literal("empty_feed"),
    name: import_effect_runtime.Schema.String,
    fetchedEligibleCount: import_effect_runtime.Schema.Literal(0),
    selectedItemCount: import_effect_runtime.Schema.Literal(0),
    lastContributedAt: import_effect_runtime.Schema.String,
    quietForDays: import_effect_runtime.Schema.Int
  }),
  import_effect_runtime.Schema.Struct({
    state: import_effect_runtime.Schema.Literal("degraded_fetch_error"),
    name: import_effect_runtime.Schema.String,
    fetchedEligibleCount: import_effect_runtime.Schema.Literal(0),
    selectedItemCount: import_effect_runtime.Schema.Int,
    retainedItemCount: import_effect_runtime.Schema.Int,
    fetchError: import_effect_runtime.Schema.String,
    lastContributedAt: import_effect_runtime.Schema.NullOr(import_effect_runtime.Schema.String),
    quietForDays: import_effect_runtime.Schema.NullOr(import_effect_runtime.Schema.Int)
  }),
  import_effect_runtime.Schema.Struct({
    state: import_effect_runtime.Schema.Literal("stale"),
    name: import_effect_runtime.Schema.String,
    fetchedEligibleCount: import_effect_runtime.Schema.Int,
    selectedItemCount: import_effect_runtime.Schema.Literal(0),
    lastContributedAt: import_effect_runtime.Schema.String,
    quietForDays: import_effect_runtime.Schema.Int
  }),
  import_effect_runtime.Schema.Struct({
    state: import_effect_runtime.Schema.Literal("unobserved"),
    name: import_effect_runtime.Schema.String,
    fetchedEligibleCount: import_effect_runtime.Schema.Literal(0),
    selectedItemCount: import_effect_runtime.Schema.Literal(0),
    lastContributedAt: import_effect_runtime.Schema.Null,
    quietForDays: import_effect_runtime.Schema.Null
  })
]);
function normalizeContributionTimestamp(value) {
  if (!value) {
    return null;
  }
  const timestamp = new Date(value).getTime();
  return Number.isFinite(timestamp) && timestamp > 0 ? new Date(timestamp).toISOString() : null;
}
function newestContributionTimestamp(values) {
  const timestamps = values.map(normalizeContributionTimestamp).filter((value) => value !== null).map((value) => new Date(value).getTime());
  if (timestamps.length === 0) {
    return null;
  }
  return new Date(Math.max(...timestamps)).toISOString();
}
function collectSourceHealth(newsItems = [], sources = []) {
  const sourceRecords = sources.map(
    (source) => import_effect_runtime.Predicate.isString(source) ? { name: source } : source
  );
  const counts = new Map(sourceRecords.map((source) => [source.name, 0]));
  const articleDates = /* @__PURE__ */ new Map();
  newsItems.forEach((article) => {
    if (!article || !import_effect_runtime.Predicate.isString(article.source)) {
      return;
    }
    counts.set(article.source, (counts.get(article.source) || 0) + 1);
    const dates = articleDates.get(article.source) || [];
    dates.push(article.date);
    articleDates.set(article.source, dates);
  });
  return sourceRecords.filter((source) => Boolean(source && import_effect_runtime.Predicate.isString(source.name))).map((source) => ({
    name: source.name,
    itemCount: counts.get(source.name) || 0,
    lastContributedAt: newestContributionTimestamp([
      source.lastContributedAt,
      ...articleDates.get(source.name) || []
    ])
  }));
}
function describeSourceHealth(sourceHealth = [], asOf = /* @__PURE__ */ new Date()) {
  const observedAt = new Date(asOf).getTime();
  if (!Number.isFinite(observedAt)) {
    throw new Error("source health observation time must be a valid date");
  }
  return sourceHealth.map((health) => {
    if (health.itemCount > 0) {
      return {
        ...health,
        status: "active",
        quietForDays: 0
      };
    }
    const lastContributedAt = normalizeContributionTimestamp(health.lastContributedAt);
    if (!lastContributedAt) {
      return {
        ...health,
        lastContributedAt: null,
        status: "unobserved",
        quietForDays: null
      };
    }
    const quietForDays = Math.floor(
      Math.max(0, observedAt - new Date(lastContributedAt).getTime()) / DAY_MS
    );
    return {
      ...health,
      lastContributedAt,
      status: quietForDays >= SOURCE_STALE_AFTER_DAYS ? "stale" : "quiet",
      quietForDays
    };
  });
}
function updateSourceContributionHistory(config, sourceContributions = [], newsItems = []) {
  const observedBySource = new Map(
    sourceContributions.map((contribution) => [
      contribution.name,
      contribution.lastContributedAt
    ])
  );
  const articleDates = /* @__PURE__ */ new Map();
  newsItems.forEach((article) => {
    if (!article || !import_effect_runtime.Predicate.isString(article.source)) {
      return;
    }
    const dates = articleDates.get(article.source) || [];
    dates.push(article.date);
    articleDates.set(article.source, dates);
  });
  (config.sources || []).forEach((source) => {
    if (!source || source.enabled !== true || !import_effect_runtime.Predicate.isString(source.name)) {
      return;
    }
    source.lastContributedAt = newestContributionTimestamp([
      source.lastContributedAt,
      observedBySource.get(source.name),
      ...articleDates.get(source.name) || []
    ]);
  });
  return config;
}
function deriveSourceObservationStates(observations = [], asOf = /* @__PURE__ */ new Date()) {
  const observedAt = new Date(asOf).getTime();
  if (!Number.isFinite(observedAt)) {
    throw new Error("source health observation time must be a valid date");
  }
  return observations.map((observation) => {
    const lastContributedAt = normalizeContributionTimestamp(observation.lastContributedAt);
    const quietForDays = lastContributedAt ? Math.floor(Math.max(0, observedAt - new Date(lastContributedAt).getTime()) / DAY_MS) : null;
    const fetchedEligibleCount = Math.max(0, Math.trunc(observation.fetchedEligibleCount || 0));
    const selectedItemCount = Math.max(0, Math.trunc(observation.selectedItemCount || 0));
    if (!observation.fetchSucceeded) {
      const retainedItemCount = Math.max(
        0,
        Math.trunc(observation.retainedItemCount ?? observation.retainedFallbackCount ?? 0)
      );
      const fetchError = import_effect_runtime.Predicate.isString(observation.fetchError) && observation.fetchError.trim() || import_effect_runtime.Predicate.isString(observation.error) && observation.error.trim() || "fetch failed";
      return {
        state: "degraded_fetch_error",
        name: observation.name,
        fetchedEligibleCount: 0,
        selectedItemCount,
        retainedItemCount,
        fetchError,
        lastContributedAt,
        quietForDays
      };
    }
    if (selectedItemCount > 0) {
      return {
        state: "active",
        name: observation.name,
        fetchedEligibleCount,
        selectedItemCount,
        lastContributedAt,
        quietForDays: 0
      };
    }
    if (lastContributedAt !== null && quietForDays !== null && quietForDays >= SOURCE_STALE_AFTER_DAYS) {
      return {
        state: "stale",
        name: observation.name,
        fetchedEligibleCount,
        selectedItemCount: 0,
        lastContributedAt,
        quietForDays
      };
    }
    if (fetchedEligibleCount > 0) {
      return {
        state: "evicted_by_top_n",
        name: observation.name,
        fetchedEligibleCount,
        selectedItemCount: 0,
        lastContributedAt,
        quietForDays
      };
    }
    if (lastContributedAt !== null && quietForDays !== null) {
      return {
        state: "empty_feed",
        name: observation.name,
        fetchedEligibleCount: 0,
        selectedItemCount: 0,
        lastContributedAt,
        quietForDays
      };
    }
    return {
      state: "unobserved",
      name: observation.name,
      fetchedEligibleCount: 0,
      selectedItemCount: 0,
      lastContributedAt: null,
      quietForDays: null
    };
  });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  DescribedSourceHealthSchema,
  SOURCE_STALE_AFTER_DAYS,
  SourceHealthEntrySchema,
  SourceHealthStatusSchema,
  SourceObservationStateSchema,
  collectSourceHealth,
  deriveSourceObservationStates,
  describeSourceHealth,
  newestContributionTimestamp,
  normalizeContributionTimestamp,
  updateSourceContributionHistory
});
