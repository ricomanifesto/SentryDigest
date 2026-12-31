# Security Policy

## Reporting a Vulnerability

Do not report security vulnerabilities through public GitHub Issues, Discussions, pull requests, or comments.

Report vulnerabilities privately through either of these channels:

1. **GitHub Private Vulnerability Reporting:** Submit a private advisory via [Report a vulnerability](https://github.com/ricomanifesto/SentryDigest/security/advisories/new) on this repository's Security tab.
2. **Email:** Send a report to [security@ricomanifesto.com](mailto:security@ricomanifesto.com) with `SentryDigest security report` in the subject line. If sensitive evidence requires additional precautions, send a brief summary first to coordinate transfer.

Include the following when possible:

- The affected URL, page, file, or commit SHA
- The affected component and runtime or browser environment
- Reproduction steps or a minimal proof of concept using synthetic feed or archive data
- The expected behavior and observed security impact
- Any known workarounds or mitigations

Do not include real API keys, tokens, session cookies, personal data, or credentials in your report. Use redacted placeholders or disposable synthetic values.

## Scope

This policy covers `https://sentrydigest.ricomanifesto.com/`, RSS and Atom feed ingestion, HTML/JSON/RSS sanitization and summary bounds, dated archives, cross-repository JSON contracts, and static artifact packaging.

Vulnerabilities in third-party products covered in linked news articles are outside this scope; contact that product's vendor through its own reporting channel.

## What to Expect

The maintainer reviews reports on a best-effort basis, determines scope, and coordinates remediation and disclosure when appropriate. Please allow reasonable time for investigation and deployment before publishing details that could put readers or live services at risk.

Security fixes are prepared against the `main` branch and rolled forward to production; fixes are not guaranteed for older commits or historical snapshots.

For reproducible non-security bugs in this repository, open an issue in [GitHub Issues](https://github.com/ricomanifesto/SentryDigest/issues).
