# SentryDigest

Clean Markdown twin of the current SentryDigest cybersecurity briefing.

- Canonical URL: https://sentrydigest.ricomanifesto.com/
- Issue Date: 2026-12-14
- Issue URL: https://sentrydigest.ricomanifesto.com/archive/2026-12-14/
- Last Updated: 2026-12-14T18:11:44.314Z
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
- Contributing sources: 10

- Krebs on Security: quiet (quiet for 3d, last contributed 2026-12-11T13:07:34.000Z)
- The Hacker News: active (16 items)
- Bleeping Computer: active (13 items)
- Dark Reading: active (2 items)
- CISA Cybersecurity Advisories: active (1 items)
- Google Project Zero: quiet (quiet for 4d, last contributed 2026-12-10T08:00:00.000Z)
- Microsoft Security: active (2 items)
- Cloudflare Security: active (1 items)
- Trail of Bits: quiet (quiet for 4d, last contributed 2026-12-10T12:00:00.000Z)
- SANS Internet Storm Center: active (3 items)
- SentinelOne Labs: quiet (quiet for 12d, last contributed 2026-12-02T14:00:03.000Z)
- Huntress: active (2 items)
- watchTowr Labs: stale (quiet for 38d, last contributed 2026-11-05T21:19:58.000Z)
- VulnCheck: quiet (quiet for 4d, last contributed 2026-12-10T00:00:00.000Z)
- SOCRadar: active (4 items)
- Rapid7: active (1 items)
- GreyNoise: quiet (quiet for 5d, last contributed 2026-12-09T00:00:00.000Z)
- Unit 42: quiet (quiet for 2d, last contributed 2026-12-11T18:38:29.000Z)
- Wiz Research: quiet (quiet for 3d, last contributed 2026-12-11T16:13:38.000Z)
- Field Effect: quiet (quiet for 2d, last contributed 2026-12-11T19:04:53.000Z)

## Cross-Report Context

- SentryInsight: mode `current`, report date `2026-12-14`, generated `2026-12-14T12:29:56Z`, checked `2026-12-14T18:11:34.834Z` ([https://sentryinsight.ricomanifesto.com/](https://sentryinsight.ricomanifesto.com/))
- GRCInsight: mode `current`, report date `2026-12-14`, generated `2026-12-14T12:32:12.654736Z`, checked `2026-12-14T18:11:35.432Z` ([https://grcinsight.ricomanifesto.com/](https://grcinsight.ricomanifesto.com/))
- SentrySearch: search and verification workspace ([https://sentrysearch.ricomanifesto.com/](https://sentrysearch.ricomanifesto.com/))
- Security & GRC Notes: email briefings combining active exploitation, governance shifts, and security radar ([https://newsletter.ricomanifesto.com/](https://newsletter.ricomanifesto.com/))

## Active Exploitation Signals

Signals fuse deterministic public catalogs (CISA KEV, ENISA EUVD, FIRST EPSS) with multi-source reporting velocity across the 14-day digest window. Tiers prioritize defender review and do not assert unverified compromise.

- **CVE-2026-105519** (Going Wild (Mass Exploitation)): 5 publishers (7d) | 3 in 24h | MDR: CISA Cybersecurity Advisories, Microsoft Security, SANS Internet Storm Center, SOCRadar | CISA KEV | ENISA EUVD Exploited | EPSS 99.1% | CVSS 8.1 Pre-Auth | Active exploitation reported | Emergency mitigation | PoC / Weaponization | Supporting items: [Microsoft Security: Critical ASP.NET and IIS vulnerabilities: Exploitation, mitigation, and Microsoft guidance](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-2db0cc67e949); [SOCRadar: CVE-2026-105519: Microsoft Patches Exploited IIS Zero-Day](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-aff60341f8be); [The Hacker News: Microsoft Issues Emergency Patch for Another Actively Exploited IIS RCE Vulnerability](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-95ba4e296d00); [SANS Internet Storm Center: NemesIIS Update: What are our honeypots seeing so far (CVE-2026-142748), (Thu, Dec 10th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-bb433345cad3); [CISA Cybersecurity Advisories: CISA Adds Four Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-dc2b27ca8fad)
  - Discovery leads (unverified): [learn.microsoft.com: Microsoft Defender alerts](https://learn.microsoft.com/defender-endpoint/investigate-alerts) (vendor_advisory_or_waf); [learn.microsoft.com: internet-facing and business-critical servers](https://learn.microsoft.com/defender-endpoint/investigate-machines) (vendor_advisory_or_waf); [learn.microsoft.com: Microsoft Defender Vulnerability Management](https://learn.microsoft.com/defender-vulnerability-management/tvm-remediation) (vendor_advisory_or_waf); [learn.microsoft.com: Microsoft 365 Copilot AI security documentation](https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-ai-security) (vendor_advisory_or_waf); [learn.microsoft.com: securing Copilot Studio agents with Microsoft Defender](https://learn.microsoft.com/en-us/defender-cloud-apps/ai-agent-protection) (vendor_advisory_or_waf); [learn.microsoft.com: Prompt injection protection in Microsoft Defender for Office 365](https://learn.microsoft.com/en-us/defender-office-365/step-by-step-guides/prompt-injection-protection-defender-for-office-365) (vendor_advisory_or_waf); [learn.microsoft.com: CompilationSection.UrlLinePragmas](https://learn.microsoft.com/en-us/dotnet/api/system.web.configuration.compilationsection.urllinepragmas?view=netframework-4.8.1) (vendor_advisory_or_waf); [learn.microsoft.com: AppContextSwitchOverrides](https://learn.microsoft.com/en-us/dotnet/framework/configure-apps/file-schema/runtime/appcontextswitchoverrides-element) (vendor_advisory_or_waf)
- **CVE-2026-142748** (Going Wild (Mass Exploitation)): 13 publishers (7d) | MDR: CISA Cybersecurity Advisories, GreyNoise, Huntress, Microsoft Security, Rapid7, SANS Internet Storm Center, SOCRadar, Unit 42 | CISA KEV (Ransomware Known) | ENISA EUVD Exploited | EPSS 100.0% | CVSS 9.8 Pre-Auth | Active exploitation reported | Emergency mitigation | PoC / Weaponization | Supporting items: [The Hacker News: Etherscan Says Attackers Exploited ASP.NET and IIS Flaws to Breach Some Servers](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-891a414a1001); [SOCRadar: Global NemesIIS (CVE-2026-142748) Campaign: AI-Aided Operator Hits 532 IIS Servers in 56 Countries](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-363bc954fdaf); [Huntress: Exploitation of NemesIIS (CVE-2026-142748) Targets IIS Servers Running ASP.NET](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-43711e9b8a94); [Microsoft Security: Critical ASP.NET and IIS vulnerabilities: Exploitation, mitigation, and Microsoft guidance](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-2db0cc67e949); [SOCRadar: Global NemesIIS Pandemic Infects 532 Servers in 56 Countries](https://sentrydigest.ricomanifesto.com/archive/2026-12-12/#reporting-3161731cc3cb)
  - Discovery leads (unverified): [learn.microsoft.com: Microsoft Defender alerts](https://learn.microsoft.com/defender-endpoint/investigate-alerts) (vendor_advisory_or_waf); [learn.microsoft.com: internet-facing and business-critical servers](https://learn.microsoft.com/defender-endpoint/investigate-machines) (vendor_advisory_or_waf); [learn.microsoft.com: Microsoft Defender Vulnerability Management](https://learn.microsoft.com/defender-vulnerability-management/tvm-remediation) (vendor_advisory_or_waf); [learn.microsoft.com: Microsoft 365 Copilot AI security documentation](https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-ai-security) (vendor_advisory_or_waf); [learn.microsoft.com: securing Copilot Studio agents with Microsoft Defender](https://learn.microsoft.com/en-us/defender-cloud-apps/ai-agent-protection) (vendor_advisory_or_waf); [learn.microsoft.com: Prompt injection protection in Microsoft Defender for Office 365](https://learn.microsoft.com/en-us/defender-office-365/step-by-step-guides/prompt-injection-protection-defender-for-office-365) (vendor_advisory_or_waf); [learn.microsoft.com: CompilationSection.UrlLinePragmas](https://learn.microsoft.com/en-us/dotnet/api/system.web.configuration.compilationsection.urllinepragmas?view=netframework-4.8.1) (vendor_advisory_or_waf); [learn.microsoft.com: AppContextSwitchOverrides](https://learn.microsoft.com/en-us/dotnet/framework/configure-apps/file-schema/runtime/appcontextswitchoverrides-element) (vendor_advisory_or_waf)
- **CVE-2026-140097** (Going Wild (Mass Exploitation)): 2 publishers (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 91.6% | CVSS 9.1 Pre-Auth | Active exploitation reported | PoC / Weaponization | Supporting items: [The Hacker News: Attackers Exploit Critical Vite Bug to Plant Backdoor Targeting Claude Code and Codex](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-7bb9572f2d6a); [The Hacker News: Hackers Exploit Critical Vite Flaw to Deploy Havoc via Shellcode Hidden in Battery Chemistry Data](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-05135b739b79); [CISA Cybersecurity Advisories: CISA Adds One Known Exploited Vulnerability to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-747319368ff0)

## Briefing Items

### 1. [Building for the next era: Updates to Cloudflare’s Privacy Policy and Subscription Agreements](https://blog.cloudflare.com/terms-and-privacy-policy-update/)

- Source: Cloudflare Security | Published: 2026-12-14T17:16:25.000Z | Severity: Monitor | Anchor: [#reporting-44f76aa0187c](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-44f76aa0187c) | Categories: AI Security, Compliance
- Summary: AI-driven attacks now move in minutes. We’ve updated our agreements, including to clarify how we power real-time defenses while keeping our customer privacy commitments intact.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (general report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 2. [Microsoft 365 Flaw Let Attackers Spoof Over 100 Brands and Bypass Email Authentication](https://thehackernews.com/2026/12/microsoft-365-flaw-let-attackers-spoof.html)

- Source: The Hacker News | Published: 2026-12-14T17:01:55.000Z | Severity: Elevated | Anchor: [#reporting-89f4fff0c56d](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-89f4fff0c56d) | Categories: Vulnerability
- Summary: Attackers impersonated over 100 trusted brands, including GitHub, Cisco, Accenture, Hilton, American Airlines, and UBS, in an active malicious campaign that abused Microsoft 365 to bypass email authentication checks and land on users' inboxes. The campaign, which started in October 2026, has been codenamed SoftSeal by Guardio. The activity is estimated to have sent tens of millions of fully…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 3. [NIC Inventory Model: Vulnerability Data that Keeps Pace with Changing Networks](https://www.rapid7.com/blog/post/pt-nic-inventory-model-vulnerability-data-keeps-pace-with-changing-networks)

- Source: Rapid7 | Published: 2026-12-14T16:57:52.000Z | Severity: Elevated | Anchor: [#reporting-aff40d44b7df](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-aff40d44b7df) | Categories: AI Security, Compliance, Identity, Vulnerability
- Summary: Networks don’t stand still. Operating systems rename interfaces, laptops move between docking stations, and network adapters get replaced. Each change can leave a vulnerability finding attached to an interface that no longer exists: an orphaned vulnerability. With the 8.64 release, Rapid7 vulnerability management introduces the NIC Inventory Model. On every authenticated scan, it refreshes each asset’s inventory of network interfaces, recognizes when an interface is gone, and closes the findings left behind. Your vulnerability data stays in line with your environment, and asset history is maintained. What is an orphaned vulnerability? An orphaned vulnerability is an open finding that can no longer be re-checked, because the network interface it was recorded on has disappeared from the asset. Rapid7 vulnerability management solutions track each finding down to the network interface, port, and protocol where it was found. That precision helps you determine exactly where a vulnerability exists, even as the environment changes, which is especially useful in situations where a service is vulnerable on one interface but not on another. Interfaces change identity in everyday operations, for example when: The operating system renames an interface, such as eth0 becoming ens5. A Windows network adapter’s ID (GUID) changes. A laptop moves to a different docking station or USB network adapter. A network card is replaced or removed. After such a change, scan results are recorded against the interface that exists now, while the finding on the old interface has nothing left to be checked against. The NIC Inventory Model closes that gap. Why it matters to security leaders Every remediation SLA, risk score, and board report starts from the same place: the list of open findings. When that list carries findings from interfaces that no longer exist, teams spend investigating findings no scan can re-check, instead of reducing risk." The NIC Inventory Model keeps that list aligned with each asset’s current network interfaces, and introduces the following benefits: More accurate counts Vulnerability counts, risk scores and dashboards no longer carry findings from interfaces that are gone. SLA reporting that reflects current interfaces Findings on interfaces that no longer exist close instead of aging into SLA exceptions. History that stays intact There’s no need to delete and rescan assets because scan history and tags are preserved. A cleaner baseline for leadership reporting The metrics your program reports on start from findings that reflect today’s interfaces. What it means for your team Vulnerability management administrators can stop deleting and rescanning assets, or raising SLA exceptions, to clear findings left on interfaces that no longer exist. Security analysts can enjoy fewer stale findings in your queue, so attention goes to findings that reflect the current environment. Risk and compliance teams enjoy SLA reporting without exceptions raised for findings on interfaces that no longer exist. IT and infrastructure teams see that findings left behind by OS upgrades, hardware refreshes and docking-station swaps close on the next authenticated scan. How does the NIC Inventory Model work? The scan engine reports every interface. During an authenticated scan, it lists the network interfaces on the asset (virtual, loopback, bonded and disabled included) and reports whether the list is complete. The Security Console compares that list with the interfaces it has on record for the asset. Findings on interfaces that are no longer present are closed. Interfaces still reported with an IPv4 address keep their findings, except in the closed-port case below. It also resolves two related cases: Closed ports If a port is no longer open on the asset’s primary interface (the interface whose address was scanned), findings on that port are closed. Duplicate findings A finding recorded with no interface, typically from mixing unauthenticated and authenticated scans, is closed when the same vulnerability is recorded on a named interface with the same port and protocol. There are no new screens, statuses or reports. Closed findings drop out of your existing vulnerability lists, dashboards, reports and risk scores. Findings are closed, not deleted, so the asset’s history is preserved. How does it avoid closing real vulnerabilities? When in doubt, findings stay open. The NIC Inventory Model closes findings only during an authenticated scan, and only when the evidence is complete. It is built to favor keeping a stale finding open over closing one that is still real. Findings are closed only after an authenticated scan confirms a complete interface list. If a credential fails or the list is incomplete, nothing is closed. No closures from unauthenticated scans, either, because they can’t see an asset’s full interface list. In addition, each interface is evaluated separately – a finding on one interface is never closed because it is missing from another interface on the same port. Finally, failures are contained. If a closure fails, those closures are rolled back and the scan still completes. They are evaluated again on the next authenticated scan. Every closure stores the reason it happened, which Rapid7 Support can retrieve. What does the NIC Inventory Model cover? Scenario Behavior Interface renamed, replaced, removed, or given a new Windows adapter ID Findings on the old interface are closed. Applies to primary and additional interfaces. Port closed on the asset’s primary interface Findings on that port are closed Duplicate findings from mixing unauthenticated and authenticated scans The duplicate is closed Port closed on an additional (non-primary) interface Findings stay open Service listening on all interfaces (0.0.0.0 or ::) Findings stay open Asset with more than 256 network interfaces Findings stay open Rapid7 Agent findings are not recorded per network interface, so they don’t create this kind of orphan, and the NIC Inventory Model does not apply to them. How do I get Rapid7's NIC Inventory Model? The NIC Inventory Model is included in release 8.64 of the Security Console and Scan Engine. It is generally available and turned off by default. Already using InsightVM or Nexpose? Upgrade to 8.64 and contact Rapid7 Support to get steps to turn it on for your Security Console. Once it is turned on, existing orphaned findings close on each asset’s next authenticated scan. There is no bulk cleanup job, and the cleanup itself needs no maintenance window. Assets that are not rescanned with authentication keep their existing findings.
- Earlier related coverage (30d): [Post-quantum Readiness Starts With Visibility: What Rapid7 Vulnerability Management Can Already Show You](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-0dc3bec0db5c) (3d earlier, 2026-12-11, related: Engine, Rapid7, Scan)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (general report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 4. [Police Seize Over 300 Servers and Domains, €3 Million in Akira Ransomware Takedown](https://thehackernews.com/2026/12/police-seize-over-300-servers-and.html)

- Source: The Hacker News | Published: 2026-12-14T16:52:05.000Z | Severity: Critical | Anchor: [#reporting-8c8f2f3fb2bf](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-8c8f2f3fb2bf) | Categories: Ransomware
- Summary: An international law enforcement operation has announced the takedown of infrastructure operated by Akira, a notorious ransomware group responsible for hundreds of victims globally and hundreds of millions of dollars in extorted funds. The effort, carried out on December 9, 2026, also led to the arrest of an individual in Romania in connection with operating a bulletproof hosting provider for…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 5. [Akira ransomware disrupted in global takedown of 300 servers, domains](https://www.bleepingcomputer.com/news/security/akira-ransomware-disrupted-in-global-takedown-of-300-servers-domains/)

- Source: Bleeping Computer | Published: 2026-12-14T16:36:17.000Z | Severity: Critical | Anchor: [#reporting-f78f25fc8e8c](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-f78f25fc8e8c) | Categories: Ransomware
- Summary: An international law enforcement operation targeting the Akira ransomware gang has led to the arrest of a suspected member in Romania, the seizure or disruption of more than 300 servers and domains, and the seizure of more than €3 million in cryptocurrency and fiat currency…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 6. [⚡ Recap: Microsoft IIS 0-Day, iPhone Spyware, Crypto Wallet Implants, Fake AI Tools and More](https://thehackernews.com/2026/12/recap-microsoft-iis-0-day-iphone.html)

- Source: The Hacker News | Published: 2026-12-14T15:37:39.000Z | Severity: Critical | Anchor: [#reporting-23ee196d7203](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-23ee196d7203) | Categories: AI Security, Cloud, Malware, Vulnerability
- Summary: A lot of security advice boils down to checking who sent you something. This week, that wouldn't have helped much. Attackers used a plugin’s own notice board to spread malicious code. A cloud service asked an AI assistant to send over private data from a user’s computer. Some hardware wallets had been tampered with before buyers even opened the box. And attackers used a company’s own bots to…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 7. [Shai-Hulud Returns, This Time Targeting AI Agents](https://www.darkreading.com/cyberattacks-data-breaches/shai-hulud-returns-targeting-ai-agents)

- Source: Dark Reading | Published: 2026-12-14T15:33:19.000Z | Severity: Elevated | Anchor: [#reporting-793f71b53c72](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-793f71b53c72) | Categories: AI Security, Supply Chain
- Summary: A variant of the supply chain worm has surfaced that targets AI coding agent configuration files, with more than 400 repositories across 50 GitHub accounts affected so far.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 8. [Backup is now a security control: Building the 2027 MSP stack](https://www.bleepingcomputer.com/news/security/backup-is-now-a-security-control-building-the-2027-msp-stack/)

- Source: Bleeping Computer | Published: 2026-12-14T15:01:11.000Z | Severity: Critical | Anchor: [#reporting-391332787282](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-391332787282) | Categories: Ransomware
- Summary: Ransomware attackers are targeting backup infrastructure to destroy recovery options before encrypting systems. Kaseya explains why MSPs must treat backups as a core security control and how integrating prevention, detection, and recovery can improve client resilience in 2027…
- Earlier related coverage (30d): [Hackers Target Acronis Backup Plugin for cPanel and WHM in Active Exploitation Campaign](https://sentrydigest.ricomanifesto.com/archive/2026-12-04/#reporting-7dc9a163ecc1) (10d earlier, 2026-12-04, related: Backup)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 9. [ShadowWraith: Microsoft Unpacks Secret Blizzard’s .NET Backdoor](https://socradar.io/blog/shadowwraith-secret-blizzard-net-backdoor/)

- Source: SOCRadar | Published: 2026-12-14T14:46:33.000Z | Severity: Elevated | Anchor: [#reporting-986f892c4f6b](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-986f892c4f6b) | Categories: Malware
- Summary: Microsoft has published a reverse-engineering breakdown of the ShadowWraith backdoor and two companion tools used by Secret Blizzard, a Russian state actor whose activity overlaps with the group widely known as Turla. The December 11, 2026 analysis covers ShadowWraith, a three-process framework called FrostyStash, and a shared obfuscation library named FrostyMorph. The common thread is…
- Earlier related coverage (30d): [ShadowWraith & FrostyMorph: Reverse engineering Secret Blizzard’s .NET arsenal](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-370ab31be7e8) (3d earlier, 2026-12-11, related: Blizzard, FrostyMorph, ShadowWraith)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 10. [Microsoft 365 flaw let hackers spoof 100+ brands in phishing emails](https://www.bleepingcomputer.com/news/security/microsoft-365-flaw-let-hackers-spoof-100-plus-brands-in-phishing-emails/)

- Source: Bleeping Computer | Published: 2026-12-14T14:04:56.000Z | Severity: Elevated | Anchor: [#reporting-bf1601f51e87](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-bf1601f51e87) | Categories: Exploitation, Identity, Vulnerability
- Summary: Attackers sent more than 10 million phishing emails impersonating well-known brands that passed Microsoft 365 email authentication checks by exploiting a flaw in the service dubbed SoftSeal…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 11. [Hostile Harbor Phishing Kit: Scripted Account Takeover | Huntress](https://www.huntress.com/blog/hostile-harbor-phishing-kit)

- Source: Huntress | Published: 2026-12-14T14:00:00.000Z | Severity: Elevated | Anchor: [#reporting-e5dc5938f3f6](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-e5dc5938f3f6) | Categories: Identity
- Summary: Huntress is tracking an AiTM phishing kit that relays MFA and enrolls its own authenticator within seconds. See how it works and how to defend against it.
- Earlier related coverage (30d): [43 Deepfake Fraud Statistics for 2027: Fake Faces, Real Fraud | Huntress](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-c295968e989f) (5d earlier, 2026-12-09, related: Huntress)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 12. [Researchers Identify Kryptos Logic as Supplier of Zero-Days Used in Predator Spyware Attacks](https://thehackernews.com/2026/12/researchers-identify-kryptos-logic-as.html)

- Source: The Hacker News | Published: 2026-12-14T13:16:33.000Z | Severity: Critical | Anchor: [#reporting-dfe1632f6631](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-dfe1632f6631) | Categories: Malware, Vulnerability
- Summary: Kryptos Logic, a U.S. security company, supplied the zero-day exploits that Intellexa's Predator spyware used to break into phones from at least 2021 to 2024, Amnesty International's Security Lab and the investigative newsroom Lighthouse Reports reported today. The company confirms it worked with Intellexa and says it stopped after learning of U.S. Treasury sanctions on Intellexa, the first of…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 13. [Official Zotero MCP Server Release Hijacked to Deliver Malware for Windows and macOS](https://thehackernews.com/2026/12/official-zotero-mcp-server-release.html)

- Source: The Hacker News | Published: 2026-12-14T13:16:08.000Z | Severity: Elevated | Anchor: [#reporting-03ade0e1c4da](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-03ade0e1c4da) | Categories: AI Security, Malware
- Summary: Threat actors compromised "zotero-mcp-server," a Python package used for connecting artificial intelligence (AI) assistants to Zotero, to deliver a malware loader targeting Windows and macOS systems. "Zotero-mcp-server" is a Python package that allows AI assistants to directly interact with Zotero, a reference management application designed for collecting, organizing, and citing research…
- Earlier related coverage (30d): [Fake MCP Servers on GitHub Target Claude and Cursor Users with Crypto-Stealing Malware](https://sentrydigest.ricomanifesto.com/archive/2026-12-03/#reporting-1ebd568fd76e) (11d earlier, 2026-12-03, related: MCP); [Insecure, Vibe-Coded MCP Servers Are Jeopardizing the AI Ecosystem](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-1140079e590b) (6d earlier, 2026-12-09, related: MCP); [⚡ Recap: Exchange 0-Day, iPhone Exploit Kits, AI-Powered Attacks, Fake MCP Servers and More](https://sentrydigest.ricomanifesto.com/archive/2026-12-07/#reporting-940dbabdc7e3) (7d earlier, 2026-12-07, related: MCP)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 14. [Top 10 Cybersecurity Services MSSPs Offer](https://socradar.io/blog/top-cybersecurity-services-mssps-offer/)

- Source: SOCRadar | Published: 2026-12-14T12:53:54.000Z | Severity: Monitor | Anchor: [#reporting-fe744a8dc655](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-fe744a8dc655)
- Summary: Managed security service providers help organizations operate security capabilities that are difficult to staff, maintain, or scale internally. The strongest engagements go beyond forwarding alerts. They combine technology, analysts, documented response authority, and measurable service levels to reduce risk. This guide covers ten services that address distinct security outcomes across governance, prevention, detection, response, and…
- Handoffs: [GRCInsight (general report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 15. [Microsoft: Windows Server 2016 reaches end of support next month](https://www.bleepingcomputer.com/news/microsoft/microsoft-windows-server-2016-reaches-end-of-support-next-month/)

- Source: Bleeping Computer | Published: 2026-12-14T12:53:26.000Z | Severity: Monitor | Anchor: [#reporting-faa2dda03556](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-faa2dda03556)
- Summary: Microsoft has reminded admins that Windows Server 2016 will stop receiving security updates next month, when it reaches end of support…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 16. [G7 Cybersecurity Working Group Statement on Strengthening Small and Medium-Sized Enterprises’ Cybersecurity Capabilities](https://www.cisa.gov/resources-tools/resources/g7-cybersecurity-working-group-statement-strengthening-small-and-medium-sized-enterprises)

- Source: CISA Cybersecurity Advisories | Published: 2026-12-14T12:00:00.000Z | Severity: Monitor | Anchor: [#reporting-8034c732c0f9](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-8034c732c0f9)
- Summary: This joint statement from the Cybersecurity and Infrastructure Security Agency (CISA) and Group of Seven (G7) Cybersecurity Working Group partners recognizes the important role small and medium enterprises (SMEs) play in national economies, employment, and global supply chains. Cyber incidents affecting SMEs can disrupt business operations, harm economic stability, and reduce organizational resilience. SMEs face increasing cyber threats while navigating resource constraints, limited cybersecurity expertise, and digital dependencies that increase exposure and potential compromise. The statement highlights cybersecurity initiatives, resources, and tools used across G7 partner countries that can help strengthen SME cybersecurity. These include cyber hygiene guidance, cybersecurity maturity assessment tools, certifications, trusted service providers, secure products, insurance and banking incentives, and financial support programs. The statement calls for a collaborative, whole-of-ecosystem approach that provides SMEs with practical cybersecurity resources, recognizes and rewards stronger cybersecurity practices, and promotes Secure by Design technologies. SMEs implementing cybersecurity measures may experience reputational and commercial benefits - including increased customer trust, business continuity, financial resilience, and reduced legal and regulatory exposure. Visit CISA’s resources for small and medium businesses.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (general report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 17. [Microsoft says December security updates may fail on some PCs](https://www.bleepingcomputer.com/news/microsoft/microsoft-says-december-windows-updates-may-fail-on-some-pcs/)

- Source: Bleeping Computer | Published: 2026-12-14T11:46:23.000Z | Severity: Monitor | Anchor: [#reporting-9715289c9572](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-9715289c9572)
- Summary: Microsoft is investigating December 2026 security update installation failures affecting systems after installing updates released since October…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 18. [Your CI/CD Pipeline Has Production Access. Who Controls It?](https://thehackernews.com/2026/12/your-cicd-pipeline-has-production.html)

- Source: The Hacker News | Published: 2026-12-14T11:40:03.000Z | Severity: Elevated | Anchor: [#reporting-860b8c99f41c](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-860b8c99f41c) | Categories: Cloud, Identity
- Summary: CI/CD pipeline security requires controlling who can modify workflows, which production systems jobs can access and how deployment credentials are used. CI/CD workflows with production access should be governed like any other privileged identity. A typical deployment job might retrieve a cloud credential, publish a container image and update a production service. If a third-party component…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 19. [Malware Found in Official Mailbird Email Client Installers and In-App Updates for Windows](https://thehackernews.com/2026/12/malware-found-in-official-mailbird.html)

- Source: The Hacker News | Published: 2026-12-14T10:59:08.000Z | Severity: Elevated | Anchor: [#reporting-d9c9bfbd9f1d](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-d9c9bfbd9f1d) | Categories: Malware, Supply Chain
- Summary: Some official Windows installers and in-app updates for Mailbird Next, the rebuilt version of the Mailbird email client, were modified to include malware, the company said over the weekend. The malware gave a potential attacker a way into an affected computer, and the company cannot confirm whether anyone used it. Genuine and tampered packages carried the same version number, 4.38.2, so…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 20. [Deloitte discloses data breach affecting employee payroll info](https://www.bleepingcomputer.com/news/security/deloitte-discloses-data-breach-affecting-employee-payroll-info/)

- Source: Bleeping Computer | Published: 2026-12-14T10:40:07.000Z | Severity: Critical | Anchor: [#reporting-1c675b23fd6d](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-1c675b23fd6d) | Categories: Data Breach
- Summary: Accounting and consulting giant Deloitte is notifying employees that attackers accessed their payroll records and personal information in September…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 21. [Etherscan Says Attackers Exploited ASP.NET and IIS Flaws to Breach Some Servers](https://thehackernews.com/2026/12/etherscan-says-attackers-exploited.html)

- Source: The Hacker News | Published: 2026-12-14T10:03:00.000Z | Severity: Critical | Anchor: [#reporting-891a414a1001](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-891a414a1001) | Categories: Data Breach, Exploitation, Vulnerability | CVEs: CVE-2026-142748, CVE-2026-145705
- Summary: Ethereum blockchain explorer and search engine Etherscan disclosed on Monday that some of its servers were compromised by exploiting two recently disclosed security flaws in Microsoft ASP.NET and Internet Information Services (IIS), known as NemesIIS and IIS2Bleed, respectively. "In light of the recently disclosed NemesIIS vulnerability (CVE-2026-142748) and IIS2Bleed (CVE-2026-145705)…
- Earlier related coverage (30d): [Global NemesIIS Pandemic Infects 532 Servers in 56 Countries](https://sentrydigest.ricomanifesto.com/archive/2026-12-12/#reporting-3161731cc3cb) (2d earlier, 2026-12-12, same CVE: CVE-2026-142748); [Exploit-Agnostic WebShell Detections: How Rapid7 Caught NemesIIS (CVE-2026-142748) on Day Zero](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-7e666c856145) (3d earlier, 2026-12-11, same CVE: CVE-2026-142748); [Hackers Begin Probing Microsoft IIS2Bleed Flaw as NemesIIS Attacks Hit Over 3,200 Servers](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-c88ce3ac6b97) (3d earlier, 2026-12-11, same CVE: CVE-2026-145705)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-142748)](https://sentryinsight.ricomanifesto.com/#cve-2026-142748), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 22. [India Orders WhatsApp, Telegram, and Signal to Bind Accounts to SIMs From January 2027](https://thehackernews.com/2026/12/india-orders-whatsapp-telegram-and.html)

- Source: The Hacker News | Published: 2026-12-14T09:28:23.000Z | Severity: Monitor | Anchor: [#reporting-7adcdbc751aa](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-7adcdbc751aa)
- Summary: The Indian government has ordered major instant messaging apps like WhatsApp, Telegram, and Signal to allow new accounts to be created only with SIM binding starting January 1, 2027. "Effective 1 January 2027, the app providers are required to create new user accounts only with SIM binding and to carry out SIM binding for user accounts already existing on 31 December 2026 in an automated manner…
- Earlier related coverage (30d): [WhatsApp Rolls Out On-Device Scam Detection With End-to-End Encryption Preserved](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-63908ac8f9c0) (6d earlier, 2026-12-08, related: WhatsApp); [WhatsApp to Force iPhone Users to Update iOS as Website-Based Malware Attacks Spread](https://sentrydigest.ricomanifesto.com/archive/2026-12-01/#reporting-c703e7c4e607) (13d earlier, 2026-12-01, related: WhatsApp); [Signal Blocks AI Agents From Reading Private Chats via Screenshots on Android and iOS](https://sentrydigest.ricomanifesto.com/archive/2026-11-21/#reporting-c5410e0ea07b) (23d earlier, 2026-11-21, related: Signal)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 23. [Microsoft releases emergency fix for Windows Bluetooth issues](https://www.bleepingcomputer.com/news/microsoft/microsoft-releases-emergency-fix-for-windows-bluetooth-issues/)

- Source: Bleeping Computer | Published: 2026-12-14T08:44:29.000Z | Severity: Monitor | Anchor: [#reporting-884bf4bb48cd](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-884bf4bb48cd)
- Summary: Microsoft has released emergency updates to resolve a known issue that causes Bluetooth hands-free calling issues after installing this month's Windows 11 KB5135566 security update…
- Earlier related coverage (30d): [Microsoft confirms Bluetooth issues after December Windows updates](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-60e890dcc80c) (4d earlier, 2026-12-10, related: Bluetooth, KB5135566); [Microsoft testing fix for Windows 11 Bluetooth audio quality drops](https://sentrydigest.ricomanifesto.com/archive/2026-11-23/#reporting-fb4c07fac3ca) (21d earlier, 2026-11-23, related: Bluetooth)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 24. [Attackers Exploit Critical Vite Bug to Plant Backdoor Targeting Claude Code and Codex](https://thehackernews.com/2026/12/attackers-exploit-critical-vite-bug-to.html)

- Source: The Hacker News | Published: 2026-12-14T07:57:25.000Z | Severity: Critical | Anchor: [#reporting-7bb9572f2d6a](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-7bb9572f2d6a) | Categories: Data Breach, Exploitation, Identity, Vulnerability | CVEs: CVE-2026-140097
- Summary: Threat actors are exploiting a recently patched security flaw impacting Vite to deliver a new implant designed to steal credentials and tokens associated with artificial intelligence (AI) coding tools like Anthropic Claude Code, OpenAI Codex, Google Antigravity, and Gemini CLI. The activity has been found to weaponize CVE-2026-140097 (CVSS score: 9.1), a critical improper escaping vulnerability…
- Earlier related coverage (30d): [Hackers Exploit Critical Vite Flaw to Deploy Havoc via Shellcode Hidden in Battery Chemistry Data](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-05135b739b79) (3d earlier, 2026-12-11, same CVE: CVE-2026-140097); [CISA Adds One Known Exploited Vulnerability to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-747319368ff0) (3d earlier, 2026-12-11, same CVE: CVE-2026-140097); [Put Your Security Data to Work in the AI Tools You Choose](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-c6e4e9d35fa9) (4d earlier, 2026-12-10, related: Claude, Codex)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-140097)](https://sentryinsight.ricomanifesto.com/#cve-2026-140097), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 25. [Mitel Issues Revised MiCollab Hardening Script for Actively Exploited Flaws Ahead of Patches](https://thehackernews.com/2026/12/mitel-issues-revised-micollab-hardening.html)

- Source: The Hacker News | Published: 2026-12-14T07:48:35.000Z | Severity: Critical | Anchor: [#reporting-61c2d5348399](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-61c2d5348399) | Categories: Exploitation
- Summary: Mitel has released an updated version of a hardening script to assist customers with reducing their exposure following the disclosure of security flaws in MiCollab and MiVoice Business Solution Virtual Instance (MiVB SVI) that it said are being actively exploited. "Partners and customers with MiCollab and MiVB SVI systems, particularly for systems accessible from untrusted networks, should…
- Earlier related coverage (30d): [Hackers Exploit 10 Vulnerabilities Across Mitel, Juniper, Vates, and Danfoss Products](https://sentrydigest.ricomanifesto.com/archive/2026-11-26/#reporting-451f3a785e32) (18d earlier, 2026-11-26, related: MiCollab, Mitel)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 26. [Adobe, IHG, Israeli Air Defense, Vexy RaaS, Houston ISD, Taiwan SCADA, and Drone Spoofing Tool](https://socradar.io/blog/adobe-ihg-israeli-air-defense-vexy-raas/)

- Source: SOCRadar | Published: 2026-12-14T07:42:59.000Z | Severity: Monitor | Anchor: [#reporting-794c78a228c4](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-794c78a228c4)
- Summary: The SOCRadar Dark Web Team observed several notable underground posts this week, including a claimed haul of 13 million Adobe support tickets, an alleged 185,000-record IHG employee directory, 60 GB of purported Israeli air defense missile data, a new Vexy RaaS program, administrative access to Houston ISD, live access to a Taiwan energy SCADA system…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 27. [Multiple Stages Phishing with Lure Stored in an HTML , (Mon, Dec 14th)](https://isc.sans.edu/diary/rss/33622)

- Source: SANS Internet Storm Center | Published: 2026-12-14T06:30:32.000Z | Severity: Elevated | Anchor: [#reporting-85142a94921e](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-85142a94921e) | Categories: Identity, Malware
- Summary: Here is an interesting phishing email that I received a couple of days ago. The mail was themed "December Salaris Bonus" with an attached HTML file that contained no malware binary but a nice credential stealin kit.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 28. [ISC Stormcast For Monday, December 14th, 2026 https://isc.sans.edu/podcastdetail/10216, (Mon, Dec 14th)](https://isc.sans.edu/diary/rss/33620)

- Source: SANS Internet Storm Center | Published: 2026-12-14T02:00:02.000Z | Severity: Monitor | Anchor: [#reporting-3f8f908243f5](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-3f8f908243f5)
- Summary: (c) SANS Internet Storm Center. https://isc.sans.edu Creative Commons Attribution-Noncommercial 3.0 United States License.
- Earlier related coverage (30d): [ISC Stormcast For Friday, December 11th, 2026 https://isc.sans.edu/podcastdetail/10214, (Fri, Dec 11th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-9f343d9731d0) (3d earlier, 2026-12-11, related: Attribution-Noncommercial, Storm, isc.sans.edu); [ISC Stormcast For Thursday, December 10th, 2026 https://isc.sans.edu/podcastdetail/10212, (Thu, Dec 10th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-c55f4b46f57a) (4d earlier, 2026-12-10, related: Attribution-Noncommercial, Storm, isc.sans.edu); [ISC Stormcast For Wednesday, December 9th, 2026 https://isc.sans.edu/podcastdetail/10210, (Wed, Dec 9th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-98c6614ec3e9) (5d earlier, 2026-12-09, related: Attribution-Noncommercial, Storm, isc.sans.edu)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 29. [Cloudflare to stop its 1.1.1.1 DNS service in Belgium on January 2](https://www.bleepingcomputer.com/news/security/cloudflare-to-stop-its-1111-dns-service-in-belgium-on-january-2/)

- Source: Bleeping Computer | Published: 2026-12-13T15:26:13.000Z | Severity: Monitor | Anchor: [#reporting-e09c4e9a2870](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-e09c4e9a2870)
- Summary: Cloudflare will withdraw its 1.1.1.1 public DNS resolver from Belgium on January 2, 2027, following a court order requiring it to block access to copyright-infringing websites…
- Earlier related coverage (30d): [Cloudflare’s forced withdrawal of 1.1.1.1 from Belgium](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-372ed3155ea7) (3d earlier, 2026-12-10, related: Belgium)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 30. [ArtexPot: Defensive Deception, (Sun, Dec 13th)](https://isc.sans.edu/diary/rss/33618)

- Source: SANS Internet Storm Center | Published: 2026-12-13T15:02:32.000Z | Severity: Elevated | Anchor: [#reporting-748a32a65f82](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-748a32a65f82) | Categories: AI Security, Exploitation
- Summary: ARTEX illustrates the emergence of AI-orchestrated intrusion activity, in which reconnaissance, exploitation, and follow-on decisions can be coordinated with limited human intervention. The central defensive question is how to observe and disrupt these adaptive sequences before they reach production systems.
- Earlier related coverage (30d): [ArtexPot honeypot exploits ARTEX AI flaws to hack back attackers](https://sentrydigest.ricomanifesto.com/archive/2026-12-06/#reporting-674808351629) (7d earlier, 2026-12-06, related: ArtexPot); [ArtexPot Looks to Turn Tables on AI Pen Testing Tool](https://sentrydigest.ricomanifesto.com/archive/2026-12-02/#reporting-f513367d418b) (12d earlier, 2026-12-02, related: ArtexPot)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 31. [China-Linked Hackers Use Nepal-Tibet Flood Lures in Sliver Phishing Campaign Targeting Over 200](https://thehackernews.com/2026/12/china-linked-hackers-use-nepal-tibet.html)

- Source: The Hacker News | Published: 2026-12-13T06:14:43.000Z | Severity: Elevated | Anchor: [#reporting-69e168621df9](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-69e168621df9) | Categories: Identity
- Summary: A China-nexus threat actor has been observed leveraging lures related to the August 2026 Nepal-Tibet floods to target Tibetan organizations with an aim to deliver the Sliver implant. The targeted spear-phishing campaigns have been attributed to a cyber espionage group that Volexity tracks as StormBamboo (formerly StormCloud), which overlaps with clusters known as Bronze Highland…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 32. [EVE Online data breach exposes players' real-world identities](https://www.bleepingcomputer.com/news/security/eve-online-data-breach-exposes-players-real-world-identities/)

- Source: Bleeping Computer | Published: 2026-12-12T17:50:56.000Z | Severity: Critical | Anchor: [#reporting-5c6824066ad9](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-5c6824066ad9) | Categories: Data Breach
- Summary: Icelandic video game developer Fenris Creations warns it suffered a data breach affecting EVE Online players that allows a threat actor to link their in-game characters to their real-world identities…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 33. [Global NemesIIS (CVE-2026-142748) Campaign: AI-Aided Operator Hits 532 IIS Servers in 56 Countries](https://socradar.io/blog/global-nemesiis-campaign-cve-2026-142748/)

- Source: SOCRadar | Published: 2026-12-12T16:48:25.000Z | Severity: Elevated | Anchor: [#reporting-363bc954fdaf](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-363bc954fdaf) | Categories: AI Security, Exploitation, Vulnerability | CVEs: CVE-2026-142748
- Summary: A second operator exploiting NemesIIS (CVE-2026-142748) has left its working files exposed, and they show a larger and deeper operation than the first one SOCRadar documented. From a server in Singapore, the operator planted in-memory loaders on 532 internet-facing IIS servers in 56 countries, then moved into the internal networks of 23 organizations and took…
- Earlier related coverage (30d): [Exploit-Agnostic WebShell Detections: How Rapid7 Caught NemesIIS (CVE-2026-142748) on Day Zero](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-7e666c856145) (1d earlier, 2026-12-11, same CVE: CVE-2026-142748); [Preventing Active NemesIIS (CVE-2026-142748) Exploitation with the Wiz Runtime Sensor](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-dffa5176fdbf) (1d earlier, 2026-12-11, same CVE: CVE-2026-142748); [U.S. Government Hit by NemesIIS (CVE-2026-142748) Hours After PoC](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-e1ef399eb32d) (1d earlier, 2026-12-11, same CVE: CVE-2026-142748)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-142748)](https://sentryinsight.ricomanifesto.com/#cve-2026-142748), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 34. [Exploitation of NemesIIS (CVE-2026-142748) Targets IIS Servers Running ASP.NET](https://www.huntress.com/blog/nemesiis-exploitation-iis-aspnet)

- Source: Huntress | Published: 2026-12-12T16:00:00.000Z | Severity: Elevated | Anchor: [#reporting-43711e9b8a94](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-43711e9b8a94) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-142748
- Summary: Huntress is seeing exploitation of NemesIIS (CVE-2026-142748) on IIS servers. Here is what we observed, how to hunt for it, and what to patch.
- Earlier related coverage (30d): [Exploit-Agnostic WebShell Detections: How Rapid7 Caught NemesIIS (CVE-2026-142748) on Day Zero](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-7e666c856145) (1d earlier, 2026-12-11, same CVE: CVE-2026-142748); [Preventing Active NemesIIS (CVE-2026-142748) Exploitation with the Wiz Runtime Sensor](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-dffa5176fdbf) (1d earlier, 2026-12-11, same CVE: CVE-2026-142748); [U.S. Government Hit by NemesIIS (CVE-2026-142748) Hours After PoC](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-e1ef399eb32d) (1d earlier, 2026-12-11, same CVE: CVE-2026-142748)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-142748)](https://sentryinsight.ricomanifesto.com/#cve-2026-142748), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 35. [AI-powered cyberattacks can be disrupted by Tetris, Breakout](https://www.bleepingcomputer.com/news/security/ai-powered-cyberattacks-can-be-disrupted-by-tetris-breakout/)

- Source: Bleeping Computer | Published: 2026-12-12T15:16:54.000Z | Severity: Monitor | Anchor: [#reporting-ae974a2158d6](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-ae974a2158d6) | Categories: AI Security, Cloud
- Summary: AI agents conducting security assessments of an AWS environment got sidetracked by video games, spending significant time and resources on them in an experiment trying to determine if such distractions could slow AI-driven cyberattacks…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 36. [Mobile Apps Are on the Front Line of Financial Cybercrime](https://www.bleepingcomputer.com/news/security/mobile-apps-are-on-the-front-line-of-financial-cybercrime/)

- Source: Bleeping Computer | Published: 2026-12-12T14:10:19.000Z | Severity: Elevated | Anchor: [#reporting-15777dabaecf](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-15777dabaecf) | Categories: AI Security, Identity
- Summary: AI is helping cybercriminals reverse-engineer mobile apps at scale to uncover credentials, API endpoints, and opportunities for fraud. Digital.ai examines the growing threat to financial services applications and why security protections must extend beyond development and into deployed apps…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 37. [Ledger Urges Affected Users to Move Funds as Signing Flaw Risks Private Keys in 8 Crypto Apps](https://thehackernews.com/2026/12/ledger-urges-affected-users-to-move.html)

- Source: The Hacker News | Published: 2026-12-12T11:48:35.000Z | Severity: Elevated | Anchor: [#reporting-33205b2c90cc](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-33205b2c90cc) | Categories: Vulnerability
- Summary: A flaw in Ledger devices can allow an attacker to derive a private key once that key has signed enough transactions, the hardware wallet maker said yesterday. It affects Taproot accounts that sent bitcoin using a Ledger Bitcoin app older than version 2.6.0, as well as 7 other apps that run on the devices. Updates are available, and users at risk are advised to install them and then move their…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 38. [HashiCorp Confirms HCP Terraform Breach Impacted Customers as Service Remains Offline](https://thehackernews.com/2026/12/hashicorp-confirms-hcp-terraform-breach.html)

- Source: The Hacker News | Published: 2026-12-12T10:53:27.000Z | Severity: Critical | Anchor: [#reporting-4e897eff3b0c](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-4e897eff3b0c) | Categories: Data Breach
- Summary: A breach of HashiCorp's HCP Terraform service affected some customers, the IBM-owned company said yesterday. It called them a "small subset" and said it has told them directly. HCP Terraform is the company's hosted Terraform service. It has been offline since Wednesday, when the company reported unauthorized access to it. The incident page still listed a full outage today, with no date for…
- Earlier related coverage (30d): [HashiCorp confirms Terraform cloud breach, suspends services](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-3fc67faed671) (3d earlier, 2026-12-10, related: HCP, HashiCorp, Terraform); [HashiCorp GitHub breach exposes keys used to publish software](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-25b12c711f53) (5d earlier, 2026-12-08, related: HashiCorp, Terraform); [HashiCorp Urges Users to Pause Automated Terraform and Vault Upgrades After CI Attack](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-70d03caf778b) (4d earlier, 2026-12-08, related: HashiCorp, Terraform)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 39. [NemesIIS Hackers Use ARTEX AI to Hunt for ASP.NET Keys That Could Preserve Post-Patch Access](https://thehackernews.com/2026/12/nemesiis-hackers-use-artex-ai-to-hunt.html)

- Source: The Hacker News | Published: 2026-12-12T10:10:06.000Z | Severity: Elevated | Anchor: [#reporting-483f937385b5](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-483f937385b5) | Categories: AI Security, Identity, Vulnerability
- Summary: Attackers using the ARTEX AI framework searched for machine keys, database credentials, and other secrets on servers they had broken into via the NemesIIS flaw in classic ASP.NET, Microsoft said on Friday. On one server, the first command came about a second after the server compiled the attackers' code, and the searching ran for the next 21 minutes. The company does not say whether any of the…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 40. [Microsoft Details ShadowWraith Windows Backdoor That Compiles and Runs C# in Memory](https://thehackernews.com/2026/12/microsoft-details-shadowwraith-windows.html)

- Source: The Hacker News | Published: 2026-12-12T09:44:28.000Z | Severity: Elevated | Anchor: [#reporting-1522aea5f2ad](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-1522aea5f2ad) | Categories: Malware
- Summary: Attackers suspected of belonging to Russia's Turla espionage group are using a Windows backdoor called ShadowWraith that compiles and runs C# source code sent by its operators in memory on an infected machine, Microsoft said yesterday. Because the code arrives from the operators, the backdoor's behavior is set after infection rather than being fixed in the file. The company's threat…
- Earlier related coverage (30d): [ShadowWraith & FrostyMorph: Reverse engineering Secret Blizzard’s .NET arsenal](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-370ab31be7e8) (1d earlier, 2026-12-11, related: ShadowWraith)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 41. [Beyond patching: Protecting your business against AI-enabled attacks like ARTEX](https://www.microsoft.com/en-us/security/blog/2026/12/11/beyond-patching-protecting-your-business-against-ai-enabled-attacks-like-artex/)

- Source: Microsoft Security | Published: 2026-12-12T03:20:24.000Z | Severity: Monitor | Anchor: [#reporting-a8f80b84465a](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-a8f80b84465a) | Categories: AI Security
- Summary: Attackers are now abusing AI-powered penetration testing frameworks to accelerate cyberattacks. ARTEX, an open-source framework used by both nation-state actors and cybercriminals, belongs to a growing category called agentic offensive frameworks (AOFs). These frameworks use AI agents to plan, adapt, and act with limited human intervention. The post Beyond patching: Protecting your business against AI-enabled attacks like ARTEX appeared first on Microsoft Security Blog.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 42. [Critical ASP.NET and IIS vulnerabilities: Exploitation, mitigation, and Microsoft guidance](https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-microsoft-defender-guidance/)

- Source: Microsoft Security | Published: 2026-12-11T21:40:18.000Z | Severity: Critical | Anchor: [#reporting-2db0cc67e949](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-2db0cc67e949) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-142748, CVE-2026-105519
- Summary: Microsoft is tracking active exploitation of CVE-2026-142748 (ASP.NET on .NET Framework) and CVE-2026-105519 (IIS). Learn how the attacks work and how to patch, investigate, and detect them with Microsoft Defender. The post Critical ASP.NET and IIS vulnerabilities: Exploitation, mitigation, and Microsoft guidance appeared first on Microsoft Security Blog.
- Earlier related coverage (30d): [NemesIIS Update: What are our honeypots seeing so far (CVE-2026-142748), (Thu, Dec 10th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-bb433345cad3) (1d earlier, 2026-12-10, same CVE: CVE-2026-105519, CVE-2026-142748); [NemesIIS: How the campaign evolved](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-cc78b31bda3d) (1d earlier, 2026-12-11, same CVE: CVE-2026-142748); [Critical Vulnerability Impacting ASP.NET and .NET Framework Requires Immediate Patching](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-0578992c795c) (1d earlier, 2026-12-10, same CVE: CVE-2026-142748)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-142748)](https://sentryinsight.ricomanifesto.com/#cve-2026-142748), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 43. [International Police Take Down Chaos Ransomware, Arrest 4](https://www.darkreading.com/threat-intelligence/police-take-down-chaos-ransomware-arrest-4)

- Source: Dark Reading | Published: 2026-12-11T21:13:30.000Z | Severity: Critical | Anchor: [#reporting-86f65183bf9f](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-86f65183bf9f) | Categories: Ransomware
- Summary: It's the second takedown of the group in two years. This time, authorities seized less money but managed to apprehend a handful of members.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 44. [Ryanair data breach at payment provider impacts 500,000 passengers](https://www.bleepingcomputer.com/news/security/ryanair-data-breach-at-payment-provider-impacts-500-000-passengers/)

- Source: Bleeping Computer | Published: 2026-12-11T20:16:48.000Z | Severity: Critical | Anchor: [#reporting-1b26112c146f](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-1b26112c146f) | Categories: Data Breach
- Summary: Irish airline Ryanair has disclosed that a data breach at its third-party payment service provider, APEXX, exposed the personal information of approximately 500,000 passengers…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 45. [Logitech Harmony cloud outage leaves TV remotes unusable for days](https://www.bleepingcomputer.com/news/technology/logitech-harmony-cloud-outage-leaves-tv-remotes-unusable-for-days/)

- Source: Bleeping Computer | Published: 2026-12-11T19:28:28.000Z | Severity: Monitor | Anchor: [#reporting-cc540a0c6027](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-cc540a0c6027) | Categories: Cloud
- Summary: Logitech Harmony users have been experiencing a widespread cloud service outage since December 9, leaving many unable to use their universal remotes to control TVs, home theater systems, and other devices…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)
