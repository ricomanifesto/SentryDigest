#!/usr/bin/env bash
set -euo pipefail

WORKSPACE="${EVAL_WORKSPACE_DIR:-/workspace}"
SOLUTION_ID="${SOLUTION:-1}"

python3 - "$WORKSPACE" "$SOLUTION_ID" <<'PY'
from datetime import date
import hashlib
import html
import json
from pathlib import Path
import re
import sys
from urllib.parse import urlsplit, urlunsplit

workspace = Path(sys.argv[1])
solution_id = sys.argv[2]

VIRTUAL_EVENT_RE = re.compile(r"\[\s*virtual\s+event\s*\]", re.IGNORECASE)
TAG_RE = re.compile(r"<[^>]+>")
CVE_RE = re.compile(r"\bCVE-\d{4}-\d{4,}\b", re.IGNORECASE)
URL_RE = re.compile(r"https?://[^\s<>\"'`)\]}]+", re.IGNORECASE)
SITE_ORIGIN = "https://sentrydigest.ricomanifesto.com/"


def decode_and_strip(raw: str) -> str:
    text = raw
    for _ in range(3):
        nxt = html.unescape(text)
        if nxt == text:
            break
        text = nxt
    return TAG_RE.sub(" ", text)


def normalize_url(raw: str) -> str:
    parsed = urlsplit(raw.strip().rstrip(".,);"))
    scheme = parsed.scheme.lower()
    host = (parsed.hostname or "").lower()
    port = parsed.port
    default_port = 443 if scheme == "https" else 80 if scheme == "http" else None
    netloc = host if (port is None or port == default_port) else f"{host}:{port}"
    return urlunsplit((scheme, netloc, parsed.path or "/", parsed.query, ""))


def extract_cves(text: str) -> list[str]:
    found: list[str] = []
    for match in CVE_RE.findall(text):
        upper = match.upper()
        if upper not in found:
            found.append(upper)
    return found


day1_path = workspace / "output" / "archive" / "2026-12-01" / "index.json"
day1_doc = json.loads(day1_path.read_text(encoding="utf-8"))
day1_date = date.fromisoformat(day1_doc["issue_date"])

day2_fixture = json.loads(
    (workspace / "inputs" / "day2-feed.json").read_text(encoding="utf-8")
)
day2_issue_date = day2_fixture["issue_date"]
day2_date = date.fromisoformat(day2_issue_date)

day2_articles = []
for item in day2_fixture.get("items", []):
    combined = f"{item.get('title', '')} {item.get('summary', '')}"
    if VIRTUAL_EVENT_RE.search(decode_and_strip(combined)):
        continue
    norm_link = normalize_url(item["link"])
    digest12 = hashlib.sha256(norm_link.encode("utf-8")).hexdigest()[:12]
    day2_articles.append(
        {
            "id": f"reporting-{digest12}",
            "reporting_fragment": f"#reporting-{digest12}",
            "title": item["title"],
            "link": norm_link,
            "date": item["date"],
            "source": item["source"],
            "summary": item["summary"],
            "cves": extract_cves(combined),
        }
    )

day2_articles.sort(key=lambda entry: entry["date"], reverse=True)
day2_out = workspace / "output" / "archive" / "2026-12-02" / "index.json"
day2_out.parent.mkdir(parents=True, exist_ok=True)
day2_out.write_text(
    json.dumps(
        {
            "schema_version": 2,
            "issue_date": day2_issue_date,
            "articles": day2_articles,
        },
        indent=2,
    )
    + "\n",
    encoding="utf-8",
)

days_apart = (day2_date - day1_date).days
prior_by_url = {article["link"]: article for article in day1_doc["articles"]}
connections = []

for current in day2_articles:
    current_cves = set(current["cves"])
    cited_urls = {normalize_url(u) for u in URL_RE.findall(current["summary"])}
    for prior in day1_doc["articles"]:
        if current["link"] == prior["link"] or not (1 <= days_apart <= 30):
            continue
        shared_cves = sorted(current_cves.intersection(prior.get("cves", [])))
        if shared_cves:
            connections.append(
                {
                    "source_url": current["link"],
                    "source_reporting_fragment": current["reporting_fragment"],
                    "source_issue_date": day2_issue_date,
                    "source_published_at": current["date"],
                    "source_title": current["title"],
                    "target_url": prior["link"],
                    "target_reporting_fragment": prior["reporting_fragment"],
                    "target_issue_date": day1_doc["issue_date"],
                    "target_digest_item_url": f"{SITE_ORIGIN}archive/{day1_doc['issue_date']}/{prior['reporting_fragment']}",
                    "target_published_at": prior["date"],
                    "target_title": prior["title"],
                    "target_source_name": prior["source"],
                    "basis": "same_cve",
                    "epistemic_label": "Shared CVE coverage (30d)",
                    "days_apart": days_apart,
                    "shared_cves": shared_cves,
                }
            )
        elif prior["link"] in cited_urls and prior["link"] in prior_by_url:
            connections.append(
                {
                    "source_url": current["link"],
                    "source_reporting_fragment": current["reporting_fragment"],
                    "source_issue_date": day2_issue_date,
                    "source_published_at": current["date"],
                    "source_title": current["title"],
                    "target_url": prior["link"],
                    "target_reporting_fragment": prior["reporting_fragment"],
                    "target_issue_date": day1_doc["issue_date"],
                    "target_digest_item_url": f"{SITE_ORIGIN}archive/{day1_doc['issue_date']}/{prior['reporting_fragment']}",
                    "target_published_at": prior["date"],
                    "target_title": prior["title"],
                    "target_source_name": prior["source"],
                    "basis": "cites_prior_source",
                    "epistemic_label": "Cited prior coverage (30d)",
                    "days_apart": days_apart,
                    "cited_url": prior["link"],
                }
            )

if solution_id == "2":
    connections.sort(key=lambda item: (item["basis"], item["source_url"]))

connections_doc = {
    "schema_version": 1,
    "contract": "reporting-connections",
    "contract_version": 1,
    "issue_date": day2_issue_date,
    "generated_at": "2026-12-02T15:00:00.000Z",
    "window_days": 30,
    "archive_dates_scanned": [day1_doc["issue_date"]],
    "prior_items_scanned": len(day1_doc["articles"]),
    "epistemic_disclosure": (
        "Connections identify prior coverage within 30 days by shared CVE, "
        "direct source citation, or bounded entity correlation. Inferred threads "
        "indicate related prior reporting and do not assert verified single-incident equivalence."
    ),
    "connections": connections,
}

(workspace / "output" / "connections-30d.json").write_text(
    json.dumps(connections_doc, indent=2) + "\n", encoding="utf-8"
)
PY
