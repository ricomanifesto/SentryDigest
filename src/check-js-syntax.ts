import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const DEFAULT_DIRS = ["scripts", "test"];
const JS_EXTENSIONS = new Set([".js", ".mjs", ".cjs"]);

function toRelativePath(repoRoot: string, filePath: string): string {
  return path.relative(repoRoot, filePath).split(path.sep).join("/");
}

export function listJavaScriptFiles(
  repoRoot: string,
  dirs: ReadonlyArray<string> = DEFAULT_DIRS,
): string[] {
  const files: string[] = [];

  function visit(entryPath: string): void {
    if (!fs.existsSync(entryPath)) {
      return;
    }

    const stat = fs.statSync(entryPath);
    if (stat.isDirectory()) {
      fs.readdirSync(entryPath)
        .sort()
        .forEach((entry) => visit(path.join(entryPath, entry)));
      return;
    }

    if (stat.isFile() && JS_EXTENSIONS.has(path.extname(entryPath))) {
      files.push(entryPath);
    }
  }

  dirs.forEach((dir) => visit(path.join(repoRoot, dir)));
  return files.sort((a, b) => toRelativePath(repoRoot, a).localeCompare(toRelativePath(repoRoot, b)));
}

export interface SyntaxCheckOptions {
  readonly repoRoot?: string;
  readonly files?: ReadonlyArray<string>;
}

export interface SyntaxCheckResult {
  readonly valid: boolean;
  readonly failures: string[];
  readonly checkedFiles: string[];
}

export function checkJavaScriptSyntax(options: SyntaxCheckOptions = {}): SyntaxCheckResult {
  const { repoRoot = path.join(__dirname, ".."), files } = options;
  const targets = files || listJavaScriptFiles(repoRoot);
  const checkedFiles: string[] = [];
  const failures: string[] = [];

  targets.forEach((filePath) => {
    const absolutePath = path.isAbsolute(filePath) ? filePath : path.join(repoRoot, filePath);
    const relativePath = toRelativePath(repoRoot, absolutePath);
    checkedFiles.push(relativePath);

    const result = spawnSync(process.execPath, ["--check", absolutePath], {
      encoding: "utf8",
    });

    if (result.status !== 0) {
      const details = (result.stderr || result.stdout || "").trim();
      failures.push(`${relativePath}: ${details}`);
    }
  });

  if (!files) {
    const tsconfigPath = path.join(repoRoot, "tsconfig.json");
    const tscBin = path.join(
      repoRoot,
      "node_modules",
      ".bin",
      process.platform === "win32" ? "tsc.cmd" : "tsc",
    );
    if (fs.existsSync(tsconfigPath) && fs.existsSync(tscBin)) {
      const tscResult = spawnSync(tscBin, ["--noEmit", "-p", tsconfigPath], {
        cwd: repoRoot,
        encoding: "utf8",
      });
      if (tscResult.status !== 0) {
        const details = (tscResult.stderr || tscResult.stdout || "").trim();
        failures.push(`tsconfig.json (tsc --noEmit): ${details}`);
      }
    }

    const buildScriptPath = path.join(repoRoot, "scripts", "build-ts.mjs");
    const srcDir = path.join(repoRoot, "src");
    if (fs.existsSync(buildScriptPath) && fs.existsSync(srcDir)) {
      const syncResult = spawnSync(process.execPath, [buildScriptPath, "--check"], {
        cwd: repoRoot,
        encoding: "utf8",
      });
      if (syncResult.status !== 0) {
        const details = (syncResult.stderr || syncResult.stdout || "").trim();
        failures.push(`scripts/build-ts.mjs --check: ${details}`);
      }
    }

    const publicationBuildPath = path.join(repoRoot, "publication", "build.mjs");
    const esbuildDir = path.join(repoRoot, "node_modules", "esbuild");
    if (fs.existsSync(publicationBuildPath) && fs.existsSync(tscBin) && fs.existsSync(esbuildDir)) {
      for (const flag of ["--typecheck", "--check"] as const) {
        const pubResult = spawnSync(process.execPath, [publicationBuildPath, flag], {
          cwd: repoRoot,
          encoding: "utf8",
        });
        if (pubResult.status !== 0) {
          const details = (pubResult.stderr || pubResult.stdout || "").trim();
          failures.push(`publication/build.mjs ${flag}: ${details}`);
        }
      }
    }
  }

  return {
    valid: failures.length === 0,
    failures,
    checkedFiles,
  };
}

function runCli(): void {
  const result = checkJavaScriptSyntax();

  if (!result.valid) {
    console.error("JavaScript syntax check failed:");
    result.failures.forEach((failure) => console.error(`- ${failure}`));
    process.exit(1);
  }

  console.log(`JavaScript syntax check passed for ${result.checkedFiles.length} files.`);
}

if (require.main === module) {
  runCli();
}
