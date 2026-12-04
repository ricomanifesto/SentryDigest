import { Predicate, Schema } from "./effect-runtime";

const DAY_MS = 24 * 60 * 60 * 1000;
export const SOURCE_STALE_AFTER_DAYS = 30;

export const SourceHealthStatusSchema = Schema.Literals([
  "active",
  "quiet",
  "stale",
  "unobserved",
]);
export type SourceHealthStatus = typeof SourceHealthStatusSchema["Type"];

export const SourceHealthEntrySchema = Schema.Struct({
  name: Schema.String,
  itemCount: Schema.Int,
  lastContributedAt: Schema.NullOr(Schema.String),
});
export type SourceHealthEntry = typeof SourceHealthEntrySchema["Type"];

export const DescribedSourceHealthSchema = Schema.Struct({
  name: Schema.String,
  itemCount: Schema.Int,
  lastContributedAt: Schema.NullOr(Schema.String),
  status: SourceHealthStatusSchema,
  quietForDays: Schema.NullOr(Schema.Int),
});
export type DescribedSourceHealth = typeof DescribedSourceHealthSchema["Type"];

export interface SourceRecordInput {
  readonly name: string;
  readonly enabled?: boolean;
  lastContributedAt?: string | null;
}

export interface SourceContribution {
  readonly name: string;
  readonly lastContributedAt: string | null;
}

export interface HealthArticleInput {
  readonly source?: unknown;
  readonly date?: unknown;
}

export function normalizeContributionTimestamp(value: unknown): string | null {
  if (!value) {
    return null;
  }

  const timestamp = new Date(value as string | number | Date).getTime();
  return Number.isFinite(timestamp) && timestamp > 0
    ? new Date(timestamp).toISOString()
    : null;
}

export function newestContributionTimestamp(values: ReadonlyArray<unknown>): string | null {
  const timestamps = values
    .map(normalizeContributionTimestamp)
    .filter((value): value is string => value !== null)
    .map((value) => new Date(value).getTime());

  if (timestamps.length === 0) {
    return null;
  }

  return new Date(Math.max(...timestamps)).toISOString();
}

export function collectSourceHealth(
  newsItems: ReadonlyArray<HealthArticleInput> = [],
  sources: ReadonlyArray<string | SourceRecordInput> = [],
): SourceHealthEntry[] {
  const sourceRecords = sources.map((source) =>
    Predicate.isString(source) ? { name: source } : source,
  );
  const counts = new Map<string, number>(sourceRecords.map((source) => [source.name, 0]));
  const articleDates = new Map<string, unknown[]>();

  newsItems.forEach((article) => {
    if (!article || !Predicate.isString(article.source)) {
      return;
    }
    counts.set(article.source, (counts.get(article.source) || 0) + 1);
    const dates = articleDates.get(article.source) || [];
    dates.push(article.date);
    articleDates.set(article.source, dates);
  });

  return sourceRecords
    .filter((source): source is SourceRecordInput => Boolean(source && Predicate.isString(source.name)))
    .map((source) => ({
      name: source.name,
      itemCount: counts.get(source.name) || 0,
      lastContributedAt: newestContributionTimestamp([
        source.lastContributedAt,
        ...(articleDates.get(source.name) || []),
      ]),
    }));
}

export function describeSourceHealth(
  sourceHealth: ReadonlyArray<SourceHealthEntry> = [],
  asOf: Date | string | number = new Date(),
): DescribedSourceHealth[] {
  const observedAt = new Date(asOf).getTime();
  if (!Number.isFinite(observedAt)) {
    throw new Error("source health observation time must be a valid date");
  }

  return sourceHealth.map((health) => {
    if (health.itemCount > 0) {
      return {
        ...health,
        status: "active" as const,
        quietForDays: 0,
      };
    }

    const lastContributedAt = normalizeContributionTimestamp(health.lastContributedAt);
    if (!lastContributedAt) {
      return {
        ...health,
        lastContributedAt: null,
        status: "unobserved" as const,
        quietForDays: null,
      };
    }

    const quietForDays = Math.floor(
      Math.max(0, observedAt - new Date(lastContributedAt).getTime()) / DAY_MS,
    );
    return {
      ...health,
      lastContributedAt,
      status: quietForDays >= SOURCE_STALE_AFTER_DAYS ? ("stale" as const) : ("quiet" as const),
      quietForDays,
    };
  });
}

export function updateSourceContributionHistory<T extends { sources?: SourceRecordInput[] }>(
  config: T,
  sourceContributions: ReadonlyArray<SourceContribution> = [],
  newsItems: ReadonlyArray<HealthArticleInput> = [],
): T {
  const observedBySource = new Map<string, string | null>(
    sourceContributions.map((contribution) => [
      contribution.name,
      contribution.lastContributedAt,
    ]),
  );
  const articleDates = new Map<string, unknown[]>();

  newsItems.forEach((article) => {
    if (!article || !Predicate.isString(article.source)) {
      return;
    }
    const dates = articleDates.get(article.source) || [];
    dates.push(article.date);
    articleDates.set(article.source, dates);
  });

  (config.sources || []).forEach((source) => {
    if (!source || source.enabled !== true || !Predicate.isString(source.name)) {
      return;
    }

    source.lastContributedAt = newestContributionTimestamp([
      source.lastContributedAt,
      observedBySource.get(source.name),
      ...(articleDates.get(source.name) || []),
    ]);
  });

  return config;
}
