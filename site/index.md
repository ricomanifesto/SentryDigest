# SentryDigest

Clean Markdown twin of the current SentryDigest cybersecurity briefing.

- Canonical URL: https://sentrydigest.ricomanifesto.com/
- Issue Date: 2026-12-14
- Issue URL: https://sentrydigest.ricomanifesto.com/archive/2026-12-14/
- Last Updated: 2026-12-14T06:24:13.367Z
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
- Contributing sources: 13

- Krebs on Security: active (1 items)
- The Hacker News: active (9 items)
- Bleeping Computer: active (11 items)
- Dark Reading: active (3 items)
- CISA Cybersecurity Advisories: quiet (quiet for 2d, last contributed 2026-12-11T12:00:00.000Z)
- Google Project Zero: quiet (quiet for 3d, last contributed 2026-12-10T08:00:00.000Z)
- Microsoft Security: active (3 items)
- Cloudflare Security: active (1 items)
- Trail of Bits: quiet (quiet for 3d, last contributed 2026-12-10T12:00:00.000Z)
- SANS Internet Storm Center: active (5 items)
- SentinelOne Labs: quiet (quiet for 11d, last contributed 2026-12-02T14:00:03.000Z)
- Huntress: active (2 items)
- watchTowr Labs: stale (quiet for 38d, last contributed 2026-11-05T21:19:58.000Z)
- VulnCheck: quiet (quiet for 4d, last contributed 2026-12-10T00:00:00.000Z)
- SOCRadar: active (4 items)
- Rapid7: active (2 items)
- GreyNoise: quiet (quiet for 5d, last contributed 2026-12-09T00:00:00.000Z)
- Unit 42: active (1 items)
- Wiz Research: active (2 items)
- Field Effect: active (1 items)

## Cross-Report Context

- SentryInsight: mode `current`, report date `2026-12-14`, generated `2026-12-14T03:26:22Z`, checked `2026-12-14T06:24:00.700Z` ([https://sentryinsight.ricomanifesto.com/](https://sentryinsight.ricomanifesto.com/))
- GRCInsight: mode `current`, report date `2026-12-14`, generated `2026-12-14T03:26:44.672815Z`, checked `2026-12-14T06:24:01.134Z` ([https://grcinsight.ricomanifesto.com/](https://grcinsight.ricomanifesto.com/))
- SentrySearch: search and verification workspace ([https://sentrysearch.ricomanifesto.com/](https://sentrysearch.ricomanifesto.com/))
- Security & GRC Notes: email briefings combining active exploitation, governance shifts, and security radar ([https://newsletter.ricomanifesto.com/](https://newsletter.ricomanifesto.com/))

## Active Exploitation Signals

Signals fuse deterministic public catalogs (CISA KEV, ENISA EUVD, FIRST EPSS) with multi-source reporting velocity across the 14-day digest window. Tiers prioritize defender review and do not assert unverified compromise.

- **CVE-2026-142748** (Going Wild (Mass Exploitation)): 13 publishers (7d) | 4 in 24h | MDR: CISA Cybersecurity Advisories, GreyNoise, Huntress, Microsoft Security, Rapid7, SANS Internet Storm Center, SOCRadar, Unit 42 | CISA KEV (Ransomware Known) | ENISA EUVD Exploited | EPSS 100.0% | CVSS 9.8 Pre-Auth | Active exploitation reported | Emergency mitigation | PoC / Weaponization | Supporting items: [SOCRadar: Global NemesIIS (CVE-2026-142748) Campaign: AI-Aided Operator Hits 532 IIS Servers in 56 Countries](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-363bc954fdaf); [Huntress: Exploitation of NemesIIS (CVE-2026-142748) Targets IIS Servers Running ASP.NET](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-43711e9b8a94); [Microsoft Security: Critical ASP.NET and IIS vulnerabilities: Exploitation, mitigation, and Microsoft guidance](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-2db0cc67e949); [Unit 42: NemesIIS: Critical Unauthenticated Vulnerabilities in Microsoft IIS, ASP.NET Actively Exploited (Updated Dec 12)](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-2e140b33a217); [Rapid7: Exploit-Agnostic WebShell Detections: How Rapid7 Caught NemesIIS (CVE-2026-142748) on Day Zero](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-7e666c856145)
  - Discovery leads (unverified): [learn.microsoft.com: Microsoft Defender alerts](https://learn.microsoft.com/defender-endpoint/investigate-alerts) (vendor_advisory_or_waf); [learn.microsoft.com: internet-facing and business-critical servers](https://learn.microsoft.com/defender-endpoint/investigate-machines) (vendor_advisory_or_waf); [learn.microsoft.com: Microsoft Defender Vulnerability Management](https://learn.microsoft.com/defender-vulnerability-management/tvm-remediation) (vendor_advisory_or_waf); [learn.microsoft.com: Microsoft 365 Copilot AI security documentation](https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-ai-security) (vendor_advisory_or_waf); [learn.microsoft.com: securing Copilot Studio agents with Microsoft Defender](https://learn.microsoft.com/en-us/defender-cloud-apps/ai-agent-protection) (vendor_advisory_or_waf); [learn.microsoft.com: Prompt injection protection in Microsoft Defender for Office 365](https://learn.microsoft.com/en-us/defender-office-365/step-by-step-guides/prompt-injection-protection-defender-for-office-365) (vendor_advisory_or_waf); [learn.microsoft.com: CompilationSection.UrlLinePragmas](https://learn.microsoft.com/en-us/dotnet/api/system.web.configuration.compilationsection.urllinepragmas?view=netframework-4.8.1) (vendor_advisory_or_waf); [learn.microsoft.com: AppContextSwitchOverrides](https://learn.microsoft.com/en-us/dotnet/framework/configure-apps/file-schema/runtime/appcontextswitchoverrides-element) (vendor_advisory_or_waf)
- **CVE-2026-105519** (Going Wild (Mass Exploitation)): 6 publishers (7d) | 4 in 24h | MDR: CISA Cybersecurity Advisories, Microsoft Security, SANS Internet Storm Center, SOCRadar, Unit 42 | CISA KEV | ENISA EUVD Exploited | EPSS 99.1% | CVSS 8.1 Pre-Auth | Active exploitation reported | Emergency mitigation | PoC / Weaponization | Supporting items: [Microsoft Security: Critical ASP.NET and IIS vulnerabilities: Exploitation, mitigation, and Microsoft guidance](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-2db0cc67e949); [Unit 42: NemesIIS: Critical Unauthenticated Vulnerabilities in Microsoft IIS, ASP.NET Actively Exploited (Updated Dec 12)](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-2e140b33a217); [SOCRadar: CVE-2026-105519: Microsoft Patches Exploited IIS Zero-Day](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-aff60341f8be); [The Hacker News: Microsoft Issues Emergency Patch for Another Actively Exploited IIS RCE Vulnerability](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-95ba4e296d00); [SANS Internet Storm Center: NemesIIS Update: What are our honeypots seeing so far (CVE-2026-142748), (Thu, Dec 10th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-bb433345cad3)
  - Discovery leads (unverified): [learn.microsoft.com: Microsoft Defender alerts](https://learn.microsoft.com/defender-endpoint/investigate-alerts) (vendor_advisory_or_waf); [learn.microsoft.com: internet-facing and business-critical servers](https://learn.microsoft.com/defender-endpoint/investigate-machines) (vendor_advisory_or_waf); [learn.microsoft.com: Microsoft Defender Vulnerability Management](https://learn.microsoft.com/defender-vulnerability-management/tvm-remediation) (vendor_advisory_or_waf); [learn.microsoft.com: Microsoft 365 Copilot AI security documentation](https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-ai-security) (vendor_advisory_or_waf); [learn.microsoft.com: securing Copilot Studio agents with Microsoft Defender](https://learn.microsoft.com/en-us/defender-cloud-apps/ai-agent-protection) (vendor_advisory_or_waf); [learn.microsoft.com: Prompt injection protection in Microsoft Defender for Office 365](https://learn.microsoft.com/en-us/defender-office-365/step-by-step-guides/prompt-injection-protection-defender-for-office-365) (vendor_advisory_or_waf); [learn.microsoft.com: CompilationSection.UrlLinePragmas](https://learn.microsoft.com/en-us/dotnet/api/system.web.configuration.compilationsection.urllinepragmas?view=netframework-4.8.1) (vendor_advisory_or_waf); [learn.microsoft.com: AppContextSwitchOverrides](https://learn.microsoft.com/en-us/dotnet/framework/configure-apps/file-schema/runtime/appcontextswitchoverrides-element) (vendor_advisory_or_waf)
- **CVE-2026-145705** (Going Wild (Mass Exploitation)): 4 publishers (7d) | 2 in 24h | MDR: SOCRadar, Unit 42 | EPSS 99.5% | CVSS 7.5 Pre-Auth | Active exploitation reported | PoC / Weaponization | Supporting items: [Unit 42: NemesIIS: Critical Unauthenticated Vulnerabilities in Microsoft IIS, ASP.NET Actively Exploited (Updated Dec 12)](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-2e140b33a217); [The Hacker News: Hackers Begin Probing Microsoft IIS2Bleed Flaw as NemesIIS Attacks Hit Over 3,200 Servers](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-c88ce3ac6b97); [SOCRadar: IIS2Bleed (CVE-2026-145705) Leaks IIS machineKeys, Opens Path to RCE](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-43396aac61ac); [Bleeping Computer: Windows IIS2Bleed flaw lets hackers steal ASP.NET keys, gain RCE](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-c9e11de9164c)
- **CVE-2026-140097** (Going Wild (Mass Exploitation)): 2 publishers (7d) | 2 in 24h | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 91.6% | CVSS 9.1 Pre-Auth | Active exploitation reported | Supporting items: [The Hacker News: Hackers Exploit Critical Vite Flaw to Deploy Havoc via Shellcode Hidden in Battery Chemistry Data](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-05135b739b79); [CISA Cybersecurity Advisories: CISA Adds One Known Exploited Vulnerability to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-747319368ff0)
- **CVE-2024-12847** (Going Wild (Mass Exploitation)): 1 publisher (7d) | MDR: SANS Internet Storm Center | EPSS 99.2% | CVSS 9.8 Pre-Auth | Active exploitation reported | Supporting items: [SANS Internet Storm Center: The Best Gift You Can Give This Holiday Season: A Secure Network, (Thu, Dec 10th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-31f4553f1469)
  - Discovery leads (unverified): [poppopretn.com: Personal Site](https://poppopretn.com/) (primary_research_lead); [securityweek.com](https://www.securityweek.com/over-50000-asus-routers-hacked-in-operation-wrthug) (primary_research_lead); [thaicert.or.th](https://www.thaicert.or.th/en/2025/11/21/operation-wrthug-targets-over-50000-asus-routers-to-build-a-global-botnet) (primary_research_lead)

## Briefing Items

### 1. [ISC Stormcast For Monday, December 14th, 2026 https://isc.sans.edu/podcastdetail/10216, (Mon, Dec 14th)](https://isc.sans.edu/diary/rss/33620)

- Source: SANS Internet Storm Center | Published: 2026-12-14T02:00:02.000Z | Severity: Monitor | Anchor: [#reporting-3f8f908243f5](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-3f8f908243f5)
- Summary: (c) SANS Internet Storm Center. https://isc.sans.edu Creative Commons Attribution-Noncommercial 3.0 United States License.
- Earlier related coverage (30d): [ISC Stormcast For Friday, December 11th, 2026 https://isc.sans.edu/podcastdetail/10214, (Fri, Dec 11th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-9f343d9731d0) (3d earlier, 2026-12-11, related: Attribution-Noncommercial, Storm, isc.sans.edu); [ISC Stormcast For Thursday, December 10th, 2026 https://isc.sans.edu/podcastdetail/10212, (Thu, Dec 10th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-c55f4b46f57a) (4d earlier, 2026-12-10, related: Attribution-Noncommercial, Storm, isc.sans.edu); [ISC Stormcast For Wednesday, December 9th, 2026 https://isc.sans.edu/podcastdetail/10210, (Wed, Dec 9th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-98c6614ec3e9) (5d earlier, 2026-12-09, related: Attribution-Noncommercial, Storm, isc.sans.edu)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 2. [Cloudflare to stop its 1.1.1.1 DNS service in Belgium on January 2](https://www.bleepingcomputer.com/news/security/cloudflare-to-stop-its-1111-dns-service-in-belgium-on-january-2/)

- Source: Bleeping Computer | Published: 2026-12-13T15:26:13.000Z | Severity: Monitor | Anchor: [#reporting-e09c4e9a2870](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-e09c4e9a2870)
- Summary: Cloudflare will withdraw its 1.1.1.1 public DNS resolver from Belgium on January 2, 2027, following a court order requiring it to block access to copyright-infringing websites…
- Earlier related coverage (30d): [Cloudflare’s forced withdrawal of 1.1.1.1 from Belgium](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-372ed3155ea7) (3d earlier, 2026-12-10, related: Belgium)
- Handoffs: [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 3. [ArtexPot: Defensive Deception, (Sun, Dec 13th)](https://isc.sans.edu/diary/rss/33618)

- Source: SANS Internet Storm Center | Published: 2026-12-13T15:02:32.000Z | Severity: Elevated | Anchor: [#reporting-748a32a65f82](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-748a32a65f82) | Categories: AI Security, Exploitation
- Summary: ARTEX illustrates the emergence of AI-orchestrated intrusion activity, in which reconnaissance, exploitation, and follow-on decisions can be coordinated with limited human intervention. The central defensive question is how to observe and disrupt these adaptive sequences before they reach production systems.
- Earlier related coverage (30d): [ArtexPot honeypot exploits ARTEX AI flaws to hack back attackers](https://sentrydigest.ricomanifesto.com/archive/2026-12-06/#reporting-674808351629) (7d earlier, 2026-12-06, related: ArtexPot); [ArtexPot Looks to Turn Tables on AI Pen Testing Tool](https://sentrydigest.ricomanifesto.com/archive/2026-12-02/#reporting-f513367d418b) (12d earlier, 2026-12-02, related: ArtexPot)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 4. [China-Linked Hackers Use Nepal-Tibet Flood Lures in Sliver Phishing Campaign Targeting Over 200](https://thehackernews.com/2026/12/china-linked-hackers-use-nepal-tibet.html)

- Source: The Hacker News | Published: 2026-12-13T06:14:43.000Z | Severity: Elevated | Anchor: [#reporting-69e168621df9](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-69e168621df9) | Categories: Identity
- Summary: A China-nexus threat actor has been observed leveraging lures related to the August 2026 Nepal-Tibet floods to target Tibetan organizations with an aim to deliver the Sliver implant. The targeted spear-phishing campaigns have been attributed to a cyber espionage group that Volexity tracks as StormBamboo (formerly StormCloud), which overlaps with clusters known as Bronze Highland…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 5. [EVE Online data breach exposes players' real-world identities](https://www.bleepingcomputer.com/news/security/eve-online-data-breach-exposes-players-real-world-identities/)

- Source: Bleeping Computer | Published: 2026-12-12T17:50:56.000Z | Severity: Critical | Anchor: [#reporting-5c6824066ad9](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-5c6824066ad9) | Categories: Data Breach
- Summary: Icelandic video game developer Fenris Creations warns it suffered a data breach affecting EVE Online players that allows a threat actor to link their in-game characters to their real-world identities…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 6. [Global NemesIIS (CVE-2026-142748) Campaign: AI-Aided Operator Hits 532 IIS Servers in 56 Countries](https://socradar.io/blog/global-nemesiis-campaign-cve-2026-142748/)

- Source: SOCRadar | Published: 2026-12-12T16:48:25.000Z | Severity: Elevated | Anchor: [#reporting-363bc954fdaf](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-363bc954fdaf) | Categories: AI Security, Exploitation, Vulnerability | CVEs: CVE-2026-142748
- Summary: A second operator exploiting NemesIIS (CVE-2026-142748) has left its working files exposed, and they show a larger and deeper operation than the first one SOCRadar documented. From a server in Singapore, the operator planted in-memory loaders on 532 internet-facing IIS servers in 56 countries, then moved into the internal networks of 23 organizations and took…
- Earlier related coverage (30d): [NemesIIS: How the campaign evolved](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-cc78b31bda3d) (2d earlier, 2026-12-11, same CVE: CVE-2026-142748); [Critical Vulnerability Impacting ASP.NET and .NET Framework Requires Immediate Patching](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-0578992c795c) (2d earlier, 2026-12-10, same CVE: CVE-2026-142748); [Critical ASP.NET NemesIIS Flaw Under Mass Exploitation, Impacting Over 2,200 Hosts](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-07d2bfde15b0) (2d earlier, 2026-12-10, same CVE: CVE-2026-142748)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-142748)](https://sentryinsight.ricomanifesto.com/#cve-2026-142748), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 7. [Exploitation of NemesIIS (CVE-2026-142748) Targets IIS Servers Running ASP.NET](https://www.huntress.com/blog/nemesiis-exploitation-iis-aspnet)

- Source: Huntress | Published: 2026-12-12T16:00:00.000Z | Severity: Elevated | Anchor: [#reporting-43711e9b8a94](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-43711e9b8a94) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-142748
- Summary: Huntress is seeing exploitation of NemesIIS (CVE-2026-142748) on IIS servers. Here is what we observed, how to hunt for it, and what to patch.
- Earlier related coverage (30d): [NemesIIS: How the campaign evolved](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-cc78b31bda3d) (2d earlier, 2026-12-11, same CVE: CVE-2026-142748); [Critical Vulnerability Impacting ASP.NET and .NET Framework Requires Immediate Patching](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-0578992c795c) (2d earlier, 2026-12-10, same CVE: CVE-2026-142748); [Critical ASP.NET NemesIIS Flaw Under Mass Exploitation, Impacting Over 2,200 Hosts](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-07d2bfde15b0) (2d earlier, 2026-12-10, same CVE: CVE-2026-142748)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-142748)](https://sentryinsight.ricomanifesto.com/#cve-2026-142748), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 8. [AI-powered cyberattacks can be disrupted by Tetris, Breakout](https://www.bleepingcomputer.com/news/security/ai-powered-cyberattacks-can-be-disrupted-by-tetris-breakout/)

- Source: Bleeping Computer | Published: 2026-12-12T15:16:54.000Z | Severity: Monitor | Anchor: [#reporting-ae974a2158d6](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-ae974a2158d6) | Categories: AI Security, Cloud
- Summary: AI agents conducting security assessments of an AWS environment got sidetracked by video games, spending significant time and resources on them in an experiment trying to determine if such distractions could slow AI-driven cyberattacks…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 9. [Mobile Apps Are on the Front Line of Financial Cybercrime](https://www.bleepingcomputer.com/news/security/mobile-apps-are-on-the-front-line-of-financial-cybercrime/)

- Source: Bleeping Computer | Published: 2026-12-12T14:10:19.000Z | Severity: Elevated | Anchor: [#reporting-15777dabaecf](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-15777dabaecf) | Categories: AI Security, Identity
- Summary: AI is helping cybercriminals reverse-engineer mobile apps at scale to uncover credentials, API endpoints, and opportunities for fraud. Digital.ai examines the growing threat to financial services applications and why security protections must extend beyond development and into deployed apps…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 10. [Ledger Urges Affected Users to Move Funds as Signing Flaw Risks Private Keys in 8 Crypto Apps](https://thehackernews.com/2026/12/ledger-urges-affected-users-to-move.html)

- Source: The Hacker News | Published: 2026-12-12T11:48:35.000Z | Severity: Elevated | Anchor: [#reporting-33205b2c90cc](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-33205b2c90cc) | Categories: Vulnerability
- Summary: A flaw in Ledger devices can allow an attacker to derive a private key once that key has signed enough transactions, the hardware wallet maker said yesterday. It affects Taproot accounts that sent bitcoin using a Ledger Bitcoin app older than version 2.6.0, as well as 7 other apps that run on the devices. Updates are available, and users at risk are advised to install them and then move their…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 11. [HashiCorp Confirms HCP Terraform Breach Impacted Customers as Service Remains Offline](https://thehackernews.com/2026/12/hashicorp-confirms-hcp-terraform-breach.html)

- Source: The Hacker News | Published: 2026-12-12T10:53:27.000Z | Severity: Critical | Anchor: [#reporting-4e897eff3b0c](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-4e897eff3b0c) | Categories: Data Breach
- Summary: A breach of HashiCorp's HCP Terraform service affected some customers, the IBM-owned company said yesterday. It called them a "small subset" and said it has told them directly. HCP Terraform is the company's hosted Terraform service. It has been offline since Wednesday, when the company reported unauthorized access to it. The incident page still listed a full outage today, with no date for…
- Earlier related coverage (30d): [HashiCorp confirms Terraform cloud breach, suspends services](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-3fc67faed671) (3d earlier, 2026-12-10, related: HCP, HashiCorp, Terraform); [HashiCorp GitHub breach exposes keys used to publish software](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-25b12c711f53) (5d earlier, 2026-12-08, related: HashiCorp, Terraform); [HashiCorp Urges Users to Pause Automated Terraform and Vault Upgrades After CI Attack](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-70d03caf778b) (4d earlier, 2026-12-08, related: HashiCorp, Terraform)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 12. [NemesIIS Hackers Use ARTEX AI to Hunt for ASP.NET Keys That Could Preserve Post-Patch Access](https://thehackernews.com/2026/12/nemesiis-hackers-use-artex-ai-to-hunt.html)

- Source: The Hacker News | Published: 2026-12-12T10:10:06.000Z | Severity: Elevated | Anchor: [#reporting-483f937385b5](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-483f937385b5) | Categories: AI Security, Identity, Vulnerability
- Summary: Attackers using the ARTEX AI framework searched for machine keys, database credentials, and other secrets on servers they had broken into via the NemesIIS flaw in classic ASP.NET, Microsoft said on Friday. On one server, the first command came about a second after the server compiled the attackers' code, and the searching ran for the next 21 minutes. The company does not say whether any of the…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 13. [Microsoft Details ShadowWraith Windows Backdoor That Compiles and Runs C# in Memory](https://thehackernews.com/2026/12/microsoft-details-shadowwraith-windows.html)

- Source: The Hacker News | Published: 2026-12-12T09:44:28.000Z | Severity: Elevated | Anchor: [#reporting-1522aea5f2ad](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-1522aea5f2ad) | Categories: Malware
- Summary: Attackers suspected of belonging to Russia's Turla espionage group are using a Windows backdoor called ShadowWraith that compiles and runs C# source code sent by its operators in memory on an infected machine, Microsoft said yesterday. Because the code arrives from the operators, the backdoor's behavior is set after infection rather than being fixed in the file. The company's threat…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 14. [Beyond patching: Protecting your business against AI-enabled attacks like ARTEX](https://www.microsoft.com/en-us/security/blog/2026/12/11/beyond-patching-protecting-your-business-against-ai-enabled-attacks-like-artex/)

- Source: Microsoft Security | Published: 2026-12-12T03:20:24.000Z | Severity: Monitor | Anchor: [#reporting-a8f80b84465a](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-a8f80b84465a) | Categories: AI Security
- Summary: Attackers are now abusing AI-powered penetration testing frameworks to accelerate cyberattacks. ARTEX, an open-source framework used by both nation-state actors and cybercriminals, belongs to a growing category called agentic offensive frameworks (AOFs). These frameworks use AI agents to plan, adapt, and act with limited human intervention. The post Beyond patching: Protecting your business against AI-enabled attacks like ARTEX appeared first on Microsoft Security Blog.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 15. [Critical ASP.NET and IIS vulnerabilities: Exploitation, mitigation, and Microsoft guidance](https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-microsoft-defender-guidance/)

- Source: Microsoft Security | Published: 2026-12-11T21:40:18.000Z | Severity: Critical | Anchor: [#reporting-2db0cc67e949](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-2db0cc67e949) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-142748, CVE-2026-105519
- Summary: Microsoft is tracking active exploitation of CVE-2026-142748 (ASP.NET on .NET Framework) and CVE-2026-105519 (IIS). Learn how the attacks work and how to patch, investigate, and detect them with Microsoft Defender. The post Critical ASP.NET and IIS vulnerabilities: Exploitation, mitigation, and Microsoft guidance appeared first on Microsoft Security Blog.
- Earlier related coverage (30d): [NemesIIS Update: What are our honeypots seeing so far (CVE-2026-142748), (Thu, Dec 10th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-bb433345cad3) (1d earlier, 2026-12-10, same CVE: CVE-2026-105519, CVE-2026-142748); [NemesIIS: How the campaign evolved](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-cc78b31bda3d) (1d earlier, 2026-12-11, same CVE: CVE-2026-142748); [Critical Vulnerability Impacting ASP.NET and .NET Framework Requires Immediate Patching](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-0578992c795c) (1d earlier, 2026-12-10, same CVE: CVE-2026-142748)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-142748)](https://sentryinsight.ricomanifesto.com/#cve-2026-142748), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 16. [International Police Take Down Chaos Ransomware, Arrest 4](https://www.darkreading.com/threat-intelligence/police-take-down-chaos-ransomware-arrest-4)

- Source: Dark Reading | Published: 2026-12-11T21:13:30.000Z | Severity: Critical | Anchor: [#reporting-86f65183bf9f](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-86f65183bf9f) | Categories: Ransomware
- Summary: It's the group's second takedown in two years. This time authorities seized less money but managed to apprehend a handful of members.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 17. [Ryanair data breach at payment provider impacts 500,000 passengers](https://www.bleepingcomputer.com/news/security/ryanair-data-breach-at-payment-provider-impacts-500-000-passengers/)

- Source: Bleeping Computer | Published: 2026-12-11T20:16:48.000Z | Severity: Critical | Anchor: [#reporting-1b26112c146f](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-1b26112c146f) | Categories: Data Breach
- Summary: Irish airline Ryanair has disclosed that a data breach at its third-party payment service provider, APEXX, exposed the personal information of approximately 500,000 passengers…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 18. [Logitech Harmony cloud outage leaves TV remotes unusable for days](https://www.bleepingcomputer.com/news/technology/logitech-harmony-cloud-outage-leaves-tv-remotes-unusable-for-days/)

- Source: Bleeping Computer | Published: 2026-12-11T19:28:28.000Z | Severity: Monitor | Anchor: [#reporting-cc540a0c6027](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-cc540a0c6027) | Categories: Cloud
- Summary: Logitech Harmony users have been experiencing a widespread cloud service outage since December 9, leaving many unable to use their universal remotes to control TVs, home theater systems, and other devices…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 19. [Understanding the IIS vulnerabilities: How they differ and what to fix](https://fieldeffect.com/blog/iis-vulnerabilities-differences-mitigations)

- Source: Field Effect | Published: 2026-12-11T19:04:53.000Z | Severity: Elevated | Anchor: [#reporting-a9151d7c942f](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-a9151d7c942f) | Categories: Vulnerability
- Summary: On December 8, 2026, Microsoft released security updates addressing two vulnerabilities affecting Internet Information Services (IIS) deployments:
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 20. [NemesIIS Exploits Using Cmd-X Headers For Command Execution - Moving back to Infocon "Green", (Fri, Dec 11th)](https://isc.sans.edu/diary/rss/33616)

- Source: SANS Internet Storm Center | Published: 2026-12-11T18:57:58.000Z | Severity: Monitor | Anchor: [#reporting-0338ff82f9ec](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-0338ff82f9ec)
- Summary: We decided to move the Infocon back to "Green". As always, we use the Infocon to alert to changes and to draw attention to issues requiring immediate action. At this point, "NemesIIS", "IIS2Bleed," and related issues have reached "steady state". We will keep monitoring and may move back to "Yellow" if there are significant new developments.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 21. [NemesIIS: Critical Unauthenticated Vulnerabilities in Microsoft IIS, ASP.NET Actively Exploited (Updated Dec 12)](https://unit42.paloaltonetworks.com/nemesiis-cve-2026-142748/)

- Source: Unit 42 | Published: 2026-12-11T18:38:29.000Z | Severity: Critical | Anchor: [#reporting-2e140b33a217](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-2e140b33a217) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-142748, CVE-2026-145705, CVE-2026-105519
- Summary: Analysis of Microsoft IIS flaws CVE-2026-142748 (NemesIIS), CVE-2026-145705 (IIS2Bleed) and CVE-2026-105519. Read the analysis and patching guidance. The post NemesIIS: Critical Unauthenticated Vulnerabilities in Microsoft IIS, ASP.NET Actively Exploited (Updated Dec 12) appeared first on Unit 42.
- Earlier related coverage (30d): [NemesIIS Update: What are our honeypots seeing so far (CVE-2026-142748), (Thu, Dec 10th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-bb433345cad3) (1d earlier, 2026-12-10, same CVE: CVE-2026-105519, CVE-2026-142748); [NemesIIS: How the campaign evolved](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-cc78b31bda3d) (1d earlier, 2026-12-11, same CVE: CVE-2026-142748); [Critical Vulnerability Impacting ASP.NET and .NET Framework Requires Immediate Patching](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-0578992c795c) (1d earlier, 2026-12-10, same CVE: CVE-2026-142748)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-142748)](https://sentryinsight.ricomanifesto.com/#cve-2026-142748), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 22. [NemesIIS Exploitation Surges as Attackers Hunt for ASP.NET Keys](https://www.darkreading.com/vulnerabilities-threats/nemesiis-exploitation-surges-attackers-asp-net-keys)

- Source: Dark Reading | Published: 2026-12-11T18:26:41.000Z | Severity: Elevated | Anchor: [#reporting-39a082dd1c14](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-39a082dd1c14) | Categories: Exploitation, Vulnerability
- Summary: The critical flaw impacting Microsoft Internet Information Services (IIS) has been exploited in several thousand attacks so far, and patching may not be enough to fully mitigate the threat.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 23. [GitHub Tightens Security For Development Workflows, But Threats Persist](https://www.darkreading.com/application-security/github-tightens-development-workflows-threats-persist)

- Source: Dark Reading | Published: 2026-12-11T18:24:17.000Z | Severity: Elevated | Anchor: [#reporting-0ba5e5d8c094](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-0ba5e5d8c094) | Categories: Exploitation
- Summary: GitHub closes one oft-exploited loophole in the workflow for public software repositories, but many still remain, experts say.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 24. [Czech government shuts down IT systems to contain cyberattack](https://www.bleepingcomputer.com/news/security/czech-government-shuts-down-it-systems-to-contain-cyberattack/)

- Source: Bleeping Computer | Published: 2026-12-11T18:20:25.000Z | Severity: Monitor | Anchor: [#reporting-7d1b3c3c2e08](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-7d1b3c3c2e08)
- Summary: The Ministry of the Interior in Czechia has taken its IT systems offline as a precaution after a cyberattack described as "very serious and powerful."…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 25. [Unpatched critical orjson Python library flaws allow code execution](https://www.bleepingcomputer.com/news/security/unpatched-critical-orjson-python-library-flaws-allow-code-execution/)

- Source: Bleeping Computer | Published: 2026-12-11T17:48:35.000Z | Severity: Critical | Anchor: [#reporting-4e4babceed0b](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-4e4babceed0b) | Categories: Exploitation, Vulnerability
- Summary: Multiple critical vulnerabilities in orjson, a popular Python library for processing JSON data, remain unpatched, and attackers could exploit them to escalate privileges, access sensitive information, and execute arbitrary code…
- Earlier related coverage (30d): [Python Library With 238 Million Monthly Downloads Has Unpatched Code Execution Flaws](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-7947fd21641a) (1d earlier, 2026-12-10, related: Python); [Q-Dir and DesktopOK Windows utilities compromised to push Python RAT](https://sentrydigest.ricomanifesto.com/archive/2026-11-28/#reporting-f8b6c594d05d) (13d earlier, 2026-11-28, related: Python)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 26. [FL Studio tells users 'please update' to fix code execution flaw](https://www.bleepingcomputer.com/news/security/fl-studio-tells-users-please-update-to-fix-code-execution-flaw/)

- Source: Bleeping Computer | Published: 2026-12-11T17:30:58.000Z | Severity: Elevated | Anchor: [#reporting-d0778446be3f](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-d0778446be3f) | Categories: Vulnerability
- Summary: Image-Line is emailing FL Studio users to install an 'important' security update fixing a code execution flaw in every version from FruityLoops 2.7 through 2026.1. Opening a crafted .flp project file can run code on a user's computer. The company says it had never seen a malicious project file until late 2026…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 27. [Police seize Chaos ransomware sites, confirm link to BlackSuit](https://www.bleepingcomputer.com/news/security/police-seize-chaos-ransomware-sites-confirm-link-to-blacksuit/)

- Source: Bleeping Computer | Published: 2026-12-11T17:09:20.000Z | Severity: Critical | Anchor: [#reporting-0d050d0a2e11](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-0d050d0a2e11) | Categories: Ransomware
- Summary: In a joint press release on December 8, the Oldenburg Public Prosecutor's Office and the Lower Saxony State Criminal Police Office (LKA) said investigators had continued monitoring the ransomware gang after the July 2025 BlackSuit takedown…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 28. [ShadowWraith & FrostyMorph: Reverse engineering Secret Blizzard’s .NET arsenal](https://www.microsoft.com/en-us/security/blog/2026/12/11/shadowwraith-frostymorph-reverse-engineering-secret-blizzards-net-arsenal/)

- Source: Microsoft Security | Published: 2026-12-11T17:00:00.000Z | Severity: Monitor | Anchor: [#reporting-370ab31be7e8](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-370ab31be7e8)
- Summary: To support their objective of gaining long-term access to target systems for intelligence collection, Russian state actor Secret Blizzard extensively uses sophisticated custom .NET-based espionage frameworks that incorporate modular architectures, layered communications, and custom obfuscation to maintain persistence and increase the complexity of analysis and detection. The post ShadowWraith & FrostyMorph: Reverse engineering Secret Blizzard’s .NET arsenal appeared first on Microsoft Security Blog.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 29. [Hackers Exploit Critical Vite Flaw to Deploy Havoc via Shellcode Hidden in Battery Chemistry Data](https://thehackernews.com/2026/12/hackers-exploit-critical-vite-flaw-to.html)

- Source: The Hacker News | Published: 2026-12-11T16:41:37.000Z | Severity: Elevated | Anchor: [#reporting-05135b739b79](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-05135b739b79) | Categories: Exploitation, Malware, Vulnerability | CVEs: CVE-2026-140097
- Summary: Threat actors have been observed exploiting a critical security flaw in Vite, a frontend build tool and development server, to deliver a Rust-based shellcode loader designed to deploy the Havoc command-and-control (C2) framework on compromised hosts. The vulnerability in question is CVE-2026-140097 (CVSS score: 9.1), an improper escaping vulnerability in Vite that could be exploited to achieve…
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-140097)](https://sentryinsight.ricomanifesto.com/#cve-2026-140097), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 30. [Exploit-Agnostic WebShell Detections: How Rapid7 Caught NemesIIS (CVE-2026-142748) on Day Zero](https://www.rapid7.com/blog/post/ra-exploit-agnostic-webshell-detections-how-rapid7-caught-nemesiis-cve-2026-142748-on-day-zero)

- Source: Rapid7 | Published: 2026-12-11T16:27:18.000Z | Severity: Critical | Anchor: [#reporting-7e666c856145](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-7e666c856145) | Categories: AI Security, Exploitation, Identity, Vulnerability | CVEs: CVE-2026-142748
- Summary: Overview On December 8, 2026, Microsoft published a security advisory for CVE-2026-142748 (NemesIIS), a critical unauthenticated remote code execution vulnerability affecting ASP.NET on Microsoft .NET Framework (CVSSv3.1 9.8, CWE-94). Following reports of in-the-wild exploitation on December 9 and its addition to the CISA Known Exploited Vulnerabilities (KEV) catalog, Rapid7 observed active exploitation across customer environments. Rapid7’s existing behavioral detections identified and escalated this activity from day zero without requiring CVE-specific rule updates. Across more than 80 customer incidents, detections including Webshell - Discovery and User Enumeration, Webshell - IIS Spawns CMD For Reconnaissance, and Webshell - Commands Launched by Webserver surfaced post-exploitation activity immediately following initial payload execution. (For full vulnerability details, affected product matrices, mitigation guidance, and indicators of compromise, refer to Rapid7’s Emergent Threat Response advisory on CVE-2026-142748.) Detection strategy Vulnerability disclosures and exploit chains evolve rapidly, yet post-exploitation tradecraft on compromised web servers remains consistent. Rather than relying solely on exploit-specific signatures or dynamic indicators of compromise (IOCs), Rapid7’s Threat Intelligence and Detection Engineering (TIDE) team anchors detection logic on web server processes spawning unexpected child shells and executing follow-on reconnaissance, staging, or external callback actions. Because these rules evaluate attacker behavior after code execution is achieved, detection coverage is already active when newly disclosed remote code execution vulnerabilities emerge. Across both Windows and Linux environments, TIDE also focuses on modeling scripted and AI-assisted attacker tradecraft. Threat actors increasingly leverage large language models (LLMs) and automated tooling to execute rapid, structured post-exploitation commands immediately after gaining a foothold. To detect these workflows without relying on static command strings, TIDE engineers multi-stage composite rules that correlate initial access with behavioral indicators such as automated command output delimiters, temporary-directory staging, host and SSH enumeration, credential harvesting, and out-of-band webhook or DNS callbacks. Technical analysis During the initial wave of NemesIIS exploitation, Rapid7 observed threat actors executing immediate command-line reconnaissance from compromised IIS worker processes (w3wp.exe) to verify code execution, inspect privilege context, and map network reachability. Three behavioral detections accounted for the majority of high-confidence escalations. Anchoring on the web server process boundary Under normal operation, web server processes such as w3wp.exe, httpd.exe, nginx.exe, apache, tomcat, and coldfusion.exe serve HTTP requests within their application runtime and rarely spawn interactive command interpreters (cmd.exe, powershell.exe, pwsh.exe) or standalone system discovery utilities. Scoping detection logic to child processes originating from web server parents filters out routine administrative activity while maintaining coverage across common web stacks. Webshell - Discovery and User Enumeration Immediately after achieving remote code execution, automated exploitation frameworks and human operators run local discovery commands to confirm execution and evaluate user privileges. During NemesIIS intrusions, Rapid7 observed threat actors executing whoami commands wrapped in custom output delimiters (such as cmd /c whoami&echo RCE: and NEMESIIS-RCE:) directly from the web application context. Webshell - Discovery and User Enumeration monitors Windows web server processes (w3wp.exe, apache, tomcat, nginx.exe, httpd.exe, coldfusion.exe) spawning command shells (cmd.exe, powershell.exe, pwsh.exe) or native discovery binaries (whoami.exe, quser.exe) to execute situational awareness commands: Identity and active session checks: Execution of whoami or quser to determine current privilege levels and logged-on user sessions. Local and domain account enumeration: Invocations of net or net1 querying local or domain users and administrative groups (net user, net group, administrators, /domain). Host and OS profiling: PowerShell invocations running systeminfo to inspect operating system build details and patch levels. Webshell - IIS Spawns CMD For Reconnaissance Where broad web server rules cover multiple server daemons, Webshell - IIS Spawns CMD For Reconnaissance targets IIS-specific post-exploitation behavior in which w3wp.exe spawns cmd.exe to map network interfaces, shares, or local IIS configuration: Network and host mapping: Command lines invoking ipconfig, whoami, or ping to verify local network interfaces and internal connectivity. Share and domain discovery: Execution of net view, net share, net computer, net config, or net user (excluding administrative account modification flags) to enumerate accessible network resources. IIS configuration inspection: Invocations of appcmd.exe from w3wp.exe to inspect application pools, sites, or bindings, while excluding routine maintenance operations such as application pool recycling or standard site listing. Webshell - Network Utility Launched by Web Server During early exploitation waves of newly disclosed vulnerabilities, threat actors and scanning frameworks frequently use native network utilities as low-friction proof-of-execution checks and out-of-band (OOB) validation mechanisms. Webshell - Network Utility Launched by Web Server detects Windows web server processes launching ping or nslookup via the command line. In the wild, payloads commonly invoke nslookup against actor-controlled domains to confirm blind remote code execution via DNS queries, or ping to verify egress and internal lateral reachability. Detection rule Parent process scope Targeted post-exploitation behavior Webshell - Discovery and User Enumeration w3wp.exe, apache, tomcat, nginx.exe, httpd.exe, coldfusion.exe Privilege, session, domain group, and OS profiling (whoami, quser, net user/group, systeminfo) Webshell - IIS Spawns CMD For Reconnaissance w3wp.exe spawning cmd.exe Network and share enumeration (ipconfig, net view/share/computer) and non-routine appcmd.exe inspection Webshell - Network Utility Launched by Web Server w3wp.exe, apache, tomcat, nginx.exe, httpd.exe, coldfusion.exe Out-of-band DNS callbacks and reachability probing (nslookup, ping) Rapid7 customers InsightIDR and Managed Detection and Response InsightIDR and Managed Detection and Response customers receive out-of-the-box behavioral detection coverage across Windows and Linux web environments. Rapid7 recommends installing the Insight Agent on all applicable internet-facing web servers to ensure full visibility into process creation telemetry, alongside applying Microsoft’s security updates for CVE-2026-142748. Active behavioral WebShell detections deployed across customer environments include: Windows OS Webshell - Discovery and User Enumeration Webshell - IIS Spawns CMD For Reconnaissance Webshell - Network Utility Launched by Web Server WebShell - Suspicious Execution with Webhook DNS Callback Webshell - Commands Launched by Webserver Linux OS WebShell - AI Smells Post-Exploitation WebShell - Java Staging and Post-Exploitation WebShell - Linux Reconnaissance and Network Discovery WebShell - System Enumeration and Credential Harvesting…
- Earlier related coverage (30d): [NemesIIS: How the campaign evolved](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-cc78b31bda3d) (1d earlier, 2026-12-11, same CVE: CVE-2026-142748); [Critical Vulnerability Impacting ASP.NET and .NET Framework Requires Immediate Patching](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-0578992c795c) (1d earlier, 2026-12-10, same CVE: CVE-2026-142748); [Critical ASP.NET NemesIIS Flaw Under Mass Exploitation, Impacting Over 2,200 Hosts](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-07d2bfde15b0) (1d earlier, 2026-12-10, same CVE: CVE-2026-142748)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-142748)](https://sentryinsight.ricomanifesto.com/#cve-2026-142748), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 31. [Preventing Active NemesIIS (CVE-2026-142748) Exploitation with the Wiz Runtime Sensor](https://www.wiz.io/blog/blocking-active-nemesiis-exploitation-with-the-wiz-sensor)

- Source: Wiz Research | Published: 2026-12-11T16:13:38.000Z | Severity: Elevated | Anchor: [#reporting-dffa5176fdbf](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-dffa5176fdbf) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-142748
- Summary: Stop active NemesIIS exploitation attempts in real time and keep your IIS workloads online while your team patches and reboots.
- Earlier related coverage (30d): [NemesIIS: How the campaign evolved](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-cc78b31bda3d) (1d earlier, 2026-12-11, same CVE: CVE-2026-142748); [Critical Vulnerability Impacting ASP.NET and .NET Framework Requires Immediate Patching](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-0578992c795c) (1d earlier, 2026-12-10, same CVE: CVE-2026-142748); [Critical ASP.NET NemesIIS Flaw Under Mass Exploitation, Impacting Over 2,200 Hosts](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-07d2bfde15b0) (1d earlier, 2026-12-10, same CVE: CVE-2026-142748)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-142748)](https://sentryinsight.ricomanifesto.com/#cve-2026-142748), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 32. [Ahead of the deadline: How Cloudflare is upgrading your domain's cryptography](https://blog.cloudflare.com/pq-your-domain/)

- Source: Cloudflare Security | Published: 2026-12-11T15:59:41.000Z | Severity: Monitor | Anchor: [#reporting-136ecec649a4](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-136ecec649a4) | Categories: Cryptography
- Summary: Newly disclosed cryptographic weaknesses are driving an urgent migration to post-quantum cryptography, and browsers will start rejecting P-256 CA keys starting in March 2027. Here is how Cloudflare is protecting your domains today and steps you can take for better security.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 33. [Telecom is a Production System: Closing the Enterprise Security Blind Spot](https://www.bleepingcomputer.com/news/security/telecom-is-a-production-system-closing-the-enterprise-security-blind-spot/)

- Source: Bleeping Computer | Published: 2026-12-11T15:01:11.000Z | Severity: Elevated | Anchor: [#reporting-99b292fc730d](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-99b292fc730d) | Categories: Cloud, Identity
- Summary: Enterprises invest heavily in securing endpoints, cloud infrastructure, and identity systems, yet mobile networks remain a significant security blind spot. Learn why businesses need to treat mobile connectivity as critical infrastructure and how to defend against threats at the carrier level…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 34. [Introducing Wiz Supply Chain Gateway](https://www.wiz.io/blog/introducing-wiz-supply-chain-gateway)

- Source: Wiz Research | Published: 2026-12-11T14:08:14.000Z | Severity: Elevated | Anchor: [#reporting-83368c0fcafd](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-83368c0fcafd) | Categories: AI Security, Supply Chain
- Summary: AI coding agents install open-source packages at machine speed, creating new supply chain risks. Learn how Wiz Supply Chain Gateway blocks malicious npm and PyPI packages at install time using your policies and Wiz threat intelligence.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 35. [Shadow AI: How MSPs Lead the AI Security Conversation](https://www.huntress.com/blog/shadow-ai-msp-security-conversation)

- Source: Huntress | Published: 2026-12-11T14:00:00.000Z | Severity: Monitor | Anchor: [#reporting-fbd865ce158a](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-fbd865ce158a) | Categories: AI Security
- Summary: Shadow AI is putting your clients' data at risk. Learn how MSPs can start the AI governance conversation and become the guardrail clients need.
- Handoffs: [GRCInsight (general report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 36. [2027 Cybersecurity Predictions: AI, Attackers, and Exposure](https://www.rapid7.com/blog/post/it-2027-cybersecurity-predictions-ai-attackers-exposure)

- Source: Rapid7 | Published: 2026-12-11T14:00:00.000Z | Severity: Elevated | Anchor: [#reporting-292568bfb2dd](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-292568bfb2dd) | Categories: AI Security, Exploitation, Vulnerability
- Summary: As AI gains more authority inside organizations and accelerates vulnerability discovery, security leaders face decisions that reach well beyond adopting new technology. They need to establish what automated systems can do, recognize attacks carried out through legitimate access, and respond to emerging vulnerabilities without creating unnecessary disruption. Rapid7’s 2027 Security Predictions webinar brought together Sabeen Malik, Christiaan Beek, and Rik Ferguson, hosted by cybersecurity journalist Dan Raywood, to explore those challenges. Now available on demand, the session connects changes in the threat landscape with practical questions about governance, defensive priorities, and business risk, offering a useful starting point for the year ahead. Watch the 2027 Security Predictions webinar on demand 1. We upgraded the engine. We forgot the brakes. As AI agents gain autonomy and access faster than controls keep pace, boards will demand enforceable permissions, clear ownership, and tested ways to stop them. Giving an agent responsibility for a business process raises questions about who understands its actions and who can intervene. The challenge becomes more complex when agents have different roles, permissions, and consequences for failure. The webinar explores where oversight needs to become enforceable control, and why an “AI kill switch” leaves some important questions unanswered. 2. Who they are matters less than what they do. As attackers share tools and exploit legitimate accounts, defenders will increasingly prioritize observed behavior over actor attribution. Knowing a group’s name offers limited guidance when that group can pursue different objectives against different victims. Understanding the activity unfolding in your environment gives you a stronger basis for deciding how to respond. The session examines where attribution still adds value and how to judge whether threat intelligence provides information your team can act on. 3. Find faster. Fix smarter. Agent-driven vulnerability discovery will outpace traditional feeds, making continuous exposure assessment essential for deciding what matters and what to fix. Faster discovery also puts pressure on the people and processes responsible for assessing findings and testing changes. An urgent response can carry business consequences of its own, particularly when services support customers or partners. The webinar explores how to make those decisions with greater confidence, including why a vulnerability can cause commercial damage without ever being successfully exploited. Bring a clearer set of priorities into 2027 Across these predictions, familiar security responsibilities take on greater urgency: setting boundaries around access, recognizing harmful behavior, and understanding the consequences of action. AI increases the speed and scale at which those responsibilities must be fulfilled, while leaving organizations accountable for the outcomes. Watch Rapid7’s 2027 Security Predictions webinar to explore the reasoning behind the forecasts and identify where your approach to AI oversight, threat intelligence, and exposure assessment may need to evolve.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (general report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 37. [CISO AI Bootcamp: Applications Open for the February 2027 Cohort](https://socradar.io/blog/ciso-ai-bootcamp-february-2027-cohort/)

- Source: SOCRadar | Published: 2026-12-11T13:58:11.000Z | Severity: Monitor | Anchor: [#reporting-9d34740f521d](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-9d34740f521d) | Categories: AI Security
- Summary: AI adoption decisions sit with security leadership. Which agents get access to which tools, how MCP connections are approved, who owns non-human identities, and what goes to the board as an AI security policy are governance and risk decisions. Most of them reach the CISO’s desk before there is a playbook for them. SOCRadar’s CISO…
- Handoffs: [GRCInsight (general report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 38. [SOCRadar Halo Integration: Turn Alarms Into HaloPSA and HaloITSM Tickets](https://socradar.io/blog/socradar-halo-integration/)

- Source: SOCRadar | Published: 2026-12-11T13:44:01.000Z | Severity: Monitor | Anchor: [#reporting-db927f8e3566](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-db927f8e3566)
- Summary: The new SOCRadar Halo integration sends SOCRadar alarms straight into HaloPSA, HaloITSM and HaloCRM. Each alarm becomes a ticket on the right customer, and when your analyst makes a call in Halo, the decision flows back to SOCRadar. The Gap Between Finding a Threat and Working It SOCRadar spots the threat: an impersonating domain, a…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 39. [Hackers Begin Probing Microsoft IIS2Bleed Flaw as NemesIIS Attacks Hit Over 3,200 Servers](https://thehackernews.com/2026/12/hackers-begin-probing-microsoft.html)

- Source: The Hacker News | Published: 2026-12-11T13:37:18.000Z | Severity: Critical | Anchor: [#reporting-c88ce3ac6b97](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-c88ce3ac6b97) | Categories: Data Breach, Exploitation, Vulnerability | CVEs: CVE-2026-145705
- Summary: Threat actors have been observed probing for a newly patched Microsoft HTTP.sys vulnerability called IIS2Bleed, according to Previdian. The threat intelligence firm said it detected activity targeting CVE-2026-145705 (CVSS score: 7.5) against its decoy honeypots. The vulnerability is a high-severity out-of-bounds read in the Windows HTTP.sys driver that could be exploited to leak the contents…
- Earlier related coverage (30d): [IIS2Bleed (CVE-2026-145705) Leaks IIS machineKeys, Opens Path to RCE](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-43396aac61ac) (1d earlier, 2026-12-10, same CVE: CVE-2026-145705); [Windows IIS2Bleed flaw lets hackers steal ASP.NET keys, gain RCE](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-c9e11de9164c) (2d earlier, 2026-12-09, same CVE: CVE-2026-145705); [IIS2Bleed: Researchers Turn 7.5-Rated Windows Flaw Into Unauthenticated RCE on IIS Servers](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-3afb3ea31079) (2d earlier, 2026-12-09, related: HTTP.sys, IIS2Bleed)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-145705)](https://sentryinsight.ricomanifesto.com/#cve-2026-145705), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 40. [U.S. Government Hit by NemesIIS (CVE-2026-142748) Hours After PoC](https://socradar.io/blog/us-government-exploitation-nemesiis-cve-2026-142748/)

- Source: SOCRadar | Published: 2026-12-11T13:32:58.000Z | Severity: Elevated | Anchor: [#reporting-e1ef399eb32d](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-e1ef399eb32d) | Categories: Vulnerability | CVEs: CVE-2026-142748
- Summary: Update · December 12, 2026 The operator kept working after our first analysis, and files written through December 11 raise the counts in this post. The logs now record 150 webshells on 92 hosts at 78 organizations, up from 83 hosts at 65 organizations, and SYSTEM-level execution on 38 hosts, up from 25. Code also…
- Earlier related coverage (30d): [NemesIIS: How the campaign evolved](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-cc78b31bda3d) (1d earlier, 2026-12-11, same CVE: CVE-2026-142748); [Critical Vulnerability Impacting ASP.NET and .NET Framework Requires Immediate Patching](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-0578992c795c) (1d earlier, 2026-12-10, same CVE: CVE-2026-142748); [Critical ASP.NET NemesIIS Flaw Under Mass Exploitation, Impacting Over 2,200 Hosts](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-07d2bfde15b0) (1d earlier, 2026-12-10, same CVE: CVE-2026-142748)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-142748)](https://sentryinsight.ricomanifesto.com/#cve-2026-142748), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 41. [Sanctioned Exchange Cryptomus Rebrands, Embraces Botnet Model](https://krebsonsecurity.com/2026/12/sanctioned-exchange-cryptomus-rebrands-embraces-botnet-model/)

- Source: Krebs on Security | Published: 2026-12-11T13:07:34.000Z | Severity: Elevated | Anchor: [#reporting-351cb2b1df9c](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-351cb2b1df9c) | Categories: AI Security, Malware
- Summary: Cryptomus, a cybercrime-friendly cryptocurrency exchange recently sanctioned by the United Kingdom for processing billions of dollars in transactions benefiting Russian banks, is now undertaking its fifth reincarnation. In the weeks since the U.K. sanctions, Cryptomus -- currently transitioning to a new brand name "Enigmoss" -- has adopted a botnet-like infrastructure that can rapidly swap in a new customer-facing storefront and brand if the exchange's domains are seized or sanctioned.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 42. [Inside Pentera Apps: How an AI Agent Reasons Through an Attack](https://thehackernews.com/2026/12/inside-pentera-apps-how-ai-agent.html)

- Source: The Hacker News | Published: 2026-12-11T12:40:00.000Z | Severity: Monitor | Anchor: [#reporting-1e5efaf186f3](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-1e5efaf186f3) | Categories: AI Security
- Summary: Everything looked right. A television was listed at $599.99, the shopping cart showed the correct price, and checkout worked the way it should. But an AI agent testing the retail site challenged whether checkout would accept a different price supplied by the customer. It placed an order for 1 cent, and the store confirmed it. The investigation was part of a 202-minute assessment by Pentera…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 43. [The Best Gift You Can Give This Holiday Season: A Secure Network, (Thu, Dec 10th)](https://isc.sans.edu/diary/rss/33604)

- Source: SANS Internet Storm Center | Published: 2026-12-11T12:37:07.000Z | Severity: Critical | Anchor: [#reporting-31f4553f1469](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-31f4553f1469) | Categories: Exploitation, Vulnerability | CVEs: CVE-2024-12847
- Summary: Back in January 2025, I wrote a diary about a 12-year-old Netgear router vulnerability being actively exploited in the wild to install a Monero cryptocurrency miner [1]. The vulnerability was first disclosed in May 2013, but its CVE entry (CVE-2024-12847, CVSS 3.1 score 9.8) was formally assigned only on 10 January 2025. I wrapped up that diary by reminding everyone to take a moment to ensure their routers are up to date.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 44. [A Hat Tip to Dr. Johannes Ullrich, (Fri, Dec 11th)](https://isc.sans.edu/diary/rss/33608)

- Source: SANS Internet Storm Center | Published: 2026-12-11T12:00:14.000Z | Severity: Elevated | Anchor: [#reporting-58ac86ccbffe](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-58ac86ccbffe) | Categories: Identity, Vulnerability
- Summary: As many readers will have noticed from the various diaries posted since the start of December 2026, Dr. Johannes Ullrich will retire and step down as Director of the Internet Storm Center on December 31, 2026. It is my turn to be on duty today, and it is a privilege to share my reflections as an ISC Handler. This diary entry is not about vulnerabilities, phishing emails, or shenanigans on the Internet. It is a thank-you note, of sorts, to the person who shaped how I approach this craft, and by extension, how the diary you are reading came to exist at all.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 45. [GitHub Confirms Enterprise Customer Data Exposure in Breach of About 4,300 Internal Repositories](https://thehackernews.com/2026/12/github-confirms-enterprise-customer.html)

- Source: The Hacker News | Published: 2026-12-11T12:00:03.000Z | Severity: Critical | Anchor: [#reporting-b9586032f91b](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-b9586032f91b) | Categories: Data Breach, Supply Chain
- Summary: The May supply chain attack on GitHub exposed information that some of its enterprise customers had supplied to the company. The theft is now put at about 4,300 internal repositories, around 500 more than first reported. Affected customers were notified yesterday, when the Microsoft-owned developer platform published the findings of its completed review. That information sat in the company's…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)
