import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import esbuild from "esbuild";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "..");
const SRC_DIR = path.join(REPO_ROOT, "src");
const SCRIPTS_DIR = path.join(REPO_ROOT, "scripts");

const SHEBANG_ENTRIES = new Set([
  "build-static-artifact.ts",
  "serve-static-artifact.ts",
]);

const BUNDLED_RUNTIME_ENTRY = "effect-runtime.ts";

const EXTERNAL_PACKAGES = [
  "cheerio",
  "rss",
  "rss-parser",
  "../publication/kit/config",
  "../publication/site.json",
];

function createSiblingExternalPlugin() {
  return {
    name: "externalize-sibling-scripts",
    setup(build) {
      build.onResolve({ filter: /^effect($|\/)/ }, (args) => {
        throw new Error(
          `${args.importer} must import Effect primitives from "./effect-runtime" instead of "${args.path}"`,
        );
      });
      build.onResolve({ filter: /^\.\// }, (args) => {
        if (args.kind !== "import-statement" && args.kind !== "require-call") {
          return null;
        }
        return { path: args.path, external: true };
      });
    },
  };
}

export function listTypeScriptEntries(srcDir = SRC_DIR) {
  if (!fs.existsSync(srcDir)) {
    return [];
  }
  return fs.readdirSync(srcDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".ts") && !entry.name.endsWith(".d.ts"))
    .map((entry) => entry.name)
    .sort();
}

export async function compileEntry(entryName, srcDir = SRC_DIR) {
  const entryPath = path.join(srcDir, entryName);
  const isBundledRuntime = entryName === BUNDLED_RUNTIME_ENTRY;
  const hasShebang = SHEBANG_ENTRIES.has(entryName);

  const result = await esbuild.build({
    entryPoints: [entryPath],
    bundle: true,
    platform: "node",
    target: "node24",
    format: "cjs",
    write: false,
    charset: "utf8",
    legalComments: "none",
    sourcemap: false,
    minify: false,
    preserveSymlinks: true,
    external: isBundledRuntime ? [] : EXTERNAL_PACKAGES,
    plugins: isBundledRuntime ? [] : [createSiblingExternalPlugin()],
    banner: hasShebang ? { js: "#!/usr/bin/env node" } : undefined,
  });

  if (result.outputFiles.length !== 1) {
    throw new Error(`Expected 1 output file for ${entryName}, got ${result.outputFiles.length}`);
  }

  let output = result.outputFiles[0].text.replace(/\r\n/g, "\n");
  if (!output.endsWith("\n")) {
    output += "\n";
  }
  return output;
}

export async function buildAll({
  check = false,
  srcDir = SRC_DIR,
  scriptsDir = SCRIPTS_DIR,
} = {}) {
  const entries = listTypeScriptEntries(srcDir);
  const drifted = [];
  const built = [];

  for (const entryName of entries) {
    const outName = entryName.replace(/\.ts$/, ".js");
    const outPath = path.join(scriptsDir, outName);
    const compiled = await compileEntry(entryName, srcDir);
    const existing = fs.existsSync(outPath) ? fs.readFileSync(outPath, "utf8") : null;

    if (check) {
      if (existing !== compiled) {
        drifted.push(`scripts/${outName}`);
      }
    } else {
      fs.mkdirSync(scriptsDir, { recursive: true });
      if (existing !== compiled) {
        const tmpPath = `${outPath}.tmp-${process.pid}`;
        fs.writeFileSync(tmpPath, compiled, "utf8");
        fs.renameSync(tmpPath, outPath);
      }
      if (SHEBANG_ENTRIES.has(entryName)) {
        fs.chmodSync(outPath, 0o755);
      }
    }
    built.push(`scripts/${outName}`);
  }

  return { built, drifted };
}

async function runCli() {
  const check = process.argv.includes("--check");
  const { built, drifted } = await buildAll({ check });

  if (check) {
    if (drifted.length > 0) {
      console.error("Compiled scripts are out of sync with src/*.ts:");
      for (const file of drifted) {
        console.error(`- ${file}`);
      }
      process.exit(1);
    }
    console.log(`Build sync check passed for ${built.length} compiled scripts.`);
    return;
  }

  console.log(`Built ${built.length} compiled scripts from src/*.ts.`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  runCli().catch((error) => {
    console.error(error instanceof Error ? error.message : String(error));
    process.exit(1);
  });
}
