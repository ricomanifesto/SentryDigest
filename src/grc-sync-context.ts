import fs from "node:fs";
import { Predicate, Result, Schema, isPlainObject, writeFileAtomicSync } from "./effect-runtime";
import { GRC_REPORT_URLS, type CurrentGrcFindings } from "./current-grc-findings";

const SCHEMA_VERSION = 1;

const GrcSyncModeSchema = Schema.Literals([
  "current",
  "retained",
  "stale",
  "unavailable",
]);
export type GrcSyncMode = typeof GrcSyncModeSchema["Type"];

const UtcTimestampSchema = Schema.String.pipe(
  Schema.check(
    Schema.makeFilter((value) => value.endsWith("Z") && Number.isFinite(Date.parse(value))),
  ),
);

const ReportDateSchema = Schema.String.pipe(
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

const SnapshotGrcSyncContextSchema = Schema.Struct({
  schema_version: Schema.Literal(SCHEMA_VERSION),
  mode: Schema.Literals(["current", "retained", "stale"]),
  checked_at: UtcTimestampSchema,
  report_date: ReportDateSchema,
  manifest_generated_at: UtcTimestampSchema,
  report_url: Schema.String.pipe(
    Schema.check(Schema.makeFilter((value) => GRC_REPORT_URLS.includes(value))),
  ),
});

const UnavailableGrcSyncContextSchema = Schema.Struct({
  schema_version: Schema.Literal(SCHEMA_VERSION),
  mode: Schema.Literal("unavailable"),
  checked_at: UtcTimestampSchema,
  report_date: Schema.Null,
  manifest_generated_at: Schema.Null,
  report_url: Schema.Null,
});

/** @public */
export const GrcSyncContextSchema = Schema.Union([
  SnapshotGrcSyncContextSchema,
  UnavailableGrcSyncContextSchema,
]);
export type GrcSyncContext = typeof GrcSyncContextSchema["Type"];

const EXPECTED_KEYS = [
  "checked_at",
  "manifest_generated_at",
  "mode",
  "report_date",
  "report_url",
  "schema_version",
];

const decodeMode = Schema.decodeUnknownResult(GrcSyncModeSchema);
const decodeUtcTimestamp = Schema.decodeUnknownResult(UtcTimestampSchema);
const decodeReportDate = Schema.decodeUnknownResult(ReportDateSchema);
const decodeContext = Schema.decodeUnknownResult(GrcSyncContextSchema);

export function assertGrcSyncContext(value: unknown): GrcSyncContext {
  if (!isPlainObject(value)) {
    throw new Error("GRCInsight sync context must be a JSON object");
  }
  if (JSON.stringify(Object.keys(value).sort()) !== JSON.stringify(EXPECTED_KEYS)) {
    throw new Error("GRCInsight sync context has an unexpected shape");
  }
  if (value.schema_version !== SCHEMA_VERSION || Result.isFailure(decodeMode(value.mode))) {
    throw new Error("GRCInsight sync context must use schema version 1 and a known mode");
  }
  if (Result.isFailure(decodeUtcTimestamp(value.checked_at))) {
    throw new Error("GRCInsight sync context checked_at must be a UTC timestamp");
  }

  const hasSnapshot = value.mode !== "unavailable";
  if (hasSnapshot) {
    if (
      Result.isFailure(decodeUtcTimestamp(value.manifest_generated_at))
      || Result.isFailure(decodeReportDate(value.report_date))
    ) {
      throw new Error("GRCInsight sync context snapshot provenance is invalid");
    }
    if (!Predicate.isString(value.report_url)) {
      throw new Error("GRCInsight sync context snapshot provenance is invalid");
    }
    if (!GRC_REPORT_URLS.includes(value.report_url)) {
      throw new Error("GRCInsight sync context snapshot provenance must include the canonical GRCInsight report");
    }
  } else if (
    value.manifest_generated_at !== null
    || value.report_date !== null
    || value.report_url !== null
  ) {
    throw new Error("Unavailable GRCInsight sync context cannot claim snapshot provenance");
  }

  if (Result.isFailure(decodeContext(value))) {
    throw new Error("GRCInsight sync context has an unexpected shape");
  }

  return value as unknown as GrcSyncContext;
}

export function createGrcSyncContext(options: {
  readonly mode: GrcSyncMode;
  readonly checkedAt: Date | string | number;
  readonly manifest?: CurrentGrcFindings | null;
}): GrcSyncContext {
  const { mode, checkedAt, manifest = null } = options;
  return assertGrcSyncContext({
    schema_version: SCHEMA_VERSION,
    mode,
    checked_at: new Date(checkedAt).toISOString(),
    report_date: manifest?.report_date ?? null,
    manifest_generated_at: manifest?.generated_at ?? null,
    report_url: manifest?.report_url ?? null,
  });
}

export function loadGrcSyncContext(filePath: string): GrcSyncContext {
  return assertGrcSyncContext(JSON.parse(fs.readFileSync(filePath, "utf8")));
}

export function writeGrcSyncContext(filePath: string, context: unknown): GrcSyncContext {
  const validated = assertGrcSyncContext(context);
  writeFileAtomicSync(filePath, `${JSON.stringify(validated, null, 2)}\n`);
  return validated;
}
