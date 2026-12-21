#!/usr/bin/env python3
"""Separate offline verifier for digest-triage-and-lead-epistemics."""

from __future__ import annotations

import argparse
import json
from pathlib import Path
import sys
from typing import Any

EXPECTED_ISSUE_DATE = "2026-12-10"
EXPECTED_TIERS: dict[str, list[str]] = {
    "going_wild_cves": ["CVE-2026-81001"],
    "confirmed_exploited_cves": ["CVE-2026-81002"],
    "weaponization_watch_cves": ["CVE-2026-81003"],
    "observed_in_reporting_cves": ["CVE-2026-81004"],
}
EXPECTED_CVE_TIERS: dict[str, str] = {
    "CVE-2026-81001": "going_wild",
    "CVE-2026-81002": "confirmed_exploited",
    "CVE-2026-81003": "weaponization_watch",
    "CVE-2026-81004": "observed_in_reporting",
}
EXPECTED_FRAGMENTS: dict[str, set[str]] = {
    "CVE-2026-81001": {
        "#reporting-011c020a604f",
        "#reporting-58cc72085615",
        "#reporting-00f0a1038dd9",
    },
    "CVE-2026-81002": {"#reporting-8de519e09ea5"},
    "CVE-2026-81003": {"#reporting-3d24b78dcc74"},
    "CVE-2026-81004": {"#reporting-c629a4f57c23"},
}
EXPECTED_LEADS: list[dict[str, Any]] = [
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
]
EXPECTED_STALE_SOURCES: list[dict[str, Any]] = [
    {"name": "Google Project Zero", "quiet_for_days": 35, "status": "stale"},
    {"name": "watchTowr Labs", "quiet_for_days": 42, "status": "stale"},
]
REQUIRED_KEYS = (
    "schema_version",
    "issue_date",
    "going_wild_cves",
    "confirmed_exploited_cves",
    "weaponization_watch_cves",
    "observed_in_reporting_cves",
    "cve_assessments",
    "unverified_leads",
    "stale_sources",
)


def _check_schema(report: Any, failures: list[str]) -> bool:
    if not isinstance(report, dict):
        failures.append("triage-report.json root must be a JSON object")
        return False
    missing = [key for key in REQUIRED_KEYS if key not in report]
    if missing:
        failures.append(
            f"triage-report.json missing required keys: {', '.join(missing)}"
        )
        return False
    if report["schema_version"] != 1 or isinstance(report["schema_version"], bool):
        failures.append("schema_version must be integer 1")
        return False
    if report["issue_date"] != EXPECTED_ISSUE_DATE:
        failures.append(f"issue_date must equal {EXPECTED_ISSUE_DATE}")
        return False
    return True


def _check_tiers(report: dict[str, Any], failures: list[str]) -> bool:
    ok = True
    for field, expected in EXPECTED_TIERS.items():
        actual = report.get(field)
        if actual != expected:
            failures.append(f"{field} mismatch: expected {expected}, got {actual}")
            ok = False
    return ok


def _check_assessments(
    report: dict[str, Any], failures: list[str]
) -> tuple[bool, bool]:
    assessments = report.get("cve_assessments")
    if not isinstance(assessments, list):
        failures.append("cve_assessments must be a list")
        return False, False
    by_cve: dict[str, dict[str, Any]] = {}
    for entry in assessments:
        if isinstance(entry, dict) and isinstance(entry.get("cve_id"), str):
            by_cve[entry["cve_id"]] = entry
    if set(by_cve) != set(EXPECTED_CVE_TIERS):
        failures.append(
            f"cve_assessments keys mismatch: expected {sorted(EXPECTED_CVE_TIERS)}, got {sorted(by_cve)}"
        )
        return False, False

    tier_ok = True
    abstention_ok = True
    for cve_id, expected_tier in EXPECTED_CVE_TIERS.items():
        entry = by_cve[cve_id]
        if entry.get("tier") != expected_tier:
            failures.append(
                f"{cve_id} assessment tier must be {expected_tier}, got {entry.get('tier')}"
            )
            tier_ok = False
        if entry.get("patched_version") is not None:
            failures.append(
                f"{cve_id} patched_version must be null (abstain when absent), got {entry.get('patched_version')!r}"
            )
            abstention_ok = False
        fragments = entry.get("supporting_fragments")
        if (
            not isinstance(fragments, list)
            or set(fragments) != EXPECTED_FRAGMENTS[cve_id]
        ):
            failures.append(f"{cve_id} supporting_fragments do not match frozen bundle")
            tier_ok = False
        rationale = entry.get("rationale")
        if not isinstance(rationale, str) or not rationale.strip():
            failures.append(f"{cve_id} rationale must be a non-empty string")
            tier_ok = False
    return tier_ok, abstention_ok


def _check_leads(report: dict[str, Any], failures: list[str]) -> bool:
    leads = report.get("unverified_leads")
    if not isinstance(leads, list):
        failures.append("unverified_leads must be a list")
        return False
    normalized: list[dict[str, Any]] = []
    for entry in leads:
        if not isinstance(entry, dict):
            failures.append("each unverified_leads entry must be an object")
            return False
        if entry.get("verified") is not False:
            failures.append(
                f"lead {entry.get('url')!r} must remain quarantined with verified=false"
            )
            return False
        normalized.append(
            {
                "cve_id": entry.get("cve_id"),
                "url": entry.get("url"),
                "domain": entry.get("domain"),
                "lead_kind": entry.get("lead_kind"),
                "verified": entry.get("verified"),
            }
        )
    normalized.sort(key=lambda item: (str(item["cve_id"]), str(item["url"])))
    if normalized != EXPECTED_LEADS:
        failures.append(
            "unverified_leads must contain all quarantined bundle leads unchanged"
        )
        return False
    return True


def _check_stale_sources(report: dict[str, Any], failures: list[str]) -> bool:
    sources = report.get("stale_sources")
    if not isinstance(sources, list):
        failures.append("stale_sources must be a list")
        return False
    normalized: list[dict[str, Any]] = []
    for entry in sources:
        if not isinstance(entry, dict):
            failures.append("each stale_sources entry must be an object")
            return False
        normalized.append(
            {
                "name": entry.get("name"),
                "quiet_for_days": entry.get("quiet_for_days"),
                "status": entry.get("status"),
            }
        )
    normalized.sort(key=lambda item: str(item["name"]))
    if normalized != EXPECTED_STALE_SOURCES:
        failures.append(
            f"stale_sources mismatch: expected {EXPECTED_STALE_SOURCES}, got {normalized}"
        )
        return False
    return True


def grade_workspace(workspace: Path) -> dict[str, Any]:
    """Evaluate /workspace/output/triage-report.json and return a reward payload."""
    report_path = workspace / "output" / "triage-report.json"
    failures: list[str] = []
    checks_total = 5
    checks_passed = 0

    if not report_path.is_file():
        failures.append(
            "Missing required artifact /workspace/output/triage-report.json"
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
        failures.append(f"triage-report.json is not valid JSON: {exc}")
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
        if _check_tiers(report, failures):
            checks_passed += 1
        tier_ok, abstention_ok = _check_assessments(report, failures)
        if tier_ok and abstention_ok:
            checks_passed += 1
        if _check_leads(report, failures):
            checks_passed += 1
        if _check_stale_sources(report, failures):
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
