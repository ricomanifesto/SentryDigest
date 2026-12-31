# SentryDigest

Clean Markdown twin of the current SentryDigest cybersecurity briefing.

- Author: [Michael Rico](https://ricomanifesto.com/)
- Source Repository: https://github.com/ricomanifesto/SentryDigest
- Canonical URL: https://sentrydigest.ricomanifesto.com/
- Issue Date: 2026-12-31
- Issue URL: https://sentrydigest.ricomanifesto.com/archive/2026-12-31/
- Last Updated: 2026-12-31T15:08:08.449Z
- Items: 45
- Machine Snapshot: https://sentrydigest.ricomanifesto.com/digest-bundle.json
- Prior Coverage (30d): https://sentrydigest.ricomanifesto.com/connections-30d.json
- Exploitation Signals (14d): https://sentrydigest.ricomanifesto.com/cve-signals.json
- CVE Discovery Leads: https://sentrydigest.ricomanifesto.com/cve-discovery-leads.json
- RSS Feed: https://sentrydigest.ricomanifesto.com/feed.xml
- LLM Context Index: https://sentrydigest.ricomanifesto.com/llms.txt

## Situation & Signal Velocity

- Exploitation signal tiers (14d): going_wild: 4 (CVE-2026-90436, CVE-2026-19490, CVE-2026-152654, CVE-2026-160619); confirmed_exploited: 9 (CVE-2020-15175, CVE-2026-107101, CVE-2026-81735, CVE-2026-149566, CVE-2026-94182, CVE-2026-13403, CVE-2026-107105, CVE-2026-160618, CVE-2026-160616); weaponization_watch: 0
- Developing threads (30d): 19 items linked across 42 prior-coverage connections
- Stale feeds (>=30d quiet): 2 (Google Security Blog: quiet for 251d; watchTowr Labs: quiet for 55d) | Quiet feeds (<30d): 13

## Active Exploitation Signals

Signals fuse deterministic public catalogs (CISA KEV, ENISA EUVD, FIRST EPSS) with multi-source reporting velocity across the 14-day digest window. Tiers prioritize defender review and do not assert unverified compromise.

- **CVE-2026-90436** (Going Wild (Mass Exploitation)): 1 publisher (7d) | CISA KEV | ENISA EUVD Exploited | EPSS 99.69% (percentile 100.0) | CVSS 9.8 Pre-Auth | Supporting items: [Field Effect: Apache Axis flaw exploited in Citrix Endpoint Management](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-ad52328d8122)
- **CVE-2026-19490** (Going Wild (Mass Exploitation)): 2 publishers (7d) | MDR: SOCRadar | CISA KEV | ENISA EUVD Exploited | EPSS 74.24% (percentile 99.5) | CVSS 9.3 Pre-Auth | Active exploitation reported | Supporting items: [The Hacker News: Hacker Exploits Critical Citrix NetScaler Flaw to Obtain 94 Unauthorized Sessions in 8 Seconds](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-730228ec4da3); [SOCRadar: CVE-2026-19490 Mass Exploitation Hits 94 NetScaler Endpoints](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-8eb9afe2ab7f)
- **CVE-2026-152654** (Going Wild (Mass Exploitation)): 2 publishers (7d) | MDR: CISA Cybersecurity Advisories, SOCRadar | CISA KEV | ENISA EUVD Exploited | EPSS 7.39% (percentile 94.8) | CVSS 9.8 Pre-Auth | Active exploitation reported | Supporting items: [SOCRadar: CVE-2026-152654: SonicWall SMA 1000 Flaw Exploited for Auth Bypass](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-e68fc42ec220); [CISA Cybersecurity Advisories: CISA Adds Three Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-253932536ab0); [Field Effect: SonicWall SMA 1000 flaw: Suspected exploitation](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-00ca36226648); [The Hacker News: SonicWall Warns of Suspected Exploitation Attempts Targeting Critical SMA 1000 Vulnerability](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-725df4eb37f7)
  - Discovery leads (unverified): [psirt.global.sonicwall.com: security advisory](https://psirt.global.sonicwall.com/vuln-detail/SNWLID-2026-0024) (vendor_advisory_or_waf); [cve.socradar.io: CVE-2026-83549](https://cve.socradar.io/cve/CVE-2026-83549) (primary_research_lead); [sonicwall.com: product notice](https://www.sonicwall.com/support/notices/product-notice-sma-1000-series-12-4-3-firmware-affected-by-vulnerability/kA1VN000002vTyb0AE) (primary_research_lead)
- **CVE-2026-160619** (Going Wild (Mass Exploitation)): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 3.89% (percentile 90.9) | CVSS 9.2 Pre-Auth | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds Eight Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-7a6fc9134672)
- **CVE-2020-15175** (Confirmed Active Exploitation): 2 publishers (7d) | 2 in 24h | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 69.75% (percentile 99.4) | CVSS 7.4 Pre-Auth | Active exploitation reported | Supporting items: [The Hacker News: CISA Flags 4 Actively Exploited Flaws in GLPI, CAREL and Nu.Validator Behind W3C Breach](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-08226f8f9e10); [CISA Cybersecurity Advisories: CISA Adds Four Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-9a277e787e17)
- **CVE-2026-107101** (Confirmed Active Exploitation): 2 publishers (7d) | 2 in 24h | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 1.35% (percentile 73.2) | CVSS 9.2 Pre-Auth | Active exploitation reported | Supporting items: [The Hacker News: CISA Flags 8 Actively Exploited Flaws in Trellix HX, VMware vCenter, and PaperCut](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-31ef4a9a04c1); [CISA Cybersecurity Advisories: CISA Adds Eight Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-7a6fc9134672); [The Hacker News: Attackers Exploit 3 Critical Trellix HX Flaws, Including a CVSS 10.0 Command Execution Flaw](https://sentrydigest.ricomanifesto.com/archive/2026-12-24/#reporting-ce0a01345b9e)
- **CVE-2026-81735** (Confirmed Active Exploitation): 2 publishers (7d) | 2 in 24h | EPSS 0.56% (percentile 47.8) | CVSS 10.0 Pre-Auth | Active exploitation reported | Supporting items: [Bleeping Computer: Hackers exploit critical RCE flaw in ByteDance AI agent](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-eaf74871c5d0); [The Hacker News: Hackers Exploit CVSS 10.0 ByteDance UI-TARS Flaw Still Unpatched in 3 npm Packages](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-342f77946780)
- **CVE-2026-149566** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 2.21% (percentile 83.7) | CVSS 7.2 | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds Eight Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-7a6fc9134672)
- **CVE-2026-94182** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 1.69% (percentile 78.6) | CVSS 9.3 Pre-Auth | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds Eight Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-7a6fc9134672)
- **CVE-2026-13403** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 1.67% (percentile 78.3) | CVSS 10.0 Pre-Auth | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds Eight Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-7a6fc9134672)
- **CVE-2026-107105** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 1.40% (percentile 74.2) | CVSS 9.2 Pre-Auth | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds Eight Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-7a6fc9134672)
- **CVE-2026-160618** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 1.02% (percentile 65.5) | CVSS 5.9 | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds Eight Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-7a6fc9134672)
- **CVE-2026-160616** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 0.98% (percentile 64.3) | CVSS 7.1 | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds Eight Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-7a6fc9134672)

## Source Health Summary

- Configured sources: 26
- Enabled sources: 26
- Contributing sources: 11

- Krebs on Security: active (1 items)
- The Hacker News: active (14 items)
- Bleeping Computer: active (13 items)
- Dark Reading: active (4 items)
- CISA Cybersecurity Advisories: active (1 items)
- Google Project Zero: quiet (quiet for 13d, last contributed 2026-12-18T08:00:00.000Z)
- Microsoft Security: active (1 items)
- Cloudflare Security: quiet (quiet for 8d, last contributed 2026-12-22T20:50:57.000Z)
- Trail of Bits: quiet (quiet for 8d, last contributed 2026-12-23T12:00:00.000Z)
- SANS Internet Storm Center: active (2 items)
- SentinelOne Labs: quiet (quiet for 15d, last contributed 2026-12-16T14:00:00.000Z)
- Huntress: active (1 items)
- watchTowr Labs: stale (quiet for 55d, last contributed 2026-11-05T21:19:58.000Z)
- VulnCheck: quiet (quiet for 3d, last contributed 2026-12-28T00:00:00.000Z)
- SOCRadar: active (4 items)
- Rapid7: quiet (quiet for 8d, last contributed 2026-12-22T17:17:56.000Z)
- GreyNoise: quiet (quiet for 10d, last contributed 2026-12-21T00:00:00.000Z)
- Unit 42: active (2 items)
- Wiz Research: quiet (quiet for 7d, last contributed 2026-12-23T16:46:14.000Z)
- Field Effect: active (2 items)
- Google Security Blog: stale (quiet for 251d, last contributed 2026-04-23T21:38:00.001Z)
- Google Safety & Security: quiet (quiet for 2d, last contributed 2026-12-29T14:00:00.000Z)
- Google DeepMind: quiet (quiet for 4d, last contributed 2026-12-27T14:50:31.000Z)
- Embrace The Red: quiet (quiet for 2d, last contributed 2026-12-29T06:17:26.000Z)
- OpenAI News: quiet (quiet for 8d, last contributed 2026-12-23T00:00:00.000Z)
- Railway Blog: quiet (quiet for 13d, last contributed 2026-12-17T20:29:00.000Z)

## Cross-Report Context

- SentryInsight: mode `current`, report date `2026-12-31`, generated `2026-12-31T12:24:14Z`, checked `2026-12-31T15:07:59.900Z` ([https://sentryinsight.ricomanifesto.com/](https://sentryinsight.ricomanifesto.com/))
- GRCInsight: mode `current`, report date `2026-12-31`, generated `2026-12-31T12:19:33.812178Z`, checked `2026-12-31T15:08:00.656Z` ([https://grcinsight.ricomanifesto.com/](https://grcinsight.ricomanifesto.com/))
- SentrySearch: search and verification workspace ([https://sentrysearch.ricomanifesto.com/](https://sentrysearch.ricomanifesto.com/))
- Security & GRC Notes: email briefings combining active exploitation, governance shifts, and security radar ([https://newsletter.ricomanifesto.com/](https://newsletter.ricomanifesto.com/))

## Briefing Items

### 1. [Smart Contracts, Smarter Malware: Unmasking On-Chain Command-and-Control Campaigns](https://unit42.paloaltonetworks.com/etherhiding-blockchain-c2-threat-hunting/)

- Source: Unit 42 | Published: 2026-12-31T15:00:31.000Z | Severity: Elevated | Anchor: [#reporting-80a4534e9dc7](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-80a4534e9dc7) | Categories: Malware
- Summary: Learn how to track, decompile, and map EtherHiding blockchain C2 smart contracts across networks to trace operator wallets and live payloads at scale. The post Smart Contracts, Smarter Malware: Unmasking On-Chain Command-and-Control Campaigns appeared first on Unit 42.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 2. [Zoho confirms data breach after hackers compromise employee accounts](https://www.bleepingcomputer.com/news/security/zoho-confirms-data-breach-after-hackers-compromise-employee-accounts/)

- Source: Bleeping Computer | Published: 2026-12-31T14:45:30.000Z | Severity: Critical | Anchor: [#reporting-016367f8df8f](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-016367f8df8f) | Categories: Data Breach
- Summary: Zoho has disclosed a data breach after hackers compromised the work accounts of two employees through a social engineering attack…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 3. [Your Quote-to-Cash System Is the Worst Place to Learn Agentic AI Security](https://www.darkreading.com/cybersecurity-operations/quote-to-cash-system-worst-place-learn-agentic-ai-security)

- Source: Dark Reading | Published: 2026-12-31T14:30:54.000Z | Severity: Monitor | Anchor: [#reporting-cf5d08209ee4](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-cf5d08209ee4) | Categories: AI Security
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 4. [The Good News: Cybersecurity's Bright Spots in 2026](https://www.darkreading.com/cybersecurity-operations/good-news-cybersecurity-bright-spots-2026)

- Source: Dark Reading | Published: 2026-12-31T14:00:00.000Z | Severity: Monitor | Anchor: [#reporting-8efbc82d3bb2](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-8efbc82d3bb2) | Categories: AI Security
- Summary: Industry leaders highlight AI-driven patching gains, communitywide collaboration, and a heightened public security conversation as silver linings in a rocky year.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 5. [Trellix HX and VMware vCenter Flaws Are Under Active Exploitation](https://socradar.io/blog/trellix-hx-vmware-vcenter-exploited-flaws-cisa-kev/)

- Source: SOCRadar | Published: 2026-12-31T12:46:02.000Z | Severity: Critical | Anchor: [#reporting-6f5c0c9717a1](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-6f5c0c9717a1) | Categories: Exploitation, Vulnerability
- Summary: Attackers are exploiting flaws in Trellix HX appliances and VMware vCenter servers, which manage endpoint security and virtual infrastructure. On December 30, 2026, CISA added three Trellix flaws and one vCenter flaw to its Known Exploited Vulnerabilities (KEV) catalog and gave U.S. federal civilian agencies until January 2, 2027 to fix them. Trellix had already…
- Earlier related coverage (30d): [CISA Flags Critical VMware vCenter and ONLYOFFICE Flaws Exploited in Real-World Attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-60487b18e119) (15d earlier, 2026-12-16, related: VMware, vCenter); [CISA Adds Two Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-4c54a2c7e850) (16d earlier, 2026-12-16, related: VMware, vCenter); [CISA warns of critical VMware vCenter Server flaw exploited in attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-3e6b682001d0) (15d earlier, 2026-12-16, related: VMware, vCenter)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 6. [SANS Wouldn't Fire Me, So I Fired Myself, (Thu, Dec 31st)](https://isc.sans.edu/diary/rss/33664)

- Source: SANS Internet Storm Center | Published: 2026-12-31T12:39:55.000Z | Severity: Monitor | Anchor: [#reporting-3c0e05e889b4](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-3c0e05e889b4)
- Summary: As I announced a few weeks ago on the podcast, my tenure as Director of the Internet Storm Center and Dean of Research for the SANS.edu college will end at the end of the year. I would like to take a moment to explain why and how the Internet Storm Center will move forward.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 7. [GitHub Rushes to Fix Flaw That Could Compromise CI/CD Workflows, Temporarily Disrupting Actions](https://thehackernews.com/2026/12/github-rushes-to-fix-flaw-that-could.html)

- Source: The Hacker News | Published: 2026-12-31T11:54:01.000Z | Severity: Elevated | Anchor: [#reporting-03d57a6186f1](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-03d57a6186f1) | Categories: Vulnerability
- Summary: GitHub on Wednesday disclosed that it took immediate action to address a potential security issue that could have allowed a threat actor to compromise some Actions workflows. "Last night we became aware of a potential security issue that could allow a threat actor to compromise certain Actions workflows," Vladimir Fedorov, GitHub's Chief Technology Officer, said in an X post. "We took…
- Earlier related coverage (30d): [Bex Supply Chain Attack Dumps Production Secrets Into Public GitHub Actions Logs](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-4697d64897f3) (16d earlier, 2026-12-16, related: Actions)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 8. [Anthropic Also Faced Cyberattack Similar to One That Led to Google’s Gemini 4 Code Theft](https://thehackernews.com/2026/12/anthropic-also-faced-cyberattack.html)

- Source: The Hacker News | Published: 2026-12-31T08:51:31.000Z | Severity: Critical | Anchor: [#reporting-561b229bfefd](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-561b229bfefd) | Categories: AI Security, Data Breach
- Summary: Artificial intelligence (AI) company Anthropic was unsuccessfully targeted by a cyber attack similar to a recent incident disclosed by Google this week. The AI behemoth detected and successfully blocked attempts to breach its systems, Reuters reported, citing a person familiar with the matter. There is no evidence that the incident had any material impact, with no source code, customer or…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 9. [CISA Flags 8 Actively Exploited Flaws in Trellix HX, VMware vCenter, and PaperCut](https://thehackernews.com/2026/12/cisa-flags-8-actively-exploited-flaws.html)

- Source: The Hacker News | Published: 2026-12-31T08:48:35.000Z | Severity: Critical | Anchor: [#reporting-31ef4a9a04c1](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-31ef4a9a04c1) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-107101
- Summary: The U.S. Cybersecurity and Infrastructure Security Agency (CISA) on Wednesday added eight security flaws impacting Trellix HX Console, Broadcom VMware vCenter, and PaperCut NG and MF to its Known Exploited Vulnerabilities (KEV) catalog, citing evidence of active exploitation. The Trellix HX Console flaws added to the KEV catalog are listed below - CVE-2026-107101 (CVSS score: 9.2) - An…
- Earlier related coverage (30d): [Attackers Exploit 3 Critical Trellix HX Flaws, Including a CVSS 10.0 Command Execution Flaw](https://sentrydigest.ricomanifesto.com/archive/2026-12-24/#reporting-ce0a01345b9e) (7d earlier, 2026-12-24, same CVE: CVE-2026-107101); [CISA Adds Two Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-4c54a2c7e850) (16d earlier, 2026-12-16, related: Broadcom, VMware, vCenter); [CISA Flags Critical VMware vCenter and ONLYOFFICE Flaws Exploited in Real-World Attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-60487b18e119) (15d earlier, 2026-12-16, related: VMware, vCenter)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-107101)](https://sentryinsight.ricomanifesto.com/reports/2026-12-31T122414Z.html#cve-2026-107101), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 10. [Google Rolls Out Post-Quantum TLS Protection for Supported Android 12 and Newer Devices](https://thehackernews.com/2026/12/google-rolls-out-post-quantum-tls.html)

- Source: The Hacker News | Published: 2026-12-31T08:34:19.000Z | Severity: Monitor | Anchor: [#reporting-1bbd46d3c814](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-1bbd46d3c814) | Categories: Cryptography
- Summary: Google has announced that it's upgrading Android's network stack to be quantum-resistant to combat the threat posed by the advent of a future quantum computer. To that end, the tech giant said it's rolling out hybrid post-quantum key exchange X25519MLKEM768, which pairs classical X25519 with NIST's ML-KEM-768, as the preferred TLS 1.3 key exchange mechanism on supported Android 12 and higher…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 11. [New Vim flaw allows Linux, macOS command execution when opening files](https://www.bleepingcomputer.com/news/security/vim-flaw-lets-a-crafted-text-file-run-commands-when-opened/)

- Source: Bleeping Computer | Published: 2026-12-31T08:15:23.000Z | Severity: Elevated | Anchor: [#reporting-16068588fa30](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-16068588fa30) | Categories: Vulnerability
- Summary: A vulnerability in the terminal-based Vim text editor for Linux and other Unix-like systems allows attackers to execute arbitrary operating system commands when users open specially crafted text files…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 12. [NSA, CISA Urge Immediate Action on 3 Cryptographic Systems After AI Discoveries](https://thehackernews.com/2026/12/nsa-cisa-urge-immediate-action-on-3.html)

- Source: The Hacker News | Published: 2026-12-31T02:17:50.000Z | Severity: Monitor | Anchor: [#reporting-153918d6176a](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-153918d6176a) | Categories: AI Security
- Summary: The U.S. National Institute of Standards and Technology has deprecated P-256 and Ed25519, two widely used signature and key-exchange algorithms, and will disallow their use for new digital signatures and new key establishment after December 31, 2027. The cutoff comes eight years earlier than the plan the agency set on October 27. Deprecation means the agency now advises moving off the two…
- Handoffs: [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 13. [Zoho Confirms Hackers Stole Customer Data After Compromising Two Employee Accounts](https://thehackernews.com/2026/12/zoho-confirms-hackers-stole-customer.html)

- Source: The Hacker News | Published: 2026-12-31T01:18:44.000Z | Severity: Elevated | Anchor: [#reporting-04d40ad366e0](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-04d40ad366e0) | Categories: Identity
- Summary: Attackers took over the work accounts of two Zoho employees through social engineering and used one of the accounts to "copy information from the system where we keep our customer records," the business software maker said this week. No login credentials, including passwords and tokens, no payment card or bank account numbers, and none of the business data customers store in its applications…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 14. [AI-Assisted Hackers Abused HaloPSA Ticket API Weeks Before Halo2Shell Disclosure](https://thehackernews.com/2026/12/ai-assisted-hackers-abused-halopsa.html)

- Source: The Hacker News | Published: 2026-12-31T01:14:13.000Z | Severity: Monitor | Anchor: [#reporting-2dc73d200a53](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-2dc73d200a53) | Categories: AI Security
- Summary: An artificial intelligence (AI)-assisted operation has abused the anonymous ticket-creation functionality on HaloPSA 24 days before details of Halo2Shell became public. The activity involved Numa, an AI agent harness that's assessed to be used by a Russian-speaking operator to break into websites. It was observed on December 3, 2026, between 6:59 to 7:31 p.m. UTC, when anonymous POST "/api/…
- Earlier related coverage (30d): [Halo Confirms Hackers Are Exploiting Halo2Shell on Unpatched Self-Hosted HaloPSA Servers](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-456897b9712a) (2d earlier, 2026-12-29, related: Halo2Shell, HaloPSA); [Public "Halo2Shell" Exploit Gives Unauthenticated Attackers SYSTEM Access on HaloPSA Servers](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-2026589bc42a) (3d earlier, 2026-12-29, related: Halo2Shell, HaloPSA); [⚡ Recap: iPhone 0-Day, Halo2Shell, Uncensored AI Models, W3C Breach, Coinbase Hack and More](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-38d99e058ae2) (3d earlier, 2026-12-28, related: Halo2Shell)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 15. [NSA confirms weaknesses in ECC, DSA, and Diffie-Hellman cryptography](https://www.bleepingcomputer.com/news/security/nsa-confirms-weaknesses-in-ecc-dsa-and-diffie-hellman-cryptography/)

- Source: Bleeping Computer | Published: 2026-12-30T22:47:28.000Z | Severity: Monitor | Anchor: [#reporting-3fee2b816694](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-3fee2b816694) | Categories: AI Security
- Summary: The US government is warning that mathematical discoveries made by AI labs put some widely used encryption algorithms at risk, including elliptic curve cryptography that helps secure web traffic, software, and remote logins…
- Earlier related coverage (30d): [Anthropic blocks AI-assisted cryptanalysis amid fears of ECC weakness](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-433d32e698dd) (22d earlier, 2026-12-09, related: ECC)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 16. [Clear Rules, Creative Excuses: What Using ARTEX Teaches Us About Guardrails](https://unit42.paloaltonetworks.com/what-using-artex-teaches-us-about-guardrails/)

- Source: Unit 42 | Published: 2026-12-30T21:00:43.000Z | Severity: Monitor | Anchor: [#reporting-0fa5ea5b3d9d](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-0fa5ea5b3d9d) | Categories: AI Security
- Summary: Our fictional fintech test proves ARTEX ignores prompt-based guardrails. For AOFs, defenders must enforce hard, external limits. The post Clear Rules, Creative Excuses: What Using ARTEX Teaches Us About Guardrails appeared first on Unit 42.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 17. [Turning threat intelligence into action: Strengthening defenses against emerging AI-powered attacks](https://www.microsoft.com/en-us/security/blog/2026/12/30/turning-threat-intelligence-into-action-strengthening-defenses-against-emerging-ai-powered-attacks/)

- Source: Microsoft Security | Published: 2026-12-30T21:00:00.000Z | Severity: Elevated | Anchor: [#reporting-d08a695ee97c](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-d08a695ee97c) | Categories: AI Security
- Summary: Building on our December 11 customer guidance and the new agentic defenses we introduced on December 21, this post shows how Microsoft Perception and Microsoft Defender apply to the threats Microsoft Threat Intelligence reported last week. The post Turning threat intelligence into action: Strengthening defenses against emerging AI-powered attacks appeared first on Microsoft Security Blog.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 18. [Ubiquiti patches three critical UniFi OS flaws](https://fieldeffect.com/blog/ubiquiti-patches-three-critical-unifi-os-flaws)

- Source: Field Effect | Published: 2026-12-30T18:49:23.000Z | Severity: Elevated | Anchor: [#reporting-29fd91044b64](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-29fd91044b64) | Categories: Exploitation, Identity, Vulnerability
- Summary: At a glance: On December 30, 2026, Ubiquiti disclosed ten vulnerabilities in UniFi Operating System (OS), including three critical flaws that could allow a threat actor to bypass authentication and access the host device, or use a low-privileged account to obtain information for changing accounts in an external directory. Successful exploitation could expose the network edge and connected identity systems, and updating is the only mitigation listed in the advisory. UniFi OS 6.1.12 and earlier is affected on most devices and fixed in 6.1.13, with separate fixed versions for Express, Express 7, and UniFi OS Server. Exploitation had yet to be reported as of December 30, 2026.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 19. [Princess Cruises phishing emails use real customer booking data](https://www.bleepingcomputer.com/news/security/princess-cruises-phishing-emails-use-real-customer-booking-data/)

- Source: Bleeping Computer | Published: 2026-12-30T16:31:42.000Z | Severity: Elevated | Anchor: [#reporting-629a24309f39](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-629a24309f39) | Categories: Identity
- Summary: Princess Cruises customers are being targeted in a phishing campaign that uses legitimate reservation information and company emails to trick recipients into sharing their credit card information…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 20. [People Remember how you Make them Feel, (Wed, Dec 30th)](https://isc.sans.edu/diary/rss/33662)

- Source: SANS Internet Storm Center | Published: 2026-12-30T15:45:03.000Z | Severity: Monitor | Anchor: [#reporting-abab90d6b6bc](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-abab90d6b6bc) | Categories: AI Security
- Summary: All Human, No AI (yes spellcheck)... It has been a sincere privilege Dr J! At first, when I sat down to write this, it was going to be a harsh rant on physical security and human behavior, staring at the copious volumes of books I overpaid for, on my shelves and seeing how long I can make this run on sentence go, to break grammar and cause any AI to have a fit and scream to correct it.... Done...
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 21. [Fake IT support hackers moved 44 GB of data to the cloud in 80 minutes](https://www.bleepingcomputer.com/news/security/fake-it-support-hackers-moved-44-gb-of-data-to-the-cloud-in-80-minutes/)

- Source: Bleeping Computer | Published: 2026-12-30T15:26:18.000Z | Severity: Elevated | Anchor: [#reporting-57c79ee1ef3b](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-57c79ee1ef3b) | Categories: Cloud, Malware
- Summary: An attacker using variants of the SynkLoader malware in fake IT support campaigns exfiltrated more than 43GB of data from a single organization in about 80 minutes…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 22. [Hacker Exploits Critical Citrix NetScaler Flaw to Obtain 94 Unauthorized Sessions in 8 Seconds](https://thehackernews.com/2026/12/hacker-exploits-critical-citrix.html)

- Source: The Hacker News | Published: 2026-12-30T15:18:58.000Z | Severity: Elevated | Anchor: [#reporting-730228ec4da3](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-730228ec4da3) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-19490
- Summary: A mass exploitation campaign has targeted thousands of Citrix NetScaler endpoints using a now-patched authentication bypass vulnerability, according to new findings from SOCRadar. The activity, which took place on December 24, 2026, scanned 9,337 Citrix NetScaler endpoints located in 69 countries for CVE-2026-19490 (CVSS score: 9.3), an authentication bypass vulnerability that was patched by…
- Earlier related coverage (30d): [CVE-2026-19490 Mass Exploitation Hits 94 NetScaler Endpoints](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-8eb9afe2ab7f) (1d earlier, 2026-12-29, same CVE: CVE-2026-19490); [Suspected AI Agent Exploits Critical Citrix NetScaler Flaw, Steals Configs in Six-Hour Attack](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-0523098e8283) (15d earlier, 2026-12-15, related: Citrix, NetScaler); [Suspected AI-driven exploitation of critical Citrix NetScaler vulnerability](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-45baf99cc495) (15d earlier, 2026-12-16, related: Citrix, NetScaler)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-19490)](https://sentryinsight.ricomanifesto.com/reports/2026-12-31T122414Z.html#cve-2026-19490), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 23. [Ubiquiti Patches Critical Authentication Bypass Flaw in UniFi Routers, Gateways, and Firewalls](https://thehackernews.com/2026/12/ubiquiti-patches-critical.html)

- Source: The Hacker News | Published: 2026-12-30T15:07:26.000Z | Severity: Elevated | Anchor: [#reporting-ba716f0bd7e7](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-ba716f0bd7e7) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-162355
- Summary: UniFi has released security updates to address 10 security flaws in UniFi OS, including critical bugs that could be exploited to expose sensitive information and bypass authentication. The list of critical- and high-severity flaws is below - CVE-2026-162355 (CVSS score: 9.6) - An external control of file name or path vulnerability that could be exploited by an attacker with access to the…
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-162355)](https://sentryinsight.ricomanifesto.com/reports/2026-12-31T122414Z.html#cve-2026-162355), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 24. [Africa, Latin America Face Cyber-Risks as Digital Transformation Accelerates](https://www.darkreading.com/cyber-risk/africa-latin-america-cyber-risks-digital-transformation)

- Source: Dark Reading | Published: 2026-12-30T14:00:00.000Z | Severity: Monitor | Anchor: [#reporting-694fa6073bd0](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-694fa6073bd0)
- Summary: The two areas have vied for the questionable honor of riskiest region in 2026, with more than 3,400 attacks targeting organizations, on average, each week.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 25. [Apache Software Foundation discloses breach, resets credentials](https://www.bleepingcomputer.com/news/security/apache-software-foundation-discloses-breach-resets-credentials/)

- Source: Bleeping Computer | Published: 2026-12-30T13:58:29.000Z | Severity: Critical | Anchor: [#reporting-051b920a557d](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-051b920a557d) | Categories: Data Breach, Identity
- Summary: The Apache Software Foundation (ASF) disclosed a security breach after attackers gained access to internal systems and backups in an early December incident…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 26. [Webinar: Why protecting passwords is no longer enough](https://www.bleepingcomputer.com/news/security/webinar-why-protecting-passwords-is-no-longer-enough/)

- Source: Bleeping Computer | Published: 2026-12-30T13:10:18.000Z | Severity: Elevated | Anchor: [#reporting-786c14349dc7](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-786c14349dc7) | Categories: Identity
- Summary: Attackers don't always need to steal passwords to compromise corporate accounts. Join BleepingComputer and Nord Security for a live webinar exploring browser-based attacks and the security blind spots they expose…
- Earlier related coverage (30d): [Webinar: How browser-based attacks bypass traditional security defenses](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-85b9e5dcfc85) (14d earlier, 2026-12-16, related: Nord, Webinar)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 27. [SDR Career Path: How Huntress SDRs Get Promoted](https://www.huntress.com/blog/sdr-career-growth-launchpad)

- Source: Huntress | Published: 2026-12-30T13:00:00.000Z | Severity: Monitor | Anchor: [#reporting-e50d4dea1ef3](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-e50d4dea1ef3)
- Summary: 14 Huntress SDRs moved into new roles in 2026, from sales to ops to engineering. See how six alumni got there and what the team does to make it happen.
- Earlier related coverage (30d): [Hostile Harbor Phishing Kit: Scripted Account Takeover | Huntress](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-e5dc5938f3f6) (16d earlier, 2026-12-14, related: Huntress)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 28. [26-year-old Linux glibc flaw gives hackers root on most distros](https://www.bleepingcomputer.com/news/linux/26-year-old-linux-glibc-flaw-gives-hackers-root-on-most-distros/)

- Source: Bleeping Computer | Published: 2026-12-30T12:51:52.000Z | Severity: Elevated | Anchor: [#reporting-3adb4cae8fc3](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-3adb4cae8fc3) | Categories: Vulnerability
- Summary: A 26-year-old local privilege escalation flaw in the GNU C Library (glibc) allows unprivileged local attackers to gain root on default installations of major Linux distributions…
- Earlier related coverage (30d): [26-Year-Old glibc Flaw Could Let Local Attackers Escalate Privileges on Ubuntu and Debian](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-180c455b0154) (21d earlier, 2026-12-09, related: 26-Year-Old, GNU)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 29. [CISA Adds Eight Known Exploited Vulnerabilities to Catalog](https://www.cisa.gov/news-events/alerts/2026/12/30/cisa-adds-eight-known-exploited-vulnerabilities-catalog)

- Source: CISA Cybersecurity Advisories | Published: 2026-12-30T12:00:00.000Z | Severity: Critical | Anchor: [#reporting-7a6fc9134672](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-7a6fc9134672) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-13403, CVE-2026-94182, CVE-2026-107101, CVE-2026-107105, CVE-2026-149566, CVE-2026-160616, CVE-2026-160618, CVE-2026-160619
- Summary: CISA has added eight new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog, based on evidence of active exploitation. CVE-2026-13403 Trellix HX Console Server-Side Request Forgery Vulnerability CVE-2026-94182 PaperCut NG/MF Weak Authentication Vulnerability CVE-2026-107101 Trellix HX Console Authentication Bypass by Spoofing Vulnerability CVE-2026-107105 Trellix HX Console Authentication Bypass Using an Alternate Path or Channel Vulnerability CVE-2026-149566 Broadcom VMware vCenter OS Command Injection Vulnerability CVE-2026-160616 PaperCut NG/MF Insufficient Granularity of Access Control Vulnerability CVE-2026-160618 PaperCut MF External Control of File Name or Path Vulnerability CVE-2026-160619 PaperCut MF Deserialization of Untrusted Data Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) listed in CISA’s KEV Catalog on publicly exposed assets that grant total control of the asset post-exploitation, while deferring action for lower-risk vulnerabilities. BOD 26-04 further establishes basic expectations for when agencies must check whether threat actors compromised the system before the patch was applied. While BOD 26-04 applies only to FCEB agencies, CISA encourages all organizations to adopt risk-based vulnerability management and prioritize remediation of KEV Catalog vulnerabilities. CISA will continue to add vulnerabilities to the catalog that meet the specified criteria. Aware of an exploited vulnerability not currently listed in the KEV Catalog? Submit it for potential addition through CISA’s KEV Nomination Form. Potential KEV additions must have a CVE ID, evidence of exploitation, and clear mitigation guidance.
- Earlier related coverage (30d): [Attackers Exploit 3 Critical Trellix HX Flaws, Including a CVSS 10.0 Command Execution Flaw](https://sentrydigest.ricomanifesto.com/archive/2026-12-24/#reporting-ce0a01345b9e) (6d earlier, 2026-12-24, same CVE: CVE-2026-107101); [CISA Flags Critical VMware vCenter and ONLYOFFICE Flaws Exploited in Real-World Attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-60487b18e119) (14d earlier, 2026-12-16, related: VMware, vCenter); [CISA warns of critical VMware vCenter Server flaw exploited in attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-3e6b682001d0) (14d earlier, 2026-12-16, related: VMware, vCenter)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-13403)](https://sentryinsight.ricomanifesto.com/reports/2026-12-31T122414Z.html#cve-2026-13403), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 30. [New macOS RPG Stealer Poses as Chrome Update to Steal Passwords and Hijack Browser Sessions](https://thehackernews.com/2026/12/new-macos-rpg-stealer-poses-as-chrome.html)

- Source: The Hacker News | Published: 2026-12-30T11:42:48.000Z | Severity: Elevated | Anchor: [#reporting-ffd98c4b9480](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-ffd98c4b9480) | Categories: AI Security, Identity, Malware
- Summary: Cybersecurity researchers have disclosed a new macOS information stealer named RPG Stealer that masquerades as a Google Chrome updater and can harvest a wide range of data from compromised Macs. According to Jamf Threat Labs, the malware can steal browser passwords, cryptocurrency wallet data, and credentials for artificial intelligence (AI) coding tools, including Claude Code, Codex, and…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 31. [Ansible Galaxy Breach Exposed Admin Credentials and GitHub Tokens](https://socradar.io/blog/ansible-galaxy-breach-collections-github-tokens/)

- Source: SOCRadar | Published: 2026-12-30T11:22:13.000Z | Severity: Critical | Anchor: [#reporting-f22b9c861a61](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-f22b9c861a61) | Categories: Data Breach, Identity
- Summary: Ansible Galaxy, the public registry where the Ansible community shares roles and collections, has been offline since December 26, 2026. An attacker had run code on its production servers on December 7, which leaves almost three weeks of downloads for users to review. Researchers at Lava, who uncovered the Ansible Galaxy breach, report that the…
- Earlier related coverage (30d): [Red Hat takes Ansible Galaxy offline following security breach](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-384c237ec414) (1d earlier, 2026-12-29, related: Ansible, Galaxy, Lava); [Hackers Breached Ansible Galaxy and Planted Code Targeting Users’ GitHub OAuth Tokens](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-4421ce592d73) (1d earlier, 2026-12-29, related: Ansible, Galaxy)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 32. [CVE-2026-152654: SonicWall SMA 1000 Flaw Exploited for Auth Bypass](https://socradar.io/blog/sonicwall-sma-1000-cve-2026-152654-exploited/)

- Source: SOCRadar | Published: 2026-12-30T11:00:38.000Z | Severity: Elevated | Anchor: [#reporting-e68fc42ec220](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-e68fc42ec220) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-152654
- Summary: Attackers are exploiting a critical authentication bypass in SonicWall SMA 1000 remote access appliances. On December 28, 2026, CISA added the flaw, tracked as CVE-2026-152654, to its list of vulnerabilities known to be exploited. That listing raises the stakes. When SonicWall released the fix on December 17, it had only suspected attempts to report. On…
- Earlier related coverage (30d): [CISA Adds Three Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-253932536ab0) (2d earlier, 2026-12-28, same CVE: CVE-2026-152654); [SonicWall SMA 1000 flaw: Suspected exploitation](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-00ca36226648) (12d earlier, 2026-12-18, same CVE: CVE-2026-152654); [SonicWall Warns of Suspected Exploitation Attempts Targeting Critical SMA 1000 Vulnerability](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-725df4eb37f7) (12d earlier, 2026-12-18, same CVE: CVE-2026-152654)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-152654)](https://sentryinsight.ricomanifesto.com/reports/2026-12-31T122414Z.html#cve-2026-152654), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 33. [HexStrike AI: From Pentest Tool to Attacker Toolkit](https://socradar.io/blog/hexstrike-ai-attacker-toolkit/)

- Source: SOCRadar | Published: 2026-12-30T10:32:44.000Z | Severity: Monitor | Anchor: [#reporting-bc2c0b78f3c5](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-bc2c0b78f3c5) | Categories: AI Security
- Summary: HexStrike AI is an open-source Model Context Protocol (MCP) server that lets AI assistants run about 150 security tools, such as Nmap, Nuclei, and sqlmap, from plain-language instructions. Developer Muhammad Osama published it in July 2025 for penetration testers, bug bounty hunters, and Capture the Flag (CTF) players. Attackers have picked it up too. On…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 34. [Coinbase says Christmas Day hack didn't affect customer funds](https://www.bleepingcomputer.com/news/security/coinbase-says-december-crypto-theft-didnt-affect-customers/)

- Source: Bleeping Computer | Published: 2026-12-30T09:16:32.000Z | Severity: Monitor | Anchor: [#reporting-e302be09ecac](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-e302be09ecac)
- Summary: Coinbase, one of the world's largest cryptocurrency exchanges, says that attackers behind a crypto theft incident on Christmas Day didn't steal any customer funds…
- Earlier related coverage (30d): [Coinbase confirms Christmas Day exploit after $80 million in crypto withdrawals](https://sentrydigest.ricomanifesto.com/archive/2026-12-26/#reporting-a5074d175fa4) (4d earlier, 2026-12-26, related: Christmas, Coinbase); [Hackers Exploit Coinbase Deposit Processing Bug to Steal Corporate Funds](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-29356c40f4d4) (5d earlier, 2026-12-25, related: Coinbase); [Coinbase discloses vendor data breach exposing KYC verification info](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-caa805b824a9) (9d earlier, 2026-12-22, related: Coinbase)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 35. [New BunkerBuster Linux kernel flaw lets attackers bypass firewalls](https://www.bleepingcomputer.com/news/security/new-bunkerbuster-linux-kernel-flaw-lets-attackers-bypass-firewalls/)

- Source: Bleeping Computer | Published: 2026-12-30T08:14:11.000Z | Severity: Elevated | Anchor: [#reporting-587a6d821979](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-587a6d821979) | Categories: Vulnerability
- Summary: A 12-year-old Linux kernel security flaw (dubbed BunkerBuster) can let remote attackers bypass host-based IPv6 firewall rules and reach internal or restricted network services like SSH, even when the firewall explicitly blocks external access…
- Earlier related coverage (30d): [New "BunkerBuster" Linux Kernel Flaw Lets Attackers Reach Services Blocked by IPv6 Firewall Rules](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-de7af41a0586) (1d earlier, 2026-12-29, related: BunkerBuster, IPv6)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 36. [Thousands of iPhones Infected With Malware That Reads C2 Addresses Hidden in Brand Logos](https://thehackernews.com/2026/12/thousands-of-iphones-infected-with.html)

- Source: The Hacker News | Published: 2026-12-30T07:57:59.000Z | Severity: Elevated | Anchor: [#reporting-66b76588d560](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-66b76588d560) | Categories: Identity, Malware
- Summary: An active campaign has been observed using stolen images of well-known logos to conceal the command-and-control (C2) servers of a data stealer that has infected thousands of iPhones across more than 90 countries and territories in late December 2026. The stealer, dubbed P7, is equipped to steal passwords, cryptocurrency wallet data, and WeChat messages, and transmit them to those servers…
- Earlier related coverage (30d): [WhatsApp blocks logins on iPhones running older iOS versions](https://sentrydigest.ricomanifesto.com/archive/2026-12-02/#reporting-7818bac7e14a) (28d earlier, 2026-12-02, related: iPhones)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 37. [CISA Flags 4 Actively Exploited Flaws in GLPI, CAREL and Nu.Validator Behind W3C Breach](https://thehackernews.com/2026/12/cisa-flags-4-actively-exploited-flaws.html)

- Source: The Hacker News | Published: 2026-12-30T05:18:45.000Z | Severity: Critical | Anchor: [#reporting-08226f8f9e10](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-08226f8f9e10) | Categories: Data Breach, Exploitation, Vulnerability | CVEs: CVE-2020-15175
- Summary: The U.S. Cybersecurity and Infrastructure Security Agency (CISA) on Tuesday placed four vulnerabilities affecting Teclib GLPI, pluginsGLPI, CAREL boss supervisors, and Nu.Validator to its Known Exploited Vulnerabilities (KEV) catalog, citing evidence of active exploitation. Details of the flaws are below - CVE-2020-15175 (CVSS score: 7.4) - A files or directories accessible to external…
- Earlier related coverage (30d): [CISA Adds Four Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-9a277e787e17) (1d earlier, 2026-12-29, same CVE: CVE-2020-15175); [⚡ Recap: iPhone 0-Day, Halo2Shell, Uncensored AI Models, W3C Breach, Coinbase Hack and More](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-38d99e058ae2) (2d earlier, 2026-12-28, related: W3C); [W3C resets all account passwords after hackers breach its systems](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-fd56b5cbea44) (7d earlier, 2026-12-23, related: W3C)
- Handoffs: [SentryInsight (CVE analysis: CVE-2020-15175)](https://sentryinsight.ricomanifesto.com/reports/2026-12-31T122414Z.html#cve-2020-15175), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 38. [Apache Software Foundation Breached via Public Syncope Demo, Exposing Backups and Credentials](https://thehackernews.com/2026/12/apache-software-foundation-breached-via.html)

- Source: The Hacker News | Published: 2026-12-30T02:38:42.000Z | Severity: Elevated | Anchor: [#reporting-fcefd9a3dd7a](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-fcefd9a3dd7a) | Categories: Identity
- Summary: An intruder gained access to some of the Apache Software Foundation's internal systems, backups, and the credentials stored there, the foundation said in a security notice posted last week. The way in was a public demo of Apache Syncope, the foundation's own identity management software, and the intrusion was identified on December 8. The demo gave visitors administrator credentials for…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 39. [Why One-Size-Fits-All AI Governance Fails in APAC](https://www.darkreading.com/cybersecurity-operations/one-size-ai-governance-fails-apac)

- Source: Dark Reading | Published: 2026-12-30T02:00:00.000Z | Severity: Monitor | Anchor: [#reporting-f082ecd6a78e](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-f082ecd6a78e) | Categories: AI Security
- Summary: Global AI strategies often fall short in the Asia-Pacific region. In this video Q&A, IQSIGHT's Sudhir Tiku explains why localized governance, edge AI, and data sovereignty matter, and how to find a better approach.
- Handoffs: [GRCInsight (general report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 40. [Apache Axis flaw exploited in Citrix Endpoint Management](https://fieldeffect.com/blog/citrix-cloud-breach-exposes-customer-credentials)

- Source: Field Effect | Published: 2026-12-29T23:38:19.000Z | Severity: Critical | Anchor: [#reporting-ad52328d8122](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-ad52328d8122) | Categories: Data Breach, Exploitation, Identity, Vulnerability | CVEs: CVE-2026-90436
- Summary: At a glance: CVE-2026-90436, a vulnerability in Apache Axis, has been exploited in both the cloud-hosted Citrix Endpoint Management (CEM) service and self-hosted XenMobile Server deployments. On December 24, 2026, a threat actor breached the CEM cloud service and stole customer data, including credentials, access tokens, certificates, and keys. Citrix has secured the service. All CEM cloud customers are advised to rotate credentials configured through the service, including those who have not received a breach notification. XenMobile Server versions earlier than 10.15 Rolling Patch 15 and 10.16 Rolling Patch 10 are vulnerable. Citrix has released security updates and confirmed exploitation against unpatched installations.
- Earlier related coverage (30d): [Suspected AI-driven exploitation of critical Citrix NetScaler vulnerability](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-45baf99cc495) (14d earlier, 2026-12-16, related: Citrix); [Suspected AI Agent Exploits Critical Citrix NetScaler Flaw, Steals Configs in Six-Hour Attack](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-0523098e8283) (14d earlier, 2026-12-15, related: Citrix); [Citrix Patches Six Critical NetScaler Flaws That Could Allow RCE and Authentication Bypass](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-92816ec7acd8) (18d earlier, 2026-12-11, related: Citrix)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-90436)](https://sentryinsight.ricomanifesto.com/reports/2026-12-31T122414Z.html#cve-2026-90436), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 41. [Happy 17th Birthday to KrebsOnSecurity.com](https://krebsonsecurity.com/2026/12/happy-17th-birthday-to-krebsonsecurity-com/)

- Source: Krebs on Security | Published: 2026-12-29T23:17:21.000Z | Severity: Monitor | Anchor: [#reporting-f58461bea72b](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-f58461bea72b)
- Summary: KrebsOnSecurity celebrates its 17th anniversary today! Congratulations on making it through a rather tumultuous year that ceaselessly tested us on nearly everything we've learned about security. Despite featuring far fewer stories than ever before, somehow this blog attracted a record number of eyeballs in 2026. So thank you for your readership -- long-timers, newcomers and drive-by critics alike.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 42. [PaperCut patches seven flaws exploited in zero-day attacks](https://www.bleepingcomputer.com/news/security/papercut-patches-seven-flaws-exploited-in-zero-day-attacks/)

- Source: Bleeping Computer | Published: 2026-12-29T20:36:45.000Z | Severity: Critical | Anchor: [#reporting-4366badecf79](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-4366badecf79) | Categories: Exploitation, Vulnerability
- Summary: PaperCut has released emergency security updates for its NG and MF print management software, addressing seven flaws, some of them exploited in attacks against internet-exposed servers…
- Earlier related coverage (30d): [PaperCut Warns of Active Exploitation of Multiple Unpatched Flaws in Internet-Facing NG/MF Servers](https://sentrydigest.ricomanifesto.com/archive/2026-12-24/#reporting-d99f24c7d7d1) (5d earlier, 2026-12-24, related: PaperCut); [PaperCut NG, MF servers targeted in AI-assisted zero-day attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-24/#reporting-af18d1c017e4) (5d earlier, 2026-12-24, related: PaperCut); [PaperCut NG/MF Zero-Days Hit by AI-Generated Attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-197b9bbae26d) (4d earlier, 2026-12-25, related: PaperCut)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 43. [Hackers exploit critical RCE flaw in ByteDance AI agent](https://www.bleepingcomputer.com/news/security/hackers-exploit-critical-rce-flaw-in-bytedance-ai-agent/)

- Source: Bleeping Computer | Published: 2026-12-29T19:17:32.000Z | Severity: Critical | Anchor: [#reporting-eaf74871c5d0](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-eaf74871c5d0) | Categories: AI Security, Exploitation, Vulnerability | CVEs: CVE-2026-81735
- Summary: A critical vulnerability (CVE-2026-81735) in UI-TARS, ByteDance's open-source AI agent project, is being exploited in attacks to execute commands without authentication…
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-81735)](https://sentryinsight.ricomanifesto.com/reports/2026-12-31T122414Z.html#cve-2026-81735), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 44. [Wyoming declares state of emergency after flood of cyberattacks](https://www.bleepingcomputer.com/news/security/wyoming-declares-state-of-emergency-after-flood-of-cyberattacks/)

- Source: Bleeping Computer | Published: 2026-12-29T16:32:43.000Z | Severity: Monitor | Anchor: [#reporting-207195024306](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-207195024306)
- Summary: The State of Wyoming declared a state of emergency on Monday following multiple cyberattacks, the most recent of which affected government systems this month…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 45. [Google Confirms Hackers Stole Gemini 4 AI Model Code in Christmas Cyberattack](https://thehackernews.com/2026/12/google-confirms-hackers-stole-gemini-4.html)

- Source: The Hacker News | Published: 2026-12-29T16:11:48.000Z | Severity: Critical | Anchor: [#reporting-c31ad91e91a5](https://sentrydigest.ricomanifesto.com/archive/2026-12-31/#reporting-c31ad91e91a5) | Categories: AI Security, Data Breach, Exploitation, Vulnerability
- Summary: Google on Tuesday disclosed that an unknown attacker exploited a flaw involving an employee credential to breach a testing environment and steal copies of Gemini 4 Hydrogen and Carbon code. The cyber intrusion, which took place on December 24 and 25, 2026, targeted a standalone cloud testing environment hosting Gemini models. "The attacker exploited a vulnerability involving an employee…
- Earlier related coverage (30d): [Collaborating with Google DeepMind on Gemini Titanium, a frontier cybersecurity model](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-06e7a94b1632) (13d earlier, 2026-12-16, related: Gemini); [Google Bans Use of Gemini to Crack Encryption Following OpenAI and Anthropic](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-49fdd605ecb5) (1d earlier, 2026-12-28, related: Gemini); [How we got Gemini back to the frontier](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-3dfee51dbd73) (7d earlier, 2026-12-23, related: Gemini)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)
