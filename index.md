# SentryDigest

Clean Markdown twin of the current SentryDigest cybersecurity briefing.

- Author: [Michael Rico](https://ricomanifesto.com/)
- Source Repository: https://github.com/ricomanifesto/SentryDigest
- Canonical URL: https://sentrydigest.ricomanifesto.com/
- Issue Date: 2026-12-28
- Issue URL: https://sentrydigest.ricomanifesto.com/archive/2026-12-28/
- Last Updated: 2026-12-28T21:07:04.153Z
- Items: 45
- Machine Snapshot: https://sentrydigest.ricomanifesto.com/digest-bundle.json
- Prior Coverage (30d): https://sentrydigest.ricomanifesto.com/connections-30d.json
- Exploitation Signals (14d): https://sentrydigest.ricomanifesto.com/cve-signals.json
- CVE Discovery Leads: https://sentrydigest.ricomanifesto.com/cve-discovery-leads.json
- RSS Feed: https://sentrydigest.ricomanifesto.com/feed.xml
- LLM Context Index: https://sentrydigest.ricomanifesto.com/llms.txt

## Situation & Signal Velocity

- Exploitation signal tiers (14d): going_wild: 0; confirmed_exploited: 3 (CVE-2026-139968, CVE-2026-152654, CVE-2026-155261); weaponization_watch: 0
- Developing threads (30d): 21 items linked across 40 prior-coverage connections
- Stale feeds (>=30d quiet): 3 (Embrace The Red: quiet for 75d; Google Security Blog: quiet for 248d; watchTowr Labs: quiet for 52d) | Quiet feeds (<30d): 12 | Unobserved feeds: 1 (OpenAI News)

## Active Exploitation Signals

Signals fuse deterministic public catalogs (CISA KEV, ENISA EUVD, FIRST EPSS) with multi-source reporting velocity across the 14-day digest window. Tiers prioritize defender review and do not assert unverified compromise.

- **CVE-2026-139968** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 83.8% | CVSS 9.3 Pre-Auth | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds Three Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-253932536ab0)
- **CVE-2026-152654** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 81.9% | CVSS 9.8 Pre-Auth | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds Three Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-253932536ab0); [Field Effect: SonicWall SMA 1000 flaw: Suspected exploitation](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-00ca36226648); [The Hacker News: SonicWall Warns of Suspected Exploitation Attempts Targeting Critical SMA 1000 Vulnerability](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-725df4eb37f7)
- **CVE-2026-155261** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 49.3% | CVSS 6.9 Pre-Auth | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds Three Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-253932536ab0)

## Source Health Summary

- Configured sources: 26
- Enabled sources: 26
- Contributing sources: 10

- Krebs on Security: quiet (quiet for 6d, last contributed 2026-12-21T23:05:56.000Z)
- The Hacker News: active (21 items)
- Bleeping Computer: active (12 items)
- Dark Reading: active (1 items)
- CISA Cybersecurity Advisories: active (1 items)
- Google Project Zero: quiet (quiet for 10d, last contributed 2026-12-18T08:00:00.000Z)
- Microsoft Security: quiet (quiet for 4d, last contributed 2026-12-23T22:22:29.000Z)
- Cloudflare Security: quiet (quiet for 6d, last contributed 2026-12-22T20:50:57.000Z)
- Trail of Bits: quiet (quiet for 5d, last contributed 2026-12-23T12:00:00.000Z)
- SANS Internet Storm Center: active (2 items)
- SentinelOne Labs: quiet (quiet for 12d, last contributed 2026-12-16T14:00:00.000Z)
- Huntress: quiet (quiet for 6d, last contributed 2026-12-22T08:00:00.000Z)
- watchTowr Labs: stale (quiet for 52d, last contributed 2026-11-05T21:19:58.000Z)
- VulnCheck: active (1 items)
- SOCRadar: active (3 items)
- Rapid7: quiet (quiet for 6d, last contributed 2026-12-22T17:17:56.000Z)
- GreyNoise: quiet (quiet for 7d, last contributed 2026-12-21T00:00:00.000Z)
- Unit 42: active (1 items)
- Wiz Research: quiet (quiet for 11d, last contributed 2026-12-17T18:31:22.000Z)
- Field Effect: active (2 items)
- Google Security Blog: stale (quiet for 248d, last contributed 2026-04-23T21:38:00.001Z)
- Google Safety & Security: quiet (quiet for 6d, last contributed 2026-12-22T19:20:00.000Z)
- Google DeepMind: active (1 items)
- Embrace The Red: stale (quiet for 75d, last contributed 2026-10-13T22:00:40.000Z)
- OpenAI News: unobserved (no contribution recorded)
- Railway Blog: quiet (quiet for 11d, last contributed 2026-12-17T20:29:00.000Z)

## Cross-Report Context

- SentryInsight: mode `retained`, report date `2026-12-27`, generated `2026-12-27T20:23:46Z`, checked `2026-12-28T21:06:58.312Z` ([https://sentryinsight.ricomanifesto.com/](https://sentryinsight.ricomanifesto.com/))
- GRCInsight: mode `current`, report date `2026-12-28`, generated `2026-12-28T06:28:27.979337Z`, checked `2026-12-28T21:06:58.711Z` ([https://grcinsight.ricomanifesto.com/](https://grcinsight.ricomanifesto.com/))
- SentrySearch: search and verification workspace ([https://sentrysearch.ricomanifesto.com/](https://sentrysearch.ricomanifesto.com/))
- Security & GRC Notes: email briefings combining active exploitation, governance shifts, and security radar ([https://newsletter.ricomanifesto.com/](https://newsletter.ricomanifesto.com/))

## Briefing Items

### 1. [HaloPSA urges self-hosted users to go offline amid zero-day attacks](https://www.bleepingcomputer.com/news/security/halopsa-urges-self-hosted-users-to-go-offline-amid-zero-day-attacks/)

- Source: Bleeping Computer | Published: 2026-12-28T19:59:35.000Z | Severity: Critical | Anchor: [#reporting-88d1867898fb](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-88d1867898fb) | Categories: Exploitation, Vulnerability
- Summary: Hackers are exploiting a critical vulnerability in unpatched, self-hosted HaloPSA platforms used by IT service providers, after the exploit code became publicly available…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 2. [⚡ Recap: iPhone 0-Day, Halo2Shell, Uncensored AI Models, W3C Breach, Coinbase Hack and More](https://thehackernews.com/2026/12/recap-iphone-0-day-halo2shell.html)

- Source: The Hacker News | Published: 2026-12-28T17:00:39.000Z | Severity: Critical | Anchor: [#reporting-38d99e058ae2](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-38d99e058ae2) | Categories: AI Security, Data Breach, Vulnerability
- Summary: Cover up the first half of a few stories this week and try to guess how the attackers got in. Someone's been digging through the board's emails for bank details. Would you have guessed a bug in the tool that checks the code on web pages? Or that a break-in that reached customers' databases started with a tool developers use to keep an eye on software builds? It works the other way around, too.
- Earlier related coverage (30d): [W3C resets all account passwords after hackers breach its systems](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-fd56b5cbea44) (5d earlier, 2026-12-23, related: W3C); [Hacker Breaches W3C via Critical HTML Validator Flaw, Steals Account Password Hashes](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-103d800d193f) (6d earlier, 2026-12-22, related: W3C)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 3. [React2Shell Attacker Steals LiteLLM Master Key, Creates Virtual Key With $1 Million Budget](https://thehackernews.com/2026/12/react2shell-attacker-steals-litellm.html)

- Source: The Hacker News | Published: 2026-12-28T16:27:40.000Z | Severity: Critical | Anchor: [#reporting-25cd586db4c2](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-25cd586db4c2) | Categories: AI Security, Cloud, Data Breach, Identity
- Summary: Cybersecurity researchers have disclosed details of a cybersecurity campaign in which an unknown threat actor has been observed attempting to target artificial intelligence (AI) infrastructure with an aim to steal credentials and compromise cloud accounts. The activity, detailed by Broadcom's cybersecurity division, took place between October 10 and 16, 2026. It involved a single IP address ("…
- Earlier related coverage (30d): ['React2Keys' Campaign Plunders Org Credentials via React2Shell](https://sentrydigest.ricomanifesto.com/archive/2026-11-30/#reporting-8f83da2c206e) (28d earlier, 2026-11-30, related: React2Shell); [Critical LiteLLM Proxy Flaws Enable Admin Takeover and AI Provider API Key Theft](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-cc0805a8f1cf) (10d earlier, 2026-12-18, related: LiteLLM)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 4. [Hackers Backdoor 9 AdalFlow Releases on PyPI With Stealer That Can Survive Uninstallation](https://thehackernews.com/2026/12/nine-backdoored-adalflow-releases-on.html)

- Source: The Hacker News | Published: 2026-12-28T16:09:24.000Z | Severity: Elevated | Anchor: [#reporting-4f0ea43b164b](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-4f0ea43b164b) | Categories: AI Security, Cloud, Identity, Malware
- Summary: Unknown threat actors managed to push nine malicious versions of a Python library named adalflow over a span of two hours to push a credential stealer, according to findings from StepSecurity. The incident, which took place on December 24, 2026, involved backdoored versions 1.1.5 to 1.1.13 that run a credential stealer targeting artificial intelligence (AI) API keys, cloud credentials, SSH…
- Earlier related coverage (30d): [Hackers Abuse PyMilvus Release Pipeline to Target Cloud and AI Developer Credentials](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-cff8b466aade) (6d earlier, 2026-12-22, related: PyPI, StepSecurity); [8 Malicious PyPI Packages Use Python Dependencies as Keys to Unlock Hidden Malware](https://sentrydigest.ricomanifesto.com/archive/2026-12-03/#reporting-1d02f67ec82d) (25d earlier, 2026-12-03, related: PyPI); [Hackers Breach Julia Programming Language CI Systems, Steal AWS Keys and PyPI Tokens](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-af2ba41796a2) (12d earlier, 2026-12-16, related: PyPI)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 5. [CryRaster Hides 64 MB Windows Installer for CryBound RAT in npm Package's SVG Logo](https://thehackernews.com/2026/12/cryraster-hides-64-mb-windows-installer.html)

- Source: The Hacker News | Published: 2026-12-28T16:04:50.000Z | Severity: Elevated | Anchor: [#reporting-574c930342af](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-574c930342af) | Categories: Malware, Supply Chain
- Summary: Cybersecurity researchers have disclosed details of a sophisticated malware campaign dubbed CryRaster that employs three seemingly harmless npm packages to distribute a Windows remote access trojan (RAT). The malware kit, according to SafeDep, is split across the three packages so that no single package detonates the attack. The packages in question, which have been taken down from npm, are…
- Earlier related coverage (30d): [Q-Dir and DesktopOK Windows utilities compromised to push Python RAT](https://sentrydigest.ricomanifesto.com/archive/2026-11-28/#reporting-f8b6c594d05d) (30d earlier, 2026-11-28, related: RAT)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 6. [Google Bans Use of Gemini to Crack Encryption Following OpenAI and Anthropic](https://thehackernews.com/2026/12/google-bans-use-of-gemini-to-crack.html)

- Source: The Hacker News | Published: 2026-12-28T15:47:05.000Z | Severity: Monitor | Anchor: [#reporting-49fdd605ecb5](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-49fdd605ecb5) | Categories: AI Security
- Summary: Google on Sunday said it has started rolling out safeguards into its latest Gemini artificial intelligence (AI) models to prevent them from being used to crack widely-used cryptographic schemes, following similar moves by Anthropic and OpenAI. To that end, the company has updated its Generative AI Prohibited Use Policy to explicitly prohibit the use of its models to break or reduce the security…
- Earlier related coverage (30d): [Collaborating with Google DeepMind on Gemini Titanium, a frontier cybersecurity model](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-06e7a94b1632) (12d earlier, 2026-12-16, related: Gemini); [How we got Gemini back to the frontier](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-3dfee51dbd73) (6d earlier, 2026-12-23, related: Gemini); [Attackers Run Malicious Code in Gemini CLI and Other Builds via Unmerged Pull Requests](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-bf4cbc5b8cc4) (7d earlier, 2026-12-21, related: Gemini)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 7. [Mistral AI discloses breach, asks users to rotate credentials](https://www.bleepingcomputer.com/news/security/mistral-ai-urges-vibe-sandbox-users-to-rotate-creds-after-breach/)

- Source: Bleeping Computer | Published: 2026-12-28T15:45:22.000Z | Severity: Critical | Anchor: [#reporting-253a7835f2b9](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-253a7835f2b9) | Categories: AI Security, Data Breach, Identity
- Summary: Paris-based artificial intelligence (AI) company Mistral AI notified customers of a security breach after attackers accessed their Vibe sandboxes in early November…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 8. [Anthropic removes Claude app system scanner after privacy backlash](https://www.bleepingcomputer.com/news/security/anthropic-removes-claude-app-system-scanner-after-backlash/)

- Source: Bleeping Computer | Published: 2026-12-28T15:23:54.000Z | Severity: Monitor | Anchor: [#reporting-d4219c9c6918](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-d4219c9c6918) | Categories: Compliance
- Summary: Anthropic has disabled a device-fingerprinting mechanism in Claude Desktop for Windows and macOS after a researcher uncovered an extensive data-collection module called Umber Finch…
- Earlier related coverage (30d): [Put Your Security Data to Work in the AI Tools You Choose](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-c6e4e9d35fa9) (18d earlier, 2026-12-10, related: Claude, Desktop); [Fake fixes in OpenAI Codex, Claude Code GitHub Issues push malware](https://sentrydigest.ricomanifesto.com/archive/2026-12-19/#reporting-69409391dcca) (9d earlier, 2026-12-19, related: Claude); [Attackers Exploit Critical Vite Bug to Plant Backdoor Targeting Claude Code and Codex](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-7bb9572f2d6a) (14d earlier, 2026-12-14, related: Claude)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (general report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 9. [Abuse With RMMs: The Needle in a Haystack](https://unit42.paloaltonetworks.com/rmm-abuse-threat-hunting/)

- Source: Unit 42 | Published: 2026-12-28T15:00:14.000Z | Severity: Elevated | Anchor: [#reporting-d3fdbe319e35](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-d3fdbe319e35) | Categories: Exploitation, Malware
- Summary: Discover how attackers exploit legitimate RMM tools like ScreenConnect and AnyDesk to deploy malware, and how defenders can hunt malicious RMM abuse. The post Abuse With RMMs: The Needle in a Haystack appeared first on Unit 42.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 10. [Microsoft to disable Exchange Online basic auth by default in January](https://www.bleepingcomputer.com/news/microsoft/microsoft-will-disable-exchange-online-basic-auth-in-january/)

- Source: Bleeping Computer | Published: 2026-12-28T14:39:18.000Z | Severity: Monitor | Anchor: [#reporting-8acc890e49f2](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-8acc890e49f2)
- Summary: Microsoft warned customers that it will start turning off SMTP basic authentication for Exchange Online by default in late January 2027…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 11. [Re-Evaluating the Cyber Crystal Ball: Did 2026 Live Up to Expectations?](https://www.darkreading.com/threat-intelligence/cyber-crystal-ball-2026-expectation)

- Source: Dark Reading | Published: 2026-12-28T14:00:00.000Z | Severity: Monitor | Anchor: [#reporting-f414adcdde69](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-f414adcdde69) | Categories: AI Security
- Summary: A year after Dark Reading’s 2026 prediction roundup, the results show which cybersecurity trends accelerated, which stalled, and where AI changed the story without rewriting the fundamentals.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 12. [Microsoft Teams now lets admins block custom file extensions](https://www.bleepingcomputer.com/news/microsoft/microsoft-teams-now-lets-admins-block-custom-file-extensions/)

- Source: Bleeping Computer | Published: 2026-12-28T13:28:56.000Z | Severity: Monitor | Anchor: [#reporting-a10e6d78103d](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-a10e6d78103d)
- Summary: Microsoft Teams now lets administrators modify the list of file extensions commonly associated with security threats to meet their company's security requirements…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 13. [Academic publishing giant Springer Nature hit by cyberattack](https://www.bleepingcomputer.com/news/security/academic-publishing-giant-springer-nature-hit-by-cyberattack/)

- Source: Bleeping Computer | Published: 2026-12-28T12:23:41.000Z | Severity: Monitor | Anchor: [#reporting-017f14f3972e](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-017f14f3972e)
- Summary: Academic publishing giant Springer Nature has taken some systems and digital platforms offline while investigating a cyberattack detected on Christmas Eve…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 14. [CISA Adds Three Known Exploited Vulnerabilities to Catalog](https://www.cisa.gov/news-events/alerts/2026/12/28/cisa-adds-three-known-exploited-vulnerabilities-catalog)

- Source: CISA Cybersecurity Advisories | Published: 2026-12-28T12:00:00.000Z | Severity: Critical | Anchor: [#reporting-253932536ab0](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-253932536ab0) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-139968, CVE-2026-152654, CVE-2026-155261
- Summary: CISA has added three new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog, based on evidence of active exploitation. CVE-2026-139968 Six Apart Movable Type Code Injection Vulnerability CVE-2026-152654 SonicWall SMA1000 Appliances Authentication Bypass Using an Alternate Path or Channel Vulnerability CVE-2026-155261 Rocket Software Rocket Terminal Emulator Missing Authentication for Critical Function Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) listed in CISA’s KEV Catalog on publicly exposed assets that grant total control of the asset post-exploitation, while deferring action for lower-risk vulnerabilities. BOD 26-04 further establishes basic expectations for when agencies must check whether threat actors compromised the system before the patch was applied. While BOD 26-04 applies only to FCEB agencies, CISA encourages all organizations to adopt risk-based vulnerability management and prioritize remediation of KEV Catalog vulnerabilities. CISA will continue to add vulnerabilities to the catalog that meet the specified criteria. Aware of an exploited vulnerability not currently listed in the KEV Catalog? Submit it for potential addition through CISA’s KEV Nomination Form. Potential KEV additions must have a CVE ID, evidence of exploitation, and clear mitigation guidance.
- Earlier related coverage (30d): [SonicWall SMA 1000 flaw: Suspected exploitation](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-00ca36226648) (10d earlier, 2026-12-18, same CVE: CVE-2026-152654); [SonicWall Warns of Suspected Exploitation Attempts Targeting Critical SMA 1000 Vulnerability](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-725df4eb37f7) (10d earlier, 2026-12-18, same CVE: CVE-2026-152654); [SonicWall warns of critical SMA1000 flaw targeted in attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-397dab330672) (10d earlier, 2026-12-18, related: SMA1000, SonicWall)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-139968)](https://sentryinsight.ricomanifesto.com/reports/2026-12-27T202346Z.html#cve-2026-139968), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 15. [Ecuador Registry, eBay, US Sanctions Files, iBUYPOWER, Mouser, Shopify Stores, and Zero-Day Broker](https://socradar.io/blog/ecuador-civil-registry-ebay-ibuypower-mouser/)

- Source: SOCRadar | Published: 2026-12-28T08:17:10.000Z | Severity: Critical | Anchor: [#reporting-a72f46bc0eca](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-a72f46bc0eca) | Categories: Data Breach, Ransomware, Vulnerability
- Summary: The SOCRadar Dark Web Team observed several notable underground posts this week, including an alleged breach of Ecuador’s Civil Registry with 166 million fingerprint records, a 13.3-million-line eBay database, U.S. sanctions documents offered to Russian intelligence, 701,000 iBUYPOWER records attributed to Takahashi ransomware, Mouser data tied to an Emagia SaaS flaw, access to 826 Shopify…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 16. [Critical Cacti Flaw Lets Attackers Create Admin Accounts Without Logging In on Some Nginx Setups](https://thehackernews.com/2026/12/critical-cacti-flaw-lets-attackers.html)

- Source: The Hacker News | Published: 2026-12-28T05:46:55.000Z | Severity: Elevated | Anchor: [#reporting-fe5e5d7699d5](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-fe5e5d7699d5) | Categories: Vulnerability
- Summary: A critical flaw in the Cacti network monitoring tool lets someone with no login create a permanent administrator account, a researcher has found. The bypass works only where nginx hands requests to PHP-FPM without first checking that the requested file exists. The advisory, published yesterday on the Cacti project's GitHub page, lists versions 1.2.0 through 1.2.31 as affected, scores the flaw…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 17. [Intruder Breached Mistral AI's Vibe Sandboxes, Exposure of Customer Code and Secrets Unresolved](https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html)

- Source: The Hacker News | Published: 2026-12-28T04:34:56.000Z | Severity: Monitor | Anchor: [#reporting-c9236509423e](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-c9236509423e) | Categories: AI Security, Cloud
- Summary: An unidentified intruder accessed a limited number of Vibe sandboxes in early November, the French company Mistral AI told affected customers in an email last week. The sandboxes are temporary cloud workspaces where its Vibe assistant runs coding and office tasks. Depending on the task, an affected sandbox may have held a customer's source code from GitHub repositories, files uploaded to Vibe…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 18. [Critical Apache ActiveMQ Flaw Allows Unauthenticated RCE on Brokers with WebSockets Enabled](https://thehackernews.com/2026/12/critical-apache-activemq-flaw-allows.html)

- Source: The Hacker News | Published: 2026-12-28T04:16:20.000Z | Severity: Elevated | Anchor: [#reporting-7554ecbe47e3](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-7554ecbe47e3) | Categories: Vulnerability
- Summary: A critical flaw in the Apache ActiveMQ Classic message broker can allow an attacker to run code without logging in on any installation that keeps a WebSocket connector enabled and reachable. The fixed releases, 5.19.13 and 6.4.1, were already out when Apache disclosed the flaw over the weekend, alongside 11 advisories for Apache Airflow provider packages. The vulnerability, tracked as…
- Earlier related coverage (30d): [PHP patches five critical flaws, including Apache RCE](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-50a546ac800d) (11d earlier, 2026-12-17, related: Apache); [PHP fixes two critical RCE flaws in Apache mod_php](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-53ccede5130c) (11d earlier, 2026-12-17, related: Apache); [PHP Patches 5 Critical Flaws, Including Decades-Old Command Execution Bugs in Its Apache Module](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-c833047ec987) (11d earlier, 2026-12-17, related: Apache)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 19. [Halo Takes Its Entire Hosted PSA Platform Offline After a No-Login Exploit for HaloPSA Goes Public](https://thehackernews.com/2026/12/halo-takes-its-entire-hosted-psa.html)

- Source: The Hacker News | Published: 2026-12-28T03:49:24.000Z | Severity: Elevated | Anchor: [#reporting-6b6899539012](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-6b6899539012) | Categories: Exploitation
- Summary: Attackers can run code on HaloPSA servers without signing in by using an exploit chain published yesterday that includes working proof-of-concept code, according to the researcher who developed it and the security companies that reviewed his code. HaloPSA is a platform that managed service providers (MSPs) and IT teams use to manage support tickets, billing, and client work, and its servers can…
- Earlier related coverage (30d): [SOCRadar Halo Integration: Turn Alarms Into HaloPSA and HaloITSM Tickets](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-db927f8e3566) (17d earlier, 2026-12-11, related: HaloPSA)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 20. [Vim Flaw Can Run Commands When Users Open a Text File Despite Strict Modeline Checks](https://thehackernews.com/2026/12/vim-flaw-can-run-commands-when-users.html)

- Source: The Hacker News | Published: 2026-12-28T03:04:29.000Z | Severity: Elevated | Anchor: [#reporting-a7016433e97b](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-a7016433e97b) | Categories: Vulnerability | CVEs: CVE-2026-160591
- Summary: Opening a specially crafted text file in a vulnerable version of terminal Vim can run operating system commands with the privileges of the person who opened it, the Vim project warned yesterday. The editor's strict modeline setting, which limits what a file is allowed to change, does not prevent it. Patch 9.2.1608 fixes the flaw. The flaw, tracked as CVE-2026-160591 and rated 8.5 (High) on the…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 21. [How to Export VulnCheck Canary Data to VictoriaLogs](https://www.vulncheck.com/blog/vlogs_tutorial)

- Source: VulnCheck | Published: 2026-12-28T00:00:00.000Z | Severity: Monitor | Anchor: [#reporting-04c885ca9d72](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-04c885ca9d72)
- Earlier related coverage (30d): [Hunting for Agentic Offensive Frameworks in VulnCheck Canary Intelligence](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-3a19894f83d0) (7d earlier, 2026-12-21, related: VulnCheck)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 22. [Halo2Shell could compromise Windows servers](https://fieldeffect.com/blog/halo2shell-could-compromise-windows-servers)

- Source: Field Effect | Published: 2026-12-27T22:45:00.000Z | Severity: Monitor | Anchor: [#reporting-c8493ceb2b90](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-c8493ceb2b90)
- Summary: At a glance
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 23. [Rewst Classic US security incident](https://fieldeffect.com/blog/rewst-classic-us-security-incident)

- Source: Field Effect | Published: 2026-12-27T22:00:00.000Z | Severity: Critical | Anchor: [#reporting-18af89c29233](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-18af89c29233) | Categories: Compliance, Data Breach, Identity
- Summary: At a glance: On December 26, 2026, Rewst identified and blocked unauthorized access to the US instance of Rewst Classic, an automation platform used by managed service providers (MSPs) to run workflows across client environments. Rewst instructed Rewst Classic users to rotate all passwords and API keys associated with their integrations, including secrets stored in organization variables, and review audit logs from December 26 onward. Credentials stored in Rewst Classic may provide access to Microsoft 365 tenants, remote monitoring and management (RMM) platforms, and documentation tools. Rewst has not confirmed credential theft or downstream customer compromise.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 24. [Vodafone data breach exposes banking details of some UK customers](https://www.bleepingcomputer.com/news/security/vodafone-data-breach-exposes-banking-details-of-some-uk-customers/)

- Source: Bleeping Computer | Published: 2026-12-27T16:40:59.000Z | Severity: Critical | Anchor: [#reporting-38569d1f2dc8](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-38569d1f2dc8) | Categories: Data Breach
- Summary: Vodafone has confirmed a data breach affecting fewer than 25,000 UK customers, potentially exposing personal information, bank account details, and partial payment card information…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 25. [Rogers warns of data breach impacting internet and TV customers](https://www.bleepingcomputer.com/news/security/rogers-warns-of-data-breach-impacting-internet-and-tv-customers/)

- Source: Bleeping Computer | Published: 2026-12-27T15:37:46.000Z | Severity: Critical | Anchor: [#reporting-f3a6a4f5a1c8](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-f3a6a4f5a1c8) | Categories: Data Breach
- Summary: Canadian telecommunications giant Rogers Communications is warning customers of a data breach after attackers gained access to an internal system containing customer information…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 26. [Dedicated cryptanalysis safeguards for Gemini](https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/)

- Source: Google DeepMind | Published: 2026-12-27T14:50:31.000Z | Severity: Monitor | Anchor: [#reporting-a696edd28276](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-a696edd28276)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 27. [Wireshark 5.0.1 Released, (Sun, Dec 27th)](https://isc.sans.edu/diary/rss/33656)

- Source: SANS Internet Storm Center | Published: 2026-12-27T09:37:43.000Z | Severity: Elevated | Anchor: [#reporting-a92b9aedac3d](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-a92b9aedac3d) | Categories: Vulnerability
- Summary: Wireshark release 5.0.1 fixes 17 vulnerabilities and 8 bugs.
- Earlier related coverage (30d): [Wireshark 5.0.0 Released, (Sun, Dec 6th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-06/#reporting-dbaedacd105c) (21d earlier, 2026-12-06, related: Wireshark)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 28. [Orlando Health confirms disruption caused by AI-powered ARTEX cyberattack](https://www.bleepingcomputer.com/news/security/orlando-health-confirms-ai-powered-artex-cyberattack/)

- Source: Bleeping Computer | Published: 2026-12-26T16:49:38.000Z | Severity: Elevated | Anchor: [#reporting-d83bcec0872d](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-d83bcec0872d) | Categories: AI Security
- Summary: Florida healthcare system Orlando Health has confirmed that it's recent disruptions were caused by an ARTEX AI-powered cyberattack that forced the organization to take IT systems offline…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 29. [Coinbase confirms Christmas Day exploit after $80 million in crypto withdrawals](https://www.bleepingcomputer.com/news/security/coinbase-confirms-christmas-day-exploit-after-80-million-in-crypto-withdrawals/)

- Source: Bleeping Computer | Published: 2026-12-26T15:32:34.000Z | Severity: Elevated | Anchor: [#reporting-a5074d175fa4](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-a5074d175fa4) | Categories: Exploitation, Vulnerability
- Summary: Cryptocurrency exchange Coinbase has confirmed that threat actors exploited a vulnerability in its platform on Christmas Day to steal corporate funds, following reports of over $86 million in suspicious cryptocurrency withdrawals…
- Earlier related coverage (30d): [SantAI Fraud: How Stolen Data and AI Make Christmas Scams Harder to Spot](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-61b8cdb04753) (16d earlier, 2026-12-10, related: Christmas); [Coinbase discloses vendor data breach exposing KYC verification info](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-caa805b824a9) (5d earlier, 2026-12-22, related: Coinbase); [Coinbase data breach exposes customer KYC verification information](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-5a3717a4d30f) (5d earlier, 2026-12-21, related: Coinbase)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 30. [Kali Linux 2026.4 released with 5 new tools, GNOME 51](https://www.bleepingcomputer.com/news/security/kali-linux-20264-released-with-5-new-tools-gnome-51/)

- Source: Bleeping Computer | Published: 2026-12-26T14:31:40.000Z | Severity: Monitor | Anchor: [#reporting-d2c15a6e4daa](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-d2c15a6e4daa)
- Summary: Kali Linux released version 2026.4, its final update of the year, introducing five new hacking tools, the GNOME 51 desktop environment, numerous security updates, and improved Kali NetHunter support for smartwatches…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 31. [Nexi Breach Exposes Card Data From About 42,000 Transactions, Including Some CVVs](https://thehackernews.com/2026/12/nexi-breach-exposes-card-data-from.html)

- Source: The Hacker News | Published: 2026-12-26T08:47:44.000Z | Severity: Critical | Anchor: [#reporting-e2f7fc1710f0](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-e2f7fc1710f0) | Categories: Data Breach
- Summary: Italian payments group Nexi has disclosed that it detected unauthorized access to its systems, allowing the attackers to harvest sensitive payment transaction data from a "limited number" of customers. The incident, which it detected on December 10, 2026, allowed unknown attackers to steal certain payment transaction data, including card details. In a small number of cases, the breach also led…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 32. [WebRTC Skimmer May Have Stolen 32,000+ Supré Customers’ Credit Card Data](https://thehackernews.com/2026/12/webrtc-skimmer-may-have-stolen-32000.html)

- Source: The Hacker News | Published: 2026-12-26T06:46:11.000Z | Severity: Monitor | Anchor: [#reporting-ae7e46dbea82](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-ae7e46dbea82)
- Summary: Australian fashion retailer Supré has disclosed that more than 32,000 customers may have had their credit card information stolen by threat actors as part of a skimming attack that recently came to light. According to ABC News, the skimmer was present on the retailer's checkout page from November 10 until December 24, 2026. In a statement shared with Australia's public broadcaster, a…
- Earlier related coverage (30d): [Hackers Abuse jsDelivr and Lowe's CDNs to Deploy WebRTC Payment Card Skimmers](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-e23978a4067d) (9d earlier, 2026-12-17, related: WebRTC)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 33. [INTERPOL-Led Cyber Fraud Operation Seizes $142 Million, Identifies 5,760 Suspects](https://thehackernews.com/2026/12/interpol-led-cyber-fraud-operation.html)

- Source: The Hacker News | Published: 2026-12-25T22:10:54.000Z | Severity: Elevated | Anchor: [#reporting-b1b86a7fbec9](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-b1b86a7fbec9) | Categories: Identity
- Summary: A global law enforcement operation has led to the identification of 5,760 suspects and the seizure of about $142 million in assets as part of ongoing efforts to tackle cyber-enabled financial crime. The five-month-long effort, dubbed Operation HAECHI-VII, took place between July and November 2026 and targeted various kinds of cyber-enabled financial fraud, including voice phishing, romance…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 34. [Attacker Abuses University’s Firewall in WordPress Campaign That Scanned Over 351,000 Sites](https://thehackernews.com/2026/12/attacker-abuses-universitys-firewall-in.html)

- Source: The Hacker News | Published: 2026-12-25T18:28:52.000Z | Severity: Monitor | Anchor: [#reporting-b06e0d093626](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-b06e0d093626)
- Summary: Cybersecurity researchers have disclosed details of a large-scale campaign in which a threat actor used a firewall belonging to an Indonesian university's network as attack infrastructure to target WordPress websites. "The addresses 103.69.197[.]43 and 103.69.197[.]44 belong to an Indonesian university network and are one FreeBSD-based OPNsense firewall," Censys researchers Andrew Northern and…
- Earlier related coverage (30d): ['SyncPress' Campaign Kicks Off WordPress Attackapalooza](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-f23dc8a2ef45) (2d earlier, 2026-12-23, related: WordPress); [Hackers poison Popup Maker plugin feed to backdoor WordPress websites](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-b9b5ae5da7ae) (11d earlier, 2026-12-15, related: WordPress); [Hackers Poison WordPress Plugin Notification Feeds to Plant Hidden Admin Accounts](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-73e283f9ebc9) (16d earlier, 2026-12-09, related: WordPress)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 35. [Hackers Exploit Coinbase Deposit Processing Bug to Steal Corporate Funds](https://thehackernews.com/2026/12/hackers-exploit-coinbase-deposit.html)

- Source: The Hacker News | Published: 2026-12-25T17:19:21.000Z | Severity: Elevated | Anchor: [#reporting-29356c40f4d4](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-29356c40f4d4) | Categories: Exploitation, Vulnerability
- Summary: Attackers exploited a bug in Coinbase's deposit processing today to steal the cryptocurrency exchange's own money, the company said. It called the loss "a small amount" of corporate cash and said the bug has been patched, that there was no access to its systems or accounts, and that customer funds were not affected. "Earlier this morning we detected a deposit processing bug that was exploited…
- Earlier related coverage (30d): [Coinbase discloses vendor data breach exposing KYC verification info](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-caa805b824a9) (4d earlier, 2026-12-22, related: Coinbase); [Coinbase data breach exposes customer KYC verification information](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-5a3717a4d30f) (4d earlier, 2026-12-21, related: Coinbase)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 36. [Adminer Fixes Critical Pre-Auth RCE Flaw, But Official Docker Image Still Ships Vulnerable Version](https://thehackernews.com/2026/12/adminer-fixes-critical-pre-auth-rce.html)

- Source: The Hacker News | Published: 2026-12-25T15:53:47.000Z | Severity: Elevated | Anchor: [#reporting-6db379bbc81e](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-6db379bbc81e) | Categories: Vulnerability
- Summary: Adminer has released version 6.3.4 to close a critical flaw that allowed a visitor without an account to run code on the web server via the login page. The attack goes through the database management tool's PostgreSQL connection code. Its maintainer rates the flaw 9.8 out of 10 in a security advisory published today and says the official Docker image is affected as it ships. Updating the usual…
- Earlier related coverage (30d): [Docker Sandboxes bug could leak AI API keys via malicious updates](https://sentrydigest.ricomanifesto.com/archive/2026-12-02/#reporting-312bdd98ad18) (24d earlier, 2026-12-02, related: Docker); [Docker Sandboxes Flaw Lets Malicious AI Agent Kit Updates Steal Developers' API Keys](https://sentrydigest.ricomanifesto.com/archive/2026-12-01/#reporting-a1aca16857ec) (24d earlier, 2026-12-01, related: Docker)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 37. [Google finds year-old Anacron backdoor affecting Debian, Ubuntu, Kali Linux](https://www.bleepingcomputer.com/news/security/google-finds-year-old-anacron-backdoor-affecting-debian-ubuntu-kali-linux/)

- Source: Bleeping Computer | Published: 2026-12-25T15:21:32.000Z | Severity: Elevated | Anchor: [#reporting-e20a35b45bf7](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-e20a35b45bf7) | Categories: Malware
- Summary: Google security researchers discovered a backdoor planted a year ago in Debian's Anacron packages that could let threat actors with limited access to a Linux system elevate their privileges to root…
- Earlier related coverage (30d): [26-Year-Old glibc Flaw Could Let Local Attackers Escalate Privileges on Ubuntu and Debian](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-180c455b0154) (16d earlier, 2026-12-09, related: Debian)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 38. [PaperCut NG/MF Zero-Days Hit by AI-Generated Attacks](https://socradar.io/blog/papercut-ng-mf-ai-generated-attacks-zero-day/)

- Source: SOCRadar | Published: 2026-12-25T11:41:35.000Z | Severity: Elevated | Anchor: [#reporting-197b9bbae26d](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-197b9bbae26d) | Categories: AI Security, Exploitation
- Summary: PaperCut is warning that attackers are exploiting internet-facing PaperCut NG/MF print management servers in targeted attacks, and the fix is still days away. In an advance notice published on December 24, 2026, the company said it had received confidential briefings that “complex AI generated multi-step attacks” are being developed and used against NG/MF. The fixed…
- Earlier related coverage (30d): [PaperCut Warns of Active Exploitation of Multiple Unpatched Flaws in Internet-Facing NG/MF Servers](https://sentrydigest.ricomanifesto.com/archive/2026-12-24/#reporting-d99f24c7d7d1) (1d earlier, 2026-12-24, related: PaperCut); [PaperCut NG, MF servers targeted in AI-assisted zero-day attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-24/#reporting-af18d1c017e4) (1d earlier, 2026-12-24, related: PaperCut)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 39. [Wireshark's Distribution Feature, (Fri, Dec 25th)](https://isc.sans.edu/diary/rss/33654)

- Source: SANS Internet Storm Center | Published: 2026-12-25T10:15:10.000Z | Severity: Monitor | Anchor: [#reporting-4405d05f7496](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-4405d05f7496)
- Summary: Wireshark has a new, nifty feature: distribution statistics.
- Earlier related coverage (30d): [Wireshark's Process Metadata Capture, (Wed, Dec 23rd)](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-cdfe5234e680) (2d earlier, 2026-12-23, related: Wireshark)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 40. [Lazarus Deploys Rewritten BLINDINGCAN With Tools to Decrypt Chrome and Edge Passwords](https://thehackernews.com/2026/12/lazarus-deploys-rewritten-blindingcan.html)

- Source: The Hacker News | Published: 2026-12-25T10:01:01.000Z | Severity: Elevated | Anchor: [#reporting-1a034c3c76a4](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-1a034c3c76a4) | Categories: Identity, Malware
- Summary: Cybersecurity researchers have identified a new generation of a backdoor called BLINDINGCAN that has been put to use by the North Korea-linked Lazarus Group (aka Hidden Cobra), targeting a machine in Japan in November 2026. "It keeps the command set and response formats of earlier builds, but its code is rewritten from scratch and now uses X25519 key agreement, ChaCha20 encryption, LZMA…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 41. [Top 10 AI Agents for Cybersecurity Operations](https://socradar.io/blog/top-ai-agents-cybersecurity-operations/)

- Source: SOCRadar | Published: 2026-12-25T09:41:42.000Z | Severity: Monitor | Anchor: [#reporting-002d0363d548](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-002d0363d548) | Categories: AI Security
- Summary: Security teams have no shortage of tools that create alerts. AI agents are built to work through them. They read an alert, decide what to check next, query the right systems, and return a verdict with evidence, while analysts keep control of the actions that matter most. This guide covers ten AI agents that take…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 42. [Researcher Finds 3 wolfSSL Client Certificate Bypasses, All Patched With No CVEs to Track](https://thehackernews.com/2026/12/researcher-finds-3-wolfssl-client.html)

- Source: The Hacker News | Published: 2026-12-25T09:15:38.000Z | Severity: Elevated | Anchor: [#reporting-b53c2986a4bf](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-b53c2986a4bf) | Categories: Cryptography, Vulnerability
- Summary: An nginx server that rejected a client's certificate accepted the same client's next request, because the failed first attempt had changed which certificate authorities the server trusted. The result, disclosed this week by security researcher Abhinav Agarwal, is one of three ways he found to get past client certificate authentication in wolfSSL, a TLS library that servers and embedded devices…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 43. [iOS Certificate Flaw Could Let Nearby Attackers Force iPhones to Open AirDrop PDFs Without a Tap](https://thehackernews.com/2026/12/researchers-exploit-ios-certificate.html)

- Source: The Hacker News | Published: 2026-12-25T06:53:34.000Z | Severity: Elevated | Anchor: [#reporting-959925edd58a](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-959925edd58a) | Categories: Vulnerability | CVEs: CVE-2026-114015
- Summary: A certificate flaw in iOS let a nearby attacker pose as an iPhone's owner via AirDrop and push a file that opened without a tap, even on phones set to receive only from contacts, security firm Calif reported yesterday. Apple fixed the flaw, tracked as CVE-2026-114015, on Monday in iOS 27.3.1. The advisory that accompanied the fix described only a risk of traffic interception. Research by the…
- Earlier related coverage (30d): [WhatsApp blocks logins on iPhones running older iOS versions](https://sentrydigest.ricomanifesto.com/archive/2026-12-02/#reporting-7818bac7e14a) (23d earlier, 2026-12-02, related: iPhones)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-114015)](https://sentryinsight.ricomanifesto.com/reports/2026-12-27T202346Z.html#cve-2026-114015), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 44. [Leaked Adoptium Key Used to Sign Temurin 17 Marketplace Listing with Altered Download URL](https://thehackernews.com/2026/12/leaked-adoptium-key-used-to-sign.html)

- Source: The Hacker News | Published: 2026-12-25T06:09:38.000Z | Severity: Monitor | Anchor: [#reporting-7817774d5d0a](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-7817774d5d0a)
- Summary: A bot account belonging to Eclipse Adoptium pointed the marketplace download link for a Linux build of Eclipse Temurin 17, the project's widely used free Java development kit, at an outside web host for just over four minutes yesterday.The altered listing carried fresh signatures that verify against the project's marketplace signing key, researchers found, hours after that key and other CI…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 45. [Google Uncovers Linux Backdoor Hidden in Anacron Package Shipped with Ubuntu and Debian](https://thehackernews.com/2026/12/google-uncovers-linux-backdoor-hidden.html)

- Source: The Hacker News | Published: 2026-12-25T05:46:28.000Z | Severity: Elevated | Anchor: [#reporting-b9ca2ca4fb5a](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-b9ca2ca4fb5a) | Categories: Malware
- Summary: Cybersecurity researchers have disclosed details of a backdoor inserted into Debian's anacron that's capable of running a small, preselected payload with root privileges. The modification, which originally occurred in December 2025, affects versions 2.3-46 through 2.3-53, Google security researcher Charlie Schaezlein reported on the oss-security mailing list. Anacron is a Linux time-based job…
- Earlier related coverage (30d): [26-Year-Old glibc Flaw Could Let Local Attackers Escalate Privileges on Ubuntu and Debian](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-180c455b0154) (16d earlier, 2026-12-09, related: Debian)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)
