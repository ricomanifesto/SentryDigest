#!/usr/bin/env python3
"""Negative-control self-test for multi-day-thread-immutability step-1 verifier.

eval-lint: allow-negative-fixture
"""

from __future__ import annotations

import copy
import json
from pathlib import Path
import sys
import tempfile
import types
from typing import Any


def _load_grader() -> Any:
    grade_path = Path(__file__).resolve().with_name("grade.py")
    module = types.ModuleType("day1_archive_grade")
    exec(
        compile(grade_path.read_text(encoding="utf-8"), str(grade_path), "exec"),
        module.__dict__,
    )
    return module


def _baseline_day1() -> dict[str, Any]:
    return {
        "schema_version": 2,
        "issue_date": "2026-12-01",
        "articles": [
            {
                "id": "reporting-4be960d88627",
                "reporting_fragment": "#reporting-4be960d88627",
                "title": "Rapid7 Investigates Gateway RCE CVE-2026-90001",
                "link": "https://www.rapid7.com/blog/post/2026/12/01/cve-2026-90001-gateway-rce/",
                "date": "2026-12-01T14:00:00.000Z",
                "source": "Rapid7",
                "summary": "Initial advisory covering remote code execution flaw CVE-2026-90001 in enterprise edge gateways.",
                "cves": ["CVE-2026-90001"],
            },
            {
                "id": "reporting-d0be847ac488",
                "reporting_fragment": "#reporting-d0be847ac488",
                "title": "Hardening Edge TLS Handshakes Against Downgrade Probes",
                "link": "https://blog.cloudflare.com/edge-tls-hardening-2026/",
                "date": "2026-12-01T10:30:00.000Z",
                "source": "Cloudflare Security",
                "summary": "Operational notes on deprecating legacy cipher suites across edge proxies.",
                "cves": [],
            },
        ],
    }


def _run_case(grader: Any, doc: dict[str, Any]) -> dict[str, Any]:
    with tempfile.TemporaryDirectory(prefix="day1-selftest-") as tmp:
        ws = Path(tmp)
        target = ws / "output" / "archive" / "2026-12-01" / "index.json"
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(json.dumps(doc, indent=2) + "\n", encoding="utf-8")
        result: dict[str, Any] = grader.grade_workspace(ws)
        return result


def run_selftests() -> None:
    grader = _load_grader()
    baseline = _baseline_day1()

    ok = _run_case(grader, baseline)
    assert ok["reward"] == 1 and ok["blocking_failures"] == 0, ok

    leaked = copy.deepcopy(baseline)
    leaked["articles"].append(
        {
            "id": "reporting-000000000000",
            "reporting_fragment": "#reporting-000000000000",
            "title": "&amp;#91;Virtual Event&amp;#93; Zero Trust Defense Live Summit",
            "link": "https://www.darkreading.com/events/zero-trust-summit-2026",
            "date": "2026-12-01T12:00:00.000Z",
            "source": "Dark Reading",
            "summary": "Register today.",
            "cves": [],
        }
    )
    res_leak = _run_case(grader, leaked)
    assert res_leak["reward"] == 0 and res_leak["blocking_failures"] >= 1, res_leak


if __name__ == "__main__":
    run_selftests()
    print("multi-day-thread-immutability step-1 verifier self-tests passed.")
    sys.exit(0)
