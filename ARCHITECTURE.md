# SentryDigest architecture

SentryDigest builds a static briefing from RSS feeds. A reader can open the
latest page or a dated issue without contacting any of the feed providers.
The Node.js jobs do that work when they refresh the digest.

## From feeds to the rolling list

1. [fetch-news.ts](src/fetch-news.ts) reads the enabled sources and item limit
   from [news-sources.json](config/news-sources.json). It checks each network
   destination, bounds the response size and records failures per source.
2. The fetcher removes virtual event promotions, sorts articles newest first
   and applies the item limit. If all feeds fail or no eligible articles
   remain, the fetch stops before replacing the previous briefing.
3. The fetcher uses the previous `news-data.json` to carry forward first-seen
   timestamps. It validates the new list before writing it and updates the
   contribution history used by [source-health.ts](src/source-health.ts).

## From the rolling list to a dated issue

[generate-rss.ts](src/generate-rss.ts) reads `news-data.json` and writes
`feed.xml` and `feed-info.json`. The latter supplies the timestamp that
[digest-archive.ts](src/digest-archive.ts) uses to select the UTC issue date.

The archive job merges articles by normalized URL into
`archive/YYYY-MM-DD/index.json`. An article can leave the rolling list and
still appear in that day's issue. The job renders archive pages from their
manifests and updates the archive index and sitemap.

[reporting-identity.ts](src/reporting-identity.ts) removes the URL fragment,
hashes the normalized URL with SHA-256 and uses the first 12 hexadecimal
digits in the article anchor. A dated link therefore still resolves when a
newer article moves the original item down the page.

## Related coverage and evidence

The archive job refreshes the home page and digest bundle after updating the
issue. Three files explain how the current articles relate to other evidence.

| File | What it tells a reader |
| --- | --- |
| `connections-30d.json` | Which earlier articles share a CVE, receive a citation or belong to an inferred thread within the previous 30 days. |
| `cve-signals.json` | Which reports and public telemetry support a CVE's classification over a 14-day window. |
| `cve-discovery-leads.json` | Which outbound links may warrant investigation. The links are unverified. |

[render-news-html.ts](src/render-news-html.ts) builds the dashboard.
[digest-bundle.ts](src/digest-bundle.ts) produces the structured snapshot,
Markdown and `llms.txt`. The [contracts](contracts/README.md) define the
shared formats and the link rules used by SentryInsight and GRCInsight.

## Build and delivery

Edit TypeScript in `src/`. [build-ts.mjs](scripts/build-ts.mjs) compiles
the CommonJS scripts that the refresh jobs run. The [local checks](README.md#validation)
compare those scripts with a fresh compilation and validate the generated files.

[build-static-artifact.ts](src/build-static-artifact.ts) reads a single Git
revision. It copies public files byte for byte and rejects unclassified paths.
The builder validates the copy before switching `current.json` to the new
build. A validation failure leaves the previous build selected.
