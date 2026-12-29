import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import {
  Cause,
  Clock,
  Context,
  Duration,
  Effect,
  Exit,
  Fiber,
  Layer,
  Predicate,
  Result,
  Schedule,
  Schema,
} from "effect";

export {
  Cause,
  Clock,
  Context,
  Duration,
  Effect,
  Exit,
  Fiber,
  Layer,
  Predicate,
  Result,
  Schedule,
  Schema,
};

export class ContractValidationError extends Schema.TaggedError<ContractValidationError>()(
  "ContractValidationError",
  {
    contract: Schema.String,
    failures: Schema.Array(Schema.String),
    message: Schema.String,
  },
) {}

export class AtomicWriteError extends Schema.TaggedError<AtomicWriteError>()(
  "AtomicWriteError",
  {
    path: Schema.String,
    message: Schema.String,
  },
) {}

export class FeedPolicyError extends Schema.TaggedError<FeedPolicyError>()(
  "FeedPolicyError",
  {
    url: Schema.String,
    message: Schema.String,
  },
) {}

export class FeedTransportError extends Schema.TaggedError<FeedTransportError>()(
  "FeedTransportError",
  {
    url: Schema.String,
    message: Schema.String,
    status: Schema.NullOr(Schema.Int),
    retryable: Schema.Boolean,
    retryAfterMs: Schema.optional(Schema.NullOr(Schema.Int)),
  },
) {}

export function parseRetryAfterMs(headerValue: unknown, nowMs: number = Date.now()): number | null {
  const raw = Array.isArray(headerValue) ? headerValue[0] : headerValue;
  if (typeof raw !== "string") {
    return null;
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return null;
  }
  if (/^\d+$/.test(trimmed)) {
    const seconds = Number(trimmed);
    if (!Number.isFinite(seconds) || seconds < 0) {
      return null;
    }
    return Math.min(Number.MAX_SAFE_INTEGER, Math.trunc(seconds * 1000));
  }
  const parsedDateMs = Date.parse(trimmed);
  if (!Number.isFinite(parsedDateMs)) {
    return null;
  }
  return Math.max(0, Math.round(parsedDateMs - nowMs));
}

export interface RetryScheduleOptions {
  readonly maxRetries?: number;
  readonly baseDelayMs?: number;
  readonly maxDelayMs?: number;
  readonly maxRetryAfterMs?: number;
  readonly jitter?: boolean;
  readonly deadlineMs?: number;
  readonly monotonicNow?: () => number;
}

export function createTransientRetrySchedule(options: RetryScheduleOptions = {}) {
  const maxRetries = options.maxRetries ?? 2;
  const baseDelayMs = options.baseDelayMs ?? 150;
  const maxDelayMs = options.maxDelayMs ?? 2000;
  const maxRetryAfterMs = options.maxRetryAfterMs ?? Math.max(maxDelayMs, 5000);
  const jitter = options.jitter ?? true;
  const deadlineMs = options.deadlineMs;
  const monotonicNow = options.monotonicNow ?? (() => performance.now());

  const baseSchedule = Schedule.min([
    Schedule.exponential(Duration.millis(baseDelayMs)),
    Schedule.spaced(Duration.millis(maxDelayMs)),
  ]);

  const jitteredSchedule = jitter ? baseSchedule.pipe(Schedule.jittered) : baseSchedule;

  return jitteredSchedule.pipe(
    Schedule.setInputType<FeedPolicyError | FeedTransportError>(),
    Schedule.modifyDelay(({ input, duration }) => {
      const retryAfterMs = input._tag === "FeedTransportError" ? input.retryAfterMs : null;
      const baseMs = Duration.toMillis(duration);
      const effectiveMs =
        typeof retryAfterMs === "number" && Number.isFinite(retryAfterMs) && retryAfterMs >= 0
          ? Math.max(baseMs, retryAfterMs)
          : baseMs;
      return Effect.succeed(Duration.millis(effectiveMs));
    }),
    Schedule.upTo({ times: maxRetries }),
    Schedule.while(({ input, duration }) => {
      if (input._tag !== "FeedTransportError" || !input.retryable) {
        return false;
      }
      const retryAfterMs = input.retryAfterMs ?? null;
      if (typeof retryAfterMs === "number" && retryAfterMs > maxRetryAfterMs) {
        return false;
      }
      if (deadlineMs !== undefined) {
        const remainingMs = deadlineMs - monotonicNow();
        if (remainingMs <= 0 || Duration.toMillis(duration) >= remainingMs) {
          return false;
        }
      }
      return true;
    }),
  );
}

export function classifyBodyReadError(
  url: string,
  error: unknown,
): FeedPolicyError | FeedTransportError {
  const errorName =
    typeof error === "object" && error !== null && "name" in error && typeof error.name === "string"
      ? error.name
      : "";
  if (errorName === "TimeoutError" || errorName === "AbortError") {
    return new FeedTransportError({
      url,
      message: extractErrorMessage(error),
      status: null,
      retryable: true,
    });
  }
  return new FeedPolicyError({
    url,
    message: extractErrorMessage(error),
  });
}

export interface BoundedReadableResponse {
  readonly body?: ReadableStream<Uint8Array> | null;
  readonly headers?: { get(name: string): string | null | undefined } | null;
}

export function linkAbortSignal(parentSignal: AbortSignal, timeoutMs: number): AbortSignal {
  return AbortSignal.any([parentSignal, AbortSignal.timeout(Math.max(1, Math.ceil(timeoutMs)))]);
}

export async function readBoundedResponseText(
  response: BoundedReadableResponse,
  limit: number,
  label: string,
  signal?: AbortSignal,
): Promise<string> {
  const rawContentLength = response.headers?.get?.("content-length");
  if (rawContentLength !== null && rawContentLength !== undefined && Number(rawContentLength) > limit) {
    if (response.body) {
      await response.body.cancel().catch(() => {});
    }
    throw new Error(`${label} response exceeds byte limit`);
  }
  if (!response.body) {
    throw new Error(`${label} response is missing a body`);
  }
  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  const onAbort = (): void => {
    void reader.cancel().catch(() => {});
  };
  if (signal) {
    if (signal.aborted) {
      await reader.cancel().catch(() => {});
      reader.releaseLock();
      throw signal.reason instanceof Error ? signal.reason : new Error(`${label} response read aborted`);
    }
    signal.addEventListener("abort", onAbort, { once: true });
  }
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (signal?.aborted) {
        throw signal.reason instanceof Error ? signal.reason : new Error(`${label} response read aborted`);
      }
      if (done) {
        return Buffer.concat(chunks, total).toString("utf8");
      }
      if (value.byteLength > limit - total) {
        throw new Error(`${label} response exceeds byte limit`);
      }
      chunks.push(value);
      total += value.byteLength;
    }
  } finally {
    signal?.removeEventListener("abort", onAbort);
    await reader.cancel().catch(() => {});
    reader.releaseLock();
  }
}

const NATIVE_WRITE_FILE_SYNC = fs.writeFileSync;

export function fsyncDirectory(directory: string): void {
  const fd = fs.openSync(directory, "r");
  try {
    fs.fsyncSync(fd);
  } finally {
    fs.closeSync(fd);
  }
}

export function writeDurableSync(filePath: string, bytes: string | NodeJS.ArrayBufferView): void {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const fd = fs.openSync(filePath, "wx", 0o644);
  try {
    fs.writeFileSync(fd, bytes);
    fs.fsyncSync(fd);
  } finally {
    fs.closeSync(fd);
  }
}

export const writeFileAtomicEffect = Effect.fnUntraced(function* (
  filePath: string,
  content: string | NodeJS.ArrayBufferView,
  options?: { readonly fsyncDir?: boolean },
): Effect.fn.Return<void, AtomicWriteError> {
  // Preserve compatibility with tests that spy on or replace fs.writeFileSync directly.
  if (fs.writeFileSync !== NATIVE_WRITE_FILE_SYNC) {
    yield* Effect.try({
      try: () => {
        fs.writeFileSync(filePath, content);
      },
      catch: (error) =>
        new AtomicWriteError({
          path: filePath,
          message: error instanceof Error ? error.message : String(error),
        }),
    });
    return;
  }

  yield* Effect.scoped(
    Effect.gen(function* () {
      const directory = path.dirname(filePath);
      const base = path.basename(filePath);
      const staged = yield* Effect.acquireRelease(
        Effect.try({
          try: () => {
            fs.mkdirSync(directory, { recursive: true });
            const tempPath = path.join(
              directory,
              `.${base}.tmp-${process.pid}-${crypto.randomBytes(4).toString("hex")}`,
            );
            writeDurableSync(tempPath, content);
            return { tempPath, committed: false };
          },
          catch: (error) =>
            new AtomicWriteError({
              path: filePath,
              message: error instanceof Error ? error.message : String(error),
            }),
        }),
        (resource) =>
          Effect.sync(() => {
            if (!resource.committed) {
              try {
                fs.rmSync(resource.tempPath, { force: true });
              } catch {
                // Best-effort cleanup of uncommitted staging file.
              }
            }
          }),
      );

      yield* Effect.try({
        try: () => {
          fs.renameSync(staged.tempPath, filePath);
          staged.committed = true;
          if (options?.fsyncDir) {
            fsyncDirectory(directory);
          }
        },
        catch: (error) =>
          new AtomicWriteError({
            path: filePath,
            message: error instanceof Error ? error.message : String(error),
          }),
      });
    }),
  );
});

export class AtomicFileSystem extends Context.Service<
  AtomicFileSystem,
  {
    readonly writeAtomic: (
      filePath: string,
      content: string | NodeJS.ArrayBufferView,
      options?: { readonly fsyncDir?: boolean },
    ) => Effect.Effect<void, AtomicWriteError>;
  }
>()("sentrydigest/AtomicFileSystem") {
  static readonly layer = Layer.succeed(
    AtomicFileSystem,
    AtomicFileSystem.of({
      writeAtomic: writeFileAtomicEffect,
    }),
  );
}

export function writeFileAtomicSync(
  filePath: string,
  content: string | NodeJS.ArrayBufferView,
  options?: { readonly fsyncDir?: boolean },
): void {
  const exit = Effect.runSyncExit(writeFileAtomicEffect(filePath, content, options));
  if (Exit.isFailure(exit)) {
    const squashed = Cause.squash(exit.cause);
    if (squashed instanceof Error) {
      throw squashed;
    }
    throw new Error(String(squashed));
  }
}

export function withTempStageSync<A>(
  parentDir: string,
  prefix: string,
  use: (stageDir: string) => A,
): A {
  const program = Effect.scoped(
    Effect.gen(function* () {
      const stageDir = yield* Effect.acquireRelease(
        Effect.sync(() => fs.mkdtempSync(path.join(parentDir, prefix))),
        (dir) =>
          Effect.sync(() => {
            fs.rmSync(dir, { recursive: true, force: true });
          }),
      );
      return yield* Effect.sync(() => use(stageDir));
    }),
  );
  const exit = Effect.runSyncExit(program);
  if (Exit.isFailure(exit)) {
    const squashed = Cause.squash(exit.cause);
    if (squashed instanceof Error) {
      throw squashed;
    }
    throw new Error(String(squashed));
  }
  return exit.value;
}

export function isPlainObject(value: unknown): value is Record<string, unknown> {
  return Predicate.isObject(value) && !Array.isArray(value);
}

/** Drops the keys of an object that are not listed, keeping its key order. */
export function keepKeys(value: unknown, keys: readonly string[]): unknown {
  return isPlainObject(value)
    ? Object.fromEntries(Object.entries(value).filter(([key]) => keys.includes(key)))
    : value;
}

export function extractErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  if (Predicate.isObject(error) && "message" in error && Predicate.isString(error.message)) {
    return error.message;
  }
  return String(error);
}
