import { Predicate, Result, Schema, isPlainObject } from "./effect-runtime";
import { isValidHttpUrl, normalizeSourceName } from "./source-config-contract";
import { isVirtualEventPromotion } from "./feed-content-policy";

export function isValidDate(value: unknown): boolean {
  if (value === null || value === undefined || value === "") {
    return false;
  }
  return !Number.isNaN(new Date(value as string | number | Date).getTime());
}

export const ValidDateValueSchema = Schema.Union([
  Schema.String,
  Schema.Date,
  Schema.Number,
]).pipe(
  Schema.check(Schema.makeFilter((value) => isValidDate(value))),
);

export const NewsArticleSchema = Schema.Struct({
  title: Schema.NonEmptyString,
  link: Schema.String.pipe(Schema.check(Schema.makeFilter((value) => isValidHttpUrl(value)))),
  date: ValidDateValueSchema,
  source: Schema.String.pipe(
    Schema.check(Schema.makeFilter((value) => normalizeSourceName(value) !== null)),
  ),
  summary: Schema.optionalKey(Schema.String),
  firstSeen: Schema.optionalKey(ValidDateValueSchema),
});

export type NewsArticle = {
  readonly title: string;
  readonly link: string;
  readonly date: string | Date;
  readonly source: string;
  readonly summary?: string;
  readonly firstSeen?: string | Date;
  readonly id?: string;
};

export const NewsDataSchema = Schema.NonEmptyArray(NewsArticleSchema);

const decodeValidDate = Schema.decodeUnknownResult(ValidDateValueSchema);

function collectNewsDataCollectionFailures(
  newsData: ReadonlyArray<unknown>,
  maxNewsItems: number,
): string[] {
  const failures: string[] = [];

  if (newsData.length === 0) {
    failures.push("news-data.json must be a non-empty array");
  }

  if (newsData.length > maxNewsItems) {
    failures.push(`news-data.json has ${newsData.length} items, which exceeds maxNewsItems ${maxNewsItems}`);
  }

  const links = new Set<string>();
  newsData.forEach((item, index) => {
    const label = `news-data.json item ${index + 1}`;
    if (!isPlainObject(item)) {
      return;
    }

    if (Predicate.isString(item.link) && item.link && isValidHttpUrl(item.link)) {
      if (links.has(item.link)) {
        failures.push(`${label} duplicates link ${item.link}`);
      } else {
        links.add(item.link);
      }
    }

    const previousItem = newsData[index - 1];
    if (
      index > 0
      && isPlainObject(previousItem)
      && isValidDate(previousItem.date)
      && isValidDate(item.date)
      && new Date(item.date as string | Date).getTime()
        > new Date(previousItem.date as string | Date).getTime()
    ) {
      failures.push(`${label} is newer than the previous item; news-data.json must be newest-first`);
    }
  });

  return failures;
}

function collectNewsDataItemFailures(
  item: unknown,
  index: number,
  enabledSourceNames: ReadonlySet<string>,
): string[] {
  const failures: string[] = [];
  const label = `news-data.json item ${index + 1}`;
  if (!isPlainObject(item)) {
    failures.push(`${label} must be an object`);
    return failures;
  }

  if (!item.title || !Predicate.isString(item.title)) {
    failures.push(`${label} must have a string title`);
  }
  if (isVirtualEventPromotion(item)) {
    failures.push(`${label} is a virtual event promotion and must be excluded as a whole record`);
  }
  if (!item.link || !isValidHttpUrl(item.link)) {
    failures.push(`${label} must have an http(s) link`);
  }
  if (!item.date || Result.isFailure(decodeValidDate(item.date))) {
    failures.push(`${label} must have a valid date`);
  }
  if (item.firstSeen !== undefined && Result.isFailure(decodeValidDate(item.firstSeen))) {
    failures.push(`${label} firstSeen must be a valid timestamp when present`);
  }

  const normalizedSourceName = normalizeSourceName(item.source);
  if (!item.source || !Predicate.isString(item.source)) {
    failures.push(`${label} must have a string source`);
  } else if (!normalizedSourceName) {
    failures.push(`${label} must have a non-empty string source`);
  } else if (enabledSourceNames.size > 0 && !enabledSourceNames.has(item.source)) {
    failures.push(`${label} source "${item.source}" must match an enabled RSS source`);
  }

  if (item.summary !== undefined && !Predicate.isString(item.summary)) {
    failures.push(`${label} summary must be a string when present`);
  }

  return failures;
}

export function collectNewsDataFailures(
  newsData: unknown,
  enabledRssSources: ReadonlyArray<{ readonly name: string }> = [],
  maxNewsItems: number = Number.POSITIVE_INFINITY,
): string[] {
  if (!Array.isArray(newsData)) {
    return ["news-data.json must be an array"];
  }

  const enabledSourceNames = new Set(enabledRssSources.map((source) => source.name));

  return [
    ...collectNewsDataCollectionFailures(newsData, maxNewsItems),
    ...newsData.flatMap((item, index) =>
      collectNewsDataItemFailures(item, index, enabledSourceNames),
    ),
  ];
}

export function assertNewsDataContract(
  newsData: unknown,
  enabledRssSources: ReadonlyArray<{ readonly name: string }> = [],
  maxNewsItems: number = Number.POSITIVE_INFINITY,
): void {
  const failures = collectNewsDataFailures(newsData, enabledRssSources, maxNewsItems);

  if (failures.length > 0) {
    throw new Error(failures.join("; "));
  }
}
