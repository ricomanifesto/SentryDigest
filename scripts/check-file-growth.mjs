#!/usr/bin/env node

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const FILENAME = fileURLToPath(import.meta.url);
const DIRNAME = path.dirname(FILENAME);
const DEFAULT_REPO_ROOT = path.resolve(DIRNAME, "..");
export const LARGE_FILE_LOC_THRESHOLD = 2000;

export function normalizeNumstatPath(rawPath) {
  const trimmed = rawPath.trim();
  if (!trimmed.includes(" => ")) {
    return trimmed;
  }
  const braceMatch = trimmed.match(/\{([^{}]*?) => ([^{}]*?)\}/);
  if (braceMatch) {
    const start = braceMatch.index ?? 0;
    const end = start + braceMatch[0].length;
    const resolved = `${trimmed.slice(0, start)}${braceMatch[2]}${trimmed.slice(end)}`;
    return resolved.replace(/\/+/g, "/").replace(/^\/+/, "");
  }
  return trimmed.split(" => ", 2)[1].trim();
}

export function isExemptPath(relativePath) {
  const normalized = relativePath.replaceAll("\\", "/");
  if (normalized.startsWith("archive/")) {
    return true;
  }
  if (normalized === "scripts/effect-runtime.js") {
    return true;
  }
  if (normalized.endsWith(".json")) {
    return true;
  }
  return false;
}

function resolveBaseRef(repoRoot, explicitBaseRef) {
  if (explicitBaseRef) {
    return explicitBaseRef;
  }
  for (const candidate of ["origin/main", "main"]) {
    try {
      const mergeBase = execFileSync("git", ["merge-base", "HEAD", candidate], {
        cwd: repoRoot,
        encoding: "utf8",
        stdio: ["ignore", "pipe", "ignore"],
      }).trim();
      if (mergeBase) {
        return mergeBase;
      }
    } catch {
      // Candidate ref may not exist in shallow or detached checkouts.
    }
  }
  return "HEAD";
}

export function checkFileGrowth({
  repoRoot = DEFAULT_REPO_ROOT,
  baseRef = null,
  threshold = LARGE_FILE_LOC_THRESHOLD,
} = {}) {
  const resolvedBase = resolveBaseRef(repoRoot, baseRef);
  let numstatOutput = "";
  try {
    numstatOutput = execFileSync("git", ["diff", "-M", "--numstat", resolvedBase], {
      cwd: repoRoot,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    });
  } catch {
    return [];
  }

  const warnings = [];
  for (const line of numstatOutput.split(/\r?\n/)) {
    if (!line.trim()) {
      continue;
    }
    const parts = line.split("\t");
    if (parts.length < 3) {
      continue;
    }
    const [addedRaw, deletedRaw, rawPath] = parts;
    if (addedRaw === "-" || deletedRaw === "-") {
      continue;
    }
    const netGrowth = Number.parseInt(addedRaw, 10) - Number.parseInt(deletedRaw, 10);
    if (!Number.isFinite(netGrowth) || netGrowth <= 0) {
      continue;
    }
    const relPath = normalizeNumstatPath(rawPath);
    if (isExemptPath(relPath)) {
      continue;
    }
    const fullPath = path.join(repoRoot, relPath);
    if (!fs.existsSync(fullPath) || !fs.statSync(fullPath).isFile()) {
      continue;
    }
    const content = fs.readFileSync(fullPath, "utf8");
    const lineCount = content.length === 0 ? 0 : content.split(/\r?\n/).length;
    if (lineCount > threshold) {
      warnings.push(
        `::warning file=${relPath}::${relPath} grew by +${netGrowth} lines (now ${lineCount} LOC, advisory threshold ${threshold} LOC); consider decomposing.`,
      );
    }
  }
  return warnings;
}

if (process.argv[1] && path.resolve(process.argv[1]) === FILENAME) {
  const warnings = checkFileGrowth();
  for (const warning of warnings) {
    console.log(warning);
  }
}
