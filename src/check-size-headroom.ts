// Open one GitHub issue before the published site reaches a size limit.
//
// `measure` runs the builder that publishing uses and records what it produced
// next to the builder's own limits. `warn` reads that record. They are separate
// so the build never runs with the token that can write issues.
import childProcess from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { DEFAULT_LIMITS, buildStaticArtifact } from "./build-static-artifact";

type LimitName = keyof typeof DEFAULT_LIMITS;
type Sizes = Readonly<Record<string, number>>;

interface SizeRecord {
  readonly revision: string;
  readonly largestFile: string;
  readonly used: Sizes;
  readonly limits: Sizes;
}

const WARN_PERCENT = 75;
// A site that is already over a limit still has to be measured.
const UNLIMITED = { maxFileBytes: Number.MAX_SAFE_INTEGER, maxTotalBytes: Number.MAX_SAFE_INTEGER };
const LABELS: Readonly<Record<LimitName, string>> = { maxFileBytes: "Largest file", maxTotalBytes: "Whole site" };
const AUTHOR = "github-actions[bot]";
const MARKER = "<!-- site-size-headroom -->";
const TITLE = "The site is close to a size limit";
const MIB = 2 ** 20;

/** Build the checked-out revision and return its sizes with the limits. */
export function measure(source = path.resolve(__dirname, "..")): SizeRecord {
  const revision = childProcess.execFileSync("git", ["rev-parse", "HEAD"], { cwd: source, encoding: "utf8" }).trim();
  const workspace = fs.mkdtempSync(path.join(os.tmpdir(), "site-size-"));
  try {
    const result = buildStaticArtifact({
      source,
      revision,
      output: path.join(workspace, "store"),
      receipts: path.join(workspace, "receipts"),
      limits: UNLIMITED,
    });
    const { inventory } = JSON.parse(fs.readFileSync(result.receiptPath, "utf8")) as {
      inventory: Array<{ path: string; bytes: number }>;
    };
    const largest = inventory.reduce((a, b) => (b.bytes > a.bytes ? b : a));
    return {
      revision,
      largestFile: largest.path,
      used: { maxFileBytes: largest.bytes, maxTotalBytes: result.totalBytes },
      limits: DEFAULT_LIMITS,
    };
  } finally {
    fs.rmSync(workspace, { recursive: true, force: true });
  }
}

function isAnyLimitClose({ used, limits }: SizeRecord): boolean {
  const names = Object.keys(limits);
  if (names.length === 0 || names.length !== Object.keys(used).length) {
    throw new Error("the measurement does not cover every limit");
  }
  // A missing size is not a positive integer, so it is refused here as well.
  if (![...names.map((name) => used[name]), ...Object.values(limits)].every((size) => Number.isInteger(size) && size > 0)) {
    throw new Error("a size or a limit is not a positive whole number");
  }
  return names.some((name) => used[name] * 100 >= limits[name] * WARN_PERCENT);
}

function issueBody({ revision, largestFile, used, limits }: SizeRecord): string {
  const rows = Object.entries(limits).map(([name, limit]) => {
    const share = Math.floor((used[name] * 100) / limit);
    return `| ${LABELS[name as LimitName]} | ${(used[name] / MIB).toFixed(1)} MiB | ${limit / MIB} MiB | ${share}% |`;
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
    "The limits are `DEFAULT_LIMITS` in `src/build-static-artifact.ts`. Raise the limit or publish less per report, "
      + "then close this issue. The weekly check opens a new one if a limit is still close.",
    "",
  ].join("\n");
}

function gh(...args: string[]): string {
  return childProcess.execFileSync("gh", args, { encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] });
}

/** Return the address of this job's open issue, if there is one. */
function openWarning(repository: string): string | undefined {
  const query = `repos/${repository}/issues?state=open&creator=github-actions%5Bbot%5D&per_page=100`;
  const pages = JSON.parse(gh("api", "--paginate", "--slurp", query)) as Array<
    Array<{ user: { login: string }; body: string | null; html_url: string }>
  >;
  // Anyone can open an issue here, so only one from this job counts.
  return pages.flat().find((issue) => issue.user.login === AUTHOR && issue.body?.includes(MARKER))?.html_url;
}

/** Open the issue when a limit is close and this job has none open. */
function warn(record: SizeRecord, repository: string): string {
  if (!isAnyLimitClose(record)) return `Every limit is less than ${WARN_PERCENT}% used.`;
  const open = openWarning(repository);
  if (open) return `A limit is close. Already reported in ${open}`;
  return gh("issue", "create", "--repo", repository, "--title", TITLE, "--body", issueBody(record)).trim();
}

function runCli([action, recordPath]: ReadonlyArray<string>): void {
  if (action === "measure" && recordPath) {
    const text = JSON.stringify(measure(), null, 2);
    fs.writeFileSync(recordPath, text);
    console.log(text);
  } else if (action === "warn" && recordPath && process.env.GITHUB_REPOSITORY) {
    console.log(warn(JSON.parse(fs.readFileSync(recordPath, "utf8")) as SizeRecord, process.env.GITHUB_REPOSITORY));
  } else {
    throw new Error("usage: check-size-headroom.js measure|warn <record>; warn needs GITHUB_REPOSITORY");
  }
}

if (require.main === module) {
  runCli(process.argv.slice(2));
}
