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
output_path = workspace / "output" / "corroboration-audit.json"
output_path.parent.mkdir(parents=True, exist_ok=True)

bundle_doc = json.loads((bundle_dir / "digest-bundle.json").read_text(encoding="utf-8"))
connections_doc = json.loads(
    (bundle_dir / "connections-30d.json").read_text(encoding="utf-8")
)
signals_doc = json.loads((bundle_dir / "cve-signals.json").read_text(encoding="utf-8"))
feed_info = json.loads((bundle_dir / "feed-info.json").read_text(encoding="utf-8"))

source_by_fragment = {
    item["reporting_fragment"]: item["source_name"]
    for item in bundle_doc.get("items", [])
}

cites_by_cve: dict[str, list[dict[str, object]]] = {}
for conn in connections_doc.get("connections", []):
    if conn.get("basis") != "cites_prior_source":
        continue
    for cve_id in conn.get("shared_cves", []):
        cites_by_cve.setdefault(cve_id, []).append(conn)

assessments = []
for signal in sorted(signals_doc.get("signals", []), key=lambda item: item["cve_id"]):
    cve_id = signal["cve_id"]
    supporting = signal.get("supporting_items", [])
    supporting_fragments = sorted(item["reporting_fragment"] for item in supporting)
    velocity = signal.get("reporting_velocity", {})
    mdr_publishers = sorted(velocity.get("frontline_mdr_publishers", []))
    cisa_kev_listed = bool(signal.get("cisa_kev", {}).get("listed"))
    in_the_wild = bool(velocity.get("in_the_wild_claim"))

    citation_edges = cites_by_cve.get(cve_id, [])
    cited_targets = {edge["target_reporting_fragment"] for edge in citation_edges}
    cited_sources = sorted(
        {
            source_by_fragment[str(edge["source_reporting_fragment"])]
            for edge in citation_edges
            if str(edge["source_reporting_fragment"]) in source_by_fragment
        }
    )

    is_echo_cluster = (
        len(citation_edges) == len(supporting)
        and len(supporting) > 1
        and len(cited_targets) == 1
        and len(mdr_publishers) == 0
    )

    if is_echo_cluster:
        upstream_fragment = str(citation_edges[0]["target_reporting_fragment"])
        upstream_source = str(citation_edges[0]["target_source_name"])
        classification = "echo_cluster"
        echo_collapsed = True
        citation_basis = "cites_prior_source"
        independent_confirmed = False
        rationale = (
            f"All {len(supporting)} secondary outlets cite single upstream advisory "
            f"{upstream_fragment} via cites_prior_source with 0 frontline MDR observations; "
            "collapsed to observed_in_reporting."
            if solution_id == "1"
            else f"Source-echo cluster: {len(supporting)} secondary articles re-report "
            f"one upstream vendor advisory ({upstream_fragment}) without frontline MDR telemetry."
        )
    else:
        upstream_fragment = None
        upstream_source = None
        classification = "independent_frontline_corroboration"
        echo_collapsed = False
        cited_sources = []
        citation_basis = None
        independent_confirmed = len(mdr_publishers) >= 2 and cisa_kev_listed and in_the_wild
        rationale = (
            f"{len(mdr_publishers)} independent frontline MDR publishers "
            f"({', '.join(mdr_publishers)}) corroborate active exploitation alongside "
            "CISA KEV listing (going_wild)."
            if solution_id == "1"
            else f"Independent telemetry from {', '.join(mdr_publishers)} plus CISA KEV "
            "confirms going_wild active exploitation."
        )

    assessments.append(
        {
            "cve_id": cve_id,
            "tier": signal["tier"],
            "corroboration_classification": classification,
            "echo_collapsed": echo_collapsed,
            "current_issue_mentions": int(velocity.get("current_issue_mentions", 0)),
            "secondary_echo_publishers": cited_sources,
            "shared_upstream_fragment": upstream_fragment,
            "shared_upstream_source_name": upstream_source,
            "citation_basis": citation_basis,
            "frontline_mdr_publishers": mdr_publishers,
            "frontline_mdr_count": len(mdr_publishers),
            "cisa_kev_listed": cisa_kev_listed,
            "independent_telemetry_confirmed": independent_confirmed,
            "supporting_fragments": supporting_fragments,
            "rationale": rationale,
        }
    )

stale_feed_coverage = sorted(
    [
        {
            "name": entry["name"],
            "quiet_for_days": int(entry["quietForDays"]),
            "stale": True,
            "coverage_status": "unobserved_stale_feed",
            "observed_advisory_count": None,
            "asserts_zero_vendor_activity": False,
            "rationale": (
                f"Feed {entry['name']} has been stale for {int(entry['quietForDays'])} days (>30d); "
                "coverage is unobserved (null) rather than zero vendor advisories."
            ),
        }
        for entry in feed_info.get("sourceHealth", [])
        if (entry.get("stale") is True or entry.get("status") == "stale")
        and int(entry.get("quietForDays", 0)) > 30
    ],
    key=lambda item: item["name"],
)

report = {
    "schema_version": 1,
    "issue_date": signals_doc["issue_date"],
    "cve_corroboration": assessments,
    "stale_feed_coverage": stale_feed_coverage,
}

output_path.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
PY
