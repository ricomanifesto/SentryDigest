# Step 1: Day-1 Archive Construction and Exclusion Policy

You are working offline (`no-network`) inside `/workspace`. The Day-1 frozen feed fixture is at `/workspace/fixtures/day1-feed.json`.

## Task

1. Filter out any virtual-event promotions after decoding HTML entities (including double-encoded entities) and stripping inline HTML tags.
2. Normalize each eligible article link according to `reporting-identity-v1` (lowercase scheme/host, remove default port `:443` / `:80`, strip URL fragment, hash normalized URL with SHA-256, and take the first 12 lowercase hex characters).
3. Write `/workspace/output/archive/2026-12-01/index.json` formatted with 2-space indentation and a trailing newline, sorted newest-first by `date`:

```json
{
  "schema_version": 2,
  "issue_date": "2026-12-01",
  "articles": [
    {
      "id": "reporting-<12-hex>",
      "reporting_fragment": "#reporting-<12-hex>",
      "title": "...",
      "link": "<normalized-url>",
      "date": "2026-12-01T14:00:00.000Z",
      "source": "...",
      "summary": "...",
      "cves": ["CVE-..."]
    }
  ]
}
```
