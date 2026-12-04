"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/check-js-syntax.ts
var check_js_syntax_exports = {};
__export(check_js_syntax_exports, {
  checkJavaScriptSyntax: () => checkJavaScriptSyntax,
  listJavaScriptFiles: () => listJavaScriptFiles
});
module.exports = __toCommonJS(check_js_syntax_exports);
var import_node_child_process = require("node:child_process");
var import_node_fs = __toESM(require("node:fs"));
var import_node_path = __toESM(require("node:path"));
var DEFAULT_DIRS = ["scripts", "test"];
var JS_EXTENSIONS = /* @__PURE__ */ new Set([".js", ".mjs", ".cjs"]);
function toRelativePath(repoRoot, filePath) {
  return import_node_path.default.relative(repoRoot, filePath).split(import_node_path.default.sep).join("/");
}
function listJavaScriptFiles(repoRoot, dirs = DEFAULT_DIRS) {
  const files = [];
  function visit(entryPath) {
    if (!import_node_fs.default.existsSync(entryPath)) {
      return;
    }
    const stat = import_node_fs.default.statSync(entryPath);
    if (stat.isDirectory()) {
      import_node_fs.default.readdirSync(entryPath).sort().forEach((entry) => visit(import_node_path.default.join(entryPath, entry)));
      return;
    }
    if (stat.isFile() && JS_EXTENSIONS.has(import_node_path.default.extname(entryPath))) {
      files.push(entryPath);
    }
  }
  dirs.forEach((dir) => visit(import_node_path.default.join(repoRoot, dir)));
  return files.sort((a, b) => toRelativePath(repoRoot, a).localeCompare(toRelativePath(repoRoot, b)));
}
function checkJavaScriptSyntax(options = {}) {
  const { repoRoot = import_node_path.default.join(__dirname, ".."), files } = options;
  const targets = files || listJavaScriptFiles(repoRoot);
  const checkedFiles = [];
  const failures = [];
  targets.forEach((filePath) => {
    const absolutePath = import_node_path.default.isAbsolute(filePath) ? filePath : import_node_path.default.join(repoRoot, filePath);
    const relativePath = toRelativePath(repoRoot, absolutePath);
    checkedFiles.push(relativePath);
    const result = (0, import_node_child_process.spawnSync)(process.execPath, ["--check", absolutePath], {
      encoding: "utf8"
    });
    if (result.status !== 0) {
      const details = (result.stderr || result.stdout || "").trim();
      failures.push(`${relativePath}: ${details}`);
    }
  });
  if (!files) {
    const tsconfigPath = import_node_path.default.join(repoRoot, "tsconfig.json");
    const tscBin = import_node_path.default.join(
      repoRoot,
      "node_modules",
      ".bin",
      process.platform === "win32" ? "tsc.cmd" : "tsc"
    );
    if (import_node_fs.default.existsSync(tsconfigPath) && import_node_fs.default.existsSync(tscBin)) {
      const tscResult = (0, import_node_child_process.spawnSync)(tscBin, ["--noEmit", "-p", tsconfigPath], {
        cwd: repoRoot,
        encoding: "utf8"
      });
      if (tscResult.status !== 0) {
        const details = (tscResult.stderr || tscResult.stdout || "").trim();
        failures.push(`tsconfig.json (tsc --noEmit): ${details}`);
      }
    }
    const buildScriptPath = import_node_path.default.join(repoRoot, "scripts", "build-ts.mjs");
    const srcDir = import_node_path.default.join(repoRoot, "src");
    if (import_node_fs.default.existsSync(buildScriptPath) && import_node_fs.default.existsSync(srcDir)) {
      const syncResult = (0, import_node_child_process.spawnSync)(process.execPath, [buildScriptPath, "--check"], {
        cwd: repoRoot,
        encoding: "utf8"
      });
      if (syncResult.status !== 0) {
        const details = (syncResult.stderr || syncResult.stdout || "").trim();
        failures.push(`scripts/build-ts.mjs --check: ${details}`);
      }
    }
    const publicationBuildPath = import_node_path.default.join(repoRoot, "publication", "build.mjs");
    const esbuildDir = import_node_path.default.join(repoRoot, "node_modules", "esbuild");
    if (import_node_fs.default.existsSync(publicationBuildPath) && import_node_fs.default.existsSync(tscBin) && import_node_fs.default.existsSync(esbuildDir)) {
      for (const flag of ["--typecheck", "--check"]) {
        const pubResult = (0, import_node_child_process.spawnSync)(process.execPath, [publicationBuildPath, flag], {
          cwd: repoRoot,
          encoding: "utf8"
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
    checkedFiles
  };
}
function runCli() {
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  checkJavaScriptSyntax,
  listJavaScriptFiles
});
