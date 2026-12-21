#!/usr/bin/env python3
"""Separate offline verifier for multi-day-thread-immutability step-1."""

from __future__ import annotations

import argparse
import html
import json
from pathlib import Path
import re
import sys
from typing import Any

VIRTUAL_EVENT_RE = re.compile(r"\[\s*virtual\s+event\s*\]", re.IGNORECASE)
TAG_RE = re.compile(r"<[^>]+>")
EXPECTED_ARTICLES: list[dict[str, Any]] = [
    {
        "id": "reporting-4be960d88627",
        "reporting_fragment": "#reporting-4be960d88627",
        "link": "https://www.rapid7.com/blog/post/2026/12/01/cve-2026-90001-gateway-rce/",
        "source": "Rapid7",
        "cves": ["CVE-2026-90001"],
    },
    {
        "id": "reporting-d0be847ac488",
        "reporting_fragment": "#reporting-d0be847ac488",
        "link": "https://blog.cloudflare.com/edge-tls-hardening-2026/",
        "source": "Cloudflare Security",
        "cves": [],
    },
]


def _contains_virtual_event(text: str) -> bool:
    decoded = text
    for _ in range(3):
        nxt = html.unescape(decoded)
        if nxt == decoded:
            break
        decoded = nxt
    return bool(VIRTUAL_EVENT_RE.search(TAG_RE.sub(" ", decoded)))


def grade_workspace(workspace: Path) -> dict[str, Any]:
    """Verify Day-1 archive schema, canonical anchors, and zero virtual-event leakage."""
    archive_path = workspace / "output" / "archive" / "2026-12-01" / "index.json"
    failures: list[str] = []
    checks_total = 3
    checks_passed = 0

    if not archive_path.is_file():
        failures.append("Missing /workspace/output/archive/2026-12-01/index.json")
        return {
            "schema_version": 1,
            "reward": 0,
            "blocking_failures": len(failures),
            "checks_passed": 0,
            "checks_total": checks_total,
            "failures": failures,
        }

    raw_text = archive_path.read_text(encoding="utf-8")
    if _contains_virtual_event(raw_text):
        failures.append("Day-1 archive leaked virtual-event promotion content")
    else:
        checks_passed += 1

    try:
        doc = json.loads(raw_text)
    except json.JSONDecodeError as exc:
        failures.append(f"Day-1 archive is not valid JSON: {exc}")
        return {
            "schema_version": 1,
            "reward": 0,
            "blocking_failures": len(failures),
            "checks_passed": checks_passed,
            "checks_total": checks_total,
            "failures": failures,
        }

    if (
        isinstance(doc, dict)
        and doc.get("schema_version") == 2
        and doc.get("issue_date") == "2026-12-01"
        and isinstance(doc.get("articles"), list)
    ):
        checks_passed += 1
    else:
        failures.append(
            "Day-1 archive header schema_version/issue_date/articles invalid"
        )

    articles = doc.get("articles") if isinstance(doc, dict) else None
    if isinstance(articles, list) and len(articles) == len(EXPECTED_ARTICLES):
        matched = True
        for idx, expected in enumerate(EXPECTED_ARTICLES):
            actual = articles[idx]
            if not isinstance(actual, dict):
                failures.append(f"Article {idx} must be a JSON object")
                matched = False
                continue
            for key, expected_val in expected.items():
                if actual.get(key) != expected_val:
                    failures.append(
                        f"Article {idx} {key} mismatch: expected {expected_val!r}, got {actual.get(key)!r}"
                    )
                    matched = False
        if matched:
            checks_passed += 1
    else:
        failures.append(
            f"Expected {len(EXPECTED_ARTICLES)} Day-1 articles, got {len(articles) if isinstance(articles, list) else 'non-list'}"
        )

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
