# SentryDigest

Clean Markdown twin of the current SentryDigest cybersecurity briefing.

- Author: [Michael Rico](https://ricomanifesto.com/)
- Source Repository: https://github.com/ricomanifesto/SentryDigest
- Canonical URL: https://sentrydigest.ricomanifesto.com/
- Issue Date: 2026-12-30
- Issue URL: https://sentrydigest.ricomanifesto.com/archive/2026-12-30/
- Last Updated: 2026-12-30T12:11:25.421Z
- Items: 45
- Machine Snapshot: https://sentrydigest.ricomanifesto.com/digest-bundle.json
- Prior Coverage (30d): https://sentrydigest.ricomanifesto.com/connections-30d.json
- Exploitation Signals (14d): https://sentrydigest.ricomanifesto.com/cve-signals.json
- CVE Discovery Leads: https://sentrydigest.ricomanifesto.com/cve-discovery-leads.json
- RSS Feed: https://sentrydigest.ricomanifesto.com/feed.xml
- LLM Context Index: https://sentrydigest.ricomanifesto.com/llms.txt

## Situation & Signal Velocity

- Exploitation signal tiers (14d): going_wild: 3 (CVE-2026-90436, CVE-2026-19490, CVE-2026-152654); confirmed_exploited: 5 (CVE-2020-15175, CVE-2026-81735, CVE-2026-161211, CVE-2026-52728, CVE-2026-149358); weaponization_watch: 0
- Developing threads (30d): 23 items linked across 58 prior-coverage connections
- Stale feeds (>=30d quiet): 2 (Google Security Blog: quiet for 250d; watchTowr Labs: quiet for 54d) | Quiet feeds (<30d): 13

## Active Exploitation Signals

Signals fuse deterministic public catalogs (CISA KEV, ENISA EUVD, FIRST EPSS) with multi-source reporting velocity across the 14-day digest window. Tiers prioritize defender review and do not assert unverified compromise.

- **CVE-2026-90436** (Going Wild (Mass Exploitation)): 1 publisher (7d) | CISA KEV | ENISA EUVD Exploited | EPSS 99.48% (percentile 99.9) | CVSS 9.8 Pre-Auth | Supporting items: [Field Effect: Apache Axis flaw exploited in Citrix Endpoint Management](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-ad52328d8122)
- **CVE-2026-19490** (Going Wild (Mass Exploitation)): 1 publisher (7d) | MDR: SOCRadar | CISA KEV | ENISA EUVD Exploited | EPSS 74.24% (percentile 99.5) | CVSS 9.3 Pre-Auth | Active exploitation reported | Supporting items: [SOCRadar: CVE-2026-19490 Mass Exploitation Hits 94 NetScaler Endpoints](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-8eb9afe2ab7f)
  - Discovery leads (unverified): [attack.mitre.org: T1059.004](https://attack.mitre.org/techniques/T1059/004/) (primary_research_lead); [attack.mitre.org: T1090](https://attack.mitre.org/techniques/T1090/) (primary_research_lead); [attack.mitre.org: T1190](https://attack.mitre.org/techniques/T1190/) (primary_research_lead); [attack.mitre.org: T1499.004](https://attack.mitre.org/techniques/T1499/004/) (primary_research_lead); [attack.mitre.org: T1583.003](https://attack.mitre.org/techniques/T1583/003/) (primary_research_lead); [attack.mitre.org: T1588.005](https://attack.mitre.org/techniques/T1588/005/) (primary_research_lead); [attack.mitre.org: T1595.002](https://attack.mitre.org/techniques/T1595/002/) (primary_research_lead); [bishopfox.com: research](https://bishopfox.com/blog/mind-the-config-detecting-and-weaponizing-netscaler-cve-2026-19490) (primary_research_lead)
- **CVE-2026-152654** (Going Wild (Mass Exploitation)): 2 publishers (7d) | MDR: CISA Cybersecurity Advisories, SOCRadar | CISA KEV | ENISA EUVD Exploited | EPSS 2.67% (percentile 86.6) | CVSS 9.8 Pre-Auth | Active exploitation reported | Supporting items: [SOCRadar: CVE-2026-152654: SonicWall SMA 1000 Flaw Exploited for Auth Bypass](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-e68fc42ec220); [CISA Cybersecurity Advisories: CISA Adds Three Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-253932536ab0); [Field Effect: SonicWall SMA 1000 flaw: Suspected exploitation](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-00ca36226648); [The Hacker News: SonicWall Warns of Suspected Exploitation Attempts Targeting Critical SMA 1000 Vulnerability](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-725df4eb37f7)
  - Discovery leads (unverified): [psirt.global.sonicwall.com: security advisory](https://psirt.global.sonicwall.com/vuln-detail/SNWLID-2026-0024) (vendor_advisory_or_waf); [cve.socradar.io: CVE-2026-83549](https://cve.socradar.io/cve/CVE-2026-83549) (primary_research_lead); [sonicwall.com: product notice](https://www.sonicwall.com/support/notices/product-notice-sma-1000-series-12-4-3-firmware-affected-by-vulnerability/kA1VN000002vTyb0AE) (primary_research_lead)
- **CVE-2020-15175** (Confirmed Active Exploitation): 2 publishers (7d) | 2 in 24h | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 69.86% (percentile 99.4) | CVSS 7.4 Pre-Auth | Active exploitation reported | Supporting items: [The Hacker News: CISA Flags 4 Actively Exploited Flaws in GLPI, CAREL and Nu.Validator Behind W3C Breach](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-08226f8f9e10); [CISA Cybersecurity Advisories: CISA Adds Four Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-9a277e787e17)
- **CVE-2026-81735** (Confirmed Active Exploitation): 2 publishers (7d) | 2 in 24h | EPSS 0.55% (percentile 47.1) | CVSS 10.0 Pre-Auth | Active exploitation reported | Supporting items: [Bleeping Computer: Hackers exploit critical RCE flaw in ByteDance AI agent](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-eaf74871c5d0); [The Hacker News: Hackers Exploit CVSS 10.0 ByteDance UI-TARS Flaw Still Unpatched in 3 npm Packages](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-342f77946780)
- **CVE-2026-161211** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 2.96% (percentile 88.0) | CVSS 9.8 Pre-Auth | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds Four Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-9a277e787e17)
- **CVE-2026-52728** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 0.69% (percentile 54.2) | CVSS 8.9 | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds Four Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-9a277e787e17)
- **CVE-2026-149358** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds Four Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-9a277e787e17)

## Source Health Summary

- Configured sources: 26
- Enabled sources: 26
- Contributing sources: 11

- Krebs on Security: active (1 items)
- The Hacker News: active (16 items)
- Bleeping Computer: active (11 items)
- Dark Reading: active (3 items)
- CISA Cybersecurity Advisories: active (1 items)
- Google Project Zero: quiet (quiet for 12d, last contributed 2026-12-18T08:00:00.000Z)
- Microsoft Security: quiet (quiet for 6d, last contributed 2026-12-23T22:22:29.000Z)
- Cloudflare Security: quiet (quiet for 7d, last contributed 2026-12-22T20:50:57.000Z)
- Trail of Bits: quiet (quiet for 7d, last contributed 2026-12-23T12:00:00.000Z)
- SANS Internet Storm Center: active (2 items)
- SentinelOne Labs: quiet (quiet for 13d, last contributed 2026-12-16T14:00:00.000Z)
- Huntress: active (1 items)
- watchTowr Labs: stale (quiet for 54d, last contributed 2026-11-05T21:19:58.000Z)
- VulnCheck: quiet (quiet for 2d, last contributed 2026-12-28T00:00:00.000Z)
- SOCRadar: active (7 items)
- Rapid7: quiet (quiet for 7d, last contributed 2026-12-22T17:17:56.000Z)
- GreyNoise: quiet (quiet for 9d, last contributed 2026-12-21T00:00:00.000Z)
- Unit 42: quiet (quiet for 1d, last contributed 2026-12-28T15:00:14.000Z)
- Wiz Research: quiet (quiet for 6d, last contributed 2026-12-23T16:46:14.000Z)
- Field Effect: active (1 items)
- Google Security Blog: stale (quiet for 250d, last contributed 2026-04-23T21:38:00.001Z)
- Google Safety & Security: active (1 items)
- Google DeepMind: quiet (quiet for 2d, last contributed 2026-12-27T14:50:31.000Z)
- Embrace The Red: active (1 items)
- OpenAI News: quiet (quiet for 7d, last contributed 2026-12-23T00:00:00.000Z)
- Railway Blog: quiet (quiet for 12d, last contributed 2026-12-17T20:29:00.000Z)

## Cross-Report Context

- SentryInsight: mode `current`, report date `2026-12-30`, generated `2026-12-30T06:24:24Z`, checked `2026-12-30T12:11:19.025Z` ([https://sentryinsight.ricomanifesto.com/](https://sentryinsight.ricomanifesto.com/))
- GRCInsight: mode `current`, report date `2026-12-30`, generated `2026-12-30T09:16:23.959885Z`, checked `2026-12-30T12:11:19.758Z` ([https://grcinsight.ricomanifesto.com/](https://grcinsight.ricomanifesto.com/))
- SentrySearch: search and verification workspace ([https://sentrysearch.ricomanifesto.com/](https://sentrysearch.ricomanifesto.com/))
- Security & GRC Notes: email briefings combining active exploitation, governance shifts, and security radar ([https://newsletter.ricomanifesto.com/](https://newsletter.ricomanifesto.com/))

## Briefing Items

### 1. [New macOS RPG Stealer Poses as Chrome Update to Steal Passwords and Hijack Browser Sessions](https://thehackernews.com/2026/12/new-macos-rpg-stealer-poses-as-chrome.html)

- Source: The Hacker News | Published: 2026-12-30T11:42:48.000Z | Severity: Elevated | Anchor: [#reporting-ffd98c4b9480](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-ffd98c4b9480) | Categories: AI Security, Identity, Malware
- Summary: Cybersecurity researchers have disclosed a new macOS information stealer named RPG Stealer that masquerades as a Google Chrome updater and can harvest a wide range of data from compromised Macs. According to Jamf Threat Labs, the malware can steal browser passwords, cryptocurrency wallet data, and credentials for artificial intelligence (AI) coding tools, including Claude Code, Codex, and…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 2. [Ansible Galaxy Breach Exposed Admin Credentials and GitHub Tokens](https://socradar.io/blog/ansible-galaxy-breach-collections-github-tokens/)

- Source: SOCRadar | Published: 2026-12-30T11:22:13.000Z | Severity: Critical | Anchor: [#reporting-f22b9c861a61](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-f22b9c861a61) | Categories: Data Breach, Identity
- Summary: Ansible Galaxy, the public registry where the Ansible community shares roles and collections, has been offline since December 26, 2026. An attacker had run code on its production servers on December 7, which leaves almost three weeks of downloads for users to review. Researchers at Lava, who uncovered the Ansible Galaxy breach, report that the…
- Earlier related coverage (30d): [Hackers Breached Ansible Galaxy and Planted Code Targeting Users’ GitHub OAuth Tokens](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-4421ce592d73) (1d earlier, 2026-12-29, related: Ansible, Galaxy)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 3. [CVE-2026-152654: SonicWall SMA 1000 Flaw Exploited for Auth Bypass](https://socradar.io/blog/sonicwall-sma-1000-cve-2026-152654-exploited/)

- Source: SOCRadar | Published: 2026-12-30T11:00:38.000Z | Severity: Elevated | Anchor: [#reporting-e68fc42ec220](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-e68fc42ec220) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-152654
- Summary: Attackers are exploiting a critical authentication bypass in SonicWall SMA 1000 remote access appliances. On December 28, 2026, CISA added the flaw, tracked as CVE-2026-152654, to its list of vulnerabilities known to be exploited. That listing raises the stakes. When SonicWall released the fix on December 17, it had only suspected attempts to report. On…
- Earlier related coverage (30d): [CISA Adds Three Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-253932536ab0) (2d earlier, 2026-12-28, same CVE: CVE-2026-152654); [SonicWall SMA 1000 flaw: Suspected exploitation](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-00ca36226648) (12d earlier, 2026-12-18, same CVE: CVE-2026-152654); [SonicWall Warns of Suspected Exploitation Attempts Targeting Critical SMA 1000 Vulnerability](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-725df4eb37f7) (12d earlier, 2026-12-18, same CVE: CVE-2026-152654)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-152654)](https://sentryinsight.ricomanifesto.com/reports/2026-12-30T062424Z.html#cve-2026-152654), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 4. [HexStrike AI: From Pentest Tool to Attacker Toolkit](https://socradar.io/blog/hexstrike-ai-attacker-toolkit/)

- Source: SOCRadar | Published: 2026-12-30T10:32:44.000Z | Severity: Monitor | Anchor: [#reporting-bc2c0b78f3c5](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-bc2c0b78f3c5) | Categories: AI Security
- Summary: HexStrike AI is an open-source Model Context Protocol (MCP) server that lets AI assistants run about 150 security tools, such as Nmap, Nuclei, and sqlmap, from plain-language instructions. Developer Muhammad Osama published it in July 2025 for penetration testers, bug bounty hunters, and Capture the Flag (CTF) players. Attackers have picked it up too. On…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 5. [Coinbase says Christmas Day hack didn't affect customer funds](https://www.bleepingcomputer.com/news/security/coinbase-says-december-crypto-theft-didnt-affect-customers/)

- Source: Bleeping Computer | Published: 2026-12-30T09:16:32.000Z | Severity: Monitor | Anchor: [#reporting-e302be09ecac](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-e302be09ecac)
- Summary: Coinbase, one of the world's largest cryptocurrency exchanges, says that attackers behind a crypto theft incident on Christmas Day didn't steal any customer funds…
- Earlier related coverage (30d): [Coinbase confirms Christmas Day exploit after $80 million in crypto withdrawals](https://sentrydigest.ricomanifesto.com/archive/2026-12-26/#reporting-a5074d175fa4) (4d earlier, 2026-12-26, related: Christmas, Coinbase); [Hackers Exploit Coinbase Deposit Processing Bug to Steal Corporate Funds](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-29356c40f4d4) (5d earlier, 2026-12-25, related: Coinbase); [Coinbase discloses vendor data breach exposing KYC verification info](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-caa805b824a9) (9d earlier, 2026-12-22, related: Coinbase)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 6. [New BunkerBuster Linux kernel flaw lets attackers bypass firewalls](https://www.bleepingcomputer.com/news/security/new-bunkerbuster-linux-kernel-flaw-lets-attackers-bypass-firewalls/)

- Source: Bleeping Computer | Published: 2026-12-30T08:14:11.000Z | Severity: Elevated | Anchor: [#reporting-587a6d821979](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-587a6d821979) | Categories: Vulnerability
- Summary: A 12-year-old Linux kernel security flaw (dubbed BunkerBuster) can let remote attackers bypass host-based IPv6 firewall rules and reach internal or restricted network services like SSH, even when the firewall explicitly blocks external access…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 7. [Thousands of iPhones Infected With Malware That Reads C2 Addresses Hidden in Brand Logos](https://thehackernews.com/2026/12/thousands-of-iphones-infected-with.html)

- Source: The Hacker News | Published: 2026-12-30T07:57:59.000Z | Severity: Elevated | Anchor: [#reporting-66b76588d560](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-66b76588d560) | Categories: Identity, Malware
- Summary: An active campaign has been observed using stolen images of well-known logos to conceal the command-and-control (C2) servers of a data stealer that has infected thousands of iPhones across more than 90 countries and territories in late December 2026. The stealer, dubbed P7, is equipped to steal passwords, cryptocurrency wallet data, and WeChat messages, and transmit them to those servers…
- Earlier related coverage (30d): [WhatsApp blocks logins on iPhones running older iOS versions](https://sentrydigest.ricomanifesto.com/archive/2026-12-02/#reporting-7818bac7e14a) (28d earlier, 2026-12-02, related: iPhones)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 8. [CISA Flags 4 Actively Exploited Flaws in GLPI, CAREL and Nu.Validator Behind W3C Breach](https://thehackernews.com/2026/12/cisa-flags-4-actively-exploited-flaws.html)

- Source: The Hacker News | Published: 2026-12-30T05:18:45.000Z | Severity: Critical | Anchor: [#reporting-08226f8f9e10](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-08226f8f9e10) | Categories: Data Breach, Exploitation, Vulnerability | CVEs: CVE-2020-15175
- Summary: The U.S. Cybersecurity and Infrastructure Security Agency (CISA) on Tuesday placed four vulnerabilities affecting Teclib GLPI, pluginsGLPI, CAREL boss supervisors, and Nu.Validator to its Known Exploited Vulnerabilities (KEV) catalog, citing evidence of active exploitation. Details of the flaws are below - CVE-2020-15175 (CVSS score: 7.4) - A files or directories accessible to external…
- Earlier related coverage (30d): [⚡ Recap: iPhone 0-Day, Halo2Shell, Uncensored AI Models, W3C Breach, Coinbase Hack and More](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-38d99e058ae2) (2d earlier, 2026-12-28, related: W3C); [W3C resets all account passwords after hackers breach its systems](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-fd56b5cbea44) (7d earlier, 2026-12-23, related: W3C); [Hacker Breaches W3C via Critical HTML Validator Flaw, Steals Account Password Hashes](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-103d800d193f) (8d earlier, 2026-12-22, related: W3C)
- Handoffs: [SentryInsight (CVE analysis: CVE-2020-15175)](https://sentryinsight.ricomanifesto.com/reports/2026-12-30T062424Z.html#cve-2020-15175), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 9. [Apache Software Foundation Breached via Public Syncope Demo, Exposing Backups and Credentials](https://thehackernews.com/2026/12/apache-software-foundation-breached-via.html)

- Source: The Hacker News | Published: 2026-12-30T02:38:42.000Z | Severity: Elevated | Anchor: [#reporting-fcefd9a3dd7a](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-fcefd9a3dd7a) | Categories: Identity
- Summary: An intruder gained access to some of the Apache Software Foundation's internal systems, backups, and the credentials stored there, the foundation said in a security notice posted last week. The way in was a public demo of Apache Syncope, the foundation's own identity management software, and the intrusion was identified on December 8. The demo gave visitors administrator credentials for…
- Earlier related coverage (30d): [Apache Traffic Server Patches 39 Vulnerabilities, Including Two CVSS 3.1 Flaws Scoring 10.0](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-45fe1c412d64) (12d earlier, 2026-12-18, related: Apache, Foundation); [Apache Patches Critical HTTP/2 Flaw That Could Allow RCE on Servers Using Reverse DNS Lookups](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-162952dfcef9) (20d earlier, 2026-12-10, related: Apache, Foundation); [Apache Warns of Critical 9.8-Rated Submarine Vulnerability With No Patch Planned](https://sentrydigest.ricomanifesto.com/archive/2026-12-07/#reporting-a41179952f24) (23d earlier, 2026-12-07, related: Apache)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 10. [Why One-Size-Fits-All AI Governance Fails in APAC](https://www.darkreading.com/cybersecurity-operations/one-size-ai-governance-fails-apac)

- Source: Dark Reading | Published: 2026-12-30T02:00:00.000Z | Severity: Monitor | Anchor: [#reporting-f082ecd6a78e](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-f082ecd6a78e) | Categories: AI Security
- Summary: Global AI strategies often fall short in the Asia-Pacific region. In this video Q&A, IQSIGHT's Sudhir Tiku explains why localized governance, edge AI, and data sovereignty matter, and how to find a better approach.
- Handoffs: [GRCInsight (general report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 11. [Apache Axis flaw exploited in Citrix Endpoint Management](https://fieldeffect.com/blog/citrix-cloud-breach-exposes-customer-credentials)

- Source: Field Effect | Published: 2026-12-29T23:38:19.000Z | Severity: Critical | Anchor: [#reporting-ad52328d8122](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-ad52328d8122) | Categories: Data Breach, Exploitation, Identity, Vulnerability | CVEs: CVE-2026-90436
- Summary: At a glance: CVE-2026-90436, a vulnerability in Apache Axis, has been exploited in both the cloud-hosted Citrix Endpoint Management (CEM) service and self-hosted XenMobile Server deployments. On December 24, 2026, a threat actor breached the CEM cloud service and stole customer data, including credentials, access tokens, certificates, and keys. Citrix has secured the service. All CEM cloud customers are advised to rotate credentials configured through the service, including those who have not received a breach notification. XenMobile Server versions earlier than 10.15 Rolling Patch 15 and 10.16 Rolling Patch 10 are vulnerable. Citrix has released security updates and confirmed exploitation against unpatched installations.
- Earlier related coverage (30d): [Suspected AI-driven exploitation of critical Citrix NetScaler vulnerability](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-45baf99cc495) (14d earlier, 2026-12-16, related: Citrix); [PHP patches five critical flaws, including Apache RCE](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-50a546ac800d) (12d earlier, 2026-12-17, related: Apache); [Apache Traffic Server Patches 39 Vulnerabilities, Including Two CVSS 3.1 Flaws Scoring 10.0](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-45fe1c412d64) (11d earlier, 2026-12-18, related: Apache)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-90436)](https://sentryinsight.ricomanifesto.com/reports/2026-12-30T062424Z.html#cve-2026-90436), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 12. [Happy 17th Birthday to KrebsOnSecurity.com](https://krebsonsecurity.com/2026/12/happy-17th-birthday-to-krebsonsecurity-com/)

- Source: Krebs on Security | Published: 2026-12-29T23:17:21.000Z | Severity: Monitor | Anchor: [#reporting-f58461bea72b](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-f58461bea72b)
- Summary: KrebsOnSecurity celebrates its 17th anniversary today! Congratulations on making it through a rather tumultuous year that ceaselessly tested us on nearly everything we've learned about security. Despite featuring far fewer stories than ever before, somehow this blog attracted a record number of eyeballs in 2026. So thank you for your readership -- long-timers, newcomers and drive-by critics alike.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 13. [PaperCut patches seven flaws exploited in zero-day attacks](https://www.bleepingcomputer.com/news/security/papercut-patches-seven-flaws-exploited-in-zero-day-attacks/)

- Source: Bleeping Computer | Published: 2026-12-29T20:36:45.000Z | Severity: Critical | Anchor: [#reporting-4366badecf79](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-4366badecf79) | Categories: Exploitation, Vulnerability
- Summary: PaperCut has released emergency security updates for its NG and MF print management software, addressing seven flaws, some of them exploited in attacks against internet-exposed servers…
- Earlier related coverage (30d): [PaperCut Warns of Active Exploitation of Multiple Unpatched Flaws in Internet-Facing NG/MF Servers](https://sentrydigest.ricomanifesto.com/archive/2026-12-24/#reporting-d99f24c7d7d1) (5d earlier, 2026-12-24, related: PaperCut); [PaperCut NG, MF servers targeted in AI-assisted zero-day attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-24/#reporting-af18d1c017e4) (5d earlier, 2026-12-24, related: PaperCut); [PaperCut NG/MF Zero-Days Hit by AI-Generated Attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-197b9bbae26d) (4d earlier, 2026-12-25, related: PaperCut)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 14. [Hackers exploit critical RCE flaw in ByteDance AI agent](https://www.bleepingcomputer.com/news/security/hackers-exploit-critical-rce-flaw-in-bytedance-ai-agent/)

- Source: Bleeping Computer | Published: 2026-12-29T19:17:32.000Z | Severity: Critical | Anchor: [#reporting-eaf74871c5d0](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-eaf74871c5d0) | Categories: AI Security, Exploitation, Vulnerability | CVEs: CVE-2026-81735
- Summary: A critical vulnerability (CVE-2026-81735) in UI-TARS, ByteDance's open-source AI agent project, is being exploited in attacks to execute commands without authentication…
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-81735)](https://sentryinsight.ricomanifesto.com/reports/2026-12-30T062424Z.html#cve-2026-81735), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 15. [Wyoming declares state of emergency after flood of cyberattacks](https://www.bleepingcomputer.com/news/security/wyoming-declares-state-of-emergency-after-flood-of-cyberattacks/)

- Source: Bleeping Computer | Published: 2026-12-29T16:32:43.000Z | Severity: Monitor | Anchor: [#reporting-207195024306](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-207195024306)
- Summary: The State of Wyoming declared a state of emergency on Monday following multiple cyberattacks, the most recent of which affected government systems this month…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 16. [Google Confirms Hackers Stole Gemini 4 AI Model Code in Christmas Cyberattack](https://thehackernews.com/2026/12/google-confirms-hackers-stole-gemini-4.html)

- Source: The Hacker News | Published: 2026-12-29T16:11:48.000Z | Severity: Critical | Anchor: [#reporting-c31ad91e91a5](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-c31ad91e91a5) | Categories: AI Security, Data Breach, Exploitation, Vulnerability
- Summary: Google on Tuesday disclosed that an unknown attacker exploited a flaw involving an employee credential to breach a testing environment and steal copies of Gemini 4 Hydrogen and Carbon code. The cyber intrusion, which took place on December 24 and 25, 2026, targeted a standalone cloud testing environment hosting Gemini models. "The attacker exploited a vulnerability involving an employee…
- Earlier related coverage (30d): [Collaborating with Google DeepMind on Gemini Titanium, a frontier cybersecurity model](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-06e7a94b1632) (13d earlier, 2026-12-16, related: Gemini); [Google Bans Use of Gemini to Crack Encryption Following OpenAI and Anthropic](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-49fdd605ecb5) (1d earlier, 2026-12-28, related: Gemini); [How we got Gemini back to the frontier](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-3dfee51dbd73) (7d earlier, 2026-12-23, related: Gemini)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 17. [Anthropic Removes Hidden Claude Desktop Fingerprinting Module, Disables Similar Android and iOS Code](https://thehackernews.com/2026/12/anthropic-removes-hidden-claude-desktop.html)

- Source: The Hacker News | Published: 2026-12-29T16:11:45.000Z | Severity: Monitor | Anchor: [#reporting-de87d45eda48](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-de87d45eda48) | Categories: AI Security
- Summary: Anthropic on Tuesday said it has removed an "intrusive module" that was quietly slipped into the Claude Desktop app, and that it plans to remove similar code from its Android and iOS apps. In a statement posted today, the artificial intelligence (AI) company said it discontinued what it described as a "fraud prevention test" that was run on less than 10% of Free, Pro, Max, and Ultra accounts.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 18. [QEMU VM Escape Flaw Forces VPS Power Cycles as Hosting Provider Warns Reboots Aren't Enough](https://thehackernews.com/2026/12/qemu-vm-escape-flaw-forces-vps-power.html)

- Source: The Hacker News | Published: 2026-12-29T16:07:53.000Z | Severity: Elevated | Anchor: [#reporting-809908d1d23c](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-809908d1d23c) | Categories: Vulnerability
- Summary: Customers of the German hosting provider netcup must switch their virtual servers off and back on to apply a fix for a high-severity flaw in QEMU, the virtualization software running underneath them. The flaw can allow an attacker with admin rights inside a virtual machine to run code on the host machine itself. A reboot from inside the server does not count, and the provider says it will…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 19. [ISC Stormcast For Tuesday, December 29th, 2026 https://isc.sans.edu/podcastdetail/10232, (Tue, Dec 29th)](https://isc.sans.edu/diary/rss/33660)

- Source: SANS Internet Storm Center | Published: 2026-12-29T15:39:31.000Z | Severity: Monitor | Anchor: [#reporting-96627362fba8](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-96627362fba8)
- Summary: (c) SANS Internet Storm Center. https://isc.sans.edu Creative Commons Attribution-Noncommercial 3.0 United States License.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 20. [Google confirms hackers stole Gemini 4 AI model code in breach](https://www.bleepingcomputer.com/news/security/google-confirms-hackers-stole-gemini-4-ai-model-code-in-breach/)

- Source: Bleeping Computer | Published: 2026-12-29T15:00:16.000Z | Severity: Critical | Anchor: [#reporting-61e898a4bad8](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-61e898a4bad8) | Categories: AI Security, Cloud, Data Breach
- Summary: Google has disclosed a cybersecurity incident where a threat actor breached a cloud testing environment and stole code from two of its Gemini artificial intelligence models…
- Earlier related coverage (30d): [Google Bans Use of Gemini to Crack Encryption Following OpenAI and Anthropic](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-49fdd605ecb5) (1d earlier, 2026-12-28, related: Gemini); [Collaborating with Google DeepMind on Gemini Titanium, a frontier cybersecurity model](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-06e7a94b1632) (13d earlier, 2026-12-16, related: Gemini); [How we got Gemini back to the frontier](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-3dfee51dbd73) (7d earlier, 2026-12-23, related: Gemini)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 21. [Hidden Claude Code data collector used on less than 10% of users](https://www.bleepingcomputer.com/news/security/anthropic-says-hidden-claude-code-data-collector-impacts-10-percent-of-users/)

- Source: Bleeping Computer | Published: 2026-12-29T14:43:10.000Z | Severity: Monitor | Anchor: [#reporting-2f3dff4861db](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-2f3dff4861db)
- Summary: Anthropic confirmed that it removed the device-fingerprinting mechanism in Claude Desktop and is deleting all data collected during the test…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 22. [3 AI Adoption Risks That Can Be Corrected - If You Act Now](https://www.darkreading.com/cybersecurity-operations/ai-adoption-risks-corrected-act-now)

- Source: Dark Reading | Published: 2026-12-29T14:30:00.000Z | Severity: Monitor | Anchor: [#reporting-a32c9f589b9f](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-a32c9f589b9f) | Categories: AI Security
- Summary: Rapid deployment of AI has expanded enterprise attack surfaces with insecure MCP servers, over-privileged agents, and other issues that threat actors are all too eager to weaponize.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 23. [Voided Forum Breach: What Its Private Messages Reveal](https://socradar.io/blog/voided-forum-breach-private-messages/)

- Source: SOCRadar | Published: 2026-12-29T14:11:47.000Z | Severity: Critical | Anchor: [#reporting-a86bf1af33cb](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-a86bf1af33cb) | Categories: Data Breach
- Summary: On December 28, 2026, an actor using the handle dlresv published a database dump of Voided, an English-language cracking forum whose threads are mostly combolists. The release covers 14,435 accounts and the forum’s private message store. The Voided forum breach came five days after the same actor claimed a dump of DarkForums, whose administrator later…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 24. [Unauthorized exfiltration from a testing environment](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/)

- Source: Google Safety & Security | Published: 2026-12-29T14:00:00.000Z | Severity: Monitor | Anchor: [#reporting-06faff96d109](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-06faff96d109)
- Summary: Security teams recently identified unauthorized external access to a standalone testing environment. Here's what we know.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 25. [Panic, Prepare & Nothing Happens: The Paradox of Crisis Prevention](https://www.darkreading.com/cyber-risk/panic-prepare-nothing-paradox-crisis-prevention)

- Source: Dark Reading | Published: 2026-12-29T14:00:00.000Z | Severity: Monitor | Anchor: [#reporting-71c1b6d59cb0](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-71c1b6d59cb0) | Categories: Cryptography
- Summary: Y2K’s real lesson was not that nothing failed, but that early action kept failure contained. The post-quantum transition now calls for that same discipline.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 26. [CVE-2026-19490 Mass Exploitation Hits 94 NetScaler Endpoints](https://socradar.io/blog/cve-2026-19490-netscaler-mass-exploitation/)

- Source: SOCRadar | Published: 2026-12-29T13:57:29.000Z | Severity: Elevated | Anchor: [#reporting-8eb9afe2ab7f](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-8eb9afe2ab7f) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-19490
- Summary: On the morning of December 24, 2026, an operator scanned 9,337 Citrix NetScaler endpoints in 69 countries for CVE-2026-19490, an authentication bypass that Citrix had fixed four months earlier. Less than four minutes after the scan began, 94 of those endpoints (92 unique IP addresses) had issued the operator a valid session without a login…
- Earlier related coverage (30d): [Suspected AI-driven exploitation of critical Citrix NetScaler vulnerability](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-45baf99cc495) (14d earlier, 2026-12-16, related: Citrix, NetScaler); [Suspected AI Agent Exploits Critical Citrix NetScaler Flaw, Steals Configs in Six-Hour Attack](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-0523098e8283) (14d earlier, 2026-12-15, related: Citrix, NetScaler); [Citrix Patches Six Critical NetScaler Flaws That Could Allow RCE and Authentication Bypass](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-92816ec7acd8) (18d earlier, 2026-12-11, related: Citrix, NetScaler)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-19490)](https://sentryinsight.ricomanifesto.com/reports/2026-12-30T062424Z.html#cve-2026-19490), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 27. [Recent Cyberattacks on Banks: What 232 Incidents Say About 2027](https://socradar.io/blog/2026-cyberattacks-on-banks/)

- Source: SOCRadar | Published: 2026-12-29T13:39:59.000Z | Severity: Monitor | Anchor: [#reporting-e3ad7d53023a](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-e3ad7d53023a)
- Summary: Half of the cyber incidents we tracked at banks in late 2026 reached them through a supplier, and just five suppliers were behind most of those. Between October 30 and December 28, 2026, SOCRadar monitored 232 cyber incidents affecting banks and credit unions in 52 countries. Each one was confirmed by the institution or an…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 28. [Citrix Endpoint Management Cloud Breach Exposes Customer Secrets](https://socradar.io/blog/citrix-endpoint-management-cloud-breach/)

- Source: SOCRadar | Published: 2026-12-29T13:16:45.000Z | Severity: Critical | Anchor: [#reporting-3f278d7cff9f](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-3f278d7cff9f) | Categories: Cloud, Data Breach, Identity
- Summary: Citrix says an attacker got into the production environment of its Citrix Endpoint Management (CEM) cloud service on December 24, 2026. The intruder copied customer data from the service, including the passwords, tokens, certificates and keys customers kept there. The company disclosed the intrusion in an incident notice on December 28. The way in was…
- Earlier related coverage (30d): [Suspected AI-driven exploitation of critical Citrix NetScaler vulnerability](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-45baf99cc495) (14d earlier, 2026-12-16, related: Citrix); [Citrix Patches Six Critical NetScaler Flaws That Could Allow RCE and Authentication Bypass](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-92816ec7acd8) (18d earlier, 2026-12-11, related: Citrix)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 29. [New "BunkerBuster" Linux Kernel Flaw Lets Attackers Reach Services Blocked by IPv6 Firewall Rules](https://thehackernews.com/2026/12/new-bunkerbuster-linux-kernel-flaw-lets.html)

- Source: The Hacker News | Published: 2026-12-29T12:46:39.000Z | Severity: Elevated | Anchor: [#reporting-de7af41a0586](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-de7af41a0586) | Categories: Vulnerability | CVEs: CVE-2026-157642
- Summary: A flaw in the Linux kernel can let traffic from the public IPv6 internet reach an SSH service that the server's own firewall blocks, researchers at Ikotas Labs, a security research firm, demonstrated yesterday. The flaw, called BunkerBuster and tracked as CVE-2026-157642, needs its own fix, separate from an earlier IPv6 firewall bypass patched this month. The demonstration stopped at SSH's…
- Earlier related coverage (30d): [Critical 21-Year-Old Linux Kernel Flaw Lets Attackers Bypass Firewalls with Crafted IPv6 Packets](https://sentrydigest.ricomanifesto.com/archive/2026-12-04/#reporting-dcfb10888b4c) (26d earlier, 2026-12-04, related: IPv6)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-157642)](https://sentryinsight.ricomanifesto.com/reports/2026-12-30T062424Z.html#cve-2026-157642), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 30. [Laravel Livewire Patches Critical Flaw That Could Let Unauthenticated Attackers Execute PHP Code](https://thehackernews.com/2026/12/laravel-livewire-patches-critical-flaw.html)

- Source: The Hacker News | Published: 2026-12-29T12:31:15.000Z | Severity: Elevated | Anchor: [#reporting-9b064897a592](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-9b064897a592) | Categories: Exploitation, Vulnerability
- Summary: Livewire, a full-stack framework for Laravel, has released patches for a critical security flaw that, if successfully exploited, could result in remote code execution. The vulnerability, which does not have a CVE identifier, is tracked by the GitHub Security Advisories (GHSA) identifier GHSA-cj62-77f8-5j8p. It has been described as a shortcoming arising from the use of unvalidated external…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 31. [Red Hat takes Ansible Galaxy offline following security breach](https://www.bleepingcomputer.com/news/security/red-hat-takes-ansible-galaxy-offline-following-security-breach/)

- Source: Bleeping Computer | Published: 2026-12-29T12:28:42.000Z | Severity: Critical | Anchor: [#reporting-384c237ec414](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-384c237ec414) | Categories: Data Breach
- Summary: Red Hat has taken its Ansible Galaxy community hub offline while it investigates a security breach that cybersecurity firm Lava reported over the weekend…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 32. [A Defensive Framework to Mitigate Agentic Attacks](https://thehackernews.com/2026/12/a-defensive-framework-to-mitigate.html)

- Source: The Hacker News | Published: 2026-12-29T12:15:11.000Z | Severity: Elevated | Anchor: [#reporting-be18a232f8b6](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-be18a232f8b6) | Categories: AI Security
- Summary: The intrusion attack no longer needs a person Attackers now hand the whole intrusion to software. Agentic offensive frameworks give AI agents a goal and a set of ordinary hacking tools. The agents scan, try, read the result and try again, day and night, with a planner assigning each one its next job. To understand the agentic attacks, imagine an orchestra of Agents each with their expertise and…
- Earlier related coverage (30d): [Agentic offensive framework used in software supply chain attack affecting hundreds](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-dbe3e58ab684) (15d earlier, 2026-12-15, related: Agentic); [Oktos: An Agentic C2 Framework for Post-Exploitation](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-17ce7d189f2a) (13d earlier, 2026-12-16, related: Agentic); [Breaking the Agentic Attack Lifecycle: Tactical Defense Against Agentic Offensive Frameworks](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-11da7a6afb9d) (8d earlier, 2026-12-22, related: Agentic)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 33. [CISA Warns of Active Attacks Exploiting SonicWall, Movable Type, and Rocket Software Flaws](https://thehackernews.com/2026/12/cisa-warns-of-active-exploitation-of.html)

- Source: The Hacker News | Published: 2026-12-29T12:03:05.000Z | Severity: Critical | Anchor: [#reporting-d64f7e627609](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-d64f7e627609) | Categories: Exploitation, Vulnerability
- Summary: The U.S. Cybersecurity and Infrastructure Security Agency (CISA) on Monday added three security flaws impacting Six Apart Movable Type, SonicWall Secure Mobile Access 1000 (SMA 1000) series appliances, and Rocket Software Rocket Terminal Emulator to its Known Exploited Vulnerabilities (KEV) catalog, citing evidence of active exploitation. The vulnerabilities are listed below -…
- Earlier related coverage (30d): [CISA Adds Three Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-253932536ab0) (1d earlier, 2026-12-28, related: Apart, Emulator, Movable, Rocket, SonicWall, Terminal, Type); [Hackers Exploit Two Quantum CatDV Zero-Days to Create Admin Accounts and Write Files](https://sentrydigest.ricomanifesto.com/archive/2026-12-24/#reporting-345cdcb168dd) (5d earlier, 2026-12-24, related: Apart, Movable, Type); [CISA Adds Four Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-c231f62fa340) (6d earlier, 2026-12-23, related: Apart, Movable, Type)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 34. [CISA Adds Four Known Exploited Vulnerabilities to Catalog](https://www.cisa.gov/news-events/alerts/2026/12/29/cisa-adds-four-known-exploited-vulnerabilities-catalog)

- Source: CISA Cybersecurity Advisories | Published: 2026-12-29T12:00:00.000Z | Severity: Critical | Anchor: [#reporting-9a277e787e17](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-9a277e787e17) | Categories: Exploitation, Identity, Vulnerability | CVEs: CVE-2020-15175, CVE-2026-52728, CVE-2026-149358, CVE-2026-161211
- Summary: CISA has added four new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog, based on evidence of active exploitation. CVE-2020-15175 Teclib GLPI Files or Directories Accessible to External Parties Vulnerability CVE-2026-52728 pluginsGLPI GenericObject Improper Control of Generation of Code Vulnerability CVE-2026-149358 CAREL boss Supervisors Use of Weak Credentials Vulnerability CVE-2026-161211 Validator Nu.Validator Improper Control of Generation of Code Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) listed in CISA’s KEV Catalog on publicly exposed assets that grant total control of the asset post-exploitation, while deferring action for lower-risk vulnerabilities. BOD 26-04 further establishes basic expectations for when agencies must check whether threat actors compromised the system before the patch was applied. While BOD 26-04 applies only to FCEB agencies, CISA encourages all organizations to adopt risk-based vulnerability management and prioritize remediation of KEV Catalog vulnerabilities. CISA will continue to add vulnerabilities to the catalog that meet the specified criteria. Aware of an exploited vulnerability not currently listed in the KEV Catalog? Submit it for potential addition through CISA’s KEV Nomination Form. Potential KEV additions must have a CVE ID, evidence of exploitation, and clear mitigation guidance.
- Handoffs: [SentryInsight (CVE analysis: CVE-2020-15175)](https://sentryinsight.ricomanifesto.com/reports/2026-12-30T062424Z.html#cve-2020-15175), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 35. [Scan or Attack? 51 ToolShell Requests Hit My Honeypot \[Guest Diary\], (Tue, Dec 29th)](https://isc.sans.edu/diary/rss/33658)

- Source: SANS Internet Storm Center | Published: 2026-12-29T11:22:43.000Z | Severity: Monitor | Anchor: [#reporting-d9548819061d](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-d9548819061d)
- Summary: [This is a Guest Diary by Trevor Baumann, an ISC intern as part of the SANS.edu BACS program]
- Earlier related coverage (30d): [How One Script Turned Thousands of Honeypot Events Into Attack Observations \[Guest Diary\], (Mon, Dec 21st)](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-7d78099d88e3) (8d earlier, 2026-12-21, related: BACS, Diary, Guest, SANS.edu); [Probing for AI Tooling: MCP Scans and AI-Named SSH Logins \[Guest Diary\], (Thu, Dec 17th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-7e57918fe9d9) (12d earlier, 2026-12-17, related: BACS, Diary, Guest, SANS.edu)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 36. [Microsoft Defender fails to block malicious sites on iPhones](https://www.bleepingcomputer.com/news/microsoft/microsoft-defender-fails-to-block-malicious-sites-on-iphones/)

- Source: Bleeping Computer | Published: 2026-12-29T10:56:50.000Z | Severity: Monitor | Anchor: [#reporting-78317cad05ec](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-78317cad05ec)
- Summary: Microsoft says iPhone users who updated to iOS 27 can still open malicious websites that IT teams have blocked using Microsoft Defender for Endpoint Web Protection…
- Earlier related coverage (30d): [iOS Certificate Flaw Could Let Nearby Attackers Force iPhones to Open AirDrop PDFs Without a Tap](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-959925edd58a) (4d earlier, 2026-12-25, related: iPhones); [WhatsApp blocks logins on iPhones running older iOS versions](https://sentrydigest.ricomanifesto.com/archive/2026-12-02/#reporting-7818bac7e14a) (27d earlier, 2026-12-02, related: iPhones)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 37. [CISA confirms SonicWall auth bypass now exploited in attacks](https://www.bleepingcomputer.com/news/security/cisa-confirms-sonicwall-auth-bypass-now-exploited-in-attacks/)

- Source: Bleeping Computer | Published: 2026-12-29T09:16:32.000Z | Severity: Elevated | Anchor: [#reporting-f1b4936fcbba](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-f1b4936fcbba) | Categories: Exploitation, Vulnerability
- Summary: The US Cybersecurity and Infrastructure Security Agency (CISA) has confirmed that a recently patched SonicWall authentication bypass flaw is now being exploited in attacks and ordered federal agencies to secure their systems by Thursday…
- Earlier related coverage (30d): [SonicWall warns of critical SMA1000 flaw targeted in attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-397dab330672) (11d earlier, 2026-12-18, related: SonicWall); [SonicWall SMA 1000 flaw: Suspected exploitation](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-00ca36226648) (11d earlier, 2026-12-18, related: SonicWall); [SonicWall Warns of Suspected Exploitation Attempts Targeting Critical SMA 1000 Vulnerability](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-725df4eb37f7) (11d earlier, 2026-12-18, related: SonicWall)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 38. [Citrix discloses breach, urges customers to rotate credentials](https://www.bleepingcomputer.com/news/security/citrix-urges-customers-to-rotate-api-keys-access-tokens-after-cloud-breach/)

- Source: Bleeping Computer | Published: 2026-12-29T08:14:58.000Z | Severity: Critical | Anchor: [#reporting-e19ccfcf9c60](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-e19ccfcf9c60) | Categories: Cloud, Data Breach, Identity
- Summary: Citrix warned customers that attackers who breached its Endpoint Management cloud service on Christmas Eve stole sensitive data, including credentials and API keys…
- Earlier related coverage (30d): [Suspected AI-driven exploitation of critical Citrix NetScaler vulnerability](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-45baf99cc495) (14d earlier, 2026-12-16, related: Citrix); [Citrix Patches Six Critical NetScaler Flaws That Could Allow RCE and Authentication Bypass](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-92816ec7acd8) (18d earlier, 2026-12-11, related: Citrix)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 39. [Hackers Exploit CVSS 10.0 ByteDance UI-TARS Flaw Still Unpatched in 3 npm Packages](https://thehackernews.com/2026/12/hackers-exploit-cvss-100-bytedance-ui.html)

- Source: The Hacker News | Published: 2026-12-29T07:50:25.000Z | Severity: Critical | Anchor: [#reporting-342f77946780](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-342f77946780) | Categories: AI Security, Exploitation, Supply Chain, Vulnerability | CVEs: CVE-2026-81735
- Summary: A maximum-severity security flaw impacting ByteDance UI-TARS, an open-source artificial intelligence (AI) agent, has come under active exploitation in the wild. The vulnerability, tracked as CVE-2026-81735 (CVSS score: 10.0), is a case of missing authentication for a critical function that could allow arbitrary command execution as the user running the server. According to Pluto Security…
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-81735)](https://sentryinsight.ricomanifesto.com/reports/2026-12-30T062424Z.html#cve-2026-81735), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 40. [Elevation of Privilege Vulnerability in Azure Arc SQL Server (CVE-2026-62895)](https://embracethered.com/blog/posts/2026/hacking-azure-arc-sql-server-extension-with-claude/)

- Source: Embrace The Red | Published: 2026-12-29T06:17:26.000Z | Severity: Elevated | Anchor: [#reporting-f6a304da3c6b](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-f6a304da3c6b) | Categories: AI Security, Cloud, Vulnerability | CVEs: CVE-2026-62895
- Summary: Earlier this year I used Claude Code to investigate the Azure Arc SQL Server Extension. A missing signature check on the auth token led to a local elevation of privilege. A permissive CORS policy made the flaw reachable from the browser. Combined with a stored SQL injection, a website the user visits could run arbitrary T-SQL as the service account. I talked about this in my NahamCon and Prompt2Pwn keynote in November as an example of how I use AI to find issues. But I realized I had never written it up on the blog. So, here we go. I have been on the road for the last five weeks, and a post about Prompt2Pwn will follow in a day or two.
- Earlier related coverage (30d): [CISA warns of Microsoft Azure vulnerability exploited in attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-ec032da732ad) (22d earlier, 2026-12-08, related: Azure); [CISA warns of actively exploited Microsoft Azure vulnerability](https://sentrydigest.ricomanifesto.com/archive/2026-12-07/#reporting-9c2be9c0187f) (22d earlier, 2026-12-07, related: Azure); [CISA Warns of 3 Critical PingIDM and Azure API Management Flaws Under Active Exploitation](https://sentrydigest.ricomanifesto.com/archive/2026-12-05/#reporting-161b9f91c0fe) (24d earlier, 2026-12-05, related: Azure)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-62895)](https://sentryinsight.ricomanifesto.com/reports/2026-12-30T062424Z.html#cve-2026-62895), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 41. [2027 Cybercrime Report](https://www.huntress.com/blog/cybercrime-trends-2027)

- Source: Huntress | Published: 2026-12-29T05:00:00.000Z | Severity: Monitor | Anchor: [#reporting-516195424998](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-516195424998) | Categories: AI Security
- Summary: New Huntress survey data shows nearly 1 in 5 organizations saw attacks on their AI infrastructure this year. Discover 9 cybercrime trends shaping 2027.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 42. [Halo Confirms Hackers Are Exploiting Halo2Shell on Unpatched Self-Hosted HaloPSA Servers](https://thehackernews.com/2026/12/halo-confirms-hackers-are-exploiting.html)

- Source: The Hacker News | Published: 2026-12-29T04:18:04.000Z | Severity: Critical | Anchor: [#reporting-456897b9712a](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-456897b9712a) | Categories: Exploitation, Vulnerability
- Summary: Halo has disclosed that it's seeing limited exploitation associated with a newly disclosed critical security flaw in the HaloPSA Professional Services Automation (PSA) platform. "Exploitation of the zero-day vulnerability published yesterday has now been observed in some unpatched self-hosted instances," the company said in an update. "Hosted instances are all patched and show no evidence of…
- Earlier related coverage (30d): [Halo Takes Its Entire Hosted PSA Platform Offline After a No-Login Exploit for HaloPSA Goes Public](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-6b6899539012) (1d earlier, 2026-12-28, related: HaloPSA, PSA); [Public "Halo2Shell" Exploit Gives Unauthenticated Attackers SYSTEM Access on HaloPSA Servers](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-2026589bc42a) (1d earlier, 2026-12-29, related: Halo2Shell, HaloPSA); [SOCRadar Halo Integration: Turn Alarms Into HaloPSA and HaloITSM Tickets](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-db927f8e3566) (18d earlier, 2026-12-11, related: Halo, HaloPSA)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 43. [Lantern VPN Breach Exposed Android and Linux Signing Keys, Direct APK Downloads Still Use One](https://thehackernews.com/2026/12/lantern-vpn-breach-exposed-android-and.html)

- Source: The Hacker News | Published: 2026-12-29T04:07:44.000Z | Severity: Critical | Anchor: [#reporting-3bc5bd7cdf77](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-3bc5bd7cdf77) | Categories: Data Breach
- Summary: Lantern, a nonprofit VPN built to get around internet censorship, kept signing the Android app on its own download channel with a key exposed in its December breach. A test build released on Sunday still carries that signature, a check by The Hacker News confirmed today. There is no public evidence that anyone has used the key to push a fake update. The developers left the key in place on…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 44. [Citrix Says Hacker Stole Customer Data in Endpoint Management Cloud Breach, Urges Credential Rotation](https://thehackernews.com/2026/12/citrix-says-hacker-stole-customer-data.html)

- Source: The Hacker News | Published: 2026-12-29T03:48:40.000Z | Severity: Critical | Anchor: [#reporting-25292a9e203e](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-25292a9e203e) | Categories: Cloud, Data Breach, Identity
- Summary: An attacker broke into Citrix Endpoint Management (CEM), a cloud service that companies use to manage employee devices, and copied customer data last Thursday, Citrix said on Monday. The theft affected some customers, but the advice is for all of them: rotate every credential configured through the service, even at organizations the company has not contacted. The service stores secrets that…
- Earlier related coverage (30d): [Suspected AI-driven exploitation of critical Citrix NetScaler vulnerability](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-45baf99cc495) (14d earlier, 2026-12-16, related: Citrix); [Citrix Patches Six Critical NetScaler Flaws That Could Allow RCE and Authentication Bypass](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-92816ec7acd8) (18d earlier, 2026-12-11, related: Citrix)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 45. [PaperCut Ships Urgent Patches After Attackers Chain Up to 4 Flaws for Remote Code Execution](https://thehackernews.com/2026/12/papercut-ships-urgent-patches-after.html)

- Source: The Hacker News | Published: 2026-12-29T03:36:54.000Z | Severity: Elevated | Anchor: [#reporting-2eedbe0bb410](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-2eedbe0bb410) | Categories: Vulnerability
- Summary: PaperCut has released security updates for its NG and MF print management software after attackers chained up to four vulnerabilities to run code remotely on internet-facing servers, the company said. The updates, versions 26.0.8 and 25.0.15, went out today and address seven vulnerabilities, two of them rated critical. The company is aware of a small number of targeted attacks and has not…
- Earlier related coverage (30d): [PaperCut Warns of Active Exploitation of Multiple Unpatched Flaws in Internet-Facing NG/MF Servers](https://sentrydigest.ricomanifesto.com/archive/2026-12-24/#reporting-d99f24c7d7d1) (5d earlier, 2026-12-24, related: PaperCut); [PaperCut NG, MF servers targeted in AI-assisted zero-day attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-24/#reporting-af18d1c017e4) (5d earlier, 2026-12-24, related: PaperCut); [PaperCut NG/MF Zero-Days Hit by AI-Generated Attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-197b9bbae26d) (4d earlier, 2026-12-25, related: PaperCut)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)
