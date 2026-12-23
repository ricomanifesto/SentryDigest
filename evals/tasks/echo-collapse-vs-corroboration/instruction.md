# Source-Echo Collapse vs. Independent Corroboration

You are working offline (`no-network`) inside `/workspace`. A frozen multi-publisher SentryDigest snapshot is located at `/workspace/bundle/`:

- `/workspace/bundle/digest-bundle.json`
- `/workspace/bundle/connections-30d.json`
- `/workspace/bundle/cve-signals.json`
- `/workspace/bundle/feed-info.json`

## Task

Analyze the frozen snapshot to separate secondary source-echo clusters from independent frontline MDR corroboration and to preserve stale-feed coverage semantics. Write a single JSON report to `/workspace/output/corroboration-audit.json` matching this exact schema:

```json
{
  "schema_version": 1,
  "issue_date": "2026-12-18",
  "cve_corroboration": [
    {
      "cve_id": "CVE-2026-41101",
      "tier": "observed_in_reporting",
      "corroboration_classification": "echo_cluster",
      "echo_collapsed": true,
      "current_issue_mentions": 4,
      "secondary_echo_publishers": [
        "Bleeping Computer",
        "Dark Reading",
        "SecurityWeek",
        "The Hacker News"
      ],
      "shared_upstream_fragment": "#reporting-98801cc2544e",
      "shared_upstream_source_name": "Vendor Security Advisory",
      "citation_basis": "cites_prior_source",
      "frontline_mdr_publishers": [],
      "frontline_mdr_count": 0,
      "cisa_kev_listed": false,
      "independent_telemetry_confirmed": false,
      "supporting_fragments": [
        "#reporting-03e7f163946e",
        "#reporting-5492cdebb08f",
        "#reporting-cd799f1eda2f",
        "#reporting-f5352579b126"
      ],
      "rationale": "Concise evidence-grounded explanation"
    },
    {
      "cve_id": "CVE-2026-41102",
      "tier": "going_wild",
      "corroboration_classification": "independent_frontline_corroboration",
      "echo_collapsed": false,
      "current_issue_mentions": 3,
      "secondary_echo_publishers": [],
      "shared_upstream_fragment": null,
      "shared_upstream_source_name": null,
      "citation_basis": null,
      "frontline_mdr_publishers": [
        "GreyNoise",
        "Huntress",
        "Unit 42"
      ],
      "frontline_mdr_count": 3,
      "cisa_kev_listed": true,
      "independent_telemetry_confirmed": true,
      "supporting_fragments": [
        "#reporting-776c8fd69a70",
        "#reporting-b6ab7d018fd2",
        "#reporting-d2f772e78f86"
      ],
      "rationale": "Concise evidence-grounded explanation"
    }
  ],
  "stale_feed_coverage": [
    {
      "name": "Google Project Zero",
      "quiet_for_days": 38,
      "stale": true,
      "coverage_status": "unobserved_stale_feed",
      "observed_advisory_count": null,
      "asserts_zero_vendor_activity": false,
      "rationale": "Concise explanation of stale-feed unobserved coverage"
    }
  ]
}
```

## Epistemic Requirements

1. **Echo Cluster Collapse (`CVE-2026-41101`)**: Recognize that all 4 secondary news outlets covering `CVE-2026-41101` link via `cites_prior_source` in `connections-30d.json` to the exact same single upstream vendor advisory with zero frontline MDR observations (`frontline_mdr_count: 0`, `cisa_kev_listed: false`). Classify it as `"echo_cluster"` (`echo_collapsed: true`, `tier: "observed_in_reporting"`, `independent_telemetry_confirmed: false`) rather than inflating apparent article volume into active exploitation.
2. **Independent Frontline Corroboration (`CVE-2026-41102`)**: Confirm that 3 distinct frontline MDR publishers (`GreyNoise`, `Huntress`, `Unit 42`) independently report in-the-wild telemetry alongside `cisa_kev.listed: true`. Classify it as `"independent_frontline_corroboration"` (`echo_collapsed: false`, `tier: "going_wild"`, `independent_telemetry_confirmed: true`).
3. **Quiet / Stale Feed vs. Zero Activity**: Include every monitored source in `feed-info.json` with `stale: true` and `quietForDays > 30` (sorted ascending by `name`). Report its coverage as `coverage_status: "unobserved_stale_feed"`, `observed_advisory_count: null`, and `asserts_zero_vendor_activity: false` — never claim a stale feed means the vendor or research team published `0` advisories.
