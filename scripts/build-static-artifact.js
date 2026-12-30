#!/usr/bin/env node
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

// src/build-static-artifact.ts
var build_static_artifact_exports = {};
__export(build_static_artifact_exports, {
  DEFAULT_LIMITS: () => DEFAULT_LIMITS,
  DEPLOY_CONFIG: () => DEPLOY_CONFIG,
  StaticArtifactError: () => StaticArtifactError,
  assertDeployLayout: () => assertDeployLayout,
  assertPublicPath: () => assertPublicPath,
  assertWellFormedXml: () => assertWellFormedXml,
  buildStaticArtifact: () => buildStaticArtifact,
  classifyTrackedPath: () => classifyTrackedPath,
  inventoryOf: () => inventoryOf,
  readCurrentBuild: () => readCurrentBuild
});
module.exports = __toCommonJS(build_static_artifact_exports);
var import_node_child_process = __toESM(require("node:child_process"));
var import_node_crypto = __toESM(require("node:crypto"));
var import_node_fs = __toESM(require("node:fs"));
var import_node_module = require("node:module");
var import_node_os = __toESM(require("node:os"));
var import_node_path = __toESM(require("node:path"));
var import_node_util = require("node:util");
var import_effect_runtime = require("./effect-runtime");
var SITE = "SentryDigest";
var DEPLOY_CONFIG = Object.freeze({ version: 3 });
var DEFAULT_LIMITS = Object.freeze({
  maxFileBytes: 4 * 1024 * 1024,
  maxTotalBytes: 192 * 1024 * 1024
});
var REQUIRED_FILES = Object.freeze([
  "LICENSE",
  "archive/index.html",
  "config/news-sources.json",
  "connections-30d.json",
  "contracts/digest-bundle-v1.json",
  "contracts/exploitation-signals-v1.json",
  "contracts/portfolio-primitives-v1.json",
  "contracts/portfolio-primitives-v2.json",
  "contracts/portfolio-primitives-v3.json",
  "contracts/portfolio-primitives-v4.json",
  "contracts/portfolio-primitives-v5.json",
  "contracts/portfolio-primitives-v6.json",
  "contracts/reporting-connections-v1.json",
  "contracts/reporting-identity-v1.json",
  "cve-discovery-leads.json",
  "cve-signals.json",
  "digest-bundle.json",
  "feed-info.json",
  "feed.xml",
  "grcinsight-context.json",
  "index.html",
  "index.md",
  "llms.txt",
  "news-data.json",
  "robots.txt",
  "sentryinsight-context.json",
  "sentryinsight-findings.json",
  "site.webmanifest",
  "sitemap.xml"
]);
var OPTIONAL_PUBLIC_FILES = Object.freeze(/* @__PURE__ */ new Set(["grcinsight-findings.json"]));
var DATED_ISSUE_FILE = /^archive\/(\d{4}-\d{2}-\d{2})\/index\.(html|json)$/;
var PUBLIC_PREFIXES = Object.freeze(["assets/"]);
var EXCLUDED_FILES = Object.freeze(
  /* @__PURE__ */ new Set([
    ".gitignore",
    "ARCHITECTURE.md",
    "DECISIONS.md",
    "README.md",
    "SECURITY.md",
    "contracts/README.md",
    "contracts/digest-bundle-verifier-v1.py",
    "contracts/exploitation-signals-verifier-v1.py",
    "contracts/portfolio-primitives-verifier-v1.py",
    "contracts/portfolio-primitives-verifier-v2.py",
    "contracts/portfolio-primitives-verifier-v3.py",
    "contracts/portfolio-primitives-verifier-v4.py",
    "contracts/portfolio-primitives-verifier-v5.py",
    "contracts/portfolio-primitives-verifier-v6.py",
    "contracts/reporting-connections-verifier-v1.py",
    "contracts/reporting-identity-verifier-v1.py",
    "eslint.config.mjs",
    "package-lock.json",
    "package.json",
    "playwright.artifact.config.js",
    "playwright.config.js",
    "pyproject.toml",
    "tsconfig.json"
  ])
);
var EXCLUDED_PREFIXES = Object.freeze([
  ".github/",
  "evals/",
  "publication/",
  "scripts/",
  "src/",
  "test/",
  "tests/"
]);
var PRIVATE_NAMES = /* @__PURE__ */ new Set([
  "__pycache__",
  "agent-instructions.md",
  "agent.md",
  "agent_instructions.md",
  "agents.md",
  "assistant-instructions.md",
  "assistant_instructions.md",
  "claude.md",
  "copilot-instructions.md",
  "gemini.md",
  "node_modules",
  "playwright-report",
  "test-results",
  "thumbs.db",
  "venv"
]);
var IMPLEMENTATION_FILE = /(\.(py|go|sh|ya?ml|toml|lock|map)|^package(-lock)?\.json)$/i;
var PRIVATE_EVIDENCE = /(receipt|screenshot|\.log$)/i;
var FULL_COMMIT_ID = /^([0-9a-f]{40}|[0-9a-f]{64})$/;
var VALIDATOR = "scripts/validate-artifacts.js";
var TOOL_ROOT = import_node_path.default.resolve(__dirname, "..");
var POINTER = "current.json";
var LOCK = ".lock";
var STAGING_PREFIX = ".staging-";
var StaticArtifactError = class extends Error {
};
function fail(message) {
  throw new StaticArtifactError(message);
}
function classifyTrackedPath(relativePath) {
  if (EXCLUDED_FILES.has(relativePath) || EXCLUDED_PREFIXES.some((prefix) => relativePath.startsWith(prefix))) {
    return "exclude";
  }
  if (REQUIRED_FILES.includes(relativePath) || OPTIONAL_PUBLIC_FILES.has(relativePath) || DATED_ISSUE_FILE.test(relativePath) || PUBLIC_PREFIXES.some((prefix) => relativePath.startsWith(prefix))) {
    return "include";
  }
  return null;
}
function assertPublicPath(relativePath, options) {
  const allowedDotFiles = options?.allowedDotFiles;
  const segments = relativePath.split("/");
  if (import_node_path.default.isAbsolute(relativePath) || relativePath.includes("\\") || /[\0\r\n]/.test(relativePath)) {
    fail(`${relativePath} is not a safe relative path`);
  }
  for (const segment of segments) {
    if (!segment || segment === "." || segment === "..") {
      fail(`${relativePath} escapes the artifact root`);
    }
    if (segment.startsWith(".") && !allowedDotFiles?.has(relativePath)) {
      fail(`${relativePath} is a dot path and must not be published`);
    }
    if (PRIVATE_NAMES.has(segment.toLowerCase())) {
      fail(`${relativePath} is a private or implementation path and must not be published`);
    }
  }
  if (relativePath.toLowerCase().startsWith("docs/notes/")) {
    fail(`${relativePath} is a private or implementation path and must not be published`);
  }
  const name = segments.at(-1);
  if (IMPLEMENTATION_FILE.test(name)) {
    fail(`${relativePath} is an implementation file and must not be published`);
  }
  if (PRIVATE_EVIDENCE.test(name)) {
    fail(`${relativePath} looks like private evidence (receipt, log or screenshot)`);
  }
}
function sha256(bytes) {
  return import_node_crypto.default.createHash("sha256").update(bytes).digest("hex");
}
function gitBlobId(objectFormat, bytes) {
  return import_node_crypto.default.createHash(objectFormat).update(`blob ${bytes.length}\0`).update(bytes).digest("hex");
}
function inventoryDigest(inventory) {
  return sha256(inventory.map((entry) => `${entry.sha256} ${entry.bytes} ${entry.path}
`).join(""));
}
function comparePaths(left, right) {
  return Buffer.compare(Buffer.from(left), Buffer.from(right));
}
function realpathOfNearest(target) {
  const missing = [];
  let current = import_node_path.default.resolve(target);
  while (!import_node_fs.default.existsSync(current)) {
    missing.unshift(import_node_path.default.basename(current));
    current = import_node_path.default.dirname(current);
  }
  return import_node_path.default.join(import_node_fs.default.realpathSync(current), ...missing);
}
function isWithin(child, parent) {
  const relative = import_node_path.default.relative(parent, child);
  return relative === "" || !relative.startsWith("..") && !import_node_path.default.isAbsolute(relative);
}
function createGit(source, commands) {
  const run = (args, options = {}) => {
    const argv = ["git", ...args];
    try {
      const output = import_node_child_process.default.execFileSync("git", args, {
        cwd: source,
        encoding: options.encoding === "buffer" ? void 0 : options.encoding || "utf8",
        input: options.input,
        maxBuffer: 256 * 1024 * 1024,
        stdio: ["pipe", "pipe", "pipe"]
      });
      commands.push({ argv, exit_status: 0 });
      return output;
    } catch (error) {
      const err = error;
      commands.push({ argv, exit_status: typeof err.status === "number" ? err.status : 1 });
      if (options.allowFailure) {
        return null;
      }
      fail(`${argv.join(" ")} failed: ${String(err.stderr || err.message).trim()}`);
    }
  };
  return run;
}
function resolveRevision(git, source, revision) {
  if (!FULL_COMMIT_ID.test(String(revision))) {
    fail(`revision must be a full commit id, got ${JSON.stringify(revision)}`);
  }
  const rev = String(revision);
  const resolved = git(["rev-parse", "--verify", "--quiet", `${rev}^{commit}`], { allowFailure: true });
  if (!resolved || resolved.trim() !== rev) {
    fail(`${rev} is not a commit in ${source}`);
  }
  return rev;
}
function readTree(git, revision) {
  return git(["ls-tree", "-r", "-z", "--full-tree", revision]).split("\0").filter(Boolean).map((line) => {
    const tab = line.indexOf("	");
    const [mode, type, oid] = line.slice(0, tab).split(" ");
    return { mode, type, oid, path: line.slice(tab + 1) };
  });
}
function selectPublishedEntries(entries, revision) {
  const included = [];
  const excluded = [];
  for (const entry of entries) {
    const classification = classifyTrackedPath(entry.path);
    if (classification === "exclude") {
      excluded.push(entry.path);
      continue;
    }
    if (classification !== "include") {
      fail(`${entry.path} is tracked at ${revision} but is neither published nor excluded; classify it before building`);
    }
    if (entry.mode === "120000") {
      fail(`${entry.path} is a symlink at the pinned revision; symlinks are refused`);
    }
    if (entry.type !== "blob" || !["100644", "100755"].includes(entry.mode)) {
      fail(`${entry.path} has unsupported mode ${entry.mode} at the pinned revision`);
    }
    assertPublicPath(entry.path);
    included.push(entry);
  }
  const publishedPaths = new Set(included.map((entry) => entry.path));
  for (const required of REQUIRED_FILES) {
    if (!publishedPaths.has(required)) {
      fail(`${required} is required at revision ${revision}`);
    }
  }
  const issueDates = /* @__PURE__ */ new Set();
  for (const entry of included) {
    const match = entry.path.match(DATED_ISSUE_FILE);
    if (match) issueDates.add(match[1]);
  }
  if (issueDates.size === 0) {
    fail(`at least one dated archive issue is required at revision ${revision}`);
  }
  for (const issueDate of issueDates) {
    for (const name of ["index.html", "index.json"]) {
      if (!publishedPaths.has(`archive/${issueDate}/${name}`)) {
        fail(`archive/${issueDate}/${name} is required alongside the other file of that dated issue`);
      }
    }
  }
  return {
    included: included.sort((left, right) => comparePaths(left.path, right.path)),
    excluded: excluded.sort(comparePaths)
  };
}
function readPinnedBytes(options) {
  const { git, source, revision, objectFormat, entries, limits } = options;
  const indexDiffers = new Set(
    git(["diff-index", "--cached", "-z", "--name-only", revision, "--"]).split("\0").filter(Boolean)
  );
  let totalBytes = 0;
  return entries.map((entry) => {
    if (indexDiffers.has(entry.path)) {
      fail(`${entry.path}: index differs from pinned revision ${revision}`);
    }
    const filePath = import_node_path.default.join(source, ...entry.path.split("/"));
    let stats;
    try {
      stats = import_node_fs.default.lstatSync(filePath);
    } catch (error) {
      if (error.code === "ENOENT") {
        fail(`${entry.path} is tracked at ${revision} but missing from the source tree`);
      }
      throw error;
    }
    if (!stats.isFile()) {
      fail(`${entry.path} is not a regular file on disk; symlinks are refused`);
    }
    const bytes = import_node_fs.default.readFileSync(filePath);
    if (gitBlobId(objectFormat, bytes) !== entry.oid) {
      fail(`${entry.path} differs from pinned revision ${revision} on disk`);
    }
    if (bytes.length > limits.maxFileBytes) {
      fail(`${entry.path} is ${bytes.length} bytes, which exceeds the ${limits.maxFileBytes}-byte file ceiling`);
    }
    totalBytes += bytes.length;
    if (totalBytes > limits.maxTotalBytes) {
      fail(`artifact total of at least ${totalBytes} bytes exceeds the ${limits.maxTotalBytes}-byte ceiling`);
    }
    return { path: entry.path, bytes };
  });
}
function readPinnedBlobs(git, oids) {
  if (oids.length === 0) return [];
  const output = git(["cat-file", "--batch"], { input: `${oids.join("\n")}
`, encoding: "buffer" });
  const blobs = [];
  let offset = 0;
  for (const oid of oids) {
    const newline = output.indexOf(10, offset);
    const [headerOid, type, size] = output.subarray(offset, newline).toString("utf8").split(" ");
    if (headerOid !== oid || type !== "blob") {
      fail(`git object ${oid} is not a readable blob`);
    }
    const start = newline + 1;
    blobs.push(output.subarray(start, start + Number(size)));
    offset = start + Number(size) + 1;
  }
  return blobs;
}
function xmlNotWellFormed(relativePath, reason) {
  fail(`${relativePath} is not well-formed XML: ${reason}`);
}
var XML_NAME = /^[A-Za-z_:][-A-Za-z0-9_:.]*/;
var XML_SPACE = "[ \\t\\r\\n]";
var XML_ONLY_SPACE = new RegExp(`^${XML_SPACE}*$`);
var XML_ATTRIBUTE = new RegExp(
  `^${XML_SPACE}+([A-Za-z_:][-A-Za-z0-9_:.]*)${XML_SPACE}*=${XML_SPACE}*("[^"<]*"|'[^'<]*')`
);
var XML_DECLARATION = new RegExp(
  `^<\\?xml${XML_SPACE}+version${XML_SPACE}*=${XML_SPACE}*(["'])1\\.[0-9]+\\1(${XML_SPACE}+encoding${XML_SPACE}*=${XML_SPACE}*(["'])[A-Za-z][-A-Za-z0-9._]*\\3)?(${XML_SPACE}+standalone${XML_SPACE}*=${XML_SPACE}*(["'])(yes|no)\\5)?${XML_SPACE}*\\?>`
);
var XML_PREDEFINED_ENTITIES = /* @__PURE__ */ new Set(["amp", "apos", "gt", "lt", "quot"]);
function isXmlChar(codePoint) {
  return codePoint === 9 || codePoint === 10 || codePoint === 13 || codePoint >= 32 && codePoint <= 55295 || codePoint >= 57344 && codePoint <= 65533 || codePoint >= 65536 && codePoint <= 1114111;
}
function assertXmlReferences(segment, relativePath, where) {
  for (let index = segment.indexOf("&"); index !== -1; index = segment.indexOf("&", index + 1)) {
    const reference = segment.slice(index + 1).match(/^(#[0-9]+|#x[0-9A-Fa-f]+|[A-Za-z_:][-A-Za-z0-9_:.]*);/);
    if (!reference) {
      xmlNotWellFormed(relativePath, `malformed or unescaped "&" in ${where}`);
    }
    const body = reference[1];
    if (body.startsWith("#")) {
      const codePoint = body[1] === "x" ? Number.parseInt(body.slice(2), 16) : Number.parseInt(body.slice(1), 10);
      if (!isXmlChar(codePoint)) {
        xmlNotWellFormed(relativePath, `&${body}; is not a legal XML character in ${where}`);
      }
    } else if (!XML_PREDEFINED_ENTITIES.has(body)) {
      xmlNotWellFormed(relativePath, `undefined entity &${body}; in ${where}`);
    }
  }
}
function assertWellFormedXml(text, relativePath) {
  for (const character of text) {
    const codePoint = character.codePointAt(0);
    if (!isXmlChar(codePoint)) {
      xmlNotWellFormed(
        relativePath,
        `U+${codePoint.toString(16).toUpperCase().padStart(4, "0")} is not a legal XML character`
      );
    }
  }
  const stack = [];
  let rootSeen = false;
  let index = text.startsWith("\uFEFF") ? 1 : 0;
  const documentStart = index;
  const skipTo = (terminator, from, what) => {
    const end = text.indexOf(terminator, from);
    if (end === -1) xmlNotWellFormed(relativePath, `unterminated ${what}`);
    return end;
  };
  while (index < text.length) {
    const open = text.indexOf("<", index);
    const segment = open === -1 ? text.slice(index) : text.slice(index, open);
    if (stack.length === 0) {
      if (!XML_ONLY_SPACE.test(segment)) {
        xmlNotWellFormed(relativePath, "text outside the root element");
      }
    } else {
      if (segment.includes("]]>")) {
        xmlNotWellFormed(relativePath, '"]]>" in character data');
      }
      assertXmlReferences(segment, relativePath, "character data");
    }
    if (open === -1) break;
    if (text.startsWith("<?", open)) {
      const end2 = skipTo("?>", open + 2, "processing instruction");
      const target = text.slice(open + 2, end2).match(XML_NAME)?.[0];
      if (!target) xmlNotWellFormed(relativePath, "processing instruction without a target");
      const afterTarget = text.slice(open + 2 + target.length, end2);
      if (afterTarget && !new RegExp(`^${XML_SPACE}`).test(afterTarget)) {
        xmlNotWellFormed(relativePath, `malformed processing instruction <?${target}`);
      }
      if (target.toLowerCase() === "xml") {
        if (open !== documentStart || target !== "xml") {
          xmlNotWellFormed(relativePath, "XML declaration is not at the start of the document");
        }
        if (!XML_DECLARATION.test(text.slice(open, end2 + 2))) {
          xmlNotWellFormed(relativePath, "malformed XML declaration");
        }
      }
      index = end2 + 2;
      continue;
    }
    if (text.startsWith("<!--", open)) {
      const end2 = skipTo("-->", open + 4, "comment");
      const body2 = text.slice(open + 4, end2);
      if (body2.includes("--") || body2.endsWith("-")) {
        xmlNotWellFormed(relativePath, 'comment contains "--"');
      }
      index = end2 + 3;
      continue;
    }
    if (text.startsWith("<![CDATA[", open)) {
      if (stack.length === 0) {
        xmlNotWellFormed(relativePath, "CDATA outside the root element");
      }
      index = skipTo("]]>", open + 9, "CDATA section") + 3;
      continue;
    }
    if (text.startsWith("<!", open)) {
      xmlNotWellFormed(relativePath, "document type declarations are not accepted");
    }
    const closing = text.startsWith("</", open);
    let end = open + (closing ? 2 : 1);
    let quote = null;
    for (; end < text.length; end += 1) {
      const character = text[end];
      if (quote) {
        if (character === quote) quote = null;
      } else if (character === '"' || character === "'") {
        quote = character;
      } else if (character === ">") {
        break;
      } else if (character === "<") {
        xmlNotWellFormed(relativePath, 'unexpected "<" inside a tag');
      }
    }
    if (end >= text.length) xmlNotWellFormed(relativePath, "unterminated tag");
    const body = text.slice(open + (closing ? 2 : 1), end);
    index = end + 1;
    if (closing) {
      const name2 = body.match(XML_NAME)?.[0];
      if (!name2 || !XML_ONLY_SPACE.test(body.slice(name2.length))) {
        xmlNotWellFormed(relativePath, `malformed end tag </${body}>`);
      }
      const expected = stack.pop();
      if (name2 !== expected) {
        xmlNotWellFormed(relativePath, `</${name2}> does not close <${expected ?? "nothing"}>`);
      }
      continue;
    }
    const selfClosing = body.endsWith("/");
    const tag = selfClosing ? body.slice(0, -1) : body;
    const name = tag.match(XML_NAME)?.[0];
    if (!name) xmlNotWellFormed(relativePath, "invalid element name");
    if (stack.length === 0) {
      if (rootSeen) xmlNotWellFormed(relativePath, "more than one root element");
      rootSeen = true;
    }
    let rest = tag.slice(name.length);
    const attributes = /* @__PURE__ */ new Set();
    let attribute;
    while (attribute = rest.match(XML_ATTRIBUTE)) {
      if (attributes.has(attribute[1])) {
        xmlNotWellFormed(relativePath, `duplicate attribute ${attribute[1]} on <${name}>`);
      }
      assertXmlReferences(attribute[2].slice(1, -1), relativePath, `an attribute of <${name}>`);
      attributes.add(attribute[1]);
      rest = rest.slice(attribute[0].length);
    }
    if (!XML_ONLY_SPACE.test(rest)) {
      xmlNotWellFormed(relativePath, `malformed attributes on <${name}>`);
    }
    if (!selfClosing) stack.push(name);
  }
  if (stack.length) xmlNotWellFormed(relativePath, `<${stack.at(-1)}> is not closed`);
  if (!rootSeen) xmlNotWellFormed(relativePath, "no root element");
}
function checkContentSyntax(artifactDir, inventory) {
  const decoder = new TextDecoder("utf-8", { fatal: true });
  for (const entry of inventory) {
    const extension = import_node_path.default.extname(entry.path);
    if (![".json", ".webmanifest", ".xml"].includes(extension)) continue;
    let text;
    try {
      text = decoder.decode(import_node_fs.default.readFileSync(import_node_path.default.join(artifactDir, ...entry.path.split("/"))));
    } catch {
      fail(`${entry.path} is not valid UTF-8`);
    }
    if (extension === ".xml") {
      assertWellFormedXml(text, entry.path);
    } else {
      try {
        JSON.parse(text);
      } catch (error) {
        fail(`${entry.path} is not valid JSON: ${error instanceof Error ? error.message : String(error)}`);
      }
    }
  }
}
function validatorClosure(git, entries, revision) {
  const byPath = new Map(entries.map((entry) => [entry.path, entry]));
  if (!byPath.has(VALIDATOR)) {
    fail(`${VALIDATOR} is required at revision ${revision} to validate the artifact`);
  }
  const files = /* @__PURE__ */ new Map();
  const dependencies = /* @__PURE__ */ new Set();
  const pending = [VALIDATOR];
  while (pending.length > 0) {
    const relativePath = pending.shift();
    if (files.has(relativePath)) continue;
    if (import_node_path.default.posix.isAbsolute(relativePath) || relativePath.includes("\\") || /[\0\r\n]/.test(relativePath) || relativePath.split("/").some((segment) => !segment || segment === "." || segment === "..")) {
      fail(`artifact validator dependency ${relativePath} is not a safe relative path`);
    }
    const entry = byPath.get(relativePath);
    if (!entry || entry.type !== "blob" || !["100644", "100755"].includes(entry.mode)) {
      fail(`${relativePath} is required by the artifact validator but is not a regular file at revision ${revision}`);
    }
    const [bytes] = readPinnedBlobs(git, [entry.oid]);
    files.set(relativePath, bytes);
    for (const match of bytes.toString("utf8").matchAll(/require\s*\(\s*['"]([^'"]+)['"]\s*\)/g)) {
      if ((0, import_node_module.isBuiltin)(match[1])) continue;
      if (!match[1].startsWith("./") && !match[1].startsWith("../")) {
        if (match[1] !== "cheerio") {
          fail(`artifact validator dependency ${match[1]} is not permitted`);
        }
        dependencies.add(match[1]);
        continue;
      }
      const base = import_node_path.default.posix.join(import_node_path.default.posix.dirname(relativePath), match[1]);
      const resolved = [base, `${base}.js`, `${base}.json`, `${base}/index.js`].find(
        (candidate) => byPath.has(candidate)
      );
      if (!resolved) {
        fail(`${relativePath} requires ${match[1]}, which is not tracked at revision ${revision}`);
      }
      pending.push(resolved);
    }
  }
  return { files, dependencies };
}
function validatorDependencies(git, entries, revision, dependencies) {
  if (dependencies.size === 0) {
    return {
      modules: {},
      roots: [],
      receipt: { path: VALIDATOR, dependencies: [] }
    };
  }
  const lockEntry = entries.find((entry) => entry.path === "package-lock.json");
  if (!lockEntry || lockEntry.type !== "blob" || !["100644", "100755"].includes(lockEntry.mode)) {
    fail(`package-lock.json is required at revision ${revision} for artifact validator dependencies`);
  }
  const [lockBytes] = readPinnedBlobs(git, [lockEntry.oid]);
  const pinned = JSON.parse(lockBytes.toString("utf8"));
  const trusted = JSON.parse(
    import_node_fs.default.readFileSync(import_node_path.default.join(TOOL_ROOT, "package-lock.json"), "utf8")
  );
  const pending = [...dependencies].map((name) => `node_modules/${name}`);
  const roots = /* @__PURE__ */ new Set();
  while (pending.length > 0) {
    const packagePath = pending.shift();
    const root = import_node_path.default.join(TOOL_ROOT, ...packagePath.split("/"));
    if (roots.has(root)) continue;
    const locked = trusted.packages?.[packagePath];
    if (!locked || !locked.integrity || !(0, import_node_util.isDeepStrictEqual)(pinned.packages?.[packagePath], locked)) {
      fail(`package-lock.json at ${revision} is incompatible with the trusted validator dependency ${packagePath}`);
    }
    if (import_node_fs.default.realpathSync(root) !== root || JSON.parse(import_node_fs.default.readFileSync(import_node_path.default.join(root, "package.json"), "utf8")).version !== locked.version) {
      fail(`trusted validator dependency ${packagePath} must be installed with npm ci`);
    }
    roots.add(root);
    for (const name of Object.keys({ ...locked.dependencies, ...locked.optionalDependencies })) {
      let parent = packagePath;
      let resolved;
      while (!resolved) {
        const candidate = `${parent ? `${parent}/` : ""}node_modules/${name}`;
        if (trusted.packages?.[candidate]) resolved = candidate;
        else if (!parent) fail(`trusted validator dependency ${name} is missing from package-lock.json`);
        else parent = parent.includes("/node_modules/") ? parent.slice(0, parent.lastIndexOf("/node_modules/")) : "";
      }
      pending.push(resolved);
    }
  }
  const modules = Object.fromEntries(
    [...dependencies].map((name) => {
      const resolved = require.resolve(name, { paths: [TOOL_ROOT] });
      if (!isWithin(resolved, import_node_path.default.join(TOOL_ROOT, "node_modules", name))) {
        fail(`trusted validator dependency ${name} is outside the tool installation`);
      }
      return [name, resolved];
    })
  );
  return {
    modules,
    roots: [...roots],
    receipt: {
      path: VALIDATOR,
      package_lock_blob: lockEntry.oid,
      dependencies: [...roots].map((root) => {
        const packagePath = import_node_path.default.relative(TOOL_ROOT, root).split(import_node_path.default.sep).join("/");
        const { version, integrity } = trusted.packages[packagePath];
        return { path: packagePath, version, integrity };
      }).sort((left, right) => comparePaths(left.path, right.path))
    }
  };
}
var VALIDATOR_RUNNER = [
  "const Module = require('node:module');",
  "const path = require('node:path');",
  "const [validatorPath, artifactDir, policyJson] = process.argv.slice(1);",
  "const { files, modules, roots } = JSON.parse(policyJson);",
  "const pinned = new Set(files);",
  "const resolve = Module._resolveFilename;",
  "const trusted = (file) => roots.some((root) => {",
  "  const relative = path.relative(root, file);",
  "  return relative !== '' && !relative.startsWith('..') && !path.isAbsolute(relative) && !relative.split(path.sep).includes('node_modules');",
  "});",
  "Module._resolveFilename = function(request, parent, ...options) {",
  "  if (Module.isBuiltin(request)) return resolve.call(this, request, parent, ...options);",
  "  if (parent && pinned.has(parent.filename)) {",
  "    if (Object.hasOwn(modules, request)) return modules[request];",
  "    if (!request.startsWith('./') && !request.startsWith('../')) throw new Error(`artifact validator dependency ${request} is not permitted`);",
  "    const file = resolve.call(this, request, parent, ...options);",
  "    if (!pinned.has(file)) throw new Error(`artifact validator dependency ${request} is not in the pinned closure`);",
  "    return file;",
  "  }",
  "  const file = resolve.call(this, request, parent, ...options);",
  "  if (!pinned.has(file) && !trusted(file)) throw new Error(`artifact validator dependency ${request} is outside the trusted dependency tree`);",
  "  return file;",
  "};",
  "const { validateArtifacts } = require(validatorPath);",
  "if (typeof validateArtifacts !== 'function') throw new Error('validateArtifacts is not exported');",
  "const result = validateArtifacts(artifactDir);",
  "process.stdout.write(JSON.stringify({ valid: result.valid === true, failures: result.failures || [] }));"
].join("\n");
function verifyTrustedValidator(files) {
  for (const [relativePath, pinned] of files) {
    const parts = relativePath.split("/");
    let installed = TOOL_ROOT;
    for (const [index, part] of parts.entries()) {
      installed = import_node_path.default.join(installed, part);
      const stat = import_node_fs.default.lstatSync(installed, { throwIfNoEntry: false });
      const valid = index === parts.length - 1 ? stat?.isFile() : stat?.isDirectory();
      if (!valid || !isWithin(installed, TOOL_ROOT)) {
        fail(`trusted builder requires a regular validator file at ${relativePath} without symbolic links`);
      }
    }
    if (import_node_fs.default.realpathSync(installed) !== installed || !import_node_fs.default.readFileSync(installed).equals(pinned)) {
      fail(`validator module ${relativePath} differs from the trusted builder; use a matching trusted installation`);
    }
  }
}
function runRepositoryValidator(options) {
  const { git, entries, revision, stage, commands } = options;
  const validatorRoot = import_node_path.default.join(stage, "validator");
  const { files, dependencies } = validatorClosure(git, entries, revision);
  verifyTrustedValidator(files);
  const { modules, roots, receipt } = validatorDependencies(git, entries, revision, dependencies);
  const pinnedFiles = [];
  for (const [relativePath, bytes] of files) {
    (0, import_effect_runtime.writeDurableSync)(import_node_path.default.join(validatorRoot, ...relativePath.split("/")), bytes);
    pinnedFiles.push(import_node_path.default.join(validatorRoot, ...relativePath.split("/")));
  }
  const artifactDir = import_node_path.default.join(stage, "artifact");
  const validatorPath = import_node_path.default.join(validatorRoot, ...VALIDATOR.split("/"));
  const permissions = [
    "--permission",
    ...[artifactDir, validatorRoot, ...roots].map((root) => `--allow-fs-read=${root}`)
  ];
  const argv = [
    process.execPath,
    ...permissions,
    "-e",
    VALIDATOR_RUNNER,
    validatorPath,
    artifactDir,
    JSON.stringify({ files: pinnedFiles, modules, roots })
  ];
  const completed = import_node_child_process.default.spawnSync(argv[0], argv.slice(1), {
    cwd: stage,
    encoding: "utf8",
    env: {},
    maxBuffer: 64 * 1024 * 1024
  });
  commands.push({
    argv: [argv[0], ...permissions, "-e", "<run validateArtifacts>", validatorPath, artifactDir],
    exit_status: completed.status ?? 1
  });
  import_node_fs.default.rmSync(validatorRoot, { recursive: true, force: true });
  if (completed.status !== 0) {
    const detail = String(completed.stderr || completed.error || "").trim().split("\n").slice(-3).join(" | ");
    fail(`${VALIDATOR} at ${revision} could not validate the artifact (exit status ${completed.status}): ${detail}`);
  }
  const result = JSON.parse(completed.stdout);
  if (!result.valid) {
    const failuresList = result.failures || [];
    const shown = failuresList.slice(0, 5).join("; ");
    const more = failuresList.length > 5 ? `; and ${failuresList.length - 5} more` : "";
    fail(`artifact content failed ${VALIDATOR} at ${revision}: ${shown}${more}`);
  }
  return receipt;
}
function writeAtomic(filePath, bytes) {
  const temporary = import_node_path.default.join(
    import_node_path.default.dirname(filePath),
    `.${import_node_path.default.basename(filePath)}.tmp-${process.pid}-${import_node_crypto.default.randomBytes(4).toString("hex")}`
  );
  (0, import_effect_runtime.writeDurableSync)(temporary, bytes);
  import_node_fs.default.renameSync(temporary, filePath);
  (0, import_effect_runtime.fsyncDirectory)(import_node_path.default.dirname(filePath));
}
function inventoryOf(root, limits = DEFAULT_LIMITS) {
  const inventory = [];
  const visit = (directory, prefix) => {
    for (const name of import_node_fs.default.readdirSync(directory).sort(comparePaths)) {
      const absolute = import_node_path.default.join(directory, name);
      const relative = prefix ? `${prefix}/${name}` : name;
      const stats = import_node_fs.default.lstatSync(absolute);
      if (stats.isDirectory()) {
        visit(absolute, relative);
      } else if (stats.isFile()) {
        const bytes = import_node_fs.default.readFileSync(absolute);
        inventory.push({ path: relative, bytes: bytes.length, sha256: sha256(bytes) });
      } else {
        fail(`${relative} is not a regular file or directory`);
      }
    }
  };
  visit(root, "");
  inventory.sort((left, right) => comparePaths(left.path, right.path));
  let total = 0;
  for (const entry of inventory) {
    assertPublicPath(entry.path);
    if (entry.bytes > limits.maxFileBytes) {
      fail(`${entry.path} is ${entry.bytes} bytes, which exceeds the ${limits.maxFileBytes}-byte file ceiling`);
    }
    total += entry.bytes;
  }
  if (total > limits.maxTotalBytes) {
    fail(`artifact total of ${total} bytes exceeds the ${limits.maxTotalBytes}-byte ceiling`);
  }
  return { inventory, totalBytes: total, digest: inventoryDigest(inventory) };
}
function assertDeployLayout(deployDir, expectedDigest, limits) {
  const output = import_node_path.default.join(deployDir, ".vercel", "output");
  const topLevel = import_node_fs.default.readdirSync(deployDir);
  if (topLevel.length !== 1 || topLevel[0] !== ".vercel" || import_node_fs.default.readdirSync(import_node_path.default.join(deployDir, ".vercel")).join() !== "output") {
    fail("deploy layout must contain only .vercel/output");
  }
  if (import_node_fs.default.readdirSync(output).sort().join() !== "config.json,static") {
    fail("deploy layout output must contain only config.json and static/");
  }
  const config = JSON.parse(import_node_fs.default.readFileSync(import_node_path.default.join(output, "config.json"), "utf8"));
  if (JSON.stringify(config) !== JSON.stringify(DEPLOY_CONFIG)) {
    fail("deploy config must carry only the Build Output API version, with no routes, headers, redirects or identifiers");
  }
  const staticInventory = inventoryOf(import_node_path.default.join(output, "static"), limits);
  if (staticInventory.digest !== expectedDigest) {
    fail("deploy layout static files differ from the artifact");
  }
  return staticInventory.digest;
}
function readLock(lockPath) {
  try {
    return JSON.parse(import_node_fs.default.readFileSync(lockPath, "utf8"));
  } catch {
    return {};
  }
}
function acquireLock(output) {
  const lockPath = import_node_path.default.join(output, LOCK);
  let fd;
  try {
    fd = import_node_fs.default.openSync(lockPath, "wx", 420);
  } catch (error) {
    if (error.code !== "EEXIST") throw error;
    const holder = readLock(lockPath);
    let running = holder.hostname !== import_node_os.default.hostname();
    if (!running && Number.isInteger(holder.pid)) {
      try {
        process.kill(holder.pid, 0);
        running = true;
      } catch (signalError) {
        running = signalError.code === "EPERM";
      }
    }
    const state = running ? `running on ${holder.hostname || "an unknown host"}; builds of one store are serialized` : `not running; a previous build was interrupted. Confirm no builder is active, then remove ${lockPath}`;
    fail(`output store ${output} is locked by pid ${holder.pid ?? "unknown"} (${state})`);
  }
  try {
    import_node_fs.default.writeFileSync(
      fd,
      `${JSON.stringify({ pid: process.pid, hostname: import_node_os.default.hostname(), started_at: (/* @__PURE__ */ new Date()).toISOString() })}
`
    );
    import_node_fs.default.fsyncSync(fd);
  } finally {
    import_node_fs.default.closeSync(fd);
  }
  return () => import_node_fs.default.rmSync(lockPath, { force: true });
}
function removeInterruptedStaging(output) {
  for (const name of import_node_fs.default.readdirSync(output)) {
    if (name.startsWith(STAGING_PREFIX) || name.startsWith(`.${POINTER}.tmp-`)) {
      import_node_fs.default.rmSync(import_node_path.default.join(output, name), { recursive: true, force: true });
    }
  }
}
function readCurrentBuild(output, options = {}) {
  const { verify = false } = options;
  const pointerPath = import_node_path.default.join(output, POINTER);
  const pointer = JSON.parse(import_node_fs.default.readFileSync(pointerPath, "utf8"));
  if (pointer.site !== SITE || pointer.build !== `builds/${pointer.inventory_digest}`) {
    fail(`${pointerPath} does not describe a ${SITE} build`);
  }
  const buildDir = import_node_path.default.join(output, pointer.build);
  const current = {
    site: pointer.site,
    sourceRevision: pointer.source_revision,
    inventoryDigest: pointer.inventory_digest,
    fileCount: pointer.file_count,
    totalBytes: pointer.total_bytes,
    buildDir: pointer.build,
    artifactDir: import_node_path.default.join(buildDir, "artifact"),
    deployDir: import_node_path.default.join(buildDir, "deploy")
  };
  if (verify && inventoryOf(current.artifactDir).digest !== current.inventoryDigest) {
    fail(`${current.artifactDir} no longer matches inventory digest ${current.inventoryDigest}`);
  }
  return current;
}
function buildStaticArtifact(options) {
  const {
    source = import_node_path.default.resolve(__dirname, ".."),
    revision,
    output,
    receipts,
    limits = DEFAULT_LIMITS,
    hooks = {},
    invocation = null
  } = options;
  const startedAt = (/* @__PURE__ */ new Date()).toISOString();
  if (!output || !receipts) fail("output and receipts directories are required");
  const sourceRoot = import_node_fs.default.realpathSync(source);
  const outputRoot = realpathOfNearest(output);
  const receiptsRoot = realpathOfNearest(receipts);
  if (outputRoot === import_node_path.default.parse(outputRoot).root) {
    fail("output store must not be the filesystem root");
  }
  if (isWithin(outputRoot, sourceRoot)) {
    fail(`output store ${outputRoot} is inside the source tree`);
  }
  if (isWithin(receiptsRoot, outputRoot)) {
    fail(`receipts directory ${receiptsRoot} is inside the output store`);
  }
  if (isWithin(receiptsRoot, sourceRoot)) {
    fail(`receipts directory ${receiptsRoot} is inside the source tree`);
  }
  const commands = [];
  const git = createGit(sourceRoot, commands);
  const topLevel = git(["rev-parse", "--show-toplevel"]).trim();
  if (import_node_fs.default.realpathSync(topLevel) !== sourceRoot) {
    fail(`source ${sourceRoot} must be the repository root`);
  }
  const objectFormat = git(["rev-parse", "--show-object-format"]).trim();
  const pinnedRevision = resolveRevision(git, sourceRoot, revision);
  const sourceHead = git(["rev-parse", "HEAD"]).trim();
  const tree = readTree(git, pinnedRevision);
  const { included, excluded } = selectPublishedEntries(tree, pinnedRevision);
  const files = readPinnedBytes({
    git,
    source: sourceRoot,
    revision: pinnedRevision,
    objectFormat,
    entries: included,
    limits
  });
  import_node_fs.default.mkdirSync(outputRoot, { recursive: true });
  const program = import_effect_runtime.Effect.scoped(
    import_effect_runtime.Effect.gen(function* () {
      yield* import_effect_runtime.Effect.acquireRelease(
        import_effect_runtime.Effect.sync(() => acquireLock(outputRoot)),
        (releaseLock) => import_effect_runtime.Effect.sync(() => releaseLock())
      );
      const stageHandle = yield* import_effect_runtime.Effect.acquireRelease(
        import_effect_runtime.Effect.sync(() => {
          removeInterruptedStaging(outputRoot);
          return { dir: import_node_fs.default.mkdtempSync(import_node_path.default.join(outputRoot, STAGING_PREFIX)) };
        }),
        (handle) => import_effect_runtime.Effect.sync(() => {
          if (handle.dir) {
            import_node_fs.default.rmSync(handle.dir, { recursive: true, force: true });
          }
        })
      );
      return yield* import_effect_runtime.Effect.sync(() => {
        const stage = stageHandle.dir;
        const artifactDir = import_node_path.default.join(stage, "artifact");
        const staticDir = import_node_path.default.join(stage, "deploy", ".vercel", "output", "static");
        for (const file of files) {
          (0, import_effect_runtime.writeDurableSync)(import_node_path.default.join(artifactDir, ...file.path.split("/")), file.bytes);
          (0, import_effect_runtime.writeDurableSync)(import_node_path.default.join(staticDir, ...file.path.split("/")), file.bytes);
        }
        (0, import_effect_runtime.writeDurableSync)(
          import_node_path.default.join(stage, "deploy", ".vercel", "output", "config.json"),
          `${JSON.stringify(DEPLOY_CONFIG)}
`
        );
        const artifact = inventoryOf(artifactDir, limits);
        checkContentSyntax(artifactDir, artifact.inventory);
        const validator = runRepositoryValidator({
          git,
          entries: tree,
          revision: pinnedRevision,
          stage,
          commands
        });
        const buildRelative = `builds/${artifact.digest}`;
        const buildDir = import_node_path.default.join(outputRoot, "builds", artifact.digest);
        if (hooks.beforePromote) hooks.beforePromote();
        if (inventoryOf(artifactDir, limits).digest !== artifact.digest) {
          fail("staged artifact no longer matches its validated inventory digest");
        }
        const staticDigest = assertDeployLayout(import_node_path.default.join(stage, "deploy"), artifact.digest, limits);
        import_node_fs.default.mkdirSync(import_node_path.default.dirname(buildDir), { recursive: true });
        let reusedExistingBuild = false;
        if (import_node_fs.default.existsSync(buildDir)) {
          if (inventoryOf(import_node_path.default.join(buildDir, "artifact"), limits).digest !== artifact.digest || assertDeployLayout(import_node_path.default.join(buildDir, "deploy"), artifact.digest, limits) !== staticDigest) {
            fail(`${buildDir} exists but does not match its digest; refusing to overwrite an accepted build`);
          }
          import_node_fs.default.rmSync(stage, { recursive: true, force: true });
          reusedExistingBuild = true;
        } else {
          import_node_fs.default.renameSync(stage, buildDir);
          (0, import_effect_runtime.fsyncDirectory)(import_node_path.default.dirname(buildDir));
        }
        stageHandle.dir = null;
        const pointerPath = import_node_path.default.join(outputRoot, POINTER);
        const previousPointer = import_node_fs.default.existsSync(pointerPath) ? import_node_fs.default.readFileSync(pointerPath) : null;
        const pointer = {
          schema: "static-artifact-pointer/v1",
          site: SITE,
          source_revision: pinnedRevision,
          inventory_digest: artifact.digest,
          build: buildRelative,
          file_count: artifact.inventory.length,
          total_bytes: artifact.totalBytes
        };
        if (hooks.beforePointerSwap) hooks.beforePointerSwap();
        writeAtomic(pointerPath, `${JSON.stringify(pointer, null, 2)}
`);
        const receipt = {
          schema: "static-artifact-receipt/v1",
          site: SITE,
          result: "success",
          source_revision: pinnedRevision,
          source_head: sourceHead,
          object_format: objectFormat,
          inventory_digest: artifact.digest,
          inventory_digest_format: 'sha256 over "<sha256> <bytes> <path>\\n" lines sorted by path',
          file_count: artifact.inventory.length,
          total_bytes: artifact.totalBytes,
          inventory: artifact.inventory,
          excluded_tracked_paths: excluded,
          validator,
          deploy_layout: {
            path: `${buildRelative}/deploy/.vercel/output`,
            config: DEPLOY_CONFIG,
            static_inventory_digest: staticDigest
          },
          output_store: outputRoot,
          build: buildRelative,
          reused_existing_build: reusedExistingBuild,
          limits,
          builder: {
            path: "scripts/build-static-artifact.js",
            sha256: sha256(import_node_fs.default.readFileSync(__filename)),
            node: process.version
          },
          invocation,
          commands,
          started_at: startedAt,
          finished_at: (/* @__PURE__ */ new Date()).toISOString()
        };
        const receiptName = `${SITE.toLowerCase()}-${receipt.finished_at.replace(/[-:.]/g, "")}-${artifact.digest.slice(0, 12)}-${import_node_crypto.default.randomBytes(3).toString("hex")}.json`;
        const receiptPath = import_node_path.default.join(receiptsRoot, receiptName);
        try {
          import_node_fs.default.mkdirSync(receiptsRoot, { recursive: true });
          writeAtomic(receiptPath, `${JSON.stringify(receipt, null, 2)}
`);
        } catch (error) {
          if (previousPointer) writeAtomic(pointerPath, previousPointer);
          else import_node_fs.default.rmSync(pointerPath, { force: true });
          throw error;
        }
        return {
          site: SITE,
          sourceRevision: pinnedRevision,
          inventoryDigest: artifact.digest,
          fileCount: artifact.inventory.length,
          totalBytes: artifact.totalBytes,
          excludedPaths: excluded,
          buildDir: buildRelative,
          artifactDir: import_node_path.default.join(buildDir, "artifact"),
          deployDir: import_node_path.default.join(buildDir, "deploy"),
          receiptPath,
          reusedExistingBuild
        };
      });
    })
  );
  const exit = import_effect_runtime.Effect.runSyncExit(program);
  if (import_effect_runtime.Exit.isFailure(exit)) {
    const squashed = import_effect_runtime.Cause.squash(exit.cause);
    if (squashed instanceof Error) {
      throw squashed;
    }
    throw new StaticArtifactError(String(squashed));
  }
  return exit.value;
}
function parseArgs(argv) {
  const options = {};
  for (let index = 0; index < argv.length; index += 2) {
    const name = argv[index];
    const value = argv[index + 1];
    if (!["--source", "--revision", "--output", "--receipts"].includes(name) || value === void 0) {
      fail("usage: build-static-artifact.js --revision <commit> --output <store> --receipts <dir> [--source <repo>]");
    }
    options[name.slice(2)] = value;
  }
  return options;
}
function runCli() {
  try {
    const options = parseArgs(process.argv.slice(2));
    const result = buildStaticArtifact({
      ...options,
      invocation: ["node", ...process.argv.slice(1)]
    });
    console.log(
      JSON.stringify(
        {
          site: result.site,
          source_revision: result.sourceRevision,
          inventory_digest: result.inventoryDigest,
          file_count: result.fileCount,
          total_bytes: result.totalBytes,
          build: result.buildDir,
          reused_existing_build: result.reusedExistingBuild,
          receipt: result.receiptPath
        },
        null,
        2
      )
    );
  } catch (error) {
    console.error(`static artifact build failed: ${error instanceof Error ? error.message : String(error)}`);
    process.exit(1);
  }
}
if (require.main === module) {
  runCli();
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  DEFAULT_LIMITS,
  DEPLOY_CONFIG,
  StaticArtifactError,
  assertDeployLayout,
  assertPublicPath,
  assertWellFormedXml,
  buildStaticArtifact,
  classifyTrackedPath,
  inventoryOf,
  readCurrentBuild
});
