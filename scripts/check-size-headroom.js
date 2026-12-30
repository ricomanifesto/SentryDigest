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

// src/check-size-headroom.ts
var check_size_headroom_exports = {};
__export(check_size_headroom_exports, {
  measure: () => measure
});
module.exports = __toCommonJS(check_size_headroom_exports);
var import_node_child_process = __toESM(require("node:child_process"));
var import_node_fs = __toESM(require("node:fs"));
var import_node_os = __toESM(require("node:os"));
var import_node_path = __toESM(require("node:path"));
var import_build_static_artifact = require("./build-static-artifact");
var WARN_PERCENT = 75;
var UNLIMITED = { maxFileBytes: Number.MAX_SAFE_INTEGER, maxTotalBytes: Number.MAX_SAFE_INTEGER };
var LABELS = { maxFileBytes: "Largest file", maxTotalBytes: "Whole site" };
var AUTHOR = "github-actions[bot]";
var MARKER = "<!-- site-size-headroom -->";
var TITLE = "The site is close to a size limit";
var MIB = 2 ** 20;
function measure(source = import_node_path.default.resolve(__dirname, "..")) {
  const revision = import_node_child_process.default.execFileSync("git", ["rev-parse", "HEAD"], { cwd: source, encoding: "utf8" }).trim();
  const workspace = import_node_fs.default.mkdtempSync(import_node_path.default.join(import_node_os.default.tmpdir(), "site-size-"));
  try {
    const result = (0, import_build_static_artifact.buildStaticArtifact)({
      source,
      revision,
      output: import_node_path.default.join(workspace, "store"),
      receipts: import_node_path.default.join(workspace, "receipts"),
      limits: UNLIMITED
    });
    const { inventory } = JSON.parse(import_node_fs.default.readFileSync(result.receiptPath, "utf8"));
    const largest = inventory.reduce((a, b) => b.bytes > a.bytes ? b : a);
    return {
      revision,
      largestFile: largest.path,
      used: { maxFileBytes: largest.bytes, maxTotalBytes: result.totalBytes },
      limits: import_build_static_artifact.DEFAULT_LIMITS
    };
  } finally {
    import_node_fs.default.rmSync(workspace, { recursive: true, force: true });
  }
}
function isAnyLimitClose({ used, limits }) {
  const names = Object.keys(limits);
  if (names.length === 0 || names.length !== Object.keys(used).length) {
    throw new Error("the measurement does not cover every limit");
  }
  if (![...names.map((name) => used[name]), ...Object.values(limits)].every((size) => Number.isInteger(size) && size > 0)) {
    throw new Error("a size or a limit is not a positive whole number");
  }
  return names.some((name) => used[name] * 100 >= limits[name] * WARN_PERCENT);
}
function issueBody({ revision, largestFile, used, limits }) {
  const rows = Object.entries(limits).map(([name, limit]) => {
    const share = Math.floor(used[name] * 100 / limit);
    return `| ${LABELS[name]} | ${(used[name] / MIB).toFixed(1)} MiB | ${limit / MIB} MiB | ${share}% |`;
  });
  return [
    MARKER,
    "New reports stop being published when a limit is reached.",
    "",
    "| Limit | Used | Allowed | Share |",
    "| --- | --- | --- | --- |",
    ...rows,
    "",
    `Largest file: \`${largestFile}\`. Measured at ${revision}.`,
    "",
    "The limits are `DEFAULT_LIMITS` in `src/build-static-artifact.ts`. Raise the limit or publish less per report, then close this issue. The weekly check opens a new one if a limit is still close.",
    ""
  ].join("\n");
}
function gh(...args) {
  return import_node_child_process.default.execFileSync("gh", args, { encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] });
}
function openWarning(repository) {
  const query = `repos/${repository}/issues?state=open&creator=github-actions%5Bbot%5D&per_page=100`;
  const pages = JSON.parse(gh("api", "--paginate", "--slurp", query));
  return pages.flat().find((issue) => issue.user.login === AUTHOR && issue.body?.includes(MARKER))?.html_url;
}
function warn(record, repository) {
  if (!isAnyLimitClose(record)) return `Every limit is less than ${WARN_PERCENT}% used.`;
  const open = openWarning(repository);
  if (open) return `A limit is close. Already reported in ${open}`;
  return gh("issue", "create", "--repo", repository, "--title", TITLE, "--body", issueBody(record)).trim();
}
function runCli([action, recordPath]) {
  if (action === "measure" && recordPath) {
    const text = JSON.stringify(measure(), null, 2);
    import_node_fs.default.writeFileSync(recordPath, text);
    console.log(text);
  } else if (action === "warn" && recordPath && process.env.GITHUB_REPOSITORY) {
    console.log(warn(JSON.parse(import_node_fs.default.readFileSync(recordPath, "utf8")), process.env.GITHUB_REPOSITORY));
  } else {
    throw new Error("usage: check-size-headroom.js measure|warn <record>; warn needs GITHUB_REPOSITORY");
  }
}
if (require.main === module) {
  runCli(process.argv.slice(2));
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  measure
});
