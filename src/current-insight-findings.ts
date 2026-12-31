import fs from "node:fs";
import { Predicate, Result, Schema, isPlainObject, keepKeys } from "./effect-runtime";
import { acceptedOrigins, emittedOrigin } from "./public-site";

const CURRENT_FINDINGS_SCHEMA_VERSION = 1;
// The emitted SentryInsight origin is where findings are fetched and linked;
// either configured origin is an accepted report_url during the transition.
export const INSIGHT_REPORT_URL = emittedOrigin("SentryInsight");
export const INSIGHT_REPORT_URLS = Object.freeze(acceptedOrigins("SentryInsight"));
export const CURRENT_FINDINGS_URL = `${INSIGHT_REPORT_URL}current-findings.json`;
const MAX_REPORT_AGE_DAYS = 2;
const MAX_CLOCK_SKEW_MS = 5 * 60 * 1000;
const CVE_PATTERN = /^CVE-\d{4}-\d{4,}$/;

const UtcDateStringSchema = Schema.String.pipe(
  Schema.check(
    Schema.makeFilter((value) => {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
        return false;
      }
      const parsed = new Date(`${value}T00:00:00Z`);
      return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
    }),
  ),
);

const UtcTimestampStringSchema = Schema.String.pipe(
  Schema.check(
    Schema.makeFilter((value) => value.endsWith("Z") && !Number.isNaN(Date.parse(value))),
  ),
);

const CveIdSchema = Schema.String.pipe(Schema.check(Schema.isPattern(CVE_PATTERN)));

/** @public */
export const CurrentInsightFindingsSchema = Schema.Struct({
  schema_version: Schema.Literal(CURRENT_FINDINGS_SCHEMA_VERSION),
  report_date: UtcDateStringSchema,
  generated_at: UtcTimestampStringSchema,
  report_url: Schema.String.pipe(
    Schema.check(Schema.makeFilter((value) => INSIGHT_REPORT_URLS.includes(value))),
  ),
  finding_count: Schema.Int.pipe(Schema.check(Schema.isGreaterThanOrEqualTo(1))),
  complete_cve_count: Schema.Int.pipe(Schema.check(Schema.isGreaterThanOrEqualTo(0))),
  cve_ids: Schema.Array(CveIdSchema),
}).pipe(
  Schema.check(
    Schema.makeFilter(
      (manifest) =>
        new Set(manifest.cve_ids).size === manifest.cve_ids.length
        && manifest.cve_ids.length === manifest.complete_cve_count,
    ),
  ),
);

export type CurrentInsightFindings = typeof CurrentInsightFindingsSchema["Type"];

const EXPECTED_KEYS = [
  "complete_cve_count",
  "cve_ids",
  "finding_count",
  "generated_at",
  "report_date",
  "report_url",
  "schema_version",
];

const decodeReportDate = Schema.decodeUnknownResult(UtcDateStringSchema);
const decodeGeneratedAt = Schema.decodeUnknownResult(UtcTimestampStringSchema);
const decodeFindingCount = Schema.decodeUnknownResult(
  Schema.Int.pipe(Schema.check(Schema.isGreaterThanOrEqualTo(1))),
);
const decodeCompleteCveCount = Schema.decodeUnknownResult(
  Schema.Int.pipe(Schema.check(Schema.isGreaterThanOrEqualTo(0))),
);
const decodeFindings = Schema.decodeUnknownResult(CurrentInsightFindingsSchema);

export function assertCurrentInsightFindings(value: unknown): CurrentInsightFindings {
  if (!isPlainObject(value)) {
    throw new Error("Current SentryInsight findings must be a JSON object");
  }

  const actualKeys = Object.keys(value).sort();
  if (JSON.stringify(actualKeys) !== JSON.stringify(EXPECTED_KEYS)) {
    throw new Error("Current SentryInsight findings has an unexpected shape");
  }
  if (value.schema_version !== CURRENT_FINDINGS_SCHEMA_VERSION) {
    throw new Error("Current SentryInsight findings must satisfy schema version 1");
  }
  if (Result.isFailure(decodeReportDate(value.report_date))) {
    throw new Error("Current SentryInsight findings report_date must be a UTC date");
  }
  if (Result.isFailure(decodeGeneratedAt(value.generated_at))) {
    throw new Error("Current SentryInsight findings generated_at must be a UTC timestamp");
  }
  if (!Predicate.isString(value.report_url) || !INSIGHT_REPORT_URLS.includes(value.report_url)) {
    throw new Error("Current SentryInsight findings report_url must use the canonical report");
  }
  if (Result.isFailure(decodeFindingCount(value.finding_count))) {
    throw new Error("Current SentryInsight findings finding_count must be positive");
  }
  if (Result.isFailure(decodeCompleteCveCount(value.complete_cve_count))) {
    throw new Error("Current SentryInsight findings complete_cve_count must be non-negative");
  }
  if (Result.isFailure(decodeFindings(value))) {
    throw new Error("Current SentryInsight findings cve_ids must be unique complete CVE IDs matching the count");
  }

  return value as unknown as CurrentInsightFindings;
}

// SentryInsight can add a field without changing the schema version. Keep only the
// fields used here, so an added one cannot stop every later refresh.
export function readPublishedInsightFindings(value: unknown): CurrentInsightFindings {
  return assertCurrentInsightFindings(keepKeys(value, EXPECTED_KEYS));
}

export function getCurrentInsightCves(
  value: unknown,
  generatedAt: Date | string | number = new Date(),
): Set<string> | null {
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
    generatedDate.getUTCDate(),
  );
  const ageDays = Math.floor((digestDay - reportDay) / (24 * 60 * 60 * 1000));
  if (ageDays < 0 || ageDays > MAX_REPORT_AGE_DAYS) {
    return null;
  }
  return new Set(manifest.cve_ids);
}

export function loadCurrentInsightFindings(filePath: string): CurrentInsightFindings {
  return assertCurrentInsightFindings(JSON.parse(fs.readFileSync(filePath, "utf8")));
}

// Never accept a destination from a feed or retained issue. Editions are named
// by the producer's exact UTC second, even across multiple runs on one day.
export function insightEditionUrl(generatedAt: unknown): string | undefined {
  if (typeof generatedAt !== "string"
    || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(generatedAt)
    || !Number.isFinite(Date.parse(generatedAt))
    || new Date(generatedAt).toISOString() !== generatedAt.replace("Z", ".000Z")) {
    return undefined;
  }
  return `${INSIGHT_REPORT_URL}reports/${generatedAt.replaceAll(":", "")}.html`;
}

export type InsightEditions = Readonly<Record<string, string>>;

export function assertInsightEditions(value: unknown, issueGeneratedAt: string): InsightEditions {
  const published = Date.parse(issueGeneratedAt);
  if (!Number.isFinite(published) || !isPlainObject(value) || Object.entries(value).some(([cve, stamp]) =>
    !CVE_PATTERN.test(cve) || typeof stamp !== "string" || !insightEditionUrl(stamp)
    || Date.parse(stamp) > published + MAX_CLOCK_SKEW_MS
  )) {
    throw new Error("Invalid SentryInsight edition mapping");
  }
  return value as InsightEditions;
}

export function insightEditionHref(
  destination: string | undefined,
  editions?: InsightEditions,
): string | undefined {
  if (!editions || !destination?.startsWith(`${INSIGHT_REPORT_URL}#`)) return destination;
  const anchor = destination.slice(INSIGHT_REPORT_URL.length + 1);
  const edition = insightEditionUrl(editions[anchor.toUpperCase()]);
  return edition ? `${edition}#${anchor}` : INSIGHT_REPORT_URL;
}
