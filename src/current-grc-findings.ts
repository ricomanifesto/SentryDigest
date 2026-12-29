import fs from "node:fs";
import { Predicate, Result, Schema, isPlainObject, keepKeys } from "./effect-runtime";
import { acceptedOrigins, emittedOrigin } from "./public-site";

const CURRENT_GRC_FINDINGS_SCHEMA_VERSION = 1;
// The emitted GRCInsight origin is where findings are fetched and linked;
// either configured origin is an accepted report_url during the transition.
export const GRC_REPORT_URL = emittedOrigin("GRCInsight");
export const GRC_REPORT_URLS = Object.freeze(acceptedOrigins("GRCInsight"));
export const CURRENT_GRC_FINDINGS_URL = `${GRC_REPORT_URL}current-findings.json`;
const MAX_REPORT_AGE_DAYS = 2;
const MAX_CLOCK_SKEW_MS = 5 * 60 * 1000;
const CONTROL_ID_PATTERN = /^[a-z0-9_]+$/;
const REPORTING_FRAGMENT_PATTERN = /^reporting-[0-9a-f]{12}$/;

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

const ControlIdSchema = Schema.String.pipe(Schema.check(Schema.isPattern(CONTROL_ID_PATTERN)));
const ControlsSchema = Schema.Array(ControlIdSchema).pipe(
  Schema.check(Schema.makeFilter((controls) => new Set(controls).size === controls.length)),
);

const ReportingFragmentSchema = Schema.String.pipe(
  Schema.check(Schema.isPattern(REPORTING_FRAGMENT_PATTERN)),
);

export const CurrentGrcFindingsSchema = Schema.Struct({
  schema_version: Schema.Literal(CURRENT_GRC_FINDINGS_SCHEMA_VERSION),
  report_date: UtcDateStringSchema,
  generated_at: UtcTimestampStringSchema,
  report_url: Schema.String.pipe(
    Schema.check(Schema.makeFilter((value) => GRC_REPORT_URLS.includes(value))),
  ),
  finding_count: Schema.Int.pipe(Schema.check(Schema.isGreaterThanOrEqualTo(1))),
  cited_article_count: Schema.Int.pipe(Schema.check(Schema.isGreaterThanOrEqualTo(0))),
  controls: ControlsSchema,
  reporting_fragments: Schema.Array(ReportingFragmentSchema),
}).pipe(
  Schema.check(
    Schema.makeFilter(
      (manifest) =>
        new Set(manifest.reporting_fragments).size === manifest.reporting_fragments.length
        && manifest.reporting_fragments.length === manifest.cited_article_count,
    ),
  ),
);

export type CurrentGrcFindings = typeof CurrentGrcFindingsSchema["Type"];

const EXPECTED_KEYS = [
  "cited_article_count",
  "controls",
  "finding_count",
  "generated_at",
  "report_date",
  "report_url",
  "reporting_fragments",
  "schema_version",
];

const decodeReportDate = Schema.decodeUnknownResult(UtcDateStringSchema);
const decodeGeneratedAt = Schema.decodeUnknownResult(UtcTimestampStringSchema);
const decodeFindingCount = Schema.decodeUnknownResult(
  Schema.Int.pipe(Schema.check(Schema.isGreaterThanOrEqualTo(1))),
);
const decodeCitedArticleCount = Schema.decodeUnknownResult(
  Schema.Int.pipe(Schema.check(Schema.isGreaterThanOrEqualTo(0))),
);
const decodeControls = Schema.decodeUnknownResult(ControlsSchema);
const decodeFindings = Schema.decodeUnknownResult(CurrentGrcFindingsSchema);

export function assertCurrentGrcFindings(value: unknown): CurrentGrcFindings {
  if (!isPlainObject(value)) {
    throw new Error("Current GRCInsight findings must be a JSON object");
  }

  const actualKeys = Object.keys(value).sort();
  if (JSON.stringify(actualKeys) !== JSON.stringify(EXPECTED_KEYS)) {
    throw new Error("Current GRCInsight findings has an unexpected shape");
  }
  if (value.schema_version !== CURRENT_GRC_FINDINGS_SCHEMA_VERSION) {
    throw new Error("Current GRCInsight findings must satisfy schema version 1");
  }
  if (Result.isFailure(decodeReportDate(value.report_date))) {
    throw new Error("Current GRCInsight findings report_date must be a UTC date");
  }
  if (Result.isFailure(decodeGeneratedAt(value.generated_at))) {
    throw new Error("Current GRCInsight findings generated_at must be a UTC timestamp");
  }
  if (!Predicate.isString(value.report_url) || !GRC_REPORT_URLS.includes(value.report_url)) {
    throw new Error("Current GRCInsight findings report_url must use the canonical report");
  }
  if (Result.isFailure(decodeFindingCount(value.finding_count))) {
    throw new Error("Current GRCInsight findings finding_count must be positive");
  }
  if (Result.isFailure(decodeCitedArticleCount(value.cited_article_count))) {
    throw new Error("Current GRCInsight findings cited_article_count must be non-negative");
  }
  if (Result.isFailure(decodeControls(value.controls))) {
    throw new Error("Current GRCInsight findings controls must be unique lowercase control IDs");
  }
  if (Result.isFailure(decodeFindings(value))) {
    throw new Error("Current GRCInsight findings reporting_fragments must be unique reporting fragments matching the count");
  }

  return value as unknown as CurrentGrcFindings;
}

// GRCInsight can add a field without changing the schema version. Keep only the
// fields used here, so an added one cannot stop every later refresh.
export function readPublishedGrcFindings(value: unknown): CurrentGrcFindings {
  return assertCurrentGrcFindings(keepKeys(value, EXPECTED_KEYS));
}

export function getCurrentGrcFragments(
  value: unknown,
  generatedAt: Date | string | number = new Date(),
): Set<string> | null {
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
    generatedDate.getUTCDate(),
  );
  const ageDays = Math.floor((digestDay - reportDay) / (24 * 60 * 60 * 1000));
  if (ageDays < 0 || ageDays > MAX_REPORT_AGE_DAYS) {
    return null;
  }
  return new Set(manifest.reporting_fragments);
}

export function loadCurrentGrcFindings(filePath: string): CurrentGrcFindings {
  return assertCurrentGrcFindings(JSON.parse(fs.readFileSync(filePath, "utf8")));
}
