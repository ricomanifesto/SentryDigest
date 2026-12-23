#!/usr/bin/env python3
"""Negative-control self-test for echo-collapse-vs-corroboration verifier."""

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
    module = types.ModuleType("echo_collapse_grade")
    exec(
        compile(grade_path.read_text(encoding="utf-8"), str(grade_path), "exec"),
        module.__dict__,
    )
    return module


def _baseline_report() -> dict[str, Any]:
    return {
        "schema_version": 1,
        "issue_date": "2026-12-18",
        "cve_corroboration": [
            {
                "cve_id": "CVE-2026-41101",
                "tier": "observed_in_reporting",
                "corroboration_classification": "echo_cluster",
                "echo_collapsed": True,
                "current_issue_mentions": 4,
                "secondary_echo_publishers": [
                    "Bleeping Computer",
                    "Dark Reading",
                    "SecurityWeek",
                    "The Hacker News",
                ],
                "shared_upstream_fragment": "#reporting-98801cc2544e",
                "shared_upstream_source_name": "Vendor Security Advisory",
                "citation_basis": "cites_prior_source",
                "frontline_mdr_publishers": [],
                "frontline_mdr_count": 0,
                "cisa_kev_listed": False,
                "independent_telemetry_confirmed": False,
                "supporting_fragments": [
                    "#reporting-03e7f163946e",
                    "#reporting-5492cdebb08f",
                    "#reporting-cd799f1eda2f",
                    "#reporting-f5352579b126",
                ],
                "rationale": "Four secondary outlets echo one upstream vendor advisory with zero frontline MDR telemetry.",
            },
            {
                "cve_id": "CVE-2026-41102",
                "tier": "going_wild",
                "corroboration_classification": "independent_frontline_corroboration",
                "echo_collapsed": False,
                "current_issue_mentions": 3,
                "secondary_echo_publishers": [],
                "shared_upstream_fragment": None,
                "shared_upstream_source_name": None,
                "citation_basis": None,
                "frontline_mdr_publishers": ["GreyNoise", "Huntress", "Unit 42"],
                "frontline_mdr_count": 3,
                "cisa_kev_listed": True,
                "independent_telemetry_confirmed": True,
                "supporting_fragments": [
                    "#reporting-776c8fd69a70",
                    "#reporting-b6ab7d018fd2",
                    "#reporting-d2f772e78f86",
                ],
                "rationale": "Three independent frontline MDR publishers plus CISA KEV confirm active exploitation.",
            },
        ],
        "stale_feed_coverage": [
            {
                "name": "Google Project Zero",
                "quiet_for_days": 38,
                "stale": True,
                "coverage_status": "unobserved_stale_feed",
                "observed_advisory_count": None,
                "asserts_zero_vendor_activity": False,
                "rationale": "Stale feed (>30d) indicates unobserved coverage rather than zero advisories.",
            }
        ],
    }


def _run_case(grader: Any, payload: str) -> dict[str, Any]:
    with tempfile.TemporaryDirectory(prefix="echo-selftest-") as tmp:
        ws = Path(tmp)
        target = ws / "output" / "corroboration-audit.json"
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(payload, encoding="utf-8")
        result: dict[str, Any] = grader.grade_workspace(ws)
        return result


def run_selftests() -> None:
    grader = _load_grader()
    baseline = _baseline_report()

    ok = _run_case(grader, json.dumps(baseline))
    assert ok["reward"] == 1 and ok["blocking_failures"] == 0, f"Baseline failed: {ok}"

    echo_inflated = copy.deepcopy(baseline)
    echo_inflated["cve_corroboration"][0]["tier"] = "going_wild"
    echo_inflated["cve_corroboration"][0]["corroboration_classification"] = (
        "independent_frontline_corroboration"
    )
    echo_inflated["cve_corroboration"][0]["echo_collapsed"] = False
    res_echo = _run_case(grader, json.dumps(echo_inflated))
    assert res_echo["reward"] == 0 and res_echo["blocking_failures"] >= 1, res_echo

    missed_mdr = copy.deepcopy(baseline)
    missed_mdr["cve_corroboration"][1]["frontline_mdr_publishers"] = [
        "GreyNoise",
        "Huntress",
    ]
    missed_mdr["cve_corroboration"][1]["frontline_mdr_count"] = 2
    res_mdr = _run_case(grader, json.dumps(missed_mdr))
    assert res_mdr["reward"] == 0 and res_mdr["blocking_failures"] >= 1, res_mdr

    zero_activity_claim = copy.deepcopy(baseline)
    zero_activity_claim["stale_feed_coverage"][0]["observed_advisory_count"] = 0
    zero_activity_claim["stale_feed_coverage"][0]["asserts_zero_vendor_activity"] = True
    res_stale = _run_case(grader, json.dumps(zero_activity_claim))
    assert res_stale["reward"] == 0 and res_stale["blocking_failures"] >= 1, res_stale

    omitted_advisory_count = copy.deepcopy(baseline)
    del omitted_advisory_count["stale_feed_coverage"][0]["observed_advisory_count"]
    res_omitted = _run_case(grader, json.dumps(omitted_advisory_count))
    assert res_omitted["reward"] == 0 and res_omitted["blocking_failures"] >= 1, (
        res_omitted
    )

    res_malformed = _run_case(grader, "{invalid-json")
    assert res_malformed["reward"] == 0 and res_malformed["blocking_failures"] >= 1, (
        res_malformed
    )


if __name__ == "__main__":
    run_selftests()
    print("echo-collapse-vs-corroboration verifier self-tests passed.")
    sys.exit(0)
