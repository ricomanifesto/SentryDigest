import crypto from "node:crypto";
import { Result, Schema } from "./effect-runtime";

const ReportingArticleUrlSchema = Schema.String.pipe(
  Schema.check(
    Schema.makeFilter((value) => {
      let parsed: URL;
      try {
        parsed = new URL(value.trim());
      } catch {
        return "Reporting links must use an absolute http or https URL";
      }
      if (
        !["http:", "https:"].includes(parsed.protocol)
        || !parsed.hostname
        || parsed.username
        || parsed.password
      ) {
        return "Reporting links must use an absolute http or https URL without credentials";
      }
      return true;
    }),
  ),
);

const decodeReportingUrl = Schema.decodeUnknownResult(ReportingArticleUrlSchema);

export function normalizeArticleUrl(value: unknown): string {
  const raw = String(value ?? "").trim();
  const decoded = decodeReportingUrl(raw);
  if (Result.isFailure(decoded)) {
    let parsed: URL;
    try {
      parsed = new URL(raw);
    } catch {
      throw new Error("Reporting links must use an absolute http or https URL");
    }
    if (
      !["http:", "https:"].includes(parsed.protocol)
      || !parsed.hostname
      || parsed.username
      || parsed.password
    ) {
      throw new Error("Reporting links must use an absolute http or https URL without credentials");
    }
  }
  const parsed = new URL(raw);
  parsed.hash = "";
  return parsed.toString();
}

export function articleFragment(value: unknown): string {
  const normalized = normalizeArticleUrl(value);
  return `reporting-${crypto.createHash("sha256").update(normalized).digest("hex").slice(0, 12)}`;
}

/** @public */
export function articleSourceKey(value: unknown): string {
  const normalized = normalizeArticleUrl(value);
  return `source-${crypto.createHash("sha256").update(normalized).digest("hex").slice(0, 12)}`;
}
