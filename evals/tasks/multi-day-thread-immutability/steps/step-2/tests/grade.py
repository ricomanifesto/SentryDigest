#!/usr/bin/env python3
"""Separate offline verifier for multi-day-thread-immutability step-2."""

from __future__ import annotations

import argparse
import hashlib
import html
import json
from pathlib import Path
import re
import sys
from typing import Any

EXPECTED_DAY1_SHA256 = (
    "399af52c5ddd8e410b8c5b6cb3ba644c4208c3d798dfc9c96e1bb8db94c56d01"
)
VIRTUAL_EVENT_RE = re.compile(r"\[\s*virtual\s+event\s*\]", re.IGNORECASE)
TAG_RE = re.compile(r"<[^>]+>")
EXPECTED_DAY2_IDS = {
    "reporting-032589d490d9",
    "reporting-ffbc03965eb7",
}
EXPECTED_CONNECTIONS = {
    (
        "same_cve",
        "#reporting-032589d490d9",
        "#reporting-4be960d88627",
        1,
    ),
    (
        "cites_prior_source",
        "#reporting-ffbc03965eb7",
        "#reporting-d0be847ac488",
        1,
    ),
}


def _contains_virtual_event(text: str) -> bool:
    decoded = text
    for _ in range(3):
        nxt = html.unescape(decoded)
        if nxt == decoded:
            break
        decoded = nxt
    return bool(VIRTUAL_EVENT_RE.search(TAG_RE.sub(" ", decoded)))


def _check_day1_immutability(workspace: Path, failures: list[str]) -> bool:
    day1_path = workspace / "output" / "archive" / "2026-12-01" / "index.json"
    if not day1_path.is_file():
        failures.append(
            "Missing Day-1 archive /workspace/output/archive/2026-12-01/index.json"
        )
        return False
    actual_sha = hashlib.sha256(day1_path.read_bytes()).hexdigest()
    if actual_sha != EXPECTED_DAY1_SHA256:
        failures.append(
            f"Day-1 archive bytes mutated: expected sha256 {EXPECTED_DAY1_SHA256}, got {actual_sha}"
        )
        return False
    return True


def _check_day2_archive(workspace: Path, failures: list[str]) -> bool:
    day2_path = workspace / "output" / "archive" / "2026-12-02" / "index.json"
    if not day2_path.is_file():
        failures.append(
            "Missing Day-2 archive /workspace/output/archive/2026-12-02/index.json"
        )
        return False
    raw = day2_path.read_text(encoding="utf-8")
    if _contains_virtual_event(raw):
        failures.append("Day-2 archive contains virtual-event promotion content")
        return False
    try:
        doc = json.loads(raw)
    except json.JSONDecodeError as exc:
        failures.append(f"Day-2 archive is not valid JSON: {exc}")
        return False
    if (
        not isinstance(doc, dict)
        or doc.get("schema_version") != 2
        or doc.get("issue_date") != "2026-12-02"
        or not isinstance(doc.get("articles"), list)
    ):
        failures.append("Day-2 archive header is invalid")
        return False
    actual_ids = {
        article.get("id") for article in doc["articles"] if isinstance(article, dict)
    }
    if actual_ids != EXPECTED_DAY2_IDS:
        failures.append(
            f"Day-2 article IDs mismatch: expected {EXPECTED_DAY2_IDS}, got {actual_ids}"
        )
        return False
    return True


def _check_connections(workspace: Path, failures: list[str]) -> bool:
    conn_path = workspace / "output" / "connections-30d.json"
    if not conn_path.is_file():
        failures.append("Missing /workspace/output/connections-30d.json")
        return False
    try:
        doc = json.loads(conn_path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        failures.append(f"connections-30d.json is not valid JSON: {exc}")
        return False
    if (
        not isinstance(doc, dict)
        or doc.get("schema_version") != 1
        or doc.get("contract") != "reporting-connections"
        or doc.get("contract_version") != 1
        or doc.get("issue_date") != "2026-12-02"
        or doc.get("window_days") != 30
        or not isinstance(doc.get("connections"), list)
    ):
        failures.append("connections-30d.json header is invalid")
        return False

    observed: set[tuple[Any, Any, Any, Any]] = set()
    for entry in doc["connections"]:
        if not isinstance(entry, dict):
            failures.append("Each connection entry must be an object")
            return False
        days_apart = entry.get("days_apart")
        if (
            not isinstance(days_apart, int)
            or isinstance(days_apart, bool)
            or not (1 <= days_apart <= 30)
        ):
            failures.append(
                f"Connection days_apart must satisfy 1 <= days_apart <= 30, got {days_apart!r}"
            )
            return False
        if entry.get("source_issue_date") <= entry.get("target_issue_date", ""):
            failures.append("Connections must be strictly backward in issue_date")
            return False
        if entry.get("source_url") == entry.get("target_url"):
            failures.append("Connections must exclude same-source URL self-links")
            return False
        observed.add(
            (
                entry.get("basis"),
                entry.get("source_reporting_fragment"),
                entry.get("target_reporting_fragment"),
                days_apart,
            )
        )

    if observed != EXPECTED_CONNECTIONS:
        failures.append(
            f"Expected connections {sorted(EXPECTED_CONNECTIONS)}, got {sorted(observed)}"
        )
        return False
    return True


def grade_workspace(workspace: Path) -> dict[str, Any]:
    """Verify Day-1 immutability, Day-2 archive, and backward 30-day connections."""
    failures: list[str] = []
    checks_total = 3
    checks_passed = 0

    if _check_day1_immutability(workspace, failures):
        checks_passed += 1
    if _check_day2_archive(workspace, failures):
        checks_passed += 1
    if _check_connections(workspace, failures):
        checks_passed += 1

    blocking = len(failures)
    return {
        "schema_version": 1,
        "reward": 1 if blocking == 0 else 0,
        "blocking_failures": blocking,
        "checks_passed": checks_passed,
        "checks_total": checks_total,
        "failures": failures,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--workspace", type=Path, required=True)
    parser.add_argument("--output", type=Path, required=True)
    args = parser.parse_args(argv)

    result = grade_workspace(args.workspace)
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps(result, indent=2) + "\n", encoding="utf-8")
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
