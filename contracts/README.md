# Reporting Identity Contract

SentryDigest owns the shared rules that turn a source article URL into a stable report link. SentryInsight and GRCInsight use the same rules so a link created in one repository lands on the same article in another.

Two files make up version 1:

- `reporting-identity-v1.json` contains examples and expected results.
- `reporting-identity-verifier-v1.py` checks that each consumer has an exact copy of the released files.

## Rules for Released Versions

Released contract versions are immutable: do not edit `reporting-identity-v1.json` or reuse version 1 for different URL behavior. Historical reports must remain verifiable with the rules that created them.

The verifier retries canonical fetches four times with bounded reads. Its success result depends on the subcommand:

- `fetch` exits `0` when it retrieves and writes the canonical file. It does not inspect the local copy.
- `compare` exits `0` when the local and fetched canonical files match.
- Either subcommand exits `2` when the canonical file is unavailable or cannot be checked. Exit 2 means the canonical artifact could not be verified.
- `compare` exits `3` when the canonical file is available but the local copy differs. Exit 3 means canonical bytes were fetched and the local copy has byte drift.

Consumer CI rejects either failure code after running both subcommands. The codes remain separate so an unavailable source is not mistaken for contract drift.

## Releasing a New Version

1. Add a new file, such as `reporting-identity-v2.json`. Keep version 1 unchanged.
2. Update SentryDigest and its conformance tests.
3. Release the owner first: publish SentryDigest while the old version remains available.
4. Copy the new contract and matching verifier byte for byte into SentryInsight and GRCInsight.
5. Update each consumer's code, tests, and workflow URLs.
6. Retire an old version only after no workflow uses it and old public reports can still be checked.

If a consumer must roll back, point it to the previous version. Never rewrite a released contract.

## Retained Reports

A closed retained issue is a dated SentryDigest issue older than the active UTC date. Its articles array is immutable: item count, field values, identities, and order do not change. The active issue may keep collecting articles until the next date is published.

A closed issue may gain additive provenance only through an explicit schema version change with matching validation and rendering support. Older schemas stay readable under their original rules and never infer missing provenance.

The same rule applies to released SentryInsight report snapshots and GRCInsight dated publication pages: publish a new dated artifact or explicit schema version rather than rewriting historical evidence in place.

## Workflows That Enforce Version 1

- SentryInsight: `.github/workflows/validate.yml`
- SentryInsight: `.github/workflows/generate-report.yml`
- GRCInsight: `.github/workflows/ci.yml`
- GRCInsight: `.github/workflows/generate-report.yml`

Update this list when a consumer workflow is added, renamed, or removed.

## Portfolio Primitives Contract

SentryDigest also owns the cross-portfolio primitives contracts shared across `SentryDigest`, `SentryInsight`, `GRCInsight`, `SentrySearch`, and `rico`:

- `portfolio-primitives-v1.json` (immutable released v1) defines the canonical public artifact path boundary, excluded content markers, public fetch policy vectors, JEV decision protocol test vectors, model route provenance vectors, epistemic surface contract identifiers, and SHA-256 digests for the v1 shared `publication/` kit files (excluding `publication/site.json`).
- `portfolio-primitives-verifier-v1.py` verifies exact byte parity against the canonical v1 artifacts and checks shared `publication/` kit files against `portfolio-primitives-v1.json`.
- `portfolio-primitives-v2.json` preserves all v1 boundary, fetch, JEV, route provenance, and epistemic surface definitions while updating `publication_kit_files` digests to the v2 shared `publication/` kit (explicit admission lifecycle state machine and CAS-safe chronological release state machine).
- `portfolio-primitives-verifier-v2.py` verifies exact byte parity against the canonical v2 artifacts (`ricomanifesto/SentryDigest`) and checks shared `publication/` kit files against `portfolio-primitives-v2.json`.
- `portfolio-primitives-v6.json` and `portfolio-primitives-verifier-v6.py` pin the publisher that limits how long Git commands and payload builds can take, and asks the remote whether a push that was cut off has landed. Other primitive definitions are unchanged.
- `portfolio-primitives-v5.json` and `portfolio-primitives-verifier-v5.py` pin the publisher that limits the total time of each live check and waits as long as `Retry-After` asks. Other primitive definitions are unchanged.
- `portfolio-primitives-v4.json` and `portfolio-primitives-verifier-v4.py` pin the publisher with current-main authorization, full served-byte verification and run-bound admissions. Other primitive definitions are unchanged.
- `portfolio-primitives-v3.json` pins the shared publisher that validates disabled builds without resuming a previous release. The other contract definitions are unchanged.
- `portfolio-primitives-verifier-v3.py` checks the v3 kit and rejects partial or ambiguously framed downloads as unavailable before replacing a local copy.

Subcommands:

- `fetch --artifact <contract|verifier> --canonical-output <path> [--canonical-url <url>] [--timeout-seconds 15]` exits `0` on success or `2` when the canonical artifact is unavailable or exceeds the size ceiling.
- `compare --artifact <contract|verifier> --local-artifact <path> --canonical-artifact <path>` exits `0` on exact byte match, `2` when the canonical artifact is missing or unreadable, or `3` on local missing file or byte drift.
- `verify-publication-kit --repo-root <path> [--contract-path <path>]` checks every file under `publication/` except `publication/site.json` against `publication_kit_files` in the contract, exiting `0` on exact parity or `3` on missing, modified, or unexpected files.

### Workflows That Enforce Portfolio Primitives Version 6

Release SentryDigest first. Consumers adopt the v6 files after the owner publishes them.

- SentryDigest: `.github/workflows/validate.yml`
- SentryDigest: `.github/workflows/publish-production.yml`
- SentryInsight: `.github/workflows/validate.yml`
- SentryInsight: `.github/workflows/generate-report.yml`
- GRCInsight: `.github/workflows/ci.yml`
- GRCInsight: `.github/workflows/generate-report.yml`

### Workflows That Enforce Portfolio Primitives Version 4

Release SentryDigest first. Consumers adopt the v4 files after the owner publishes them.

- SentryDigest: `.github/workflows/validate.yml`
- SentryDigest: `.github/workflows/publish-production.yml`
- SentryInsight: `.github/workflows/validate.yml`
- SentryInsight: `.github/workflows/generate-report.yml`
- GRCInsight: `.github/workflows/ci.yml`
- GRCInsight: `.github/workflows/generate-report.yml`

### Workflows That Enforce Portfolio Primitives Version 3

Release SentryDigest first. Consumers adopt the v3 files after the owner publishes them.

- SentryDigest: `.github/workflows/validate.yml`
- SentryDigest: `.github/workflows/publish-production.yml`
- SentryInsight: `.github/workflows/validate.yml`
- SentryInsight: `.github/workflows/generate-report.yml`
- GRCInsight: `.github/workflows/ci.yml`
- GRCInsight: `.github/workflows/generate-report.yml`

### Workflows That Enforce Portfolio Primitives Version 2

Retained for consumers on the previous release and for rollback.

- SentryDigest: `.github/workflows/validate.yml`
- SentryDigest: `.github/workflows/publish-production.yml`
- SentryInsight: `.github/workflows/validate.yml`
- SentryInsight: `.github/workflows/generate-report.yml`
- GRCInsight: `.github/workflows/ci.yml`
- GRCInsight: `.github/workflows/generate-report.yml`

### Workflows That Enforce Portfolio Primitives Version 1

- SentrySearch: `.github/workflows/ci.yml`
- rico: `.github/workflows/deploy.yml`

Update these lists when an owner or consumer workflow is added, renamed, migrated, or removed.

## Digest Bundle Contract

SentryDigest also owns the version-1 structured digest snapshot contract consumed by downstream tools and agents reading `digest-bundle.json`:

- `digest-bundle-v1.json` defines the schema rules and deterministic test vectors for `digest-bundle.json`, aligned with `reporting-identity-v1.json` URL normalization, lowercase 64-hex SHA-256 digests, `#reporting-<12-hex>` fragments, canonical `archive/<issue_date>/#reporting-<12-hex>` item URLs, source health summaries, deterministic categories, first-seen uppercase CVE lists, and zero virtual-event promotions.
- `digest-bundle-verifier-v1.py` verifies exact byte parity against the canonical owner (`ricomanifesto/SentryDigest`).

Subcommands:

- `fetch --artifact <contract|verifier> --canonical-output <path> [--canonical-url <url>] [--timeout-seconds 15]` exits `0` on success or `2` when the canonical artifact is unavailable or exceeds the size ceiling.
- `compare --artifact <contract|verifier> --local-artifact <path> --canonical-artifact <path>` exits `0` on exact byte match, `2` when the canonical artifact is missing or unreadable, or `3` on local missing file or byte drift.

## Reporting Connections Contract

SentryDigest also owns the version-1 30-day prior-coverage connections contract consumed by downstream tools and agents reading `connections-30d.json`:

- `reporting-connections-v1.json` defines the strictly backward 30-day window (`1 <= days_apart <= 30`), same-URL exclusion, explicit epistemic bases (`same_cve`, `cites_prior_source`, `inferred_30d_thread`), normalization and dotted-brand tokenization rules, stopword/generic-term exclusions, bounded 30-day anchor frequency ceilings, schema rules for `connections-30d.json`, and deterministic positive and negative conformance test vectors.
- `reporting-connections-verifier-v1.py` verifies exact byte parity against the canonical owner (`ricomanifesto/SentryDigest`).

Subcommands:

- `fetch --artifact <contract|verifier> --canonical-output <path> [--canonical-url <url>] [--timeout-seconds 15]` exits `0` on success or `2` when the canonical artifact is unavailable or exceeds the size ceiling.
- `compare --artifact <contract|verifier> --local-artifact <path> --canonical-artifact <path>` exits `0` on exact byte match, `2` when the canonical artifact is missing or unreadable, or `3` on local missing file or byte drift.

## Exploitation Signals Contract

SentryDigest also owns the version-1 CVE exploitation-velocity signals contract consumed by downstream tools and agents reading `cve-signals.json`:

- `exploitation-signals-v1.json` defines the 14-day correlation window (`0 <= days_apart <= 13`), public telemetry provider states (`cisa_kev`, `enisa_euvd`, `first_epss`), frontline MDR publisher set, deterministic tier classification (`going_wild`, `confirmed_exploited`, `weaponization_watch`, `observed_in_reporting`), allowlisted signal reason codes, sorting rules, `reporting-identity-v1`-aligned supporting items, and deterministic positive and negative conformance test vectors.
- `exploitation-signals-verifier-v1.py` verifies exact byte parity against the canonical owner (`ricomanifesto/SentryDigest`).

Subcommands:

- `fetch --artifact <contract|verifier> --canonical-output <path> [--canonical-url <url>] [--timeout-seconds 15]` exits `0` on success or `2` when the canonical artifact is unavailable or exceeds the size ceiling.
- `compare --artifact <contract|verifier> --local-artifact <path> --canonical-artifact <path>` exits `0` on exact byte match, `2` when the canonical artifact is missing or unreadable, or `3` on local missing file or byte drift.
