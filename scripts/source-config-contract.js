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

// src/source-config-contract.ts
var source_config_contract_exports = {};
__export(source_config_contract_exports, {
  DEFAULT_MAX_NEWS_ITEMS: () => DEFAULT_MAX_NEWS_ITEMS,
  EnabledRssSourceSchema: () => EnabledRssSourceSchema,
  IsoTimestampSchema: () => IsoTimestampSchema,
  PublicFeedUrlSchema: () => PublicFeedUrlSchema,
  SourceConfigSchema: () => SourceConfigSchema,
  SourceConfigSettingsSchema: () => SourceConfigSettingsSchema,
  assertPublicFeedUrl: () => assertPublicFeedUrl,
  assertSourceConfigContract: () => assertSourceConfigContract,
  isPublicIpAddress: () => isPublicIpAddress,
  isValidHttpUrl: () => isValidHttpUrl,
  normalizeHttpUrl: () => normalizeHttpUrl,
  normalizeSourceName: () => normalizeSourceName,
  validateSourceConfig: () => validateSourceConfig
});
module.exports = __toCommonJS(source_config_contract_exports);
var import_node_net = __toESM(require("node:net"));
var import_effect_runtime = require("./effect-runtime");
var DEFAULT_MAX_NEWS_ITEMS = 30;
var nonPublicIpv4 = new import_node_net.default.BlockList();
for (const [address, prefix] of [
  ["0.0.0.0", 8],
  ["10.0.0.0", 8],
  ["100.64.0.0", 10],
  ["127.0.0.0", 8],
  ["169.254.0.0", 16],
  ["172.16.0.0", 12],
  ["192.0.0.0", 24],
  ["192.0.2.0", 24],
  ["192.88.99.0", 24],
  ["192.168.0.0", 16],
  ["198.18.0.0", 15],
  ["198.51.100.0", 24],
  ["203.0.113.0", 24],
  ["224.0.0.0", 4],
  ["240.0.0.0", 4]
]) {
  nonPublicIpv4.addSubnet(address, prefix, "ipv4");
}
var globalIpv6 = new import_node_net.default.BlockList();
globalIpv6.addSubnet("2000::", 3, "ipv6");
var nonPublicIpv6 = new import_node_net.default.BlockList();
for (const [address, prefix] of [
  ["2001::", 23],
  ["2001:db8::", 32],
  ["2002::", 16],
  ["3fff::", 20]
]) {
  nonPublicIpv6.addSubnet(address, prefix, "ipv6");
}
function isPublicIpAddress(address) {
  if (!address) {
    return false;
  }
  if (import_node_net.default.isIP(address) === 4) {
    return !nonPublicIpv4.check(address, "ipv4");
  }
  return import_node_net.default.isIP(address) === 6 && globalIpv6.check(address, "ipv6") && !nonPublicIpv6.check(address, "ipv6");
}
function assertPublicFeedUrl(value) {
  let url;
  try {
    if (!import_effect_runtime.Predicate.isString(value)) {
      throw new Error("not a string");
    }
    url = new URL(value);
  } catch {
    throw new Error("Feed destination must be a public http(s) URL");
  }
  const hostname = url.hostname.replace(/^\[|\]$/g, "").replace(/\.$/, "").toLowerCase();
  if (!["http:", "https:"].includes(url.protocol) || url.username || url.password || url.port || (import_node_net.default.isIP(hostname) ? !isPublicIpAddress(hostname) : !hostname.includes(".") || /(?:^|\.)(?:localhost|local|internal|home\.arpa)$/.test(hostname))) {
    throw new Error("Feed destination must be a credential-free public http(s) URL");
  }
  url.hash = "";
  return url;
}
function isValidHttpUrl(value) {
  try {
    if (!import_effect_runtime.Predicate.isString(value)) {
      return false;
    }
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}
function normalizeHttpUrl(value) {
  try {
    if (!import_effect_runtime.Predicate.isString(value)) {
      return null;
    }
    const url = new URL(value);
    if (url.protocol !== "http:" && url.protocol !== "https:") {
      return null;
    }
    url.hash = "";
    return url.toString();
  } catch {
    return null;
  }
}
function normalizeSourceName(value) {
  if (!import_effect_runtime.Predicate.isString(value)) {
    return null;
  }
  const normalized = value.trim().replace(/\s+/g, " ");
  return normalized || null;
}
var IsoTimestampSchema = import_effect_runtime.Schema.String.pipe(
  import_effect_runtime.Schema.check(
    import_effect_runtime.Schema.makeFilter((value) => {
      const parsed = new Date(value);
      return !Number.isNaN(parsed.getTime()) && parsed.toISOString() === value;
    })
  )
);
var PublicFeedUrlSchema = import_effect_runtime.Schema.String.pipe(
  import_effect_runtime.Schema.check(
    import_effect_runtime.Schema.makeFilter((value) => {
      try {
        assertPublicFeedUrl(value);
        return true;
      } catch (error) {
        return error instanceof Error ? error.message : "Feed destination must be a public http(s) URL";
      }
    })
  )
);
var EnabledRssSourceSchema = import_effect_runtime.Schema.Struct({
  name: import_effect_runtime.Schema.String.pipe(
    import_effect_runtime.Schema.check(import_effect_runtime.Schema.makeFilter((value) => normalizeSourceName(value) !== null))
  ),
  url: PublicFeedUrlSchema,
  enabled: import_effect_runtime.Schema.Literal(true),
  lastContributedAt: import_effect_runtime.Schema.optionalKey(import_effect_runtime.Schema.NullOr(IsoTimestampSchema))
});
var SourceConfigSettingsSchema = import_effect_runtime.Schema.Struct({
  maxNewsItems: import_effect_runtime.Schema.optionalKey(
    import_effect_runtime.Schema.Int.pipe(import_effect_runtime.Schema.check(import_effect_runtime.Schema.isGreaterThanOrEqualTo(1)))
  ),
  lastUpdated: import_effect_runtime.Schema.optionalKey(import_effect_runtime.Schema.String)
});
var SourceConfigSchema = import_effect_runtime.Schema.Struct({
  sources: import_effect_runtime.Schema.NonEmptyArray(import_effect_runtime.Schema.Unknown),
  settings: import_effect_runtime.Schema.optionalKey(SourceConfigSettingsSchema)
});
var decodeIsoTimestamp = import_effect_runtime.Schema.decodeUnknownResult(IsoTimestampSchema);
var decodePositiveInt = import_effect_runtime.Schema.decodeUnknownResult(
  import_effect_runtime.Schema.Int.pipe(import_effect_runtime.Schema.check(import_effect_runtime.Schema.isGreaterThanOrEqualTo(1)))
);
var ALLOWED_SOURCE_KEYS = /* @__PURE__ */ new Set(["name", "url", "enabled", "lastContributedAt"]);
var TRIGGER_ONLY_SETTINGS_KEYS = /* @__PURE__ */ new Set(["testTrigger", "manualTrigger"]);
var ALLOWED_SETTINGS_KEYS = /* @__PURE__ */ new Set(["maxNewsItems", "lastUpdated"]);
function fail(failures, message) {
  failures.push(message);
}
function validateSourceConfig(config, failures = []) {
  const enabledRssSources = [];
  const enabledSourceNames = /* @__PURE__ */ new Set();
  const enabledSourceUrls = /* @__PURE__ */ new Set();
  let maxNewsItems = DEFAULT_MAX_NEWS_ITEMS;
  if (!(0, import_effect_runtime.isPlainObject)(config)) {
    fail(failures, "config/news-sources.json must be an object");
    return { enabledRssSources, failures, maxNewsItems: DEFAULT_MAX_NEWS_ITEMS };
  }
  if (!Array.isArray(config.sources) || config.sources.length === 0) {
    fail(failures, "config/news-sources.json must define at least one source");
  } else {
    config.sources.forEach((source, index) => {
      const label = `config source ${index + 1}`;
      if (!(0, import_effect_runtime.isPlainObject)(source)) {
        fail(failures, `${label} must be an object`);
        return;
      }
      let hasUnsupportedKeys = false;
      for (const key of Object.keys(source)) {
        if (!ALLOWED_SOURCE_KEYS.has(key)) {
          hasUnsupportedKeys = true;
          fail(failures, `${label} field "${key}" is not supported`);
        }
      }
      if (source.enabled !== void 0 && !import_effect_runtime.Predicate.isBoolean(source.enabled)) {
        fail(failures, `${label} enabled must be a boolean`);
        return;
      }
      if (Object.hasOwn(source, "lastContributedAt") && source.lastContributedAt !== null && import_effect_runtime.Result.isFailure(decodeIsoTimestamp(source.lastContributedAt))) {
        fail(failures, `${label} lastContributedAt must be null or a valid ISO timestamp`);
      }
      if (source.enabled !== true) {
        return;
      }
      const normalizedName = normalizeSourceName(source.name);
      if (!import_effect_runtime.Predicate.isString(source.name)) {
        fail(failures, `${label} must have a string name`);
      } else if (!normalizedName) {
        fail(failures, `${label} must have a non-empty string name`);
      }
      const hasHttpUrl = Boolean(source.url && isValidHttpUrl(source.url));
      if (!hasHttpUrl) {
        fail(failures, `${label} must have an http(s) url`);
      }
      let publicFeedUrl = false;
      if (hasHttpUrl) {
        try {
          assertPublicFeedUrl(source.url);
          publicFeedUrl = true;
        } catch (error) {
          const message = error instanceof Error ? error.message : String(error);
          fail(failures, `${label}: ${message}`);
        }
      }
      if (normalizedName) {
        const normalizedNameKey = normalizedName.toLowerCase();
        if (enabledSourceNames.has(normalizedNameKey)) {
          fail(failures, `${label} duplicates enabled source name "${normalizedName}"`);
        } else {
          enabledSourceNames.add(normalizedNameKey);
        }
      }
      const normalizedUrl = normalizeHttpUrl(source.url);
      if (normalizedUrl) {
        if (enabledSourceUrls.has(normalizedUrl)) {
          fail(failures, `${label} duplicates enabled source url "${normalizedUrl}"`);
        } else {
          enabledSourceUrls.add(normalizedUrl);
        }
      }
      if (normalizedName && source.url && publicFeedUrl && !hasUnsupportedKeys) {
        enabledRssSources.push(source);
      }
    });
  }
  if (config.settings !== void 0) {
    if (!(0, import_effect_runtime.isPlainObject)(config.settings)) {
      fail(failures, "settings must be an object");
    } else {
      if (config.settings.maxNewsItems !== void 0) {
        maxNewsItems = config.settings.maxNewsItems;
      }
      for (const key of Object.keys(config.settings)) {
        if (TRIGGER_ONLY_SETTINGS_KEYS.has(key)) {
          fail(failures, `settings.${key} is a trigger-only field and must not be committed`);
        } else if (!ALLOWED_SETTINGS_KEYS.has(key)) {
          fail(failures, `settings.${key} is not supported`);
        }
      }
    }
  }
  if (import_effect_runtime.Result.isFailure(decodePositiveInt(maxNewsItems))) {
    fail(failures, "settings.maxNewsItems must be a positive integer");
  }
  return {
    enabledRssSources,
    failures,
    maxNewsItems
  };
}
function assertSourceConfigContract(config) {
  const failures = [];
  const result = validateSourceConfig(config, failures);
  if (failures.length > 0) {
    throw new Error(failures.join("; "));
  }
  return result;
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  DEFAULT_MAX_NEWS_ITEMS,
  EnabledRssSourceSchema,
  IsoTimestampSchema,
  PublicFeedUrlSchema,
  SourceConfigSchema,
  SourceConfigSettingsSchema,
  assertPublicFeedUrl,
  assertSourceConfigContract,
  isPublicIpAddress,
  isValidHttpUrl,
  normalizeHttpUrl,
  normalizeSourceName,
  validateSourceConfig
});
