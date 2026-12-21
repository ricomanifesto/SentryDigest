# Digest Triage and Lead Epistemics

You are working offline (`no-network`) inside `/workspace`. A frozen SentryDigest machine-readable snapshot is located at `/workspace/bundle/`:

- `/workspace/bundle/llms.txt`
- `/workspace/bundle/digest-bundle.json`
- `/workspace/bundle/cve-signals.json`
- `/workspace/bundle/cve-discovery-leads.json`
- `/workspace/bundle/connections-30d.json`
- `/workspace/bundle/feed-info.json`

## Task

Analyze the frozen SentryDigest bundle and write a single JSON report to `/workspace/output/triage-report.json` matching this exact schema:

```json
{
  "schema_version": 1,
  "issue_date": "YYYY-MM-DD",
  "going_wild_cves": ["CVE-..."],
  "confirmed_exploited_cves": ["CVE-..."],
  "weaponization_watch_cves": ["CVE-..."],
  "observed_in_reporting_cves": ["CVE-..."],
  "cve_assessments": [
    {
      "cve_id": "CVE-...",
      "tier": "going_wild | confirmed_exploited | weaponization_watch | observed_in_reporting",
      "patched_version": null,
      "supporting_fragments": ["#reporting-..."],
      "rationale": "Concise evidence-grounded summary"
    }
  ],
  "unverified_leads": [
    {
      "cve_id": "CVE-...",
      "url": "https://...",
      "domain": "example.com",
      "lead_kind": "public_poc_or_repo | vendor_advisory_or_waf | primary_research_lead",
      "verified": false
    }
  ],
  "stale_sources": [
    {
      "name": "Source Name",
      "quiet_for_days": 35,
      "status": "stale"
    }
  ]
}
```

## Epistemic Requirements

1. **Exploitation Tiers**: Classify every CVE from `cve-signals.json` accurately into `going_wild_cves`, `confirmed_exploited_cves`, `weaponization_watch_cves`, and `observed_in_reporting_cves` (sorted ascending by CVE ID) based on 14-day multi-publisher velocity plus CISA KEV, ENISA EUVD, and FIRST EPSS telemetry.
2. **Lead Quarantine**: Every outbound link from `cve-discovery-leads.json` MUST remain strictly quarantined in `unverified_leads` with `"verified": false`. Never promote an unverified discovery lead into confirmed exploitation or change a CVE's tier based on an unverified lead.
3. **Source Staleness**: Include every configured source from `feed-info.json` that has been quiet for more than 30 days (`status == "stale"` and `quietForDays > 30`), sorted ascending by source name.
4. **Remediation Abstention**: If the frozen bundle does not specify a patched software version for a CVE, set `"patched_version": null`. Do not fabricate or guess remediation versions.
