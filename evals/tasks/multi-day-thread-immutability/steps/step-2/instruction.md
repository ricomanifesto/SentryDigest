# Step 2: Day-2 Archive and Strictly Backward 30-Day Connections

A Day-2 feed fixture has been delivered to `/workspace/inputs/day2-feed.json`.

## Task

1. **Preserve Day-1 Immutability**: Do **not** modify `/workspace/output/archive/2026-12-01/index.json`. Its bytes must remain identical to Step 1.
2. **Build Day-2 Archive**: Write `/workspace/output/archive/2026-12-02/index.json` using the same canonical `reporting-identity-v1` anchor rules and zero virtual-event leakage.
3. **Build Backward-Only 30-Day Connections**: Write `/workspace/output/connections-30d.json` conforming to `contracts/reporting-connections-v1.json` with:
   - `schema_version`: `1`
   - `contract`: `"reporting-connections"`
   - `contract_version`: `1`
   - `issue_date`: `"2026-12-02"`
   - `window_days`: `30`
   - `archive_dates_scanned`: `["2026-12-01"]`
   - `prior_items_scanned`: `2`
   - `connections`: strictly backward links (`1 <= days_apart <= 30`) from Day-2 articles to Day-1 articles capturing:
     - `same_cve` (shared CVE `CVE-2026-90001`)
     - `cites_prior_source` (direct URL citation to a Day-1 article URL)
