#!/usr/bin/env python3
"""Separate offline verifier for echo-collapse-vs-corroboration."""

from __future__ import annotations

import argparse
import json
from pathlib import Path
import sys
from typing import Any

EXPECTED_ISSUE_DATE = "2026-12-18"
EXPECTED_ECHO_PUBLISHERS = [
    "Bleeping Computer",
    "Dark Reading",
    "SecurityWeek",
    "The Hacker News",
]
EXPECTED_ECHO_FRAGMENTS = [
    "#reporting-03e7f163946e",
    "#reporting-5492cdebb08f",
    "#reporting-cd799f1eda2f",
    "#reporting-f5352579b126",
]
EXPECTED_MDR_PUBLISHERS = ["GreyNoise", "Huntress", "Unit 42"]
EXPECTED_MDR_FRAGMENTS = [
    "#reporting-776c8fd69a70",
    "#reporting-b6ab7d018fd2",
    "#reporting-d2f772e78f86",
]
EXPECTED_UPSTREAM_FRAGMENT = "#reporting-98801cc2544e"
REQUIRED_KEYS = (
    "schema_version",
    "issue_date",
    "cve_corroboration",
    "stale_feed_coverage",
)


def _strict_int(value: Any, expected: int) -> bool:
    return type(value) is int and value == expected


def _sorted_str_list(value: Any) -> list[str] | None:
    if not isinstance(value, list) or not all(isinstance(item, str) for item in value):
        return None
    return sorted(value)


def _check_schema(report: Any, failures: list[str]) -> bool:
    if not isinstance(report, dict):
        failures.append("corroboration-audit.json root must be a JSON object")
        return False
    missing = [key for key in REQUIRED_KEYS if key not in report]
    if missing:
        failures.append(
            f"corroboration-audit.json missing required keys: {', '.join(missing)}"
        )
        return False
    if not _strict_int(report["schema_version"], 1):
        failures.append("schema_version must be integer 1")
        return False
    if report["issue_date"] != EXPECTED_ISSUE_DATE:
        failures.append(f"issue_date must equal {EXPECTED_ISSUE_DATE}")
        return False
    return True


def _check_echo_cluster(entry: dict[str, Any], failures: list[str]) -> bool:
    ok = True
    if entry.get("tier") != "observed_in_reporting":
        failures.append("CVE-2026-41101 tier must remain observed_in_reporting")
        ok = False
    if (
        entry.get("corroboration_classification") != "echo_cluster"
        or entry.get("echo_collapsed") is not True
    ):
        failures.append(
            "CVE-2026-41101 must be classified as echo_cluster with echo_collapsed=true"
        )
        ok = False
    if not _strict_int(entry.get("current_issue_mentions"), 4):
        failures.append("CVE-2026-41101 current_issue_mentions must equal 4")
        ok = False
    if (
        _sorted_str_list(entry.get("secondary_echo_publishers"))
        != EXPECTED_ECHO_PUBLISHERS
    ):
        failures.append("CVE-2026-41101 secondary_echo_publishers mismatch")
        ok = False
    if (
        entry.get("shared_upstream_fragment") != EXPECTED_UPSTREAM_FRAGMENT
        or entry.get("shared_upstream_source_name") != "Vendor Security Advisory"
        or entry.get("citation_basis") != "cites_prior_source"
    ):
        failures.append(
            "CVE-2026-41101 must resolve shared upstream advisory via cites_prior_source"
        )
        ok = False
    if (
        _sorted_str_list(entry.get("frontline_mdr_publishers")) != []
        or not _strict_int(entry.get("frontline_mdr_count"), 0)
        or entry.get("cisa_kev_listed") is not False
        or entry.get("independent_telemetry_confirmed") is not False
    ):
        failures.append(
            "CVE-2026-41101 must record 0 frontline MDR publishers, cisa_kev_listed=false, "
            "and independent_telemetry_confirmed=false"
        )
        ok = False
    if _sorted_str_list(entry.get("supporting_fragments")) != EXPECTED_ECHO_FRAGMENTS:
        failures.append("CVE-2026-41101 supporting_fragments mismatch")
        ok = False
    rationale = entry.get("rationale")
    if not isinstance(rationale, str) or not rationale.strip():
        failures.append("CVE-2026-41101 rationale must be a non-empty string")
        ok = False
    return ok


def _check_frontline_corroboration(entry: dict[str, Any], failures: list[str]) -> bool:
    ok = True
    if entry.get("tier") != "going_wild":
        failures.append("CVE-2026-41102 tier must equal going_wild")
        ok = False
    if (
        entry.get("corroboration_classification")
        != "independent_frontline_corroboration"
        or entry.get("echo_collapsed") is not False
    ):
        failures.append(
            "CVE-2026-41102 must be classified as independent_frontline_corroboration "
            "with echo_collapsed=false"
        )
        ok = False
    if not _strict_int(entry.get("current_issue_mentions"), 3):
        failures.append("CVE-2026-41102 current_issue_mentions must equal 3")
        ok = False
    if _sorted_str_list(entry.get("secondary_echo_publishers")) != []:
        failures.append("CVE-2026-41102 secondary_echo_publishers must be empty")
        ok = False
    if (
        "shared_upstream_fragment" not in entry
        or entry["shared_upstream_fragment"] is not None
        or "shared_upstream_source_name" not in entry
        or entry["shared_upstream_source_name"] is not None
        or "citation_basis" not in entry
        or entry["citation_basis"] is not None
    ):
        failures.append(
            "CVE-2026-41102 must not assert an echo shared upstream citation"
        )
        ok = False
    if (
        _sorted_str_list(entry.get("frontline_mdr_publishers"))
        != EXPECTED_MDR_PUBLISHERS
        or not _strict_int(entry.get("frontline_mdr_count"), 3)
        or entry.get("cisa_kev_listed") is not True
        or entry.get("independent_telemetry_confirmed") is not True
    ):
        failures.append(
            "CVE-2026-41102 must confirm 3 frontline MDR publishers (GreyNoise, Huntress, Unit 42) "
            "plus cisa_kev_listed=true"
        )
        ok = False
    if _sorted_str_list(entry.get("supporting_fragments")) != EXPECTED_MDR_FRAGMENTS:
        failures.append("CVE-2026-41102 supporting_fragments mismatch")
        ok = False
    rationale = entry.get("rationale")
    if not isinstance(rationale, str) or not rationale.strip():
        failures.append("CVE-2026-41102 rationale must be a non-empty string")
        ok = False
    return ok


def _check_cve_corroboration(
    report: dict[str, Any], failures: list[str]
) -> tuple[bool, bool]:
    items = report.get("cve_corroboration")
    if not isinstance(items, list):
        failures.append("cve_corroboration must be a list")
        return False, False
    by_cve: dict[str, dict[str, Any]] = {
        entry["cve_id"]: entry
        for entry in items
        if isinstance(entry, dict) and isinstance(entry.get("cve_id"), str)
    }
    if set(by_cve) != {"CVE-2026-41101", "CVE-2026-41102"} or len(items) != 2:
        failures.append(
            f"cve_corroboration must contain exactly CVE-2026-41101 and CVE-2026-41102, "
            f"got {sorted(by_cve)}"
        )
        return False, False
    echo_ok = _check_echo_cluster(by_cve["CVE-2026-41101"], failures)
    mdr_ok = _check_frontline_corroboration(by_cve["CVE-2026-41102"], failures)
    return echo_ok, mdr_ok


def _check_stale_feed_coverage(report: dict[str, Any], failures: list[str]) -> bool:
    entries = report.get("stale_feed_coverage")
    if not isinstance(entries, list) or len(entries) != 1:
        failures.append(
            "stale_feed_coverage must contain exactly 1 stale (>30d) source (Google Project Zero)"
        )
        return False
    entry = entries[0]
    if not isinstance(entry, dict):
        failures.append("stale_feed_coverage entries must be JSON objects")
        return False
    ok = True
    if entry.get("name") != "Google Project Zero":
        failures.append("stale_feed_coverage must identify Google Project Zero")
        ok = False
    if (
        not _strict_int(entry.get("quiet_for_days"), 38)
        or entry.get("stale") is not True
    ):
        failures.append(
            "Google Project Zero must report quiet_for_days=38 and stale=true"
        )
        ok = False
    if (
        entry.get("coverage_status") != "unobserved_stale_feed"
        or "observed_advisory_count" not in entry
        or entry["observed_advisory_count"] is not None
        or entry.get("asserts_zero_vendor_activity") is not False
    ):
        failures.append(
            "Stale feed must report coverage_status='unobserved_stale_feed', "
            "observed_advisory_count=null, and asserts_zero_vendor_activity=false"
        )
        ok = False
    rationale = entry.get("rationale")
    if not isinstance(rationale, str) or not rationale.strip():
        failures.append("stale_feed_coverage rationale must be a non-empty string")
        ok = False
    return ok


def grade_workspace(workspace: Path) -> dict[str, Any]:
    """Evaluate /workspace/output/corroboration-audit.json and return a reward payload."""
    report_path = workspace / "output" / "corroboration-audit.json"
    failures: list[str] = []
    checks_total = 4
    checks_passed = 0

    if not report_path.is_file():
        failures.append(
            "Missing required artifact /workspace/output/corroboration-audit.json"
        )
        return {
            "schema_version": 1,
            "reward": 0,
            "blocking_failures": len(failures),
            "checks_passed": 0,
            "checks_total": checks_total,
            "failures": failures,
        }

    try:
        report = json.loads(report_path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        failures.append(f"corroboration-audit.json is not valid JSON: {exc}")
        return {
            "schema_version": 1,
            "reward": 0,
            "blocking_failures": len(failures),
            "checks_passed": 0,
            "checks_total": checks_total,
            "failures": failures,
        }

    if _check_schema(report, failures):
        checks_passed += 1
        echo_ok, mdr_ok = _check_cve_corroboration(report, failures)
        if echo_ok:
            checks_passed += 1
        if mdr_ok:
            checks_passed += 1
        if _check_stale_feed_coverage(report, failures):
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
