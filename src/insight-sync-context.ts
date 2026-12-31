import fs from "node:fs";
import { Predicate, Result, Schema, isPlainObject, writeFileAtomicSync } from "./effect-runtime";
import { INSIGHT_REPORT_URLS, insightEditionUrl, type CurrentInsightFindings, type InsightEditions } from "./current-insight-findings";

const SCHEMA_VERSION = 2;

const InsightSyncModeSchema = Schema.Literals([
  "current",
  "retained",
  "stale",
  "unavailable",
]);
export type InsightSyncMode = typeof InsightSyncModeSchema["Type"];

const UtcTimestampSchema = Schema.String.pipe(
  Schema.check(
    Schema.makeFilter((value) => value.endsWith("Z") && Number.isFinite(Date.parse(value))),
  ),
);

const ReportDateSchema = Schema.String.pipe(
  Schema.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)),
);

const SnapshotInsightSyncContextSchema = Schema.Struct({
  schema_version: Schema.Literal(SCHEMA_VERSION),
  mode: Schema.Literals(["current", "retained", "stale"]),
  checked_at: UtcTimestampSchema,
  report_date: ReportDateSchema,
  manifest_generated_at: UtcTimestampSchema,
  edition_verified: Schema.optionalKey(Schema.Literal(true)),
  report_url: Schema.String.pipe(
    Schema.check(Schema.makeFilter((value) => INSIGHT_REPORT_URLS.includes(value))),
  ),
});

const UnavailableInsightSyncContextSchema = Schema.Struct({
  schema_version: Schema.Literal(SCHEMA_VERSION),
  mode: Schema.Literal("unavailable"),
  checked_at: UtcTimestampSchema,
  report_date: Schema.Null,
  manifest_generated_at: Schema.Null,
  report_url: Schema.Null,
});

/** @public */
export const InsightSyncContextSchema = Schema.Union([
  SnapshotInsightSyncContextSchema,
  UnavailableInsightSyncContextSchema,
]);
export type InsightSyncContext = typeof InsightSyncContextSchema["Type"];

const EXPECTED_KEYS = [
  "checked_at",
  "manifest_generated_at",
  "mode",
  "report_date",
  "report_url",
  "schema_version",
];

const decodeMode = Schema.decodeUnknownResult(InsightSyncModeSchema);
const decodeUtcTimestamp = Schema.decodeUnknownResult(UtcTimestampSchema);
const decodeReportDate = Schema.decodeUnknownResult(ReportDateSchema);
const decodeContext = Schema.decodeUnknownResult(InsightSyncContextSchema);

export function assertInsightSyncContext(value: unknown): InsightSyncContext {
  if (!isPlainObject(value)) {
    throw new Error("SentryInsight sync context must be a JSON object");
  }
  const expectedKeys = value.edition_verified === true && value.mode !== "unavailable"
    ? [...EXPECTED_KEYS, "edition_verified"].sort()
    : EXPECTED_KEYS;
  if (JSON.stringify(Object.keys(value).sort()) !== JSON.stringify(expectedKeys)) {
    throw new Error("SentryInsight sync context has an unexpected shape");
  }
  if (value.schema_version !== SCHEMA_VERSION || Result.isFailure(decodeMode(value.mode))) {
    throw new Error("SentryInsight sync context must use schema version 2 and a known mode");
  }
  if (Result.isFailure(decodeUtcTimestamp(value.checked_at))) {
    throw new Error("SentryInsight sync context checked_at must be a UTC timestamp");
  }

  const hasSnapshot = value.mode !== "unavailable";
  if (hasSnapshot) {
    if (
      Result.isFailure(decodeUtcTimestamp(value.manifest_generated_at))
      || Result.isFailure(decodeReportDate(value.report_date))
      || (value.edition_verified === true && !insightEditionUrl(value.manifest_generated_at))
    ) {
      throw new Error("SentryInsight sync context snapshot provenance is invalid");
    }
    if (!Predicate.isString(value.report_url)) {
      throw new Error("SentryInsight sync context snapshot provenance is invalid");
    }
    if (!INSIGHT_REPORT_URLS.includes(value.report_url)) {
      throw new Error("SentryInsight sync context snapshot provenance must include the canonical SentryInsight report");
    }
  } else if (
    value.manifest_generated_at !== null
    || value.report_date !== null
    || value.report_url !== null
  ) {
    throw new Error("Unavailable SentryInsight sync context cannot claim snapshot provenance");
  }

  if (Result.isFailure(decodeContext(value))) {
    throw new Error("SentryInsight sync context has an unexpected shape");
  }

  return value as unknown as InsightSyncContext;
}

export function createInsightSyncContext(options: {
  readonly mode: InsightSyncMode;
  readonly checkedAt: Date | string | number;
  readonly manifest?: CurrentInsightFindings | null;
  readonly editionVerified?: boolean;
}): InsightSyncContext {
  const { mode, checkedAt, manifest = null } = options;
  return assertInsightSyncContext({
    schema_version: SCHEMA_VERSION,
    mode,
    checked_at: new Date(checkedAt).toISOString(),
    report_date: manifest?.report_date ?? null,
    manifest_generated_at: manifest?.generated_at ?? null,
    report_url: manifest?.report_url ?? null,
    ...(options.editionVerified && { edition_verified: true }),
  });
}

export function loadInsightSyncContext(filePath: string): InsightSyncContext {
  return assertInsightSyncContext(JSON.parse(fs.readFileSync(filePath, "utf8")));
}

export function writeInsightSyncContext(filePath: string, context: unknown): InsightSyncContext {
  const validated = assertInsightSyncContext(context);
  writeFileAtomicSync(filePath, `${JSON.stringify(validated, null, 2)}\n`);
  return validated;
}

export function currentInsightEditions(
  context: InsightSyncContext | null | undefined,
  cves: Iterable<string> | null | undefined,
): InsightEditions {
  if (!context || !cves || context.mode === "unavailable" || context.mode === "stale"
    || !context.edition_verified || !insightEditionUrl(context.manifest_generated_at)) return {};
  return Object.fromEntries(Array.from(cves, (cve) => [cve, context.manifest_generated_at]));
}
