# SentryDigest

Clean Markdown twin of the current SentryDigest cybersecurity briefing.

- Canonical URL: https://sentrydigest.ricomanifesto.com/
- Issue Date: 2026-12-15
- Issue URL: https://sentrydigest.ricomanifesto.com/archive/2026-12-15/
- Last Updated: 2026-12-15T12:15:24.415Z
- Items: 45
- Machine Snapshot: https://sentrydigest.ricomanifesto.com/digest-bundle.json
- Prior Coverage (30d): https://sentrydigest.ricomanifesto.com/connections-30d.json
- Exploitation Signals (14d): https://sentrydigest.ricomanifesto.com/cve-signals.json
- CVE Discovery Leads: https://sentrydigest.ricomanifesto.com/cve-discovery-leads.json
- RSS Feed: https://sentrydigest.ricomanifesto.com/feed.xml
- LLM Context Index: https://sentrydigest.ricomanifesto.com/llms.txt

## Source Health Summary

- Configured sources: 20
- Enabled sources: 20
- Contributing sources: 12

- Krebs on Security: quiet (quiet for 3d, last contributed 2026-12-11T13:07:34.000Z)
- The Hacker News: active (14 items)
- Bleeping Computer: active (15 items)
- Dark Reading: active (3 items)
- CISA Cybersecurity Advisories: active (1 items)
- Google Project Zero: quiet (quiet for 5d, last contributed 2026-12-10T08:00:00.000Z)
- Microsoft Security: active (1 items)
- Cloudflare Security: active (1 items)
- Trail of Bits: quiet (quiet for 5d, last contributed 2026-12-10T12:00:00.000Z)
- SANS Internet Storm Center: active (1 items)
- SentinelOne Labs: quiet (quiet for 12d, last contributed 2026-12-02T14:00:03.000Z)
- Huntress: active (3 items)
- watchTowr Labs: stale (quiet for 39d, last contributed 2026-11-05T21:19:58.000Z)
- VulnCheck: quiet (quiet for 5d, last contributed 2026-12-10T00:00:00.000Z)
- SOCRadar: active (3 items)
- Rapid7: active (1 items)
- GreyNoise: quiet (quiet for 6d, last contributed 2026-12-09T00:00:00.000Z)
- Unit 42: active (1 items)
- Wiz Research: active (1 items)
- Field Effect: quiet (quiet for 3d, last contributed 2026-12-11T19:04:53.000Z)

## Cross-Report Context

- SentryInsight: mode `current`, report date `2026-12-15`, generated `2026-12-15T09:24:14Z`, checked `2026-12-15T12:15:09.268Z` ([https://sentryinsight.ricomanifesto.com/](https://sentryinsight.ricomanifesto.com/))
- GRCInsight: mode `current`, report date `2026-12-15`, generated `2026-12-15T09:31:09.043024Z`, checked `2026-12-15T12:15:09.786Z` ([https://grcinsight.ricomanifesto.com/](https://grcinsight.ricomanifesto.com/))
- SentrySearch: search and verification workspace ([https://sentrysearch.ricomanifesto.com/](https://sentrysearch.ricomanifesto.com/))
- Security & GRC Notes: email briefings combining active exploitation, governance shifts, and security radar ([https://newsletter.ricomanifesto.com/](https://newsletter.ricomanifesto.com/))

## Active Exploitation Signals

Signals fuse deterministic public catalogs (CISA KEV, ENISA EUVD, FIRST EPSS) with multi-source reporting velocity across the 14-day digest window. Tiers prioritize defender review and do not assert unverified compromise.

- **CVE-2026-142748** (Going Wild (Mass Exploitation)): 13 publishers (7d) | 2 in 24h | MDR: CISA Cybersecurity Advisories, GreyNoise, Huntress, Microsoft Security, Rapid7, SANS Internet Storm Center, SOCRadar, Unit 42 | CISA KEV (Ransomware Known) | ENISA EUVD Exploited | EPSS 100.0% | CVSS 9.8 Pre-Auth | Active exploitation reported | Emergency mitigation | PoC / Weaponization | Supporting items: [The Hacker News: Self-Spreading Worm Exploits Critical ASP.NET RCE Flaw to Infect Microsoft IIS Servers](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-69cb2faea04d); [Bleeping Computer: Hackers automate NemesIIS exploitation with self-spreading malware](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-83d46b96bd27); [The Hacker News: Etherscan Says Attackers Exploited ASP.NET and IIS Flaws to Breach Some Servers](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-891a414a1001); [SOCRadar: Global NemesIIS Pandemic Infects 532 Servers in 56 Countries](https://sentrydigest.ricomanifesto.com/archive/2026-12-12/#reporting-3161731cc3cb); [SOCRadar: Global NemesIIS (CVE-2026-142748) Campaign: AI-Aided Operator Hits 532 IIS Servers in 56 Countries](https://sentrydigest.ricomanifesto.com/archive/2026-12-12/#reporting-363bc954fdaf)
- **CVE-2026-140097** (Going Wild (Mass Exploitation)): 2 publishers (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 91.6% | CVSS 9.1 Pre-Auth | Active exploitation reported | PoC / Weaponization | Supporting items: [The Hacker News: Attackers Exploit Critical Vite Bug to Plant Backdoor Targeting Claude Code and Codex](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-7bb9572f2d6a); [The Hacker News: Hackers Exploit Critical Vite Flaw to Deploy Havoc via Shellcode Hidden in Battery Chemistry Data](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-05135b739b79); [CISA Cybersecurity Advisories: CISA Adds One Known Exploited Vulnerability to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-747319368ff0)

## Briefing Items

### 1. [Operation Dystopia: Akira Takedown Hits 300+ Servers and Domains](https://socradar.io/blog/operation-dystopia-akira-ransomware-takedown/)

- Source: SOCRadar | Published: 2026-12-15T11:39:29.000Z | Severity: Critical | Anchor: [#reporting-7b8950d33586](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-7b8950d33586) | Categories: Ransomware
- Summary: Law enforcement from a dozen countries has hit Akira, one of the most active ransomware operations of the past three years. In Operation Dystopia on December 9, 2026, police took down or disrupted more than 300 servers and domains, seized over EUR 3 million in cryptocurrency and cash, and arrested a suspect in Romania accused…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 2. [Woolworths reports $180 million sales loss after cyberattacks](https://www.bleepingcomputer.com/news/security/woolworths-reports-180-million-sales-loss-after-cyberattacks/)

- Source: Bleeping Computer | Published: 2026-12-15T11:14:19.000Z | Severity: Monitor | Anchor: [#reporting-c157087e4efd](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-c157087e4efd)
- Summary: Australian retail giant Woolworths reported $180 million in sales losses after a cyberattack forced it to shut down online shopping last week…
- Earlier related coverage (30d): [Woolworths shuts down website, online shopping after new breach](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-e8500bfc9d11) (7d earlier, 2026-12-08, related: Woolworths); [Woolworths discloses data breach affecting up to 14 million Australians](https://sentrydigest.ricomanifesto.com/archive/2026-12-04/#reporting-0b41cbeabbbb) (11d earlier, 2026-12-04, related: Woolworths)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 3. [Citizen Developer Security: Why Every Developer Needs Guardrails as the Credential Layer Expands](https://thehackernews.com/2026/12/citizen-developer-security-why-every.html)

- Source: The Hacker News | Published: 2026-12-15T11:00:00.000Z | Severity: Elevated | Anchor: [#reporting-dd800cac0cab](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-dd800cac0cab) | Categories: AI Security, Identity
- Summary: TL;DR: The cheapest credential incident never happens: Rotation is slow and risky because nobody is sure what breaks. Catching a credential as it is typed or pasted takes seconds and spares everyone the cleanup. Your riskiest new developers sit in finance and marketing: AI assistants let anyone build an app in minutes, and agents copy-paste keys into code, logs, and transcripts, far from…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 4. [Microsoft warns of freezes, performance issues on PCs without TPM](https://www.bleepingcomputer.com/news/microsoft/microsoft-warns-of-performance-issues-after-november-windows-updates/)

- Source: Bleeping Computer | Published: 2026-12-15T09:54:27.000Z | Severity: Monitor | Anchor: [#reporting-277fcc96c349](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-277fcc96c349)
- Summary: Microsoft warned customers on Monday that systems without a Trusted Platform Module (TPM) 2.0 may experience performance issues and freezes after installing the November 2026 security updates…
- Earlier related coverage (30d): [New Attack Bypasses TPM Lockout to Crack Windows Hello and BitLocker PINs in Days, Not Years](https://sentrydigest.ricomanifesto.com/archive/2026-11-18/#reporting-90f84e48047f) (27d earlier, 2026-11-18, related: TPM)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 5. [Self-Spreading Worm Exploits Critical ASP.NET RCE Flaw to Infect Microsoft IIS Servers](https://thehackernews.com/2026/12/self-spreading-worm-exploits-critical.html)

- Source: The Hacker News | Published: 2026-12-15T09:27:30.000Z | Severity: Critical | Anchor: [#reporting-69cb2faea04d](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-69cb2faea04d) | Categories: Data Breach, Vulnerability | CVEs: CVE-2026-142748
- Summary: Cybersecurity researchers have disclosed details of a self-spreading worm that exploits the newly patched critical Microsoft ASP.NET flaw to breach vulnerable servers. The worm, according to ESET, exploits CVE-2026-142748 (CVSS score: 9.8), also known as NemesIIS, which allows unauthenticated remote code execution. "Named NemesIIS Autohunt by its authors, the worm is designed to discover…
- Earlier related coverage (30d): [Global NemesIIS Pandemic Infects 532 Servers in 56 Countries](https://sentrydigest.ricomanifesto.com/archive/2026-12-12/#reporting-3161731cc3cb) (3d earlier, 2026-12-12, same CVE: CVE-2026-142748); [Global NemesIIS (CVE-2026-142748) Campaign: AI-Aided Operator Hits 532 IIS Servers in 56 Countries](https://sentrydigest.ricomanifesto.com/archive/2026-12-12/#reporting-363bc954fdaf) (3d earlier, 2026-12-12, same CVE: CVE-2026-142748); [Critical ASP.NET and IIS vulnerabilities: Exploitation, mitigation, and Microsoft guidance](https://sentrydigest.ricomanifesto.com/archive/2026-12-12/#reporting-2db0cc67e949) (4d earlier, 2026-12-12, same CVE: CVE-2026-142748)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-142748)](https://sentryinsight.ricomanifesto.com/#cve-2026-142748), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 6. [Hackers automate NemesIIS exploitation with self-spreading malware](https://www.bleepingcomputer.com/news/security/hackers-automate-nemesiis-exploitation-with-self-spreading-malware/)

- Source: Bleeping Computer | Published: 2026-12-15T08:55:30.000Z | Severity: Elevated | Anchor: [#reporting-83d46b96bd27](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-83d46b96bd27) | Categories: Exploitation, Malware, Vulnerability | CVEs: CVE-2026-142748
- Summary: New attacks are using self-spreading malware to scan for and exploit Microsoft IIS and ASP.NET systems vulnerable to the critical NemesIIS vulnerability tracked as CVE-2026-142748…
- Earlier related coverage (30d): [Global NemesIIS Pandemic Infects 532 Servers in 56 Countries](https://sentrydigest.ricomanifesto.com/archive/2026-12-12/#reporting-3161731cc3cb) (3d earlier, 2026-12-12, same CVE: CVE-2026-142748); [Global NemesIIS (CVE-2026-142748) Campaign: AI-Aided Operator Hits 532 IIS Servers in 56 Countries](https://sentrydigest.ricomanifesto.com/archive/2026-12-12/#reporting-363bc954fdaf) (3d earlier, 2026-12-12, same CVE: CVE-2026-142748); [Critical ASP.NET and IIS vulnerabilities: Exploitation, mitigation, and Microsoft guidance](https://sentrydigest.ricomanifesto.com/archive/2026-12-12/#reporting-2db0cc67e949) (4d earlier, 2026-12-12, same CVE: CVE-2026-142748)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-142748)](https://sentryinsight.ricomanifesto.com/#cve-2026-142748), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 7. [Microsoft pushes emergency hotpatch for Windows startup issues](https://www.bleepingcomputer.com/news/microsoft/microsoft-releases-out-of-band-hotpatch-to-fix-windows-startup-issues/)

- Source: Bleeping Computer | Published: 2026-12-15T08:47:51.000Z | Severity: Monitor | Anchor: [#reporting-f2f5b571ce12](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-f2f5b571ce12)
- Summary: Microsoft is rolling out emergency hotpatch updates to address Windows startup failures on devices with KB5135659, KB5143587, or KB5143900 December 2026 hotpatch updates installed…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 8. [19 Malicious Firefox Extensions Target Corporate Banking Passwords, Cookies, and One-Time Codes](https://thehackernews.com/2026/12/19-malicious-firefox-extensions-target.html)

- Source: The Hacker News | Published: 2026-12-15T08:46:42.000Z | Severity: Elevated | Anchor: [#reporting-00f658beba86](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-00f658beba86) | Categories: Identity
- Summary: Cybersecurity researchers have discovered a set of 19 malicious add-ons for Mozilla Firefox that's designed to steal banking credentials from Banco do Brasil corporate customers. The add-ons, available on the official add-ons site, pose as diagnostic tools to trick users into installing them, according to Socket. Once installed, the extensions are capable of harvesting internet banking…
- Earlier related coverage (30d): [NemesIIS (CVE-2026-142748): Critical Unauthenticated Remote Code Execution In Microsoft .NET Framework](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-5ce71165dfb0) (6d earlier, 2026-12-09, related: Firefox, Mozilla)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 9. [Barnes & Noble discloses data breach exposing customer info](https://www.bleepingcomputer.com/news/security/barnes-and-noble-discloses-data-breach-exposing-customer-info/)

- Source: Bleeping Computer | Published: 2026-12-15T07:29:12.000Z | Severity: Critical | Anchor: [#reporting-c21cd2555f32](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-c21cd2555f32) | Categories: Data Breach
- Summary: US retail bookstore chain giant Barnes & Noble has warned customers that their data was exposed after hackers breached one of its service providers…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 10. [ISC Stormcast For Tuesday, December 15th, 2026 https://isc.sans.edu/podcastdetail/10218, (Tue, Dec 15th)](https://isc.sans.edu/diary/rss/33624)

- Source: SANS Internet Storm Center | Published: 2026-12-15T02:00:03.000Z | Severity: Monitor | Anchor: [#reporting-936640430b1c](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-936640430b1c)
- Summary: (c) SANS Internet Storm Center. https://isc.sans.edu Creative Commons Attribution-Noncommercial 3.0 United States License.
- Earlier related coverage (30d): [ISC Stormcast For Monday, December 14th, 2026 https://isc.sans.edu/podcastdetail/10216, (Mon, Dec 14th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-3f8f908243f5) (1d earlier, 2026-12-14, related: Attribution-Noncommercial, Storm, isc.sans.edu); [ISC Stormcast For Friday, December 11th, 2026 https://isc.sans.edu/podcastdetail/10214, (Fri, Dec 11th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-9f343d9731d0) (4d earlier, 2026-12-11, related: Attribution-Noncommercial, Storm, isc.sans.edu); [ISC Stormcast For Thursday, December 10th, 2026 https://isc.sans.edu/podcastdetail/10212, (Thu, Dec 10th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-c55f4b46f57a) (5d earlier, 2026-12-10, related: Attribution-Noncommercial, Storm, isc.sans.edu)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 11. [Booba Project: A New Extortion Group Targeting Healthcare](https://unit42.paloaltonetworks.com/booba-project-extortion/)

- Source: Unit 42 | Published: 2026-12-14T23:00:26.000Z | Severity: Critical | Anchor: [#reporting-329284ea7df0](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-329284ea7df0) | Categories: Ransomware
- Summary: Unit 42 analyzes a rising extortion threat hitting medical groups. Discover why reactive recovery fails and how to protect patient data. The post Booba Project: A New Extortion Group Targeting Healthcare appeared first on Unit 42.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 12. [US Government Agencies Hit by AI-Driven NemesIIS Attacks](https://www.darkreading.com/cyberattacks-data-breaches/us-government-agencies-hit-nemesiis-attacks)

- Source: Dark Reading | Published: 2026-12-14T22:32:08.000Z | Severity: Elevated | Anchor: [#reporting-bee3b8a25342](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-bee3b8a25342) | Categories: AI Security, Vulnerability
- Summary: The campaign, powered by the Artex penetration-testing framework, is one of several that have targeted the critical Microsoft vulnerability in recent days.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 13. [Hackers poison Popup Maker plugin feed to backdoor WordPress websites](https://www.bleepingcomputer.com/news/security/hackers-poison-popup-maker-plugin-feed-to-backdoor-wordpress-websites/)

- Source: Bleeping Computer | Published: 2026-12-14T21:56:54.000Z | Severity: Elevated | Anchor: [#reporting-b9b5ae5da7ae](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-b9b5ae5da7ae) | Categories: Malware
- Summary: Hackers abused the official notification feed for the Popup Maker WordPress plugin in a supply-chain attack to distribute malicious JavaScript…
- Earlier related coverage (30d): [Hackers Poison WordPress Plugin Notification Feeds to Plant Hidden Admin Accounts](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-73e283f9ebc9) (5d earlier, 2026-12-09, related: JavaScript, WordPress); [ExtendThemes supply chain attack creates rogue WordPress admins](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-67eacec2ed8a) (6d earlier, 2026-12-09, related: JavaScript, WordPress); [WordPress Blocks Six Backdoored WP Connect Plugins Before Malicious Releases Go Live](https://sentrydigest.ricomanifesto.com/archive/2026-11-25/#reporting-da78c9293f40) (19d earlier, 2026-11-25, related: WordPress)
- Handoffs: [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 14. [Official Windows Mailbird installer compromised to push malware](https://www.bleepingcomputer.com/news/security/official-windows-mailbird-installer-compromised-to-push-malware/)

- Source: Bleeping Computer | Published: 2026-12-14T20:59:49.000Z | Severity: Elevated | Anchor: [#reporting-898c6464c1b0](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-898c6464c1b0) | Categories: Malware
- Summary: An official installer and update packages for the Mailbird email client were modified in a supply-chain attack to deliver malware that provided attackers with access to Windows systems…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 15. [StormBamboo Uses Nepali Disaster to Phish Tibetans](https://www.darkreading.com/cyberattacks-data-breaches/stormbamboo-nepali-disaster-phish-tibetans)

- Source: Dark Reading | Published: 2026-12-14T20:49:59.000Z | Severity: Elevated | Anchor: [#reporting-2cb032b712ad](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-2cb032b712ad) | Categories: Exploitation, Identity, Malware
- Summary: The China-linked group exploited the deadly Nepal-Tibet floods in spear-phishing emails, deploying a malware chain that delivers the Sliver C2 implant to Tibetan targets.
- Earlier related coverage (30d): [China-Linked Hackers Use Nepal-Tibet Flood Lures in Sliver Phishing Campaign Targeting Over 200](https://sentrydigest.ricomanifesto.com/archive/2026-12-13/#reporting-69e168621df9) (1d earlier, 2026-12-13, related: Nepal-Tibet, Sliver, StormBamboo, Tibetan)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 16. [Critical Python fastcore flaw unpatched 5 months after disclosure](https://www.bleepingcomputer.com/news/security/critical-python-fastcore-flaw-unpatched-5-months-after-disclosure/)

- Source: Bleeping Computer | Published: 2026-12-14T19:32:22.000Z | Severity: Critical | Anchor: [#reporting-bf850b946892](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-bf850b946892) | Categories: Exploitation, Vulnerability
- Summary: A critical vulnerability in the widely used Python library fastcore remains unpatched months after it was responsibly disclosed to the maintainer and proof-of-concept exploit code became available…
- Earlier related coverage (30d): [Unpatched critical orjson Python library flaws allow code execution](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-4e4babceed0b) (3d earlier, 2026-12-11, related: Python); [Python Library With 238 Million Monthly Downloads Has Unpatched Code Execution Flaws](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-7947fd21641a) (4d earlier, 2026-12-10, related: Python)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 17. [Agentic offensive framework used in software supply chain attack affecting hundreds](https://www.microsoft.com/en-us/security/blog/2026/12/14/agentic-offensive-framework-used-software-supply-chain-attack-affecting-hundreds/)

- Source: Microsoft Security | Published: 2026-12-14T18:45:07.000Z | Severity: Elevated | Anchor: [#reporting-dbe3e58ab684](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-dbe3e58ab684) | Categories: AI Security, Identity, Supply Chain
- Summary: Signs of AI-agent operation surface in Stealer, a credential stealer delivered through a trusted diagnostic software updater. Learn how agentic naming patterns appear across the attack chain and how to detect, contain, and recover with Microsoft Defender. The post Agentic offensive framework used in software supply chain attack affecting hundreds appeared first on Microsoft Security Blog.
- Earlier related coverage (30d): [How Agentic AI Is Changing the Healthcare Cyberthreat Landscape](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-bf5e23c06e1b) (5d earlier, 2026-12-09, related: Agentic); [One Does Not Simply Panic About Agentic AI, (Mon, Dec 7th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-5f020e52b9db) (7d earlier, 2026-12-08, related: Agentic)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 18. [ZeroDay.Cloud 2026 Results: $810,000 Awarded Across 12 Confirmed Zero-Days](https://www.wiz.io/blog/zeroday-cloud-2026-hacking-competition-results)

- Source: Wiz Research | Published: 2026-12-14T18:17:37.000Z | Severity: Elevated | Anchor: [#reporting-427cc94303f8](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-427cc94303f8) | Categories: AI Security, Cloud, Exploitation
- Summary: At the competition hosted by Wiz Research at Black Hat Europe, researchers from around the globe exploited open-source software that underpins cloud and AI infrastructure…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 19. [Building for the next era: Updates to Cloudflare’s Privacy Policy and Subscription Agreements](https://blog.cloudflare.com/terms-and-privacy-policy-update/)

- Source: Cloudflare Security | Published: 2026-12-14T17:16:25.000Z | Severity: Monitor | Anchor: [#reporting-44f76aa0187c](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-44f76aa0187c) | Categories: AI Security, Compliance
- Summary: AI-driven attacks now move in minutes. We’ve updated our agreements, including to clarify how we power real-time defenses while keeping our customer privacy commitments intact.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (general report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 20. [Microsoft 365 Flaw Let Attackers Spoof Over 100 Brands and Bypass Email Authentication](https://thehackernews.com/2026/12/microsoft-365-flaw-let-attackers-spoof.html)

- Source: The Hacker News | Published: 2026-12-14T17:01:55.000Z | Severity: Elevated | Anchor: [#reporting-89f4fff0c56d](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-89f4fff0c56d) | Categories: Vulnerability
- Summary: Attackers impersonated over 100 trusted brands, including GitHub, Cisco, Accenture, Hilton, American Airlines, and UBS, in a months-long malicious campaign that abused Microsoft 365 to bypass email authentication checks and land on users' inboxes. The campaign, which started in October 2026, has been codenamed SoftSeal by Guardio. The activity is estimated to have sent tens of millions of…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 21. [Mac Endpoint Security: How It Works & Its Limits](https://www.huntress.com/blog/endpoint-security-in-a-macos-world)

- Source: Huntress | Published: 2026-12-14T17:00:00.000Z | Severity: Monitor | Anchor: [#reporting-be30c138523f](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-be30c138523f)
- Summary: Learn about Mac Endpoint Security from Gatekeeper and XProtect to Apple’s Endpoint Security API, how it works, and what business Macs need beyond built-in defenses.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 22. [NIC Inventory Model: Vulnerability Data that Keeps Pace with Changing Networks](https://www.rapid7.com/blog/post/pt-nic-inventory-model-vulnerability-data-keeps-pace-with-changing-networks)

- Source: Rapid7 | Published: 2026-12-14T16:57:52.000Z | Severity: Elevated | Anchor: [#reporting-aff40d44b7df](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-aff40d44b7df) | Categories: AI Security, Compliance, Identity, Vulnerability
- Summary: Networks don’t stand still. Operating systems rename interfaces, laptops move between docking stations, and network adapters get replaced. Each change can leave a vulnerability finding attached to an interface that no longer exists: an orphaned vulnerability. With the 8.64 release, Rapid7 vulnerability management introduces the NIC Inventory Model. On every authenticated scan, it refreshes each asset’s inventory of network interfaces, recognizes when an interface is gone, and closes the findings left behind. Your vulnerability data stays in line with your environment, and asset history is maintained. What is an orphaned vulnerability? An orphaned vulnerability is an open finding that can no longer be re-checked, because the network interface it was recorded on has disappeared from the asset. Rapid7 vulnerability management solutions track each finding down to the network interface, port, and protocol where it was found. That precision helps you determine exactly where a vulnerability exists, even as the environment changes, which is especially useful in situations where a service is vulnerable on one interface but not on another. Interfaces change identity in everyday operations, for example when: The operating system renames an interface, such as eth0 becoming ens5. A Windows network adapter’s ID (GUID) changes. A laptop moves to a different docking station or USB network adapter. A network card is replaced or removed. After such a change, scan results are recorded against the interface that exists now, while the finding on the old interface has nothing left to be checked against. The NIC Inventory Model closes that gap. Why it matters to security leaders Every remediation SLA, risk score, and board report starts from the same place: the list of open findings. When that list carries findings from interfaces that no longer exist, teams spend investigating findings no scan can re-check, instead of reducing risk." The NIC Inventory Model keeps that list aligned with each asset’s current network interfaces, and introduces the following benefits: More accurate counts Vulnerability counts, risk scores and dashboards no longer carry findings from interfaces that are gone. SLA reporting that reflects current interfaces Findings on interfaces that no longer exist close instead of aging into SLA exceptions. History that stays intact There’s no need to delete and rescan assets because scan history and tags are preserved. A cleaner baseline for leadership reporting The metrics your program reports on start from findings that reflect today’s interfaces. What it means for your team Vulnerability management administrators can stop deleting and rescanning assets, or raising SLA exceptions, to clear findings left on interfaces that no longer exist. Security analysts can enjoy fewer stale findings in your queue, so attention goes to findings that reflect the current environment. Risk and compliance teams enjoy SLA reporting without exceptions raised for findings on interfaces that no longer exist. IT and infrastructure teams see that findings left behind by OS upgrades, hardware refreshes and docking-station swaps close on the next authenticated scan. How does the NIC Inventory Model work? The scan engine reports every interface. During an authenticated scan, it lists the network interfaces on the asset (virtual, loopback, bonded and disabled included) and reports whether the list is complete. The Security Console compares that list with the interfaces it has on record for the asset. Findings on interfaces that are no longer present are closed. Interfaces still reported with an IPv4 address keep their findings, except in the closed-port case below. It also resolves two related cases: Closed ports If a port is no longer open on the asset’s primary interface (the interface whose address was scanned), findings on that port are closed. Duplicate findings A finding recorded with no interface, typically from mixing unauthenticated and authenticated scans, is closed when the same vulnerability is recorded on a named interface with the same port and protocol. There are no new screens, statuses or reports. Closed findings drop out of your existing vulnerability lists, dashboards, reports and risk scores. Findings are closed, not deleted, so the asset’s history is preserved. How does it avoid closing real vulnerabilities? When in doubt, findings stay open. The NIC Inventory Model closes findings only during an authenticated scan, and only when the evidence is complete. It is built to favor keeping a stale finding open over closing one that is still real. Findings are closed only after an authenticated scan confirms a complete interface list. If a credential fails or the list is incomplete, nothing is closed. No closures from unauthenticated scans, either, because they can’t see an asset’s full interface list. In addition, each interface is evaluated separately – a finding on one interface is never closed because it is missing from another interface on the same port. Finally, failures are contained. If a closure fails, those closures are rolled back and the scan still completes. They are evaluated again on the next authenticated scan. Every closure stores the reason it happened, which Rapid7 Support can retrieve. What does the NIC Inventory Model cover? Scenario Behavior Interface renamed, replaced, removed, or given a new Windows adapter ID Findings on the old interface are closed. Applies to primary and additional interfaces. Port closed on the asset’s primary interface Findings on that port are closed Duplicate findings from mixing unauthenticated and authenticated scans The duplicate is closed Port closed on an additional (non-primary) interface Findings stay open Service listening on all interfaces (0.0.0.0 or ::) Findings stay open Asset with more than 256 network interfaces Findings stay open Rapid7 Agent findings are not recorded per network interface, so they don’t create this kind of orphan, and the NIC Inventory Model does not apply to them. How do I get Rapid7's NIC Inventory Model? The NIC Inventory Model is included in release 8.64 of the Security Console and Scan Engine. It is generally available and turned off by default. Already using InsightVM or Nexpose? Upgrade to 8.64 and contact Rapid7 Support to get steps to turn it on for your Security Console. Once it is turned on, existing orphaned findings close on each asset’s next authenticated scan. There is no bulk cleanup job, and the cleanup itself needs no maintenance window. Assets that are not rescanned with authentication keep their existing findings.
- Earlier related coverage (30d): [Post-quantum Readiness Starts With Visibility: What Rapid7 Vulnerability Management Can Already Show You](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-0dc3bec0db5c) (3d earlier, 2026-12-11, related: Engine, Rapid7, Scan)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (general report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 23. [Police Seize Over 300 Servers and Domains, €3 Million in Akira Ransomware Takedown](https://thehackernews.com/2026/12/police-seize-over-300-servers-and.html)

- Source: The Hacker News | Published: 2026-12-14T16:52:05.000Z | Severity: Critical | Anchor: [#reporting-8c8f2f3fb2bf](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-8c8f2f3fb2bf) | Categories: Ransomware
- Summary: An international law enforcement operation dubbed Dystopia has announced the takedown of infrastructure operated by Akira, a notorious ransomware group responsible for hundreds of victims globally and hundreds of millions of dollars in extorted funds. The effort, carried out on December 9, 2026, also led to the arrest of a 25-year-old Ukrainian citizen in Romania in connection with operating a…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 24. [Akira ransomware disrupted in global takedown of 300 servers, domains](https://www.bleepingcomputer.com/news/security/akira-ransomware-disrupted-in-global-takedown-of-300-servers-domains/)

- Source: Bleeping Computer | Published: 2026-12-14T16:36:17.000Z | Severity: Critical | Anchor: [#reporting-f78f25fc8e8c](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-f78f25fc8e8c) | Categories: Ransomware
- Summary: An international law enforcement operation targeting the Akira ransomware gang has led to the arrest of a suspected member in Romania, the seizure or disruption of more than 300 servers and domains, and the seizure of more than €3 million in cryptocurrency and fiat currency…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 25. [⚡ Recap: Microsoft IIS 0-Day, iPhone Spyware, Crypto Wallet Implants, Fake AI Tools and More](https://thehackernews.com/2026/12/recap-microsoft-iis-0-day-iphone.html)

- Source: The Hacker News | Published: 2026-12-14T15:37:39.000Z | Severity: Critical | Anchor: [#reporting-23ee196d7203](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-23ee196d7203) | Categories: AI Security, Cloud, Malware, Vulnerability
- Summary: A lot of security advice boils down to checking who sent you something. This week, that wouldn't have helped much. Attackers used a plugin’s own notice board to spread malicious code. A cloud service asked an AI assistant to send over private data from a user’s computer. Some hardware wallets had been tampered with before buyers even opened the box. And attackers used a company’s own bots to…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 26. [Shai-Hulud Returns, This Time Targeting AI Agents](https://www.darkreading.com/cyberattacks-data-breaches/shai-hulud-returns-targeting-ai-agents)

- Source: Dark Reading | Published: 2026-12-14T15:33:19.000Z | Severity: Elevated | Anchor: [#reporting-793f71b53c72](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-793f71b53c72) | Categories: AI Security, Supply Chain
- Summary: A variant of the supply chain worm has surfaced that targets AI coding agent configuration files, with more than 400 repositories across 50 GitHub accounts affected so far.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 27. [Backup is now a security control: Building the 2027 MSP stack](https://www.bleepingcomputer.com/news/security/backup-is-now-a-security-control-building-the-2027-msp-stack/)

- Source: Bleeping Computer | Published: 2026-12-14T15:01:11.000Z | Severity: Critical | Anchor: [#reporting-391332787282](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-391332787282) | Categories: Ransomware
- Summary: Ransomware attackers are targeting backup infrastructure to destroy recovery options before encrypting systems. Kaseya explains why MSPs must treat backups as a core security control and how integrating prevention, detection, and recovery can improve client resilience in 2027…
- Earlier related coverage (30d): [Hackers Target Acronis Backup Plugin for cPanel and WHM in Active Exploitation Campaign](https://sentrydigest.ricomanifesto.com/archive/2026-12-04/#reporting-7dc9a163ecc1) (10d earlier, 2026-12-04, related: Backup)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 28. [Aurora Ransomware: From VPN Access to Encryption](https://www.huntress.com/blog/aurora-ransomware)

- Source: Huntress | Published: 2026-12-14T15:00:00.000Z | Severity: Critical | Anchor: [#reporting-e3642f1d7146](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-e3642f1d7146) | Categories: Ransomware
- Summary: Huntress traces an Aurora ransomware attack from VPN access to encrypted network shares and explains what defenders can do to reduce their risk.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 29. [ShadowWraith: Microsoft Unpacks Secret Blizzard’s .NET Backdoor](https://socradar.io/blog/shadowwraith-secret-blizzard-net-backdoor/)

- Source: SOCRadar | Published: 2026-12-14T14:46:33.000Z | Severity: Elevated | Anchor: [#reporting-986f892c4f6b](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-986f892c4f6b) | Categories: Malware
- Summary: Microsoft has published a reverse-engineering breakdown of the ShadowWraith backdoor and two companion tools used by Secret Blizzard, a Russian state actor whose activity overlaps with the group widely known as Turla. The December 11, 2026 analysis covers ShadowWraith, a three-process framework called FrostyStash, and a shared obfuscation library named FrostyMorph. The common thread is…
- Earlier related coverage (30d): [ShadowWraith & FrostyMorph: Reverse engineering Secret Blizzard’s .NET arsenal](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-370ab31be7e8) (3d earlier, 2026-12-11, related: Blizzard, FrostyMorph, ShadowWraith); [Microsoft Details ShadowWraith Windows Backdoor That Compiles and Runs C# in Memory](https://sentrydigest.ricomanifesto.com/archive/2026-12-12/#reporting-1522aea5f2ad) (2d earlier, 2026-12-12, related: ShadowWraith, Turla)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 30. [Microsoft 365 flaw let hackers spoof 100+ brands in phishing emails](https://www.bleepingcomputer.com/news/security/microsoft-365-flaw-let-hackers-spoof-100-plus-brands-in-phishing-emails/)

- Source: Bleeping Computer | Published: 2026-12-14T14:04:56.000Z | Severity: Elevated | Anchor: [#reporting-bf1601f51e87](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-bf1601f51e87) | Categories: Exploitation, Identity, Vulnerability
- Summary: Attackers sent more than 10 million phishing emails impersonating well-known brands that passed Microsoft 365 email authentication checks by exploiting a flaw in the service dubbed SoftSeal…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 31. [Hostile Harbor Phishing Kit: Scripted Account Takeover | Huntress](https://www.huntress.com/blog/hostile-harbor-phishing-kit)

- Source: Huntress | Published: 2026-12-14T14:00:00.000Z | Severity: Elevated | Anchor: [#reporting-e5dc5938f3f6](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-e5dc5938f3f6) | Categories: Identity
- Summary: Huntress is tracking an AiTM phishing kit that relays MFA and enrolls its own authenticator within seconds. See how it works and how to defend against it.
- Earlier related coverage (30d): [43 Deepfake Fraud Statistics for 2027: Fake Faces, Real Fraud | Huntress](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-c295968e989f) (5d earlier, 2026-12-09, related: Huntress)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 32. [Researchers Identify Kryptos Logic as Supplier of Zero-Days Used in Predator Spyware Attacks](https://thehackernews.com/2026/12/researchers-identify-kryptos-logic-as.html)

- Source: The Hacker News | Published: 2026-12-14T13:16:33.000Z | Severity: Critical | Anchor: [#reporting-dfe1632f6631](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-dfe1632f6631) | Categories: Malware, Vulnerability
- Summary: Kryptos Logic, a U.S. security company, supplied the zero-day exploits that Intellexa's Predator spyware used to break into phones from at least 2021 to 2024, Amnesty International's Security Lab and the investigative newsroom Lighthouse Reports reported today. The company confirms it worked with Intellexa and says it stopped after learning of U.S. Treasury sanctions on Intellexa, the first of…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 33. [Official Zotero MCP Server Release Hijacked to Deliver Malware for Windows and macOS](https://thehackernews.com/2026/12/official-zotero-mcp-server-release.html)

- Source: The Hacker News | Published: 2026-12-14T13:16:08.000Z | Severity: Elevated | Anchor: [#reporting-03ade0e1c4da](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-03ade0e1c4da) | Categories: AI Security, Malware
- Summary: Threat actors compromised "zotero-mcp-server," a Python package used for connecting artificial intelligence (AI) assistants to Zotero, to deliver a malware loader targeting Windows and macOS systems. "Zotero-mcp-server" is a Python package that allows AI assistants to directly interact with Zotero, a reference management application designed for collecting, organizing, and citing research…
- Earlier related coverage (30d): [Fake MCP Servers on GitHub Target Claude and Cursor Users with Crypto-Stealing Malware](https://sentrydigest.ricomanifesto.com/archive/2026-12-03/#reporting-1ebd568fd76e) (11d earlier, 2026-12-03, related: MCP); [Insecure, Vibe-Coded MCP Servers Are Jeopardizing the AI Ecosystem](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-1140079e590b) (6d earlier, 2026-12-09, related: MCP); [⚡ Recap: Exchange 0-Day, iPhone Exploit Kits, AI-Powered Attacks, Fake MCP Servers and More](https://sentrydigest.ricomanifesto.com/archive/2026-12-07/#reporting-940dbabdc7e3) (7d earlier, 2026-12-07, related: MCP)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 34. [Top 10 Cybersecurity Services MSSPs Offer](https://socradar.io/blog/top-cybersecurity-services-mssps-offer/)

- Source: SOCRadar | Published: 2026-12-14T12:53:54.000Z | Severity: Monitor | Anchor: [#reporting-fe744a8dc655](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-fe744a8dc655)
- Summary: Managed security service providers help organizations operate security capabilities that are difficult to staff, maintain, or scale internally. The strongest engagements go beyond forwarding alerts. They combine technology, analysts, documented response authority, and measurable service levels to reduce risk. This guide covers ten services that address distinct security outcomes across governance, prevention, detection, response, and…
- Handoffs: [GRCInsight (general report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 35. [Microsoft: Windows Server 2016 reaches end of support next month](https://www.bleepingcomputer.com/news/microsoft/microsoft-windows-server-2016-reaches-end-of-support-next-month/)

- Source: Bleeping Computer | Published: 2026-12-14T12:53:26.000Z | Severity: Monitor | Anchor: [#reporting-faa2dda03556](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-faa2dda03556)
- Summary: Microsoft has reminded admins that Windows Server 2016 will stop receiving security updates next month, when it reaches end of support…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 36. [G7 Cybersecurity Working Group Statement on Strengthening Small and Medium-Sized Enterprises’ Cybersecurity Capabilities](https://www.cisa.gov/resources-tools/resources/g7-cybersecurity-working-group-statement-strengthening-small-and-medium-sized-enterprises)

- Source: CISA Cybersecurity Advisories | Published: 2026-12-14T12:00:00.000Z | Severity: Monitor | Anchor: [#reporting-8034c732c0f9](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-8034c732c0f9)
- Summary: This joint statement from the Cybersecurity and Infrastructure Security Agency (CISA) and Group of Seven (G7) Cybersecurity Working Group partners recognizes the important role small and medium enterprises (SMEs) play in national economies, employment, and global supply chains. Cyber incidents affecting SMEs can disrupt business operations, harm economic stability, and reduce organizational resilience. SMEs face increasing cyber threats while navigating resource constraints, limited cybersecurity expertise, and digital dependencies that increase exposure and potential compromise. The statement highlights cybersecurity initiatives, resources, and tools used across G7 partner countries that can help strengthen SME cybersecurity. These include cyber hygiene guidance, cybersecurity maturity assessment tools, certifications, trusted service providers, secure products, insurance and banking incentives, and financial support programs. The statement calls for a collaborative, whole-of-ecosystem approach that provides SMEs with practical cybersecurity resources, recognizes and rewards stronger cybersecurity practices, and promotes Secure by Design technologies. SMEs implementing cybersecurity measures may experience reputational and commercial benefits - including increased customer trust, business continuity, financial resilience, and reduced legal and regulatory exposure. Visit CISA’s resources for small and medium businesses.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (general report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 37. [Microsoft says December security updates may fail on some PCs](https://www.bleepingcomputer.com/news/microsoft/microsoft-says-december-windows-updates-may-fail-on-some-pcs/)

- Source: Bleeping Computer | Published: 2026-12-14T11:46:23.000Z | Severity: Monitor | Anchor: [#reporting-9715289c9572](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-9715289c9572)
- Summary: Microsoft is investigating December 2026 security update installation failures affecting systems after installing updates released since October…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 38. [Your CI/CD Pipeline Has Production Access. Who Controls It?](https://thehackernews.com/2026/12/your-cicd-pipeline-has-production.html)

- Source: The Hacker News | Published: 2026-12-14T11:40:03.000Z | Severity: Elevated | Anchor: [#reporting-860b8c99f41c](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-860b8c99f41c) | Categories: Cloud, Identity
- Summary: CI/CD pipeline security requires controlling who can modify workflows, which production systems jobs can access and how deployment credentials are used. CI/CD workflows with production access should be governed like any other privileged identity. A typical deployment job might retrieve a cloud credential, publish a container image and update a production service. If a third-party component…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 39. [Malware Found in Official Mailbird Email Client Installers and In-App Updates for Windows](https://thehackernews.com/2026/12/malware-found-in-official-mailbird.html)

- Source: The Hacker News | Published: 2026-12-14T10:59:08.000Z | Severity: Elevated | Anchor: [#reporting-d9c9bfbd9f1d](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-d9c9bfbd9f1d) | Categories: Malware, Supply Chain
- Summary: Some official Windows installers and in-app updates for Mailbird Next, the rebuilt version of the Mailbird email client, were modified to include malware, the company said over the weekend. The malware gave a potential attacker a way into an affected computer, and the company cannot confirm whether anyone used it. Genuine and tampered packages carried the same version number, 4.38.2, so…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 40. [Deloitte discloses data breach affecting employee payroll info](https://www.bleepingcomputer.com/news/security/deloitte-discloses-data-breach-affecting-employee-payroll-info/)

- Source: Bleeping Computer | Published: 2026-12-14T10:40:07.000Z | Severity: Critical | Anchor: [#reporting-1c675b23fd6d](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-1c675b23fd6d) | Categories: Data Breach
- Summary: Accounting and consulting giant Deloitte is notifying employees that attackers accessed their payroll records and personal information in September…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 41. [Etherscan Says Attackers Exploited ASP.NET and IIS Flaws to Breach Some Servers](https://thehackernews.com/2026/12/etherscan-says-attackers-exploited.html)

- Source: The Hacker News | Published: 2026-12-14T10:03:00.000Z | Severity: Critical | Anchor: [#reporting-891a414a1001](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-891a414a1001) | Categories: Data Breach, Exploitation, Vulnerability | CVEs: CVE-2026-142748, CVE-2026-145705
- Summary: Ethereum blockchain explorer and search engine Etherscan disclosed on Monday that some of its servers were compromised by exploiting two recently disclosed security flaws in Microsoft ASP.NET and Internet Information Services (IIS), known as NemesIIS and IIS2Bleed, respectively. "In light of the recently disclosed NemesIIS vulnerability (CVE-2026-142748) and IIS2Bleed (CVE-2026-145705)…
- Earlier related coverage (30d): [Global NemesIIS Pandemic Infects 532 Servers in 56 Countries](https://sentrydigest.ricomanifesto.com/archive/2026-12-12/#reporting-3161731cc3cb) (2d earlier, 2026-12-12, same CVE: CVE-2026-142748); [Global NemesIIS (CVE-2026-142748) Campaign: AI-Aided Operator Hits 532 IIS Servers in 56 Countries](https://sentrydigest.ricomanifesto.com/archive/2026-12-12/#reporting-363bc954fdaf) (2d earlier, 2026-12-12, same CVE: CVE-2026-142748); [Critical ASP.NET and IIS vulnerabilities: Exploitation, mitigation, and Microsoft guidance](https://sentrydigest.ricomanifesto.com/archive/2026-12-12/#reporting-2db0cc67e949) (3d earlier, 2026-12-12, same CVE: CVE-2026-142748)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-142748)](https://sentryinsight.ricomanifesto.com/#cve-2026-142748), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 42. [India Orders WhatsApp, Telegram, and Signal to Bind Accounts to SIMs From January 2027](https://thehackernews.com/2026/12/india-orders-whatsapp-telegram-and.html)

- Source: The Hacker News | Published: 2026-12-14T09:28:23.000Z | Severity: Monitor | Anchor: [#reporting-7adcdbc751aa](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-7adcdbc751aa)
- Summary: The Indian government has ordered major instant messaging apps like WhatsApp, Telegram, and Signal to allow new accounts to be created only with SIM binding starting January 1, 2027. "Effective 1 January 2027, the app providers are required to create new user accounts only with SIM binding and to carry out SIM binding for user accounts already existing on 31 December 2026 in an automated manner…
- Earlier related coverage (30d): [WhatsApp Rolls Out On-Device Scam Detection With End-to-End Encryption Preserved](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-63908ac8f9c0) (6d earlier, 2026-12-08, related: WhatsApp); [WhatsApp to Force iPhone Users to Update iOS as Website-Based Malware Attacks Spread](https://sentrydigest.ricomanifesto.com/archive/2026-12-01/#reporting-c703e7c4e607) (13d earlier, 2026-12-01, related: WhatsApp); [Signal Blocks AI Agents From Reading Private Chats via Screenshots on Android and iOS](https://sentrydigest.ricomanifesto.com/archive/2026-11-21/#reporting-c5410e0ea07b) (23d earlier, 2026-11-21, related: Signal)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 43. [Microsoft releases emergency fix for Windows Bluetooth issues](https://www.bleepingcomputer.com/news/microsoft/microsoft-releases-emergency-fix-for-windows-bluetooth-issues/)

- Source: Bleeping Computer | Published: 2026-12-14T08:44:29.000Z | Severity: Monitor | Anchor: [#reporting-884bf4bb48cd](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-884bf4bb48cd)
- Summary: Microsoft has released emergency updates to resolve a known issue that causes Bluetooth hands-free calling issues after installing this month's Windows 11 KB5135566 security update…
- Earlier related coverage (30d): [Microsoft confirms Bluetooth issues after December Windows updates](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-60e890dcc80c) (4d earlier, 2026-12-10, related: Bluetooth, KB5135566); [Microsoft testing fix for Windows 11 Bluetooth audio quality drops](https://sentrydigest.ricomanifesto.com/archive/2026-11-23/#reporting-fb4c07fac3ca) (21d earlier, 2026-11-23, related: Bluetooth)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 44. [Attackers Exploit Critical Vite Bug to Plant Backdoor Targeting Claude Code and Codex](https://thehackernews.com/2026/12/attackers-exploit-critical-vite-bug-to.html)

- Source: The Hacker News | Published: 2026-12-14T07:57:25.000Z | Severity: Critical | Anchor: [#reporting-7bb9572f2d6a](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-7bb9572f2d6a) | Categories: Data Breach, Exploitation, Identity, Vulnerability | CVEs: CVE-2026-140097
- Summary: Threat actors are exploiting a recently patched security flaw impacting Vite to deliver a new implant designed to steal credentials and tokens associated with artificial intelligence (AI) coding tools like Anthropic Claude Code, OpenAI Codex, Google Antigravity, and Gemini CLI. The activity has been found to weaponize CVE-2026-140097 (CVSS score: 9.1), a critical improper escaping vulnerability…
- Earlier related coverage (30d): [Hackers Exploit Critical Vite Flaw to Deploy Havoc via Shellcode Hidden in Battery Chemistry Data](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-05135b739b79) (3d earlier, 2026-12-11, same CVE: CVE-2026-140097); [CISA Adds One Known Exploited Vulnerability to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-747319368ff0) (3d earlier, 2026-12-11, same CVE: CVE-2026-140097); [ChatGPT web and Codex are experiencing outages, OpenAI is rolling out a fix](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-37d33bf973e6) (4d earlier, 2026-12-10, related: Codex)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-140097)](https://sentryinsight.ricomanifesto.com/#cve-2026-140097), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 45. [Mitel Issues Revised MiCollab Hardening Script for Actively Exploited Flaws Ahead of Patches](https://thehackernews.com/2026/12/mitel-issues-revised-micollab-hardening.html)

- Source: The Hacker News | Published: 2026-12-14T07:48:35.000Z | Severity: Critical | Anchor: [#reporting-61c2d5348399](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-61c2d5348399) | Categories: Exploitation
- Summary: Mitel has released an updated version of a hardening script to assist customers with reducing their exposure following the disclosure of security flaws in MiCollab and MiVoice Business Solution Virtual Instance (MiVB SVI) that it said are being actively exploited. "Partners and customers with MiCollab and MiVB SVI systems, particularly for systems accessible from untrusted networks, should…
- Earlier related coverage (30d): [Hackers Exploit 10 Vulnerabilities Across Mitel, Juniper, Vates, and Danfoss Products](https://sentrydigest.ricomanifesto.com/archive/2026-11-26/#reporting-451f3a785e32) (18d earlier, 2026-11-26, related: MiCollab, Mitel)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)
