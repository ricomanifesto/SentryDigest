import net from "node:net";
import { Predicate, Result, Schema, isPlainObject } from "./effect-runtime";

export const DEFAULT_MAX_NEWS_ITEMS = 30;

const nonPublicIpv4 = new net.BlockList();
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
  ["240.0.0.0", 4],
] as const) {
  nonPublicIpv4.addSubnet(address, prefix, "ipv4");
}

const globalIpv6 = new net.BlockList();
globalIpv6.addSubnet("2000::", 3, "ipv6");

const nonPublicIpv6 = new net.BlockList();
for (const [address, prefix] of [
  ["2001::", 23],
  ["2001:db8::", 32],
  ["2002::", 16],
  ["3fff::", 20],
] as const) {
  nonPublicIpv6.addSubnet(address, prefix, "ipv6");
}

export function isPublicIpAddress(address: string | undefined): boolean {
  if (!address) {
    return false;
  }
  if (net.isIP(address) === 4) {
    return !nonPublicIpv4.check(address, "ipv4");
  }
  return net.isIP(address) === 6
    && globalIpv6.check(address, "ipv6")
    && !nonPublicIpv6.check(address, "ipv6");
}

// This is the feed transport policy, separate from article-link validation.
// Hostnames are checked again through the socket's DNS lookup before connecting.
export function assertPublicFeedUrl(value: unknown): URL {
  let url: URL;
  try {
    if (!Predicate.isString(value)) {
      throw new Error("not a string");
    }
    url = new URL(value);
  } catch {
    throw new Error("Feed destination must be a public http(s) URL");
  }
  const hostname = url.hostname.replace(/^\[|\]$/g, "").replace(/\.$/, "").toLowerCase();
  if (
    !["http:", "https:"].includes(url.protocol)
    || url.username
    || url.password
    || url.port
    || (net.isIP(hostname)
      ? !isPublicIpAddress(hostname)
      : !hostname.includes(".") || /(?:^|\.)(?:localhost|local|internal|home\.arpa)$/.test(hostname))
  ) {
    throw new Error("Feed destination must be a credential-free public http(s) URL");
  }
  url.hash = "";
  return url;
}

export function isValidHttpUrl(value: unknown): boolean {
  try {
    if (!Predicate.isString(value)) {
      return false;
    }
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export function normalizeHttpUrl(value: unknown): string | null {
  try {
    if (!Predicate.isString(value)) {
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

export function normalizeSourceName(value: unknown): string | null {
  if (!Predicate.isString(value)) {
    return null;
  }

  const normalized = value.trim().replace(/\s+/g, " ");
  return normalized || null;
}

export const IsoTimestampSchema = Schema.String.pipe(
  Schema.check(
    Schema.makeFilter((value) => {
      const parsed = new Date(value);
      return !Number.isNaN(parsed.getTime()) && parsed.toISOString() === value;
    }),
  ),
);

export const PublicFeedUrlSchema = Schema.String.pipe(
  Schema.check(
    Schema.makeFilter((value) => {
      try {
        assertPublicFeedUrl(value);
        return true;
      } catch (error) {
        return error instanceof Error ? error.message : "Feed destination must be a public http(s) URL";
      }
    }),
  ),
);

export const EnabledRssSourceSchema = Schema.Struct({
  name: Schema.String.pipe(
    Schema.check(Schema.makeFilter((value) => normalizeSourceName(value) !== null)),
  ),
  url: PublicFeedUrlSchema,
  enabled: Schema.Literal(true),
  lastContributedAt: Schema.optionalKey(Schema.NullOr(IsoTimestampSchema)),
});
export type EnabledRssSource = {
  readonly name: string;
  readonly url: string;
  readonly enabled: true;
  lastContributedAt?: string | null;
};

export const SourceConfigSettingsSchema = Schema.Struct({
  maxNewsItems: Schema.optionalKey(
    Schema.Int.pipe(Schema.check(Schema.isGreaterThanOrEqualTo(1))),
  ),
  lastUpdated: Schema.optionalKey(Schema.String),
});

export const SourceConfigSchema = Schema.Struct({
  sources: Schema.NonEmptyArray(Schema.Unknown),
  settings: Schema.optionalKey(SourceConfigSettingsSchema),
});

export interface SourceConfigObject {
  sources: Array<Record<string, unknown>>;
  settings?: Record<string, unknown>;
}

export interface SourceConfigValidationResult {
  readonly enabledRssSources: EnabledRssSource[];
  readonly failures: string[];
  readonly maxNewsItems: number;
}

const decodeIsoTimestamp = Schema.decodeUnknownResult(IsoTimestampSchema);
const decodePositiveInt = Schema.decodeUnknownResult(
  Schema.Int.pipe(Schema.check(Schema.isGreaterThanOrEqualTo(1))),
);

const ALLOWED_SOURCE_KEYS = new Set(["name", "url", "enabled", "lastContributedAt"]);
const TRIGGER_ONLY_SETTINGS_KEYS = new Set(["testTrigger", "manualTrigger"]);
const ALLOWED_SETTINGS_KEYS = new Set(["maxNewsItems", "lastUpdated"]);

function fail(failures: string[], message: string): void {
  failures.push(message);
}

export function validateSourceConfig(
  config: unknown,
  failures: string[] = [],
): SourceConfigValidationResult {
  const enabledRssSources: EnabledRssSource[] = [];
  const enabledSourceNames = new Set<string>();
  const enabledSourceUrls = new Set<string>();
  let maxNewsItems: unknown = DEFAULT_MAX_NEWS_ITEMS;

  if (!isPlainObject(config)) {
    fail(failures, "config/news-sources.json must be an object");
    return { enabledRssSources, failures, maxNewsItems: DEFAULT_MAX_NEWS_ITEMS };
  }

  if (!Array.isArray(config.sources) || config.sources.length === 0) {
    fail(failures, "config/news-sources.json must define at least one source");
  } else {
    config.sources.forEach((source: unknown, index: number) => {
      const label = `config source ${index + 1}`;
      if (!isPlainObject(source)) {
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

      if (source.enabled !== undefined && !Predicate.isBoolean(source.enabled)) {
        fail(failures, `${label} enabled must be a boolean`);
        return;
      }

      if (
        Object.hasOwn(source, "lastContributedAt")
        && source.lastContributedAt !== null
        && Result.isFailure(decodeIsoTimestamp(source.lastContributedAt))
      ) {
        fail(failures, `${label} lastContributedAt must be null or a valid ISO timestamp`);
      }

      if (source.enabled !== true) {
        return;
      }

      const normalizedName = normalizeSourceName(source.name);

      if (!Predicate.isString(source.name)) {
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
        enabledRssSources.push(source as unknown as EnabledRssSource);
      }
    });
  }

  if (config.settings !== undefined) {
    if (!isPlainObject(config.settings)) {
      fail(failures, "settings must be an object");
    } else {
      if (config.settings.maxNewsItems !== undefined) {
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

  if (Result.isFailure(decodePositiveInt(maxNewsItems))) {
    fail(failures, "settings.maxNewsItems must be a positive integer");
  }

  return {
    enabledRssSources,
    failures,
    maxNewsItems: maxNewsItems as number,
  };
}

export function assertSourceConfigContract(config: unknown): SourceConfigValidationResult {
  const failures: string[] = [];
  const result = validateSourceConfig(config, failures);

  if (failures.length > 0) {
    throw new Error(failures.join("; "));
  }

  return result;
}
