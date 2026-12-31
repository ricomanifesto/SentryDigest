// Copy the committed public SentryDigest files at a pinned revision into an
// immutable static artifact plus a prebuilt deploy layout. Nothing is fetched,
// generated or re-rendered: every published byte equals the pinned Git blob.
import childProcess from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import { isBuiltin } from "node:module";
import os from "node:os";
import path from "node:path";
import { isDeepStrictEqual } from "node:util";
import {
  Cause,
  Effect,
  Exit,
  fsyncDirectory,
  writeDurableSync,
} from "./effect-runtime";

const SITE = "SentryDigest";
export const DEPLOY_CONFIG = Object.freeze({ version: 3 });
// Tripwires against accidental inclusion (node_modules, caches, evidence), not
// hosting limits. The archive grows with every update, so check-size-headroom.ts
// warns before one is reached. The publisher cannot check a file over 10 MiB or a
// release over 512 MiB.
export const DEFAULT_LIMITS = Object.freeze({
  maxFileBytes: 4 * 1024 * 1024,
  maxTotalBytes: 192 * 1024 * 1024,
});
const REQUIRED_FILES = Object.freeze([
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
  "sitemap.xml",
]);
const OPTIONAL_PUBLIC_FILES = Object.freeze(new Set(["grcinsight-findings.json"]));
const DATED_ISSUE_FILE = /^archive\/(\d{4}-\d{2}-\d{2})\/index\.(html|json)$/;
const PUBLIC_PREFIXES = Object.freeze(["assets/"]);
// Public on the legacy Pages origin today but never referenced by pages; the
// identity verifiers fetch contracts from raw.githubusercontent.com.
const EXCLUDED_FILES = Object.freeze(
  new Set([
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
    "tsconfig.json",
  ]),
);
const EXCLUDED_PREFIXES = Object.freeze([
  ".github/",
  "evals/",
  "publication/",
  "scripts/",
  "src/",
  "test/",
  "tests/",
]);
const PRIVATE_NAMES = new Set([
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
  "venv",
]);
const IMPLEMENTATION_FILE = /(\.(py|go|sh|ya?ml|toml|lock|map)|^package(-lock)?\.json)$/i;
const PRIVATE_EVIDENCE = /(receipt|screenshot|\.log$)/i;
const FULL_COMMIT_ID = /^([0-9a-f]{40}|[0-9a-f]{64})$/;
// The repository's own artifact validator, run from the pinned revision against
// the staged artifact before promotion.
const VALIDATOR = "scripts/validate-artifacts.js";
const TOOL_ROOT = path.resolve(__dirname, "..");
const POINTER = "current.json";
const LOCK = ".lock";
const STAGING_PREFIX = ".staging-";

export class StaticArtifactError extends Error {}

function fail(message: string): never {
  throw new StaticArtifactError(message);
}

export function classifyTrackedPath(relativePath: string): "include" | "exclude" | null {
  if (
    EXCLUDED_FILES.has(relativePath)
    || EXCLUDED_PREFIXES.some((prefix) => relativePath.startsWith(prefix))
  ) {
    return "exclude";
  }
  if (
    REQUIRED_FILES.includes(relativePath)
    || OPTIONAL_PUBLIC_FILES.has(relativePath)
    || DATED_ISSUE_FILE.test(relativePath)
    || PUBLIC_PREFIXES.some((prefix) => relativePath.startsWith(prefix))
  ) {
    return "include";
  }
  return null;
}

export function assertPublicPath(
  relativePath: string,
  options?: { readonly allowedDotFiles?: ReadonlySet<string> },
): void {
  const allowedDotFiles = options?.allowedDotFiles;
  const segments = relativePath.split("/");
  if (path.isAbsolute(relativePath) || relativePath.includes("\\") || /[\0\r\n]/.test(relativePath)) {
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
  const name = segments.at(-1)!;
  if (IMPLEMENTATION_FILE.test(name)) {
    fail(`${relativePath} is an implementation file and must not be published`);
  }
  if (PRIVATE_EVIDENCE.test(name)) {
    fail(`${relativePath} looks like private evidence (receipt, log or screenshot)`);
  }
}

function sha256(bytes: string | NodeJS.ArrayBufferView): string {
  return crypto.createHash("sha256").update(bytes).digest("hex");
}

function gitBlobId(objectFormat: string, bytes: Buffer): string {
  return crypto.createHash(objectFormat).update(`blob ${bytes.length}\0`).update(bytes).digest("hex");
}

interface InventoryEntry {
  readonly path: string;
  readonly bytes: number;
  readonly sha256: string;
}

function inventoryDigest(inventory: ReadonlyArray<InventoryEntry>): string {
  return sha256(inventory.map((entry) => `${entry.sha256} ${entry.bytes} ${entry.path}\n`).join(""));
}

function comparePaths(left: string, right: string): number {
  return Buffer.compare(Buffer.from(left), Buffer.from(right));
}

function realpathOfNearest(target: string): string {
  const missing: string[] = [];
  let current = path.resolve(target);
  while (!fs.existsSync(current)) {
    missing.unshift(path.basename(current));
    current = path.dirname(current);
  }
  return path.join(fs.realpathSync(current), ...missing);
}

function isWithin(child: string, parent: string): boolean {
  const relative = path.relative(parent, child);
  return relative === "" || (!relative.startsWith("..") && !path.isAbsolute(relative));
}

interface RecordedCommand {
  readonly argv: string[];
  readonly exit_status: number;
}

interface GitRunner {
  (args: string[], options?: { encoding?: BufferEncoding; input?: string; allowFailure?: boolean }): string;
  (args: string[], options: { encoding: "buffer"; input?: string; allowFailure?: boolean }): Buffer;
}

function createGit(source: string, commands: RecordedCommand[]): GitRunner {
  const run = (
    args: string[],
    options: { encoding?: BufferEncoding | "buffer"; input?: string; allowFailure?: boolean } = {},
  ): string | Buffer | null => {
    const argv = ["git", ...args];
    try {
      const output = childProcess.execFileSync("git", args, {
        cwd: source,
        encoding: options.encoding === "buffer" ? undefined : options.encoding || "utf8",
        input: options.input,
        maxBuffer: 256 * 1024 * 1024,
        stdio: ["pipe", "pipe", "pipe"],
      });
      commands.push({ argv, exit_status: 0 });
      return output;
    } catch (error) {
      const err = error as { status?: number; stderr?: Buffer | string; message?: string };
      commands.push({ argv, exit_status: typeof err.status === "number" ? err.status : 1 });
      if (options.allowFailure) {
        return null;
      }
      fail(`${argv.join(" ")} failed: ${String(err.stderr || err.message).trim()}`);
    }
  };
  return run as GitRunner;
}

function resolveRevision(git: GitRunner, source: string, revision: unknown): string {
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

interface TreeEntry {
  readonly mode: string;
  readonly type: string;
  readonly oid: string;
  readonly path: string;
}

function readTree(git: GitRunner, revision: string): TreeEntry[] {
  return git(["ls-tree", "-r", "-z", "--full-tree", revision])
    .split("\0")
    .filter(Boolean)
    .map((line) => {
      const tab = line.indexOf("\t");
      const [mode, type, oid] = line.slice(0, tab).split(" ");
      return { mode, type, oid, path: line.slice(tab + 1) };
    });
}

function selectPublishedEntries(entries: ReadonlyArray<TreeEntry>, revision: string) {
  const included: TreeEntry[] = [];
  const excluded: string[] = [];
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
  const issueDates = new Set<string>();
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
    excluded: excluded.sort(comparePaths),
  };
}

interface Limits {
  readonly maxFileBytes: number;
  readonly maxTotalBytes: number;
}

function readPinnedBytes(options: {
  readonly git: GitRunner;
  readonly source: string;
  readonly revision: string;
  readonly objectFormat: string;
  readonly entries: ReadonlyArray<TreeEntry>;
  readonly limits: Limits;
}): Array<{ readonly path: string; readonly bytes: Buffer }> {
  const { git, source, revision, objectFormat, entries, limits } = options;
  const indexDiffers = new Set(
    git(["diff-index", "--cached", "-z", "--name-only", revision, "--"]).split("\0").filter(Boolean),
  );
  let totalBytes = 0;
  return entries.map((entry) => {
    if (indexDiffers.has(entry.path)) {
      fail(`${entry.path}: index differs from pinned revision ${revision}`);
    }
    const filePath = path.join(source, ...entry.path.split("/"));
    let stats: fs.Stats;
    try {
      stats = fs.lstatSync(filePath);
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") {
        fail(`${entry.path} is tracked at ${revision} but missing from the source tree`);
      }
      throw error;
    }
    if (!stats.isFile()) {
      fail(`${entry.path} is not a regular file on disk; symlinks are refused`);
    }
    const bytes = fs.readFileSync(filePath);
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

function readPinnedBlobs(git: GitRunner, oids: ReadonlyArray<string>): Buffer[] {
  if (oids.length === 0) return [];
  const output = git(["cat-file", "--batch"], { input: `${oids.join("\n")}\n`, encoding: "buffer" });
  const blobs: Buffer[] = [];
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

function xmlNotWellFormed(relativePath: string, reason: string): never {
  fail(`${relativePath} is not well-formed XML: ${reason}`);
}

const XML_NAME = /^[A-Za-z_:][-A-Za-z0-9_:.]*/;
const XML_SPACE = "[ \\t\\r\\n]";
const XML_ONLY_SPACE = new RegExp(`^${XML_SPACE}*$`);
const XML_ATTRIBUTE = new RegExp(
  `^${XML_SPACE}+([A-Za-z_:][-A-Za-z0-9_:.]*)${XML_SPACE}*=${XML_SPACE}*("[^"<]*"|'[^'<]*')`,
);
const XML_DECLARATION = new RegExp(
  `^<\\?xml${XML_SPACE}+version${XML_SPACE}*=${XML_SPACE}*(["'])1\\.[0-9]+\\1`
    + `(${XML_SPACE}+encoding${XML_SPACE}*=${XML_SPACE}*(["'])[A-Za-z][-A-Za-z0-9._]*\\3)?`
    + `(${XML_SPACE}+standalone${XML_SPACE}*=${XML_SPACE}*(["'])(yes|no)\\5)?${XML_SPACE}*\\?>`,
);
const XML_PREDEFINED_ENTITIES = new Set(["amp", "apos", "gt", "lt", "quot"]);

function isXmlChar(codePoint: number): boolean {
  return (
    codePoint === 0x9
    || codePoint === 0xa
    || codePoint === 0xd
    || (codePoint >= 0x20 && codePoint <= 0xd7ff)
    || (codePoint >= 0xe000 && codePoint <= 0xfffd)
    || (codePoint >= 0x10000 && codePoint <= 0x10ffff)
  );
}

function assertXmlReferences(segment: string, relativePath: string, where: string): void {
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

export function assertWellFormedXml(text: string, relativePath: string): void {
  for (const character of text) {
    const codePoint = character.codePointAt(0)!;
    if (!isXmlChar(codePoint)) {
      xmlNotWellFormed(
        relativePath,
        `U+${codePoint.toString(16).toUpperCase().padStart(4, "0")} is not a legal XML character`,
      );
    }
  }
  const stack: string[] = [];
  let rootSeen = false;
  let index = text.startsWith("\uFEFF") ? 1 : 0;
  const documentStart = index;
  const skipTo = (terminator: string, from: number, what: string): number => {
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
      const end = skipTo("?>", open + 2, "processing instruction");
      const target = text.slice(open + 2, end).match(XML_NAME)?.[0];
      if (!target) xmlNotWellFormed(relativePath, "processing instruction without a target");
      const afterTarget = text.slice(open + 2 + target.length, end);
      if (afterTarget && !new RegExp(`^${XML_SPACE}`).test(afterTarget)) {
        xmlNotWellFormed(relativePath, `malformed processing instruction <?${target}`);
      }
      if (target.toLowerCase() === "xml") {
        if (open !== documentStart || target !== "xml") {
          xmlNotWellFormed(relativePath, "XML declaration is not at the start of the document");
        }
        if (!XML_DECLARATION.test(text.slice(open, end + 2))) {
          xmlNotWellFormed(relativePath, "malformed XML declaration");
        }
      }
      index = end + 2;
      continue;
    }
    if (text.startsWith("<!--", open)) {
      const end = skipTo("-->", open + 4, "comment");
      const body = text.slice(open + 4, end);
      if (body.includes("--") || body.endsWith("-")) {
        xmlNotWellFormed(relativePath, 'comment contains "--"');
      }
      index = end + 3;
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
    let quote: string | null = null;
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
      const name = body.match(XML_NAME)?.[0];
      if (!name || !XML_ONLY_SPACE.test(body.slice(name.length))) {
        xmlNotWellFormed(relativePath, `malformed end tag </${body}>`);
      }
      const expected = stack.pop();
      if (name !== expected) {
        xmlNotWellFormed(relativePath, `</${name}> does not close <${expected ?? "nothing"}>`);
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
    const attributes = new Set<string>();
    let attribute: RegExpMatchArray | null;
    while ((attribute = rest.match(XML_ATTRIBUTE))) {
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

function checkContentSyntax(artifactDir: string, inventory: ReadonlyArray<InventoryEntry>): void {
  const decoder = new TextDecoder("utf-8", { fatal: true });
  for (const entry of inventory) {
    const extension = path.extname(entry.path);
    if (![".json", ".webmanifest", ".xml"].includes(extension)) continue;
    let text: string;
    try {
      text = decoder.decode(fs.readFileSync(path.join(artifactDir, ...entry.path.split("/"))));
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

// The validator and every module it requires through relative paths, read from
// the pinned revision's object store so local edits cannot influence the gate.
function validatorClosure(git: GitRunner, entries: ReadonlyArray<TreeEntry>, revision: string) {
  const byPath = new Map(entries.map((entry) => [entry.path, entry]));
  if (!byPath.has(VALIDATOR)) {
    fail(`${VALIDATOR} is required at revision ${revision} to validate the artifact`);
  }
  const files = new Map<string, Buffer>();
  const dependencies = new Set<string>();
  const pending = [VALIDATOR];
  while (pending.length > 0) {
    const relativePath = pending.shift()!;
    if (files.has(relativePath)) continue;
    if (
      path.posix.isAbsolute(relativePath)
      || relativePath.includes("\\")
      || /[\0\r\n]/.test(relativePath)
      || relativePath.split("/").some((segment) => !segment || segment === "." || segment === "..")
    ) {
      fail(`artifact validator dependency ${relativePath} is not a safe relative path`);
    }
    const entry = byPath.get(relativePath);
    if (!entry || entry.type !== "blob" || !["100644", "100755"].includes(entry.mode)) {
      fail(`${relativePath} is required by the artifact validator but is not a regular file at revision ${revision}`);
    }
    const [bytes] = readPinnedBlobs(git, [entry.oid]);
    files.set(relativePath, bytes);
    for (const match of bytes.toString("utf8").matchAll(/require\s*\(\s*['"]([^'"]+)['"]\s*\)/g)) {
      if (isBuiltin(match[1])) continue;
      if (!match[1].startsWith("./") && !match[1].startsWith("../")) {
        if (match[1] !== "cheerio") {
          fail(`artifact validator dependency ${match[1]} is not permitted`);
        }
        dependencies.add(match[1]);
        continue;
      }
      const base = path.posix.join(path.posix.dirname(relativePath), match[1]);
      const resolved = [base, `${base}.js`, `${base}.json`, `${base}/index.js`].find((candidate) =>
        byPath.has(candidate),
      );
      if (!resolved) {
        fail(`${relativePath} requires ${match[1]}, which is not tracked at revision ${revision}`);
      }
      pending.push(resolved);
    }
  }
  return { files, dependencies };
}

interface LockPackage {
  readonly version?: string;
  readonly integrity?: string;
  readonly dependencies?: Record<string, string>;
  readonly optionalDependencies?: Record<string, string>;
}

interface PackageLock {
  readonly packages?: Record<string, LockPackage>;
}

function validatorDependencies(
  git: GitRunner,
  entries: ReadonlyArray<TreeEntry>,
  revision: string,
  dependencies: ReadonlySet<string>,
) {
  if (dependencies.size === 0) {
    return {
      modules: {} as Record<string, string>,
      roots: [] as string[],
      receipt: { path: VALIDATOR, dependencies: [] as Array<{ path: string; version?: string; integrity?: string }> },
    };
  }
  const lockEntry = entries.find((entry) => entry.path === "package-lock.json");
  if (!lockEntry || lockEntry.type !== "blob" || !["100644", "100755"].includes(lockEntry.mode)) {
    fail(`package-lock.json is required at revision ${revision} for artifact validator dependencies`);
  }
  const [lockBytes] = readPinnedBlobs(git, [lockEntry.oid]);
  const pinned = JSON.parse(lockBytes.toString("utf8")) as PackageLock;
  const trusted = JSON.parse(
    fs.readFileSync(path.join(TOOL_ROOT, "package-lock.json"), "utf8"),
  ) as PackageLock;
  const pending = [...dependencies].map((name) => `node_modules/${name}`);
  const roots = new Set<string>();
  while (pending.length > 0) {
    const packagePath = pending.shift()!;
    const root = path.join(TOOL_ROOT, ...packagePath.split("/"));
    if (roots.has(root)) continue;
    const locked = trusted.packages?.[packagePath];
    if (!locked || !locked.integrity || !isDeepStrictEqual(pinned.packages?.[packagePath], locked)) {
      fail(`package-lock.json at ${revision} is incompatible with the trusted validator dependency ${packagePath}`);
    }
    if (
      fs.realpathSync(root) !== root
      || (JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8")) as { version?: string }).version !== locked.version
    ) {
      fail(`trusted validator dependency ${packagePath} must be installed with npm ci`);
    }
    roots.add(root);
    for (const name of Object.keys({ ...locked.dependencies, ...locked.optionalDependencies })) {
      let parent = packagePath;
      let resolved: string | undefined;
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
      if (!isWithin(resolved, path.join(TOOL_ROOT, "node_modules", name))) {
        fail(`trusted validator dependency ${name} is outside the tool installation`);
      }
      return [name, resolved];
    }),
  );
  return {
    modules,
    roots: [...roots],
    receipt: {
      path: VALIDATOR,
      package_lock_blob: lockEntry.oid,
      dependencies: [...roots]
        .map((root) => {
          const packagePath = path.relative(TOOL_ROOT, root).split(path.sep).join("/");
          const { version, integrity } = trusted.packages![packagePath];
          return { path: packagePath, version, integrity };
        })
        .sort((left, right) => comparePaths(left.path, right.path)),
    },
  };
}

const VALIDATOR_RUNNER = [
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
  "process.stdout.write(JSON.stringify({ valid: result.valid === true, failures: result.failures || [] }));",
].join("\n");

// The selected revision supplies content, never new executable code. Check
// every relative module against the installation before staging any of them.
function verifyTrustedValidator(files: ReadonlyMap<string, Buffer>): void {
  for (const [relativePath, pinned] of files) {
    const parts = relativePath.split("/");
    let installed = TOOL_ROOT;
    for (const [index, part] of parts.entries()) {
      installed = path.join(installed, part);
      const stat = fs.lstatSync(installed, { throwIfNoEntry: false });
      const valid = index === parts.length - 1 ? stat?.isFile() : stat?.isDirectory();
      if (!valid || !isWithin(installed, TOOL_ROOT)) {
        fail(`trusted builder requires a regular validator file at ${relativePath} without symbolic links`);
      }
    }
    if (fs.realpathSync(installed) !== installed || !fs.readFileSync(installed).equals(pinned)) {
      fail(`validator module ${relativePath} differs from the trusted builder; use a matching trusted installation`);
    }
  }
}

function runRepositoryValidator(options: {
  readonly git: GitRunner;
  readonly entries: ReadonlyArray<TreeEntry>;
  readonly revision: string;
  readonly stage: string;
  readonly commands: RecordedCommand[];
}) {
  const { git, entries, revision, stage, commands } = options;
  const validatorRoot = path.join(stage, "validator");
  const { files, dependencies } = validatorClosure(git, entries, revision);
  verifyTrustedValidator(files);
  const { modules, roots, receipt } = validatorDependencies(git, entries, revision, dependencies);
  const pinnedFiles: string[] = [];
  for (const [relativePath, bytes] of files) {
    writeDurableSync(path.join(validatorRoot, ...relativePath.split("/")), bytes);
    pinnedFiles.push(path.join(validatorRoot, ...relativePath.split("/")));
  }
  const artifactDir = path.join(stage, "artifact");
  const validatorPath = path.join(validatorRoot, ...VALIDATOR.split("/"));
  // Only run code from a trusted revision. Node permissions limit accidental
  // access and side effects, but cannot make untrusted validator code safe.
  const permissions = [
    "--permission",
    ...[artifactDir, validatorRoot, ...roots].map((root) => `--allow-fs-read=${root}`),
  ];
  const argv = [
    process.execPath,
    ...permissions,
    "-e",
    VALIDATOR_RUNNER,
    validatorPath,
    artifactDir,
    JSON.stringify({ files: pinnedFiles, modules, roots }),
  ];
  const completed = childProcess.spawnSync(argv[0], argv.slice(1), {
    cwd: stage,
    encoding: "utf8",
    env: {},
    maxBuffer: 64 * 1024 * 1024,
  });
  commands.push({
    argv: [argv[0], ...permissions, "-e", "<run validateArtifacts>", validatorPath, artifactDir],
    exit_status: completed.status ?? 1,
  });
  fs.rmSync(validatorRoot, { recursive: true, force: true });
  if (completed.status !== 0) {
    const detail = String(completed.stderr || completed.error || "").trim().split("\n").slice(-3).join(" | ");
    fail(`${VALIDATOR} at ${revision} could not validate the artifact (exit status ${completed.status}): ${detail}`);
  }
  const result = JSON.parse(completed.stdout) as { valid?: boolean; failures?: string[] };
  if (!result.valid) {
    const failuresList = result.failures || [];
    const shown = failuresList.slice(0, 5).join("; ");
    const more = failuresList.length > 5 ? `; and ${failuresList.length - 5} more` : "";
    fail(`artifact content failed ${VALIDATOR} at ${revision}: ${shown}${more}`);
  }
  return receipt;
}

function writeAtomic(filePath: string, bytes: string | Buffer): void {
  const temporary = path.join(
    path.dirname(filePath),
    `.${path.basename(filePath)}.tmp-${process.pid}-${crypto.randomBytes(4).toString("hex")}`,
  );
  writeDurableSync(temporary, bytes);
  fs.renameSync(temporary, filePath);
  fsyncDirectory(path.dirname(filePath));
}

export function inventoryOf(root: string, limits: Limits = DEFAULT_LIMITS) {
  const inventory: InventoryEntry[] = [];
  const visit = (directory: string, prefix: string) => {
    for (const name of fs.readdirSync(directory).sort(comparePaths)) {
      const absolute = path.join(directory, name);
      const relative = prefix ? `${prefix}/${name}` : name;
      const stats = fs.lstatSync(absolute);
      if (stats.isDirectory()) {
        visit(absolute, relative);
      } else if (stats.isFile()) {
        const bytes = fs.readFileSync(absolute);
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

export function assertDeployLayout(
  deployDir: string,
  expectedDigest: string,
  limits: Limits,
): string {
  const output = path.join(deployDir, ".vercel", "output");
  const topLevel = fs.readdirSync(deployDir);
  if (
    topLevel.length !== 1
    || topLevel[0] !== ".vercel"
    || fs.readdirSync(path.join(deployDir, ".vercel")).join() !== "output"
  ) {
    fail("deploy layout must contain only .vercel/output");
  }
  if (fs.readdirSync(output).sort().join() !== "config.json,static") {
    fail("deploy layout output must contain only config.json and static/");
  }
  const config = JSON.parse(fs.readFileSync(path.join(output, "config.json"), "utf8"));
  if (JSON.stringify(config) !== JSON.stringify(DEPLOY_CONFIG)) {
    fail("deploy config must carry only the Build Output API version, with no routes, headers, redirects or identifiers");
  }
  const staticInventory = inventoryOf(path.join(output, "static"), limits);
  if (staticInventory.digest !== expectedDigest) {
    fail("deploy layout static files differ from the artifact");
  }
  return staticInventory.digest;
}

function readLock(lockPath: string): { pid?: number; hostname?: string } {
  try {
    return JSON.parse(fs.readFileSync(lockPath, "utf8")) as { pid?: number; hostname?: string };
  } catch {
    return {};
  }
}

function acquireLock(output: string): () => void {
  const lockPath = path.join(output, LOCK);
  let fd: number;
  try {
    fd = fs.openSync(lockPath, "wx", 0o644);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
    const holder = readLock(lockPath);
    let running = holder.hostname !== os.hostname();
    if (!running && Number.isInteger(holder.pid)) {
      try {
        process.kill(holder.pid!, 0);
        running = true;
      } catch (signalError) {
        running = (signalError as NodeJS.ErrnoException).code === "EPERM";
      }
    }
    const state = running
      ? `running on ${holder.hostname || "an unknown host"}; builds of one store are serialized`
      : `not running; a previous build was interrupted. Confirm no builder is active, then remove ${lockPath}`;
    fail(`output store ${output} is locked by pid ${holder.pid ?? "unknown"} (${state})`);
  }
  try {
    fs.writeFileSync(
      fd,
      `${JSON.stringify({ pid: process.pid, hostname: os.hostname(), started_at: new Date().toISOString() })}\n`,
    );
    fs.fsyncSync(fd);
  } finally {
    fs.closeSync(fd);
  }
  return () => fs.rmSync(lockPath, { force: true });
}

function removeInterruptedStaging(output: string): void {
  for (const name of fs.readdirSync(output)) {
    if (name.startsWith(STAGING_PREFIX) || name.startsWith(`.${POINTER}.tmp-`)) {
      fs.rmSync(path.join(output, name), { recursive: true, force: true });
    }
  }
}

export function readCurrentBuild(
  output: string,
  options: { readonly verify?: boolean } = {},
) {
  const { verify = false } = options;
  const pointerPath = path.join(output, POINTER);
  const pointer = JSON.parse(fs.readFileSync(pointerPath, "utf8")) as {
    site: string;
    source_revision: string;
    inventory_digest: string;
    build: string;
    file_count: number;
    total_bytes: number;
  };
  if (pointer.site !== SITE || pointer.build !== `builds/${pointer.inventory_digest}`) {
    fail(`${pointerPath} does not describe a ${SITE} build`);
  }
  const buildDir = path.join(output, pointer.build);
  const current = {
    site: pointer.site,
    sourceRevision: pointer.source_revision,
    inventoryDigest: pointer.inventory_digest,
    fileCount: pointer.file_count,
    totalBytes: pointer.total_bytes,
    buildDir: pointer.build,
    artifactDir: path.join(buildDir, "artifact"),
    deployDir: path.join(buildDir, "deploy"),
  };
  if (verify && inventoryOf(current.artifactDir).digest !== current.inventoryDigest) {
    fail(`${current.artifactDir} no longer matches inventory digest ${current.inventoryDigest}`);
  }
  return current;
}

export interface BuildStaticArtifactOptions {
  readonly source?: string;
  readonly revision?: string;
  readonly output?: string;
  readonly receipts?: string;
  readonly limits?: Limits;
  readonly hooks?: {
    readonly beforePromote?: () => void;
    readonly beforePointerSwap?: () => void;
  };
  readonly invocation?: string[] | null;
}

export function buildStaticArtifact(options: BuildStaticArtifactOptions) {
  const {
    source = path.resolve(__dirname, ".."),
    revision,
    output,
    receipts,
    limits = DEFAULT_LIMITS,
    hooks = {},
    invocation = null,
  } = options;
  const startedAt = new Date().toISOString();
  if (!output || !receipts) fail("output and receipts directories are required");
  const sourceRoot = fs.realpathSync(source);
  const outputRoot = realpathOfNearest(output);
  const receiptsRoot = realpathOfNearest(receipts);
  if (outputRoot === path.parse(outputRoot).root) {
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

  const commands: RecordedCommand[] = [];
  const git = createGit(sourceRoot, commands);
  const topLevel = git(["rev-parse", "--show-toplevel"]).trim();
  if (fs.realpathSync(topLevel) !== sourceRoot) {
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
    limits,
  });

  fs.mkdirSync(outputRoot, { recursive: true });

  const program = Effect.scoped(
    Effect.gen(function* () {
      yield* Effect.acquireRelease(
        Effect.sync(() => acquireLock(outputRoot)),
        (releaseLock) => Effect.sync(() => releaseLock()),
      );

      const stageHandle = yield* Effect.acquireRelease(
        Effect.sync(() => {
          removeInterruptedStaging(outputRoot);
          return { dir: fs.mkdtempSync(path.join(outputRoot, STAGING_PREFIX)) as string | null };
        }),
        (handle) =>
          Effect.sync(() => {
            if (handle.dir) {
              fs.rmSync(handle.dir, { recursive: true, force: true });
            }
          }),
      );

      return yield* Effect.sync(() => {
        const stage = stageHandle.dir!;
        const artifactDir = path.join(stage, "artifact");
        const staticDir = path.join(stage, "deploy", ".vercel", "output", "static");
        for (const file of files) {
          writeDurableSync(path.join(artifactDir, ...file.path.split("/")), file.bytes);
          writeDurableSync(path.join(staticDir, ...file.path.split("/")), file.bytes);
        }
        writeDurableSync(
          path.join(stage, "deploy", ".vercel", "output", "config.json"),
          `${JSON.stringify(DEPLOY_CONFIG)}\n`,
        );

        const artifact = inventoryOf(artifactDir, limits);
        checkContentSyntax(artifactDir, artifact.inventory);
        const validator = runRepositoryValidator({
          git,
          entries: tree,
          revision: pinnedRevision,
          stage,
          commands,
        });
        const buildRelative = `builds/${artifact.digest}`;
        const buildDir = path.join(outputRoot, "builds", artifact.digest);

        if (hooks.beforePromote) hooks.beforePromote();
        if (inventoryOf(artifactDir, limits).digest !== artifact.digest) {
          fail("staged artifact no longer matches its validated inventory digest");
        }
        const staticDigest = assertDeployLayout(path.join(stage, "deploy"), artifact.digest, limits);
        fs.mkdirSync(path.dirname(buildDir), { recursive: true });
        let reusedExistingBuild = false;
        if (fs.existsSync(buildDir)) {
          if (
            inventoryOf(path.join(buildDir, "artifact"), limits).digest !== artifact.digest
            || assertDeployLayout(path.join(buildDir, "deploy"), artifact.digest, limits) !== staticDigest
          ) {
            fail(`${buildDir} exists but does not match its digest; refusing to overwrite an accepted build`);
          }
          fs.rmSync(stage, { recursive: true, force: true });
          reusedExistingBuild = true;
        } else {
          fs.renameSync(stage, buildDir);
          fsyncDirectory(path.dirname(buildDir));
        }
        stageHandle.dir = null;

        const pointerPath = path.join(outputRoot, POINTER);
        const previousPointer = fs.existsSync(pointerPath) ? fs.readFileSync(pointerPath) : null;
        const pointer = {
          schema: "static-artifact-pointer/v1",
          site: SITE,
          source_revision: pinnedRevision,
          inventory_digest: artifact.digest,
          build: buildRelative,
          file_count: artifact.inventory.length,
          total_bytes: artifact.totalBytes,
        };
        if (hooks.beforePointerSwap) hooks.beforePointerSwap();
        writeAtomic(pointerPath, `${JSON.stringify(pointer, null, 2)}\n`);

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
            static_inventory_digest: staticDigest,
          },
          output_store: outputRoot,
          build: buildRelative,
          reused_existing_build: reusedExistingBuild,
          limits,
          builder: {
            path: "scripts/build-static-artifact.js",
            sha256: sha256(fs.readFileSync(__filename)),
            node: process.version,
          },
          invocation,
          commands,
          started_at: startedAt,
          finished_at: new Date().toISOString(),
        };
        const receiptName = `${SITE.toLowerCase()}-${receipt.finished_at.replace(/[-:.]/g, "")}-${artifact.digest.slice(0, 12)}-${crypto.randomBytes(3).toString("hex")}.json`;
        const receiptPath = path.join(receiptsRoot, receiptName);
        try {
          fs.mkdirSync(receiptsRoot, { recursive: true });
          writeAtomic(receiptPath, `${JSON.stringify(receipt, null, 2)}\n`);
        } catch (error) {
          if (previousPointer) writeAtomic(pointerPath, previousPointer);
          else fs.rmSync(pointerPath, { force: true });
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
          artifactDir: path.join(buildDir, "artifact"),
          deployDir: path.join(buildDir, "deploy"),
          receiptPath,
          reusedExistingBuild,
        };
      });
    }),
  );

  const exit = Effect.runSyncExit(program);
  if (Exit.isFailure(exit)) {
    const squashed = Cause.squash(exit.cause);
    if (squashed instanceof Error) {
      throw squashed;
    }
    throw new StaticArtifactError(String(squashed));
  }
  return exit.value;
}

function parseArgs(argv: ReadonlyArray<string>): BuildStaticArtifactOptions {
  const options: Record<string, string> = {};
  for (let index = 0; index < argv.length; index += 2) {
    const name = argv[index];
    const value = argv[index + 1];
    if (!["--source", "--revision", "--output", "--receipts"].includes(name) || value === undefined) {
      fail("usage: build-static-artifact.js --revision <commit> --output <store> --receipts <dir> [--source <repo>]");
    }
    options[name.slice(2)] = value;
  }
  return options as BuildStaticArtifactOptions;
}

function runCli(): void {
  try {
    const options = parseArgs(process.argv.slice(2));
    const result = buildStaticArtifact({
      ...options,
      invocation: ["node", ...process.argv.slice(1)],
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
          receipt: result.receiptPath,
        },
        null,
        2,
      ),
    );
  } catch (error) {
    console.error(`static artifact build failed: ${error instanceof Error ? error.message : String(error)}`);
    process.exit(1);
  }
}

if (require.main === module) {
  runCli();
}
