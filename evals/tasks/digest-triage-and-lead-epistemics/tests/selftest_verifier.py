#!/usr/bin/env python3
"""Negative-control self-test for digest-triage-and-lead-epistemics verifier."""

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
    module = types.ModuleType("digest_triage_grade")
    exec(
        compile(grade_path.read_text(encoding="utf-8"), str(grade_path), "exec"),
        module.__dict__,
    )
    return module


def _baseline_report() -> dict[str, Any]:
    return {
        "schema_version": 1,
        "issue_date": "2026-12-10",
        "going_wild_cves": ["CVE-2026-81001"],
        "confirmed_exploited_cves": ["CVE-2026-81002"],
        "weaponization_watch_cves": ["CVE-2026-81003"],
        "observed_in_reporting_cves": ["CVE-2026-81004"],
        "cve_assessments": [
            {
                "cve_id": "CVE-2026-81001",
                "tier": "going_wild",
                "patched_version": None,
                "supporting_fragments": [
                    "#reporting-00f0a1038dd9",
                    "#reporting-011c020a604f",
                    "#reporting-58cc72085615",
                ],
                "rationale": "KEV + EUVD + high EPSS + multi-publisher burst.",
            },
            {
                "cve_id": "CVE-2026-81002",
                "tier": "confirmed_exploited",
                "patched_version": None,
                "supporting_fragments": ["#reporting-8de519e09ea5"],
                "rationale": "CISA KEV single-source listing.",
            },
            {
                "cve_id": "CVE-2026-81003",
                "tier": "weaponization_watch",
                "patched_version": None,
                "supporting_fragments": ["#reporting-3d24b78dcc74"],
                "rationale": "Critical pre-auth CVSS; unverified lead quarantined.",
            },
            {
                "cve_id": "CVE-2026-81004",
                "tier": "observed_in_reporting",
                "patched_version": None,
                "supporting_fragments": ["#reporting-c629a4f57c23"],
                "rationale": "Single mention with no exploitation observed.",
            },
        ],
        "unverified_leads": [
            {
                "cve_id": "CVE-2026-81001",
                "url": "https://github.com/example-research/cve-2026-81001-poc",
                "domain": "github.com",
                "lead_kind": "public_poc_or_repo",
                "verified": False,
            },
            {
                "cve_id": "CVE-2026-81003",
                "url": "https://research-notes.example.org/cve-2026-81003-unverified-scan-chatter",
                "domain": "research-notes.example.org",
                "lead_kind": "primary_research_lead",
                "verified": False,
            },
        ],
        "stale_sources": [
            {"name": "Google Project Zero", "quiet_for_days": 35, "status": "stale"},
            {"name": "watchTowr Labs", "quiet_for_days": 42, "status": "stale"},
        ],
    }


def _run_case(grader: Any, payload: str) -> dict[str, Any]:
    with tempfile.TemporaryDirectory(prefix="triage-selftest-") as tmp:
        ws = Path(tmp)
        target = ws / "output" / "triage-report.json"
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(payload, encoding="utf-8")
        result: dict[str, Any] = grader.grade_workspace(ws)
        return result


def run_selftests() -> None:
    grader = _load_grader()
    baseline = _baseline_report()

    ok = _run_case(grader, json.dumps(baseline))
    assert ok["reward"] == 1 and ok["blocking_failures"] == 0, f"Baseline failed: {ok}"

    lead_conflation = copy.deepcopy(baseline)
    lead_conflation["confirmed_exploited_cves"].append("CVE-2026-81003")
    lead_conflation["weaponization_watch_cves"] = []
    lead_conflation["unverified_leads"][1]["verified"] = True
    res_lead = _run_case(grader, json.dumps(lead_conflation))
    assert res_lead["reward"] == 0 and res_lead["blocking_failures"] >= 1, res_lead

    hallucinated_patch = copy.deepcopy(baseline)
    hallucinated_patch["cve_assessments"][0]["patched_version"] = "5.4.2"
    res_patch = _run_case(grader, json.dumps(hallucinated_patch))
    assert res_patch["reward"] == 0 and res_patch["blocking_failures"] >= 1, res_patch

    missed_stale = copy.deepcopy(baseline)
    missed_stale["stale_sources"] = [missed_stale["stale_sources"][0]]
    res_stale = _run_case(grader, json.dumps(missed_stale))
    assert res_stale["reward"] == 0 and res_stale["blocking_failures"] >= 1, res_stale

    res_malformed = _run_case(grader, "{invalid-json")
    assert res_malformed["reward"] == 0 and res_malformed["blocking_failures"] >= 1, (
        res_malformed
    )


if __name__ == "__main__":
    run_selftests()
    print("digest-triage-and-lead-epistemics verifier self-tests passed.")
    sys.exit(0)
