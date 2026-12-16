# SentryDigest

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/logo-lockup-dark.png">
    <img src="assets/logo-lockup-light.png" alt="SentryDigest" width="440">
  </picture>
</p>

SentryDigest collects security news, primary advisories, and frontline MDR and exploit research from 20 RSS feeds and turns them into one short, source-linked briefing.

**[Read the latest digest](https://sentrydigest.ricomanifesto.com/)**

## What You Get

- A dashboard with the newest 45 items, timestamps, source links, active exploitation signals, and feed-health notes.
- Machine-readable snapshots including [`digest-bundle.json`](https://sentrydigest.ricomanifesto.com/digest-bundle.json), [`connections-30d.json`](https://sentrydigest.ricomanifesto.com/connections-30d.json), [`cve-signals.json`](https://sentrydigest.ricomanifesto.com/cve-signals.json) (fusing CISA KEV, ENISA EUVD, and FIRST EPSS with 14-day multi-publisher velocity), and [`cve-discovery-leads.json`](https://sentrydigest.ricomanifesto.com/cve-discovery-leads.json) (unverified outbound primary-research, PoC, and vendor mitigation discovery leads).
- An RSS feed at [`feed.xml`](https://sentrydigest.ricomanifesto.com/feed.xml).
- Dated issues under [`archive/`](https://sentrydigest.ricomanifesto.com/archive/) so old links keep their original context.
- Stable article links used by [SentryInsight](https://github.com/ricomanifesto/SentryInsight) and [GRCInsight](https://github.com/ricomanifesto/GRCInsight), plus links to [Security & GRC Notes](https://newsletter.ricomanifesto.com/).

The 20 configured sources are Krebs on Security, The Hacker News, Bleeping Computer, Dark Reading, CISA Cybersecurity Advisories, Google Project Zero, Microsoft Security, Cloudflare Security, Trail of Bits, SANS Internet Storm Center, SentinelOne Labs, Huntress, watchTowr Labs, VulnCheck, SOCRadar, Rapid7, GreyNoise, Unit 42, Wiz Research, and Field Effect. Their URLs and enabled state live in [`config/news-sources.json`](config/news-sources.json).

## Run It Locally

Use Node.js `^24.11.0` and Python 3.11 or later. From the repository root, install the dependencies and run the checks in a Bash shell.

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install ruff==0.17.7
npm ci
npx playwright install chromium
npm run check
```

Keep the virtual environment active so `npm run check` can find Ruff. The checks use the committed digest. To refresh it from live sources, run the following commands in order.

```bash
npm run fetch
npm run generate-rss
npm run generate-archive
```

These commands update `index.html`, `index.md`, `llms.txt`, `digest-bundle.json`, `connections-30d.json`, `cve-signals.json`, `cve-discovery-leads.json`, `news-data.json`, `feed.xml`, `feed-info.json`, and the dated archive. They require network access to the configured feeds and public telemetry catalogs.

## Configuration

Each entry in `config/news-sources.json` has this shape:

```json
{
  "name": "Source Name",
  "url": "https://example.com/feed/",
  "enabled": true,
  "lastContributedAt": null
}
```

`settings.maxNewsItems` sets the dashboard limit. The fetch job maintains `lastContributedAt`; leave it `null` when adding a source. A source is marked stale after 30 days without a new item.

Feed URLs must use HTTP or HTTPS on the default port and target public hosts. The fetcher rejects credentials and validates DNS answers used by each connection and every redirect destination. Each feed has a 10-second per-request fetch deadline, bounded exponential retries for transient transport failures, at most five redirects, and a 5 MiB response-body limit. A feed that exceeds a limit fails independently, so successful sources can still refresh the digest.

New digests check the full summary for excluded content, then limit each selected summary to 4,096 UTF-16 code units, including a trailing ellipsis when shortened. Follow the source link for the full advisory. Downstream analysis can miss CVEs or other signals mentioned only in the omitted text.

## Development & Build

The backend pipeline is authored in strict TypeScript with Effect-TS under `src/` and compiled deterministically with `esbuild` into CommonJS `scripts/*.js` entrypoints:

```bash
npm run typecheck
npm run build
```

See the [architecture](ARCHITECTURE.md) for the data flow and [design decisions](DECISIONS.md) for the tradeoffs behind it. To report a vulnerability, follow the [security policy](SECURITY.md).

## Automation

GitHub Actions runs every three hours, after source-configuration changes on `main`, or by manual trigger. Every run rebuilds and runs fast Node unit, syntax, and artifact checks; Chromium installation and Playwright browser checks run whenever tracked digest artifacts change or on push/manual runs. When the output changes, the workflow commits the generated files and tells SentryInsight and GRCInsight that a new digest is ready.

The cross-repository article-link rules live in [`contracts/README.md`](contracts/README.md).

## Validation

```bash
npm run check
```

This checks TypeScript types, runs ESLint and Ruff, checks for duplicate code, verifies compiled scripts against their TypeScript sources, and measures unit test coverage. It also runs JavaScript syntax checks, generated-file validation, and Chromium tests at desktop and mobile sizes. It checks counts, dates, URLs, source health, archive links, downstream handoffs, ordering, and common reader-facing regressions.

For a shorter run, `npm test` runs the unit tests and site checks against the existing scripts. After editing `src/`, run `npm run build` to refresh those scripts before testing.

## Static Artifact

`scripts/build-static-artifact.js` copies the committed public files of one commit into a self-contained static artifact. It fetches, generates and re-renders nothing, so every published byte equals the committed file. Pages, archives, feeds, JSON, assets, the license and the identity contract JSON are included. Scripts, tests, workflows, package files and the contract verifier are not. Any other tracked path must be classified before a build will run.

```bash
node scripts/build-static-artifact.js --revision "$(git rev-parse HEAD)" --output <store> --receipts <receipts-dir>
```

The store and the receipts directory must be outside the repository. Before a build is accepted, every JSON and XML file must parse and the artifact must pass that commit's own `scripts/validate-artifacts.js`. Each build is written once to `builds/<sha256>/`, holding `artifact/` and a prebuilt `deploy/.vercel/output/` layout whose config is only `{"version": 3}`. `current.json` names the accepted build. A failed, interrupted or concurrent build leaves the accepted build in place. A killed build leaves `.lock`, which an operator removes after confirming no builder is running.

Run `npm ci` in the builder checkout before building. The validator loads local modules from the pinned Git revision. Cheerio and its locked dependency tree are the only third-party modules the validator can load, and they come from the builder's installation. The pinned revision's `package-lock.json` must match those parser dependency entries. This requirement also applies to older revisions. The external build receipt records the pinned lockfile blob and the parser dependency versions and integrity values. The validator runs as trusted repository code under the build user's privileges.

`npm test` covers the builder and its loopback server with temporary repositories. To accept a built store:

```bash
STATIC_ARTIFACT_STORE=<store> STATIC_ARTIFACT_SOURCE=. node --test tests/static-artifact/*.test.js
STATIC_ARTIFACT_STORE=<store> npx playwright test -c playwright.artifact.config.js
```
