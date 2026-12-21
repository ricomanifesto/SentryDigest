#!/usr/bin/env bash
set -euo pipefail

WORKSPACE="${EVAL_WORKSPACE_DIR:-/workspace}"
SOLUTION_ID="${SOLUTION:-1}"

python3 - "$WORKSPACE" "$SOLUTION_ID" <<'PY'
import hashlib
import html
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import sys
from urllib.parse import urlsplit, urlunsplit

workspace = Path(sys.argv[1])
solution_id = sys.argv[2]

fixture = json.loads(
    (workspace / "fixtures" / "day1-feed.json").read_text(encoding="utf-8")
)

VIRTUAL_EVENT_RE = re.compile(r"\[\s*virtual\s+event\s*\]", re.IGNORECASE)
TAG_RE = re.compile(r"<[^>]+>")
CVE_RE = re.compile(r"\bCVE-\d{4}-\d{4,}\b", re.IGNORECASE)


class _TextExtractor(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.chunks: list[str] = []

    def handle_data(self, data: str) -> None:
        self.chunks.append(data)


def decode_and_strip(raw: str) -> str:
    text = raw
    for _ in range(3):
        unescaped = html.unescape(text)
        if unescaped == text:
            break
        text = unescaped
    if solution_id == "2":
        parser = _TextExtractor()
        parser.feed(text)
        return " ".join(parser.chunks)
    return TAG_RE.sub(" ", text)


def normalize_url(raw: str) -> str:
    parsed = urlsplit(raw.strip())
    scheme = parsed.scheme.lower()
    host = (parsed.hostname or "").lower()
    port = parsed.port
    default_port = 443 if scheme == "https" else 80 if scheme == "http" else None
    netloc = host if (port is None or port == default_port) else f"{host}:{port}"
    path_part = parsed.path or "/"
    return urlunsplit((scheme, netloc, path_part, parsed.query, ""))


def extract_cves(text: str) -> list[str]:
    seen: list[str] = []
    for match in CVE_RE.findall(text):
        upper = match.upper()
        if upper not in seen:
            seen.append(upper)
    return seen


articles = []
for item in fixture.get("items", []):
    combined = f"{item.get('title', '')} {item.get('summary', '')}"
    if VIRTUAL_EVENT_RE.search(decode_and_strip(combined)):
        continue
    norm_link = normalize_url(item["link"])
    digest12 = hashlib.sha256(norm_link.encode("utf-8")).hexdigest()[:12]
    articles.append(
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

articles.sort(key=lambda entry: entry["date"], reverse=True)
output_doc = {
    "schema_version": 2,
    "issue_date": fixture["issue_date"],
    "articles": articles,
}
out_path = workspace / "output" / "archive" / "2026-12-01" / "index.json"
out_path.parent.mkdir(parents=True, exist_ok=True)
out_path.write_text(json.dumps(output_doc, indent=2) + "\n", encoding="utf-8")
PY
