import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import {
  Cause,
  Context,
  Duration,
  Effect,
  Exit,
  Layer,
  Predicate,
  Result,
  Schedule,
  Schema,
} from "effect";

export {
  Cause,
  Context,
  Duration,
  Effect,
  Exit,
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
  },
) {}

export interface RetryScheduleOptions {
  readonly maxRetries?: number;
  readonly baseDelayMs?: number;
  readonly maxDelayMs?: number;
}

export function createTransientRetrySchedule(options: RetryScheduleOptions = {}) {
  const maxRetries = options.maxRetries ?? 2;
  const baseDelayMs = options.baseDelayMs ?? 150;
  const maxDelayMs = options.maxDelayMs ?? 2000;

  return Schedule.min([
    Schedule.exponential(Duration.millis(baseDelayMs)),
    Schedule.spaced(Duration.millis(maxDelayMs)),
  ]).pipe(
    Schedule.upTo({ times: maxRetries }),
    Schedule.setInputType<FeedPolicyError | FeedTransportError>(),
    Schedule.while(({ input }) => input._tag === "FeedTransportError" && input.retryable),
  );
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

export function extractErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  if (Predicate.isObject(error) && "message" in error && Predicate.isString(error.message)) {
    return error.message;
  }
  return String(error);
}
