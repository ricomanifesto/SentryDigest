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

Use Node.js `^24.11.0` and Python 3.11 or later with `venv`. Run these commands from the repository root on macOS or Linux.

```bash
scripts/bootstrap.py
npm run check
```

Setup installs the Python checks into `.venv` from the hash-pinned `scripts/requirements.txt`, runs `npm ci` and installs Chromium. On Linux, `scripts/bootstrap.py --with-deps` installs Chromium's system packages too. The check uses `.venv` directly.

The checks use the committed digest. To refresh it from live sources, run the following commands in order.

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

Feed URLs must use HTTP or HTTPS on the default port and target public hosts. The fetcher rejects credentials and validates DNS answers used by each connection and every redirect destination. Each feed has a 10-second per-request fetch deadline, bounded exponential retries for transient transport failures, at most five redirects, and a 5 MiB response-body limit. The fetcher asks for uncompressed feeds. If a server sends gzip or Brotli anyway, the feed is decoded and the same body limit applies before and after decoding. A feed that exceeds a limit fails independently, so successful sources can still refresh the digest. A feed with more than 500 usable items contributes its newest 500.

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

The publish job runs `npm test` on the exact commit before it goes live. After a successful update, the Validate workflow repeats only the dependency audit and `npm run check:source`. Pushes, pull requests and failed updates still run the full check.

The cross-repository article-link rules live in [`contracts/README.md`](contracts/README.md).

## Validation

```bash
npm run check
```

TypeScript and mypy check types. ESLint and Ruff check code quality. Vulture flags unused Python code. Knip flags unused Node dependencies and files unreachable from the configured entry points. The publication kit loads `digest-content-identity` dynamically, so it has an explicit entry in `package.json`.

Run `npm run format` to format hand-written Node tools (`scripts/*.mjs`) with Prettier and local Python tools and tests with Ruff. The formatter leaves generated JavaScript and the shared, byte-verified Python scripts in `contracts/` alone.

The check looks for duplicate code and verifies compiled scripts against their TypeScript sources. It enforces unit test coverage for JavaScript and a 90% coverage floor including branches for the Python verifiers. It also runs JavaScript syntax checks, generated-file validation and Chromium tests at desktop and mobile sizes. It checks counts, dates, URLs, source health, archive links, downstream handoffs, ordering, and common reader-facing regressions.

GitHub Actions runs the same checks in parallel jobs: source checks, unit tests in three groups, and site checks. `Repository checks` passes only when all of them pass and the combined unit test coverage meets the limits.

For a shorter run, `npm test` runs the unit tests and site checks against the existing scripts. After editing `src/`, run `npm run build` to refresh those scripts before testing.

## Static Artifact

`scripts/build-static-artifact.js` copies the committed public files of one commit into a self-contained static artifact. It fetches, generates and re-renders nothing, so every published byte equals the committed file. Pages, archives, feeds, JSON, assets, the license and the identity contract JSON are included. Scripts, tests, workflows, package files and the contract verifier are not. Any other tracked path must be classified before a build will run.

```bash
node scripts/build-static-artifact.js --revision "$(git rev-parse HEAD)" --output <store> --receipts <receipts-dir>
```

The store and the receipts directory must be outside the repository. Before a build is accepted, every JSON and XML file must parse and the artifact must pass that commit's own `scripts/validate-artifacts.js`. Each build is written once to `builds/<sha256>/`, holding `artifact/` and a prebuilt `deploy/.vercel/output/` layout whose config is only `{"version": 3}`. `current.json` names the accepted build. A failed, interrupted or concurrent build leaves the accepted build in place. A killed build leaves `.lock`, which an operator removes after confirming no builder is running.

Run `npm ci` in the builder checkout before building. The builder verifies the pinned validator and every local module it loads against the corresponding file in the trusted builder installation. It rejects missing files, symbolic links and byte differences before starting the validator. The `--source` option selects the content repository and cannot change the trusted installation. To build a historical issue whose validator differs from the current one, use a matching trusted builder. Cheerio and its locked dependency tree are the only third-party modules the validator can load, and they come from the builder's installation. The pinned revision's `package-lock.json` must match those parser dependency entries. This requirement also applies to older revisions. The external build receipt records the pinned lockfile blob and the parser dependency versions and integrity values.

Build only a trusted revision. The production workflow checks the requested commit against freshly fetched `main` before selecting it. The local builder accepts a full commit ID and leaves the trust decision to the caller. It starts the validator without publisher credentials and uses Node 24 permissions to grant read access to staged content, pinned validator files and the locked parser dependencies. It grants no filesystem writes or child processes. These limits do not make untrusted code safe to run. Before promotion, the builder checks both the staged content and the deploy layout against the original inventory digest.

`.github/workflows/site-size.yml` builds the committed site every Monday and opens one GitHub issue when the site or its largest file has used 75% of a size limit in `src/build-static-artifact.ts`. Publishing stops at 100%.

`npm test` covers the builder and its loopback server with temporary repositories. To accept a built store:

```bash
STATIC_ARTIFACT_STORE=<store> STATIC_ARTIFACT_SOURCE=. node --test tests/static-artifact/*.test.js
STATIC_ARTIFACT_STORE=<store> npx playwright test -c playwright.artifact.config.js
```

## Agentic Evaluations

`evals/` contains a zero-dependency Python 3.11+ version-1 evaluation task harness (`evals/task_harness.py`) and offline consumer-agent evaluation task packages under `evals/tasks/`. The `evals/` directory is classified as excluded tooling and never enters the published static site artifact.

Run static task linting, deterministic oracle trials, offline regrading, and blind pairwise rubric alignment locally:

```bash
python3 evals/task_harness.py lint evals/tasks/digest-triage-and-lead-epistemics
python3 evals/task_harness.py oracle evals/tasks/digest-triage-and-lead-epistemics --output /tmp/triage-sol1 --solution 1
python3 evals/task_harness.py oracle evals/tasks/digest-triage-and-lead-epistemics --output /tmp/triage-sol2 --solution 2
python3 evals/task_harness.py regrade evals/tasks/digest-triage-and-lead-epistemics --trial /tmp/triage-sol1 --output /tmp/triage-regrade
python3 evals/task_harness.py pair /tmp/triage-sol1 /tmp/triage-sol2 --seed 42 --output /tmp/pair.json
python3 evals/task_harness.py prefer --ledger /tmp/preferences.jsonl --packet /tmp/pair.json --choice left --rationale "Cites telemetry catalog signals explicitly"
python3 evals/task_harness.py tune-rubric --ledger /tmp/preferences.jsonl --rubric-scores /tmp/rubric-scores.json --json
python3 evals/task_harness.py ablation /tmp/triage-sol1 /tmp/triage-sol2 --json
```
