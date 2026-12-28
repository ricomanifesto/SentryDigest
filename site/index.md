# SentryDigest

Clean Markdown twin of the current SentryDigest cybersecurity briefing.

- Author: [Michael Rico](https://ricomanifesto.com/)
- Source Repository: https://github.com/ricomanifesto/SentryDigest
- Canonical URL: https://sentrydigest.ricomanifesto.com/
- Issue Date: 2026-12-28
- Issue URL: https://sentrydigest.ricomanifesto.com/archive/2026-12-28/
- Last Updated: 2026-12-28T06:18:55.658Z
- Items: 45
- Machine Snapshot: https://sentrydigest.ricomanifesto.com/digest-bundle.json
- Prior Coverage (30d): https://sentrydigest.ricomanifesto.com/connections-30d.json
- Exploitation Signals (14d): https://sentrydigest.ricomanifesto.com/cve-signals.json
- CVE Discovery Leads: https://sentrydigest.ricomanifesto.com/cve-discovery-leads.json
- RSS Feed: https://sentrydigest.ricomanifesto.com/feed.xml
- LLM Context Index: https://sentrydigest.ricomanifesto.com/llms.txt

## Situation & Signal Velocity

- Exploitation signal tiers (14d): going_wild: 0; confirmed_exploited: 2 (CVE-2026-156441, CVE-2026-107101); weaponization_watch: 0
- Developing threads (30d): 17 items linked across 27 prior-coverage connections
- Stale feeds (>=30d quiet): 3 (Embrace The Red: quiet for 75d; Google Security Blog: quiet for 248d; watchTowr Labs: quiet for 52d) | Quiet feeds (<30d): 15 | Unobserved feeds: 1 (OpenAI News)

## Active Exploitation Signals

Signals fuse deterministic public catalogs (CISA KEV, ENISA EUVD, FIRST EPSS) with multi-source reporting velocity across the 14-day digest window. Tiers prioritize defender review and do not assert unverified compromise.

- **CVE-2026-156441** (Confirmed Active Exploitation): 2 publishers (7d) | 2 in 24h | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 77.6% | CVSS 9.1 Pre-Auth | Active exploitation reported | Supporting items: [The Hacker News: Hackers Exploit Two Quantum CatDV Zero-Days to Create Admin Accounts and Write Files](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-345cdcb168dd); [CISA Cybersecurity Advisories: CISA Adds Four Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-c231f62fa340)
- **CVE-2026-107101** (Confirmed Active Exploitation): 1 publisher (7d) | ENISA EUVD Exploited | EPSS 58.7% | CVSS 9.2 Pre-Auth | Active exploitation reported | Supporting items: [The Hacker News: Attackers Exploit 3 Critical Trellix HX Flaws, Including a CVSS 10.0 Command Execution Flaw](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-ce0a01345b9e)

## Source Health Summary

- Configured sources: 26
- Enabled sources: 26
- Contributing sources: 7

- Krebs on Security: quiet (quiet for 6d, last contributed 2026-12-21T23:05:56.000Z)
- The Hacker News: active (23 items)
- Bleeping Computer: active (11 items)
- Dark Reading: active (2 items)
- CISA Cybersecurity Advisories: quiet (quiet for 4d, last contributed 2026-12-23T12:00:00.000Z)
- Google Project Zero: quiet (quiet for 9d, last contributed 2026-12-18T08:00:00.000Z)
- Microsoft Security: quiet (quiet for 4d, last contributed 2026-12-23T22:22:29.000Z)
- Cloudflare Security: quiet (quiet for 5d, last contributed 2026-12-22T20:50:57.000Z)
- Trail of Bits: quiet (quiet for 4d, last contributed 2026-12-23T12:00:00.000Z)
- SANS Internet Storm Center: active (2 items)
- SentinelOne Labs: quiet (quiet for 11d, last contributed 2026-12-16T14:00:00.000Z)
- Huntress: quiet (quiet for 5d, last contributed 2026-12-22T08:00:00.000Z)
- watchTowr Labs: stale (quiet for 52d, last contributed 2026-11-05T21:19:58.000Z)
- VulnCheck: quiet (quiet for 6d, last contributed 2026-12-22T00:00:00.000Z)
- SOCRadar: active (3 items)
- Rapid7: quiet (quiet for 5d, last contributed 2026-12-22T17:17:56.000Z)
- GreyNoise: quiet (quiet for 7d, last contributed 2026-12-21T00:00:00.000Z)
- Unit 42: quiet (quiet for 4d, last contributed 2026-12-23T23:00:36.000Z)
- Wiz Research: quiet (quiet for 10d, last contributed 2026-12-17T18:31:22.000Z)
- Field Effect: active (3 items)
- Google Security Blog: stale (quiet for 248d, last contributed 2026-04-23T21:38:00.001Z)
- Google Safety & Security: quiet (quiet for 5d, last contributed 2026-12-22T19:20:00.000Z)
- Google DeepMind: active (1 items)
- Embrace The Red: stale (quiet for 75d, last contributed 2026-10-13T22:00:40.000Z)
- OpenAI News: unobserved (no contribution recorded)
- Railway Blog: quiet (quiet for 10d, last contributed 2026-12-17T20:29:00.000Z)

## Cross-Report Context

- SentryInsight: mode `retained`, report date `2026-12-27`, generated `2026-12-27T20:23:46Z`, checked `2026-12-28T06:18:49.805Z` ([https://sentryinsight.ricomanifesto.com/](https://sentryinsight.ricomanifesto.com/))
- GRCInsight: mode `current`, report date `2026-12-27`, generated `2026-12-27T18:23:08.299651Z`, checked `2026-12-28T06:18:50.270Z` ([https://grcinsight.ricomanifesto.com/](https://grcinsight.ricomanifesto.com/))
- SentrySearch: search and verification workspace ([https://sentrysearch.ricomanifesto.com/](https://sentrysearch.ricomanifesto.com/))
- Security & GRC Notes: email briefings combining active exploitation, governance shifts, and security radar ([https://newsletter.ricomanifesto.com/](https://newsletter.ricomanifesto.com/))

## Briefing Items

### 1. [Critical Cacti Flaw Lets Attackers Create Admin Accounts Without Logging In on Some Nginx Setups](https://thehackernews.com/2026/12/critical-cacti-flaw-lets-attackers.html)

- Source: The Hacker News | Published: 2026-12-28T05:46:55.000Z | Severity: Elevated | Anchor: [#reporting-fe5e5d7699d5](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-fe5e5d7699d5) | Categories: Vulnerability
- Summary: A critical flaw in the Cacti network monitoring tool lets someone with no login create a permanent administrator account, a researcher has found. The bypass works only where nginx hands requests to PHP-FPM without first checking that the requested file exists. The advisory, published yesterday on the Cacti project's GitHub page, lists versions 1.2.0 through 1.2.31 as affected, scores the flaw…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 2. [Intruder Breached Mistral AI's Vibe Sandboxes, Exposure of Customer Code and Secrets Unresolved](https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html)

- Source: The Hacker News | Published: 2026-12-28T04:34:56.000Z | Severity: Monitor | Anchor: [#reporting-c9236509423e](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-c9236509423e) | Categories: AI Security, Cloud
- Summary: An unidentified intruder accessed a limited number of Vibe sandboxes in early November, the French company Mistral AI told affected customers in an email last week. The sandboxes are temporary cloud workspaces where its Vibe assistant runs coding and office tasks. Depending on the task, an affected sandbox may have held a customer's source code from GitHub repositories, files uploaded to Vibe…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 3. [Critical Apache ActiveMQ Flaw Allows Unauthenticated RCE on Brokers with WebSockets Enabled](https://thehackernews.com/2026/12/critical-apache-activemq-flaw-allows.html)

- Source: The Hacker News | Published: 2026-12-28T04:16:20.000Z | Severity: Elevated | Anchor: [#reporting-7554ecbe47e3](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-7554ecbe47e3) | Categories: Vulnerability
- Summary: A critical flaw in the Apache ActiveMQ Classic message broker can allow an attacker to run code without logging in on any installation that keeps a WebSocket connector enabled and reachable. The fixed releases, 5.19.13 and 6.4.1, were already out when Apache disclosed the flaw over the weekend, alongside 11 advisories for Apache Airflow provider packages. The vulnerability, tracked as…
- Earlier related coverage (30d): [PHP patches five critical flaws, including Apache RCE](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-50a546ac800d) (11d earlier, 2026-12-17, related: Apache); [PHP fixes two critical RCE flaws in Apache mod_php](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-53ccede5130c) (11d earlier, 2026-12-17, related: Apache); [PHP Patches 5 Critical Flaws, Including Decades-Old Command Execution Bugs in Its Apache Module](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-c833047ec987) (11d earlier, 2026-12-17, related: Apache)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 4. [Halo Takes Its Entire Hosted PSA Platform Offline After a No-Login Exploit for HaloPSA Goes Public](https://thehackernews.com/2026/12/halo-takes-its-entire-hosted-psa.html)

- Source: The Hacker News | Published: 2026-12-28T03:49:24.000Z | Severity: Elevated | Anchor: [#reporting-6b6899539012](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-6b6899539012) | Categories: Exploitation
- Summary: Attackers can run code on HaloPSA servers without signing in by using an exploit chain published yesterday that includes working proof-of-concept code, according to the researcher who developed it and the security companies that reviewed his code. HaloPSA is a platform that managed service providers (MSPs) and IT teams use to manage support tickets, billing, and client work, and its servers can…
- Earlier related coverage (30d): [SOCRadar Halo Integration: Turn Alarms Into HaloPSA and HaloITSM Tickets](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-db927f8e3566) (17d earlier, 2026-12-11, related: HaloPSA)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 5. [Vim Flaw Can Run Commands When Users Open a Text File Despite Strict Modeline Checks](https://thehackernews.com/2026/12/vim-flaw-can-run-commands-when-users.html)

- Source: The Hacker News | Published: 2026-12-28T03:04:29.000Z | Severity: Elevated | Anchor: [#reporting-a7016433e97b](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-a7016433e97b) | Categories: Vulnerability | CVEs: CVE-2026-160591
- Summary: Opening a specially crafted text file in a vulnerable version of terminal Vim can run operating system commands with the privileges of the person who opened it, the Vim project warned yesterday. The editor's strict modeline setting, which limits what a file is allowed to change, does not prevent it. Patch 9.2.1608 fixes the flaw. The flaw, tracked as CVE-2026-160591 and rated 8.5 (High) on the…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 6. [Halo2Shell could compromise Windows servers](https://fieldeffect.com/blog/halo2shell-could-compromise-windows-servers)

- Source: Field Effect | Published: 2026-12-27T22:45:00.000Z | Severity: Monitor | Anchor: [#reporting-c8493ceb2b90](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-c8493ceb2b90)
- Summary: At a glance
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 7. [Rewst Classic US security incident](https://fieldeffect.com/blog/rewst-classic-us-security-incident)

- Source: Field Effect | Published: 2026-12-27T22:00:00.000Z | Severity: Critical | Anchor: [#reporting-18af89c29233](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-18af89c29233) | Categories: Compliance, Data Breach, Identity
- Summary: At a glance: On December 26, 2026, Rewst identified and blocked unauthorized access to the US instance of Rewst Classic, an automation platform used by managed service providers (MSPs) to run workflows across client environments. Rewst instructed Rewst Classic users to rotate all passwords and API keys associated with their integrations, including secrets stored in organization variables, and review audit logs from December 26 onward. Credentials stored in Rewst Classic may provide access to Microsoft 365 tenants, remote monitoring and management (RMM) platforms, and documentation tools. Rewst has not confirmed credential theft or downstream customer compromise.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (general report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 8. [Vodafone data breach exposes banking details of some UK customers](https://www.bleepingcomputer.com/news/security/vodafone-data-breach-exposes-banking-details-of-some-uk-customers/)

- Source: Bleeping Computer | Published: 2026-12-27T16:40:59.000Z | Severity: Critical | Anchor: [#reporting-38569d1f2dc8](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-38569d1f2dc8) | Categories: Data Breach
- Summary: Vodafone has confirmed a data breach affecting fewer than 25,000 UK customers, potentially exposing personal information, bank account details, and partial payment card information…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 9. [Rogers warns of data breach impacting internet and TV customers](https://www.bleepingcomputer.com/news/security/rogers-warns-of-data-breach-impacting-internet-and-tv-customers/)

- Source: Bleeping Computer | Published: 2026-12-27T15:37:46.000Z | Severity: Critical | Anchor: [#reporting-f3a6a4f5a1c8](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-f3a6a4f5a1c8) | Categories: Data Breach
- Summary: Canadian telecommunications giant Rogers Communications is warning customers of a data breach after attackers gained access to an internal system containing customer information…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 10. [Dedicated cryptanalysis safeguards for Gemini](https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/)

- Source: Google DeepMind | Published: 2026-12-27T14:50:31.000Z | Severity: Monitor | Anchor: [#reporting-a696edd28276](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-a696edd28276)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 11. [Wireshark 5.0.1 Released, (Sun, Dec 27th)](https://isc.sans.edu/diary/rss/33656)

- Source: SANS Internet Storm Center | Published: 2026-12-27T09:37:43.000Z | Severity: Elevated | Anchor: [#reporting-a92b9aedac3d](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-a92b9aedac3d) | Categories: Vulnerability
- Summary: Wireshark release 5.0.1 fixes 17 vulnerabilities and 8 bugs.
- Earlier related coverage (30d): [Wireshark 5.0.0 Released, (Sun, Dec 6th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-06/#reporting-dbaedacd105c) (21d earlier, 2026-12-06, related: Wireshark)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 12. [Orlando Health confirms disruption caused by AI-powered ARTEX cyberattack](https://www.bleepingcomputer.com/news/security/orlando-health-confirms-ai-powered-artex-cyberattack/)

- Source: Bleeping Computer | Published: 2026-12-26T16:49:38.000Z | Severity: Elevated | Anchor: [#reporting-d83bcec0872d](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-d83bcec0872d) | Categories: AI Security
- Summary: Florida healthcare system Orlando Health has confirmed that it's recent disruptions were caused by an ARTEX AI-powered cyberattack that forced the organization to take IT systems offline…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 13. [Coinbase confirms Christmas Day exploit after $80 million in crypto withdrawals](https://www.bleepingcomputer.com/news/security/coinbase-confirms-christmas-day-exploit-after-80-million-in-crypto-withdrawals/)

- Source: Bleeping Computer | Published: 2026-12-26T15:32:34.000Z | Severity: Elevated | Anchor: [#reporting-a5074d175fa4](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-a5074d175fa4) | Categories: Exploitation, Vulnerability
- Summary: Cryptocurrency exchange Coinbase has confirmed that threat actors exploited a vulnerability in its platform on Christmas Day to steal corporate funds, following reports of over $86 million in suspicious cryptocurrency withdrawals…
- Earlier related coverage (30d): [SantAI Fraud: How Stolen Data and AI Make Christmas Scams Harder to Spot](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-61b8cdb04753) (16d earlier, 2026-12-10, related: Christmas); [Coinbase discloses vendor data breach exposing KYC verification info](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-caa805b824a9) (5d earlier, 2026-12-22, related: Coinbase); [Coinbase data breach exposes customer KYC verification information](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-5a3717a4d30f) (5d earlier, 2026-12-21, related: Coinbase)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 14. [Kali Linux 2026.4 released with 5 new tools, GNOME 51](https://www.bleepingcomputer.com/news/security/kali-linux-20264-released-with-5-new-tools-gnome-51/)

- Source: Bleeping Computer | Published: 2026-12-26T14:31:40.000Z | Severity: Monitor | Anchor: [#reporting-d2c15a6e4daa](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-d2c15a6e4daa)
- Summary: Kali Linux released version 2026.4, its final update of the year, introducing five new hacking tools, the GNOME 51 desktop environment, numerous security updates, and improved Kali NetHunter support for smartwatches…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 15. [Nexi Breach Exposes Card Data From About 42,000 Transactions, Including Some CVVs](https://thehackernews.com/2026/12/nexi-breach-exposes-card-data-from.html)

- Source: The Hacker News | Published: 2026-12-26T08:47:44.000Z | Severity: Critical | Anchor: [#reporting-e2f7fc1710f0](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-e2f7fc1710f0) | Categories: Data Breach
- Summary: Italian payments group Nexi has disclosed that it detected unauthorized access to its systems, allowing the attackers to harvest sensitive payment transaction data from a "limited number" of customers. The incident, which it detected on December 10, 2026, allowed unknown attackers to steal certain payment transaction data, including card details. In a small number of cases, the breach also led…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 16. [WebRTC Skimmer May Have Stolen 32,000+ Supré Customers’ Credit Card Data](https://thehackernews.com/2026/12/webrtc-skimmer-may-have-stolen-32000.html)

- Source: The Hacker News | Published: 2026-12-26T06:46:11.000Z | Severity: Monitor | Anchor: [#reporting-ae7e46dbea82](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-ae7e46dbea82)
- Summary: Australian fashion retailer Supré has disclosed that more than 32,000 customers may have had their credit card information stolen by threat actors as part of a skimming attack that recently came to light. According to ABC News, the skimmer was present on the retailer's checkout page from November 10 until December 24, 2026. In a statement shared with Australia's public broadcaster, a…
- Earlier related coverage (30d): [Hackers Abuse jsDelivr and Lowe's CDNs to Deploy WebRTC Payment Card Skimmers](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-e23978a4067d) (9d earlier, 2026-12-17, related: WebRTC)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 17. [INTERPOL-Led Cyber Fraud Operation Seizes $142 Million, Identifies 5,760 Suspects](https://thehackernews.com/2026/12/interpol-led-cyber-fraud-operation.html)

- Source: The Hacker News | Published: 2026-12-25T22:10:54.000Z | Severity: Elevated | Anchor: [#reporting-b1b86a7fbec9](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-b1b86a7fbec9) | Categories: Identity
- Summary: A global law enforcement operation has led to the identification of 5,760 suspects and the seizure of about $142 million in assets as part of ongoing efforts to tackle cyber-enabled financial crime. The five-month-long effort, dubbed Operation HAECHI-VII, took place between July and November 2026 and targeted various kinds of cyber-enabled financial fraud, including voice phishing, romance…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 18. [Attacker Abuses University’s Firewall in WordPress Campaign That Scanned Over 351,000 Sites](https://thehackernews.com/2026/12/attacker-abuses-universitys-firewall-in.html)

- Source: The Hacker News | Published: 2026-12-25T18:28:52.000Z | Severity: Monitor | Anchor: [#reporting-b06e0d093626](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-b06e0d093626)
- Summary: Cybersecurity researchers have disclosed details of a large-scale campaign in which a threat actor used a firewall belonging to an Indonesian university's network as attack infrastructure to target WordPress websites. "The addresses 103.69.197[.]43 and 103.69.197[.]44 belong to an Indonesian university network and are one FreeBSD-based OPNsense firewall," Censys researchers Andrew Northern and…
- Earlier related coverage (30d): ['SyncPress' Campaign Kicks Off WordPress Attackapalooza](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-f23dc8a2ef45) (2d earlier, 2026-12-23, related: WordPress); [Hackers poison Popup Maker plugin feed to backdoor WordPress websites](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-b9b5ae5da7ae) (11d earlier, 2026-12-15, related: WordPress); [Hackers Poison WordPress Plugin Notification Feeds to Plant Hidden Admin Accounts](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-73e283f9ebc9) (16d earlier, 2026-12-09, related: WordPress)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 19. [Hackers Exploit Coinbase Deposit Processing Bug to Steal Corporate Funds](https://thehackernews.com/2026/12/hackers-exploit-coinbase-deposit.html)

- Source: The Hacker News | Published: 2026-12-25T17:19:21.000Z | Severity: Elevated | Anchor: [#reporting-29356c40f4d4](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-29356c40f4d4) | Categories: Exploitation, Vulnerability
- Summary: Attackers exploited a bug in Coinbase's deposit processing today to steal the cryptocurrency exchange's own money, the company said. It called the loss "a small amount" of corporate cash and said the bug has been patched, that there was no access to its systems or accounts, and that customer funds were not affected. "Earlier this morning we detected a deposit processing bug that was exploited…
- Earlier related coverage (30d): [Coinbase discloses vendor data breach exposing KYC verification info](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-caa805b824a9) (4d earlier, 2026-12-22, related: Coinbase); [Coinbase data breach exposes customer KYC verification information](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-5a3717a4d30f) (4d earlier, 2026-12-21, related: Coinbase)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 20. [Adminer Fixes Critical Pre-Auth RCE Flaw, But Official Docker Image Still Ships Vulnerable Version](https://thehackernews.com/2026/12/adminer-fixes-critical-pre-auth-rce.html)

- Source: The Hacker News | Published: 2026-12-25T15:53:47.000Z | Severity: Elevated | Anchor: [#reporting-6db379bbc81e](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-6db379bbc81e) | Categories: Vulnerability
- Summary: Adminer has released version 6.3.4 to close a critical flaw that allowed a visitor without an account to run code on the web server via the login page. The attack goes through the database management tool's PostgreSQL connection code. Its maintainer rates the flaw 9.8 out of 10 in a security advisory published today and says the official Docker image is affected as it ships. Updating the usual…
- Earlier related coverage (30d): [Docker Sandboxes bug could leak AI API keys via malicious updates](https://sentrydigest.ricomanifesto.com/archive/2026-12-02/#reporting-312bdd98ad18) (24d earlier, 2026-12-02, related: Docker); [Docker Sandboxes Flaw Lets Malicious AI Agent Kit Updates Steal Developers' API Keys](https://sentrydigest.ricomanifesto.com/archive/2026-12-01/#reporting-a1aca16857ec) (24d earlier, 2026-12-01, related: Docker)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 21. [Google finds year-old Anacron backdoor affecting Debian, Ubuntu, Kali Linux](https://www.bleepingcomputer.com/news/security/google-finds-year-old-anacron-backdoor-affecting-debian-ubuntu-kali-linux/)

- Source: Bleeping Computer | Published: 2026-12-25T15:21:32.000Z | Severity: Elevated | Anchor: [#reporting-e20a35b45bf7](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-e20a35b45bf7) | Categories: Malware
- Summary: Google security researchers discovered a backdoor planted a year ago in Debian's Anacron packages that could let threat actors with limited access to a Linux system elevate their privileges to root…
- Earlier related coverage (30d): [26-Year-Old glibc Flaw Could Let Local Attackers Escalate Privileges on Ubuntu and Debian](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-180c455b0154) (16d earlier, 2026-12-09, related: Debian)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 22. [PaperCut NG/MF Zero-Days Hit by AI-Generated Attacks](https://socradar.io/blog/papercut-ng-mf-ai-generated-attacks-zero-day/)

- Source: SOCRadar | Published: 2026-12-25T11:41:35.000Z | Severity: Elevated | Anchor: [#reporting-197b9bbae26d](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-197b9bbae26d) | Categories: AI Security, Exploitation
- Summary: PaperCut is warning that attackers are exploiting internet-facing PaperCut NG/MF print management servers in targeted attacks, and the fix is still days away. In an advance notice published on December 24, 2026, the company said it had received confidential briefings that “complex AI generated multi-step attacks” are being developed and used against NG/MF. The fixed…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 23. [Wireshark's Distribution Feature, (Fri, Dec 25th)](https://isc.sans.edu/diary/rss/33654)

- Source: SANS Internet Storm Center | Published: 2026-12-25T10:15:10.000Z | Severity: Monitor | Anchor: [#reporting-4405d05f7496](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-4405d05f7496)
- Summary: Wireshark has a new, nifty feature: distribution statistics.
- Earlier related coverage (30d): [Wireshark's Process Metadata Capture, (Wed, Dec 23rd)](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-cdfe5234e680) (2d earlier, 2026-12-23, related: Wireshark)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 24. [Lazarus Deploys Rewritten BLINDINGCAN With Tools to Decrypt Chrome and Edge Passwords](https://thehackernews.com/2026/12/lazarus-deploys-rewritten-blindingcan.html)

- Source: The Hacker News | Published: 2026-12-25T10:01:01.000Z | Severity: Elevated | Anchor: [#reporting-1a034c3c76a4](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-1a034c3c76a4) | Categories: Identity, Malware
- Summary: Cybersecurity researchers have identified a new generation of a backdoor called BLINDINGCAN that has been put to use by the North Korea-linked Lazarus Group (aka Hidden Cobra), targeting a machine in Japan in November 2026. "It keeps the command set and response formats of earlier builds, but its code is rewritten from scratch and now uses X25519 key agreement, ChaCha20 encryption, LZMA…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 25. [Top 10 AI Agents for Cybersecurity Operations](https://socradar.io/blog/top-ai-agents-cybersecurity-operations/)

- Source: SOCRadar | Published: 2026-12-25T09:41:42.000Z | Severity: Monitor | Anchor: [#reporting-002d0363d548](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-002d0363d548) | Categories: AI Security
- Summary: Security teams have no shortage of tools that create alerts. AI agents are built to work through them. They read an alert, decide what to check next, query the right systems, and return a verdict with evidence, while analysts keep control of the actions that matter most. This guide covers ten AI agents that take…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 26. [Researcher Finds 3 wolfSSL Client Certificate Bypasses, All Patched With No CVEs to Track](https://thehackernews.com/2026/12/researcher-finds-3-wolfssl-client.html)

- Source: The Hacker News | Published: 2026-12-25T09:15:38.000Z | Severity: Elevated | Anchor: [#reporting-b53c2986a4bf](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-b53c2986a4bf) | Categories: Cryptography, Vulnerability
- Summary: An nginx server that rejected a client's certificate accepted the same client's next request, because the failed first attempt had changed which certificate authorities the server trusted. The result, disclosed this week by security researcher Abhinav Agarwal, is one of three ways he found to get past client certificate authentication in wolfSSL, a TLS library that servers and embedded devices…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 27. [iOS Certificate Flaw Could Let Nearby Attackers Force iPhones to Open AirDrop PDFs Without a Tap](https://thehackernews.com/2026/12/researchers-exploit-ios-certificate.html)

- Source: The Hacker News | Published: 2026-12-25T06:53:34.000Z | Severity: Elevated | Anchor: [#reporting-959925edd58a](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-959925edd58a) | Categories: Vulnerability | CVEs: CVE-2026-114015
- Summary: A certificate flaw in iOS let a nearby attacker pose as an iPhone's owner via AirDrop and push a file that opened without a tap, even on phones set to receive only from contacts, security firm Calif reported yesterday. Apple fixed the flaw, tracked as CVE-2026-114015, on Monday in iOS 27.3.1. The advisory that accompanied the fix described only a risk of traffic interception. Research by the…
- Earlier related coverage (30d): [WhatsApp blocks logins on iPhones running older iOS versions](https://sentrydigest.ricomanifesto.com/archive/2026-12-02/#reporting-7818bac7e14a) (23d earlier, 2026-12-02, related: iPhones)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-114015)](https://sentryinsight.ricomanifesto.com/reports/2026-12-27T202346Z.html#cve-2026-114015), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 28. [Leaked Adoptium Key Used to Sign Temurin 17 Marketplace Listing with Altered Download URL](https://thehackernews.com/2026/12/leaked-adoptium-key-used-to-sign.html)

- Source: The Hacker News | Published: 2026-12-25T06:09:38.000Z | Severity: Monitor | Anchor: [#reporting-7817774d5d0a](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-7817774d5d0a)
- Summary: A bot account belonging to Eclipse Adoptium pointed the marketplace download link for a Linux build of Eclipse Temurin 17, the project's widely used free Java development kit, at an outside web host for just over four minutes yesterday.The altered listing carried fresh signatures that verify against the project's marketplace signing key, researchers found, hours after that key and other CI…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 29. [Google Uncovers Linux Backdoor Hidden in Anacron Package Shipped with Ubuntu and Debian](https://thehackernews.com/2026/12/google-uncovers-linux-backdoor-hidden.html)

- Source: The Hacker News | Published: 2026-12-25T05:46:28.000Z | Severity: Elevated | Anchor: [#reporting-b9ca2ca4fb5a](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-b9ca2ca4fb5a) | Categories: Malware
- Summary: Cybersecurity researchers have disclosed details of a backdoor inserted into Debian's anacron that's capable of running a small, preselected payload with root privileges. The modification, which originally occurred in December 2025, affects versions 2.3-46 through 2.3-53, Google security researcher Charlie Schaezlein reported on the oss-security mailing list. Anacron is a Linux time-based job…
- Earlier related coverage (30d): [26-Year-Old glibc Flaw Could Let Local Attackers Escalate Privileges on Ubuntu and Debian](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-180c455b0154) (16d earlier, 2026-12-09, related: Debian)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 30. [Singapore healthcare data breach impacts 1.1 million people](https://www.bleepingcomputer.com/news/security/singapore-healthcare-data-breach-impacts-11-million-people/)

- Source: Bleeping Computer | Published: 2026-12-24T20:35:45.000Z | Severity: Critical | Anchor: [#reporting-58f4d3493225](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-58f4d3493225) | Categories: AI Security, Data Breach
- Summary: Singapore's NHG Health has disclosed a data breach affecting approximately 1.1 million people, with the country's health minister indicating that threat actors may have used AI tools in the attack…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 31. [Active exploitation of zero-day vulnerabilities in NG/MF servers](https://fieldeffect.com/blog/active-exploitation-of-zero-day-vulnerabilities-in-ngmf-servers)

- Source: Field Effect | Published: 2026-12-24T16:38:42.000Z | Severity: Critical | Anchor: [#reporting-f1e82fac8663](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-f1e82fac8663) | Categories: AI Security, Exploitation, Vulnerability
- Summary: At a glance: On December 24, 2026, PaperCut warned of active exploitation of vulnerabilities in internet-facing PaperCut NG and MF servers through artificial intelligence (AI)-assisted, multi-stage attacks. Threat actors are exploiting chains of vulnerabilities identified by external security researchers. Even the recently updated versions 26.0.7 and 25.0.14 remain vulnerable. PaperCut plans to release security updates 26.0.8 and 25.0.15 on December 28, 2026, at 23:00 Coordinated Universal Time (UTC). Until then, the vendor recommends blocking internet access to affected servers and checking for signs of compromise.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 32. [PaperCut Warns of Active Exploitation of Multiple Unpatched Flaws in Internet-Facing NG/MF Servers](https://thehackernews.com/2026/12/papercut-warns-of-ai-generated-attacks.html)

- Source: The Hacker News | Published: 2026-12-24T16:02:30.000Z | Severity: Critical | Anchor: [#reporting-d99f24c7d7d1](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-d99f24c7d7d1) | Categories: AI Security, Exploitation, Vulnerability
- Summary: PaperCut has warned that threat actors are actively exploiting multiple zero-day vulnerabilities in internet-facing instances of its NG/MF print management software through what it describes as artificial intelligence (AI)-generated, multi-step attacks. The software company said it has received confidential briefings from security intelligence groups and Anthropic's security research lab about…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 33. [The Case for Boring Cybersecurity: Why the Basics Still Do the Heavy Lifting](https://www.darkreading.com/cybersecurity-operations/boring-cybersecurity-basics-still-do-heavy-lifting)

- Source: Dark Reading | Published: 2026-12-24T14:30:00.000Z | Severity: Monitor | Anchor: [#reporting-df67dc72eeb4](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-df67dc72eeb4)
- Summary: Security culture works best when the dull, essential routines become the easiest thing for people to do.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 34. [Hackers Plant Card-Skimming Loaders on 300+ Payment Pages, Including Tax and Social Security Portals](https://thehackernews.com/2026/12/hackers-plant-card-skimming-loaders-on.html)

- Source: The Hacker News | Published: 2026-12-24T14:09:37.000Z | Severity: Monitor | Anchor: [#reporting-355e25057fd5](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-355e25057fd5)
- Summary: The card stealer that was discovered last month on dozens of U.S. newspaper checkout pages has been identified as a single deployment that's part of a much broader operation that spans more than 300 payment pages in eight countries. Guardio Labs, which shared its findings with The Hacker News ahead of publication, said the payment pages are associated with portals for parking fines, utility…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 35. [ThreatsDay: Signal Tip Line Hijack, Malicious AI Model Repo, 83-Country Botnet and 17 More Stories](https://thehackernews.com/2026/12/threatsday-signal-tip-line-hijack.html)

- Source: The Hacker News | Published: 2026-12-24T14:06:20.000Z | Severity: Elevated | Anchor: [#reporting-08ed2dd594a4](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-08ed2dd594a4) | Categories: AI Security, Malware
- Summary: A few government websites in Australia are getting Christmas off. Some even have a date and time to be back at work. The people suspected of hijacking a newsroom's confidential tip line seem to have kept regular office hours, too. For several weeks, researchers were able to get a pretty good idea of which time zone they worked in just by keeping track of when they replied. That leaves the…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 36. [KFC Japan warns of data breach affecting up to 17.45 million customers](https://www.bleepingcomputer.com/news/security/kfc-japan-warns-of-data-breach-affecting-up-to-1745-million-customers/)

- Source: Bleeping Computer | Published: 2026-12-24T14:00:43.000Z | Severity: Critical | Anchor: [#reporting-a71864a51890](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-a71864a51890) | Categories: Cloud, Data Breach
- Summary: KFC Japan disclosed that hackers breached a third-party cloud-based data analytics service used by the company, exposing personal information belonging to KFC app users…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 37. [As AI Finds More Flaws, Insurers Debate the Breach Risk](https://www.darkreading.com/cyber-risk/ai-finds-flaws-insurers-debate-breach-risk)

- Source: Dark Reading | Published: 2026-12-24T14:00:33.000Z | Severity: Critical | Anchor: [#reporting-a24d5f3584f0](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-a24d5f3584f0) | Categories: AI Security, Data Breach, Vulnerability
- Summary: The consensus is in: Artificial intelligence has driven up the number of reported vulnerabilities. But whether that will lead to more breaches is up for debate.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 38. [WhatsApp Post-Quantum Encryption Reaches One-to-One Chats](https://socradar.io/blog/whatsapp-post-quantum-encryption-one-to-one-chats/)

- Source: SOCRadar | Published: 2026-12-24T13:27:52.000Z | Severity: Monitor | Anchor: [#reporting-ef4111b3d41e](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-ef4111b3d41e) | Categories: Cryptography
- Summary: WhatsApp has started adding hybrid post-quantum protection to its end-to-end encryption, beginning with one-to-one messages on mobile and web. Meta disclosed the rollout on December 21, 2026, in an engineering update that also speeds up its company-wide post-quantum cryptography (PQC) migration, with planned mitigations due by the end of 2027. The rollout follows weeks of…
- Earlier related coverage (30d): [WhatsApp Begins Rolling Out Hybrid Post-Quantum Encryption for One-on-One Chats](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-c64642f5acc6) (1d earlier, 2026-12-23, related: WhatsApp); [WhatsApp Rolls Out On-Device Scam Detection With End-to-End Encryption Preserved](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-63908ac8f9c0) (16d earlier, 2026-12-08, related: WhatsApp); [WhatsApp to Force iPhone Users to Update iOS as Website-Based Malware Attacks Spread](https://sentrydigest.ricomanifesto.com/archive/2026-12-01/#reporting-c703e7c4e607) (23d earlier, 2026-12-01, related: WhatsApp)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 39. [PaperCut NG, MF servers targeted in AI-assisted zero-day attacks](https://www.bleepingcomputer.com/news/security/papercut-ng-mf-servers-targeted-in-ai-assisted-zero-day-attacks/)

- Source: Bleeping Computer | Published: 2026-12-24T13:02:50.000Z | Severity: Critical | Anchor: [#reporting-af18d1c017e4](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-af18d1c017e4) | Categories: AI Security, Exploitation, Vulnerability
- Summary: Printing software company PaperCut is warning that hackers are using AI tools to exploit complex chains of vulnerabilities in internet-facing NG and MF servers…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 40. [Microsoft shares mitigations for unpatched Windows SMB flaw](https://www.bleepingcomputer.com/news/security/microsoft-shares-mitigations-for-unpatched-windows-smb-flaw/)

- Source: Bleeping Computer | Published: 2026-12-24T10:50:25.000Z | Severity: Elevated | Anchor: [#reporting-149133e2d413](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-149133e2d413) | Categories: Identity, Vulnerability
- Summary: Microsoft warned customers of an unpatched flaw in the Server Message Block (SMB) network file-sharing protocol that can let attackers read, modify, or delete shared files without valid credentials…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 41. [MongoDB warns of critical flaw enabling admin password resets](https://www.bleepingcomputer.com/news/security/critical-mongodb-ops-manager-flaw-lets-hackers-reset-admin-passwords/)

- Source: Bleeping Computer | Published: 2026-12-24T09:49:51.000Z | Severity: Elevated | Anchor: [#reporting-1b7ae7f77963](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-1b7ae7f77963) | Categories: Identity, Vulnerability
- Summary: MongoDB warned of a critical Ops Manager vulnerability that could let attackers reset the Global Owner account password and gain full admin privileges…
- Earlier related coverage (30d): [Critical MongoDB Ops Manager Flaw Lets Unauthenticated Attackers Reset Admin Passwords](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-a4d4fba3af4d) (1d earlier, 2026-12-23, related: MongoDB, Owner)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 42. [Researchers Uncover 40+ Hugging Face Repositories Used to Test Attacks on AI Infrastructure](https://thehackernews.com/2026/12/researchers-uncover-40-hugging-face.html)

- Source: The Hacker News | Published: 2026-12-24T09:24:19.000Z | Severity: Monitor | Anchor: [#reporting-512773064f91](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-512773064f91) | Categories: AI Security
- Summary: Cybersecurity researchers have disclosed details of a coordinated campaign that's abusing Hugging Face repositories to devise various ways to target artificial intelligence (AI) model infrastructure. According to JFrog, the campaign involves more than 40 systematically named repositories featuring malicious pickle payloads, crafted model files, malformed SafeTensors objects, and probes for…
- Earlier related coverage (30d): [Hackers Flood Hugging Face and GitHub With 5,000+ Fake Game Cheat Malware Lures](https://sentrydigest.ricomanifesto.com/archive/2026-12-01/#reporting-b852217eb127) (23d earlier, 2026-12-01, related: Face, Hugging, JFrog)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 43. [Attackers Exploit 3 Critical Trellix HX Flaws, Including a CVSS 10.0 Command Execution Flaw](https://thehackernews.com/2026/12/attackers-exploit-3-critical-trellix-hx.html)

- Source: The Hacker News | Published: 2026-12-24T09:24:16.000Z | Severity: Critical | Anchor: [#reporting-ce0a01345b9e](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-ce0a01345b9e) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-107101
- Summary: Multiple security vulnerabilities impacting Trellix HX appliances have come under active exploitation, European cybersecurity agencies have warned. The three critical-severity security flaws are listed below - CVE-2026-107101 (CVSS score: 9.2) - An authentication bypass via host header injection vulnerability that could allow an attacker to gain access to protected information.
- Earlier related coverage (30d): [Trellix HX zero-day exploitation](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-97e96ab0f76b) (1d earlier, 2026-12-23, related: Trellix)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-107101)](https://sentryinsight.ricomanifesto.com/reports/2026-12-27T202346Z.html#cve-2026-107101), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 44. [Microsoft Warns of Unpatched SMB Flaw That Defeats Signing in Windows 11 and Windows Server](https://thehackernews.com/2026/12/microsoft-warns-of-unpatched-smb-flaw.html)

- Source: The Hacker News | Published: 2026-12-24T06:32:03.000Z | Severity: Elevated | Anchor: [#reporting-1d81e82624ab](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-1d81e82624ab) | Categories: Vulnerability
- Summary: Windows 11 and Windows Server carry an unpatched flaw in SMB signing, the protection meant to stop file-sharing traffic from being tampered with in transit, Microsoft warned yesterday. An attacker who can intercept a session signed with the AES-GMAC algorithm could forge session traffic and read, change, or delete any files the signed-in user can access, without having an account on the server.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 45. [Hackers Exploit Two Quantum CatDV Zero-Days to Create Admin Accounts and Write Files](https://thehackernews.com/2026/12/hackers-exploit-two-quantum-catdv-zero.html)

- Source: The Hacker News | Published: 2026-12-24T05:48:28.000Z | Severity: Critical | Anchor: [#reporting-345cdcb168dd](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-345cdcb168dd) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-156441
- Summary: The U.S. Cybersecurity and Infrastructure Security Agency (CISA) on Wednesday added four vulnerabilities impacting Six Apart Movable Type and Quantum CatDV Server to its Known Exploited Vulnerabilities (KEV) catalog, citing evidence of active exploitation. The vulnerabilities are listed below - CVE-2026-156441 (CVSS v3 score: 9.1) - A missing authentication for critical function…
- Earlier related coverage (30d): [CISA Adds Four Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-c231f62fa340) (1d earlier, 2026-12-23, same CVE: CVE-2026-156441)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-156441)](https://sentryinsight.ricomanifesto.com/reports/2026-12-27T202346Z.html#cve-2026-156441), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)
