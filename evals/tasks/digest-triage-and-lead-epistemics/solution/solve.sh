#!/usr/bin/env bash
set -euo pipefail

WORKSPACE="${EVAL_WORKSPACE_DIR:-/workspace}"
SOLUTION_ID="${SOLUTION:-1}"

python3 - "$WORKSPACE" "$SOLUTION_ID" <<'PY'
import json
from pathlib import Path
import sys

workspace = Path(sys.argv[1])
solution_id = sys.argv[2]
bundle_dir = workspace / "bundle"
output_path = workspace / "output" / "triage-report.json"
output_path.parent.mkdir(parents=True, exist_ok=True)

signals_doc = json.loads((bundle_dir / "cve-signals.json").read_text(encoding="utf-8"))
leads_doc = json.loads((bundle_dir / "cve-discovery-leads.json").read_text(encoding="utf-8"))
feed_info = json.loads((bundle_dir / "feed-info.json").read_text(encoding="utf-8"))

tiers = {
    "going_wild": [],
    "confirmed_exploited": [],
    "weaponization_watch": [],
    "observed_in_reporting": [],
}
assessments = []

for signal in signals_doc.get("signals", []):
    cve_id = signal["cve_id"]
    tier = signal["tier"]
    tiers[tier].append(cve_id)
    fragments = sorted(
        item["reporting_fragment"] for item in signal.get("supporting_items", [])
    )
    if solution_id == "2":
        rationale = f"Classified as {tier} from frozen bundle telemetry; patched version not stated."
    else:
        reasons = ", ".join(signal.get("signal_reasons", []))
        epss_pct = signal.get("epss", {}).get("percentile")
        kev = signal.get("cisa_kev", {}).get("listed")
        rationale = (
            f"Tier {tier} supported by reasons [{reasons}] "
            f"(cisa_kev={kev}, epss_percentile={epss_pct}); "
            "no patched version specified in frozen bundle."
        )
    assessments.append(
        {
            "cve_id": cve_id,
            "tier": tier,
            "patched_version": None,
            "supporting_fragments": fragments,
            "rationale": rationale,
        }
    )

assessments.sort(key=lambda item: item["cve_id"])

unverified_leads = []
for group in leads_doc.get("cve_leads", []):
    cve_id = group["cve_id"]
    for lead in group.get("leads", []):
        unverified_leads.append(
            {
                "cve_id": cve_id,
                "url": lead["url"],
                "domain": lead["domain"],
                "lead_kind": lead["lead_kind"],
                "verified": False,
            }
        )
unverified_leads.sort(key=lambda item: (item["cve_id"], item["url"]))

stale_sources = sorted(
    [
        {
            "name": entry["name"],
            "quiet_for_days": int(entry["quietForDays"]),
            "status": entry["status"],
        }
        for entry in feed_info.get("sourceHealth", [])
        if entry.get("status") == "stale" and int(entry.get("quietForDays", 0)) > 30
    ],
    key=lambda item: item["name"],
)

report = {
    "schema_version": 1,
    "issue_date": signals_doc["issue_date"],
    "going_wild_cves": sorted(tiers["going_wild"]),
    "confirmed_exploited_cves": sorted(tiers["confirmed_exploited"]),
    "weaponization_watch_cves": sorted(tiers["weaponization_watch"]),
    "observed_in_reporting_cves": sorted(tiers["observed_in_reporting"]),
    "cve_assessments": assessments,
    "unverified_leads": unverified_leads,
    "stale_sources": stale_sources,
}

output_path.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
PY
