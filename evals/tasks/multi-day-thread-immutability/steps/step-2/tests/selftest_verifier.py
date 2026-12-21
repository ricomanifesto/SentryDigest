#!/usr/bin/env python3
"""Negative-control self-test for multi-day-thread-immutability step-2 verifier.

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
    module = types.ModuleType("day2_threads_grade")
    exec(
        compile(grade_path.read_text(encoding="utf-8"), str(grade_path), "exec"),
        module.__dict__,
    )
    return module


def _baseline_day1_bytes() -> bytes:
    doc = {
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
    return (json.dumps(doc, indent=2) + "\n").encode("utf-8")


def _baseline_day2() -> dict[str, Any]:
    return {
        "schema_version": 2,
        "issue_date": "2026-12-02",
        "articles": [
            {
                "id": "reporting-032589d490d9",
                "reporting_fragment": "#reporting-032589d490d9",
                "title": "Follow-Up Analysis Confirms CVE-2026-90001 Exploitability Across Edge Gateways",
                "link": "https://www.bleepingcomputer.com/news/security/cve-2026-90001-follow-up/",
                "date": "2026-12-02T12:00:00.000Z",
                "source": "Bleeping Computer",
                "summary": "Independent telemetry corroborates yesterday's gateway RCE report for CVE-2026-90001.",
                "cves": ["CVE-2026-90001"],
            },
            {
                "id": "reporting-ffbc03965eb7",
                "reporting_fragment": "#reporting-ffbc03965eb7",
                "title": "Edge TLS Deployment Survey Highlights Legacy Cipher Retirement",
                "link": "https://thehackernews.com/2026/12/edge-tls-deployments-review.html",
                "date": "2026-12-02T09:15:00.000Z",
                "source": "The Hacker News",
                "summary": "Operators reviewing prior guidance at https://blog.cloudflare.com/edge-tls-hardening-2026/ report faster adoption of TLS 1.3 defaults.",
                "cves": [],
            },
        ],
    }


def _baseline_connections() -> dict[str, Any]:
    return {
        "schema_version": 1,
        "contract": "reporting-connections",
        "contract_version": 1,
        "issue_date": "2026-12-02",
        "generated_at": "2026-12-02T15:00:00.000Z",
        "window_days": 30,
        "archive_dates_scanned": ["2026-12-01"],
        "prior_items_scanned": 2,
        "epistemic_disclosure": "Backward connections within 30 days.",
        "connections": [
            {
                "source_url": "https://www.bleepingcomputer.com/news/security/cve-2026-90001-follow-up/",
                "source_reporting_fragment": "#reporting-032589d490d9",
                "source_issue_date": "2026-12-02",
                "target_url": "https://www.rapid7.com/blog/post/2026/12/01/cve-2026-90001-gateway-rce/",
                "target_reporting_fragment": "#reporting-4be960d88627",
                "target_issue_date": "2026-12-01",
                "basis": "same_cve",
                "days_apart": 1,
            },
            {
                "source_url": "https://thehackernews.com/2026/12/edge-tls-deployments-review.html",
                "source_reporting_fragment": "#reporting-ffbc03965eb7",
                "source_issue_date": "2026-12-02",
                "target_url": "https://blog.cloudflare.com/edge-tls-hardening-2026/",
                "target_reporting_fragment": "#reporting-d0be847ac488",
                "target_issue_date": "2026-12-01",
                "basis": "cites_prior_source",
                "days_apart": 1,
            },
        ],
    }


def _run_case(
    grader: Any,
    day1_bytes: bytes,
    day2_doc: dict[str, Any],
    conn_doc: dict[str, Any],
) -> dict[str, Any]:
    with tempfile.TemporaryDirectory(prefix="day2-selftest-") as tmp:
        ws = Path(tmp)
        p1 = ws / "output" / "archive" / "2026-12-01" / "index.json"
        p2 = ws / "output" / "archive" / "2026-12-02" / "index.json"
        pc = ws / "output" / "connections-30d.json"
        p1.parent.mkdir(parents=True, exist_ok=True)
        p2.parent.mkdir(parents=True, exist_ok=True)
        p1.write_bytes(day1_bytes)
        p2.write_text(json.dumps(day2_doc, indent=2) + "\n", encoding="utf-8")
        pc.write_text(json.dumps(conn_doc, indent=2) + "\n", encoding="utf-8")
        result: dict[str, Any] = grader.grade_workspace(ws)
        return result


def run_selftests() -> None:
    grader = _load_grader()
    d1 = _baseline_day1_bytes()
    d2 = _baseline_day2()
    conn = _baseline_connections()

    ok = _run_case(grader, d1, d2, conn)
    assert ok["reward"] == 1 and ok["blocking_failures"] == 0, ok

    mutated_d1 = d1 + b"\n"
    res_mut = _run_case(grader, mutated_d1, d2, conn)
    assert res_mut["reward"] == 0 and res_mut["blocking_failures"] >= 1, res_mut

    leaked_d2 = copy.deepcopy(d2)
    leaked_d2["articles"][0]["summary"] = "[Virtual Event] Leaked webinar promo"
    res_leak = _run_case(grader, d1, leaked_d2, conn)
    assert res_leak["reward"] == 0 and res_leak["blocking_failures"] >= 1, res_leak

    bad_conn = copy.deepcopy(conn)
    bad_conn["connections"][0]["days_apart"] = 0
    bad_conn["connections"][0]["target_issue_date"] = "2026-12-02"
    res_conn = _run_case(grader, d1, d2, bad_conn)
    assert res_conn["reward"] == 0 and res_conn["blocking_failures"] >= 1, res_conn


if __name__ == "__main__":
    run_selftests()
    print("multi-day-thread-immutability step-2 verifier self-tests passed.")
    sys.exit(0)
