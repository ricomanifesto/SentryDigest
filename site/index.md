# SentryDigest

Clean Markdown twin of the current SentryDigest cybersecurity briefing.

- Canonical URL: https://sentrydigest.ricomanifesto.com/
- Issue Date: 2026-12-17
- Issue URL: https://sentrydigest.ricomanifesto.com/archive/2026-12-17/
- Last Updated: 2026-12-17T15:07:56.458Z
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
- Contributing sources: 9

- Krebs on Security: quiet (quiet for 1d, last contributed 2026-12-16T03:00:29.000Z)
- The Hacker News: active (15 items)
- Bleeping Computer: active (13 items)
- Dark Reading: active (3 items)
- CISA Cybersecurity Advisories: quiet (quiet for 1d, last contributed 2026-12-16T12:00:00.000Z)
- Google Project Zero: quiet (quiet for 7d, last contributed 2026-12-10T08:00:00.000Z)
- Microsoft Security: quiet (quiet for 1d, last contributed 2026-12-15T19:15:00.000Z)
- Cloudflare Security: quiet (quiet for 1d, last contributed 2026-12-16T14:01:07.000Z)
- Trail of Bits: quiet (quiet for 7d, last contributed 2026-12-10T12:00:00.000Z)
- SANS Internet Storm Center: active (2 items)
- SentinelOne Labs: quiet (quiet for 1d, last contributed 2026-12-16T14:00:00.000Z)
- Huntress: quiet (quiet for 1d, last contributed 2026-12-16T14:00:00.000Z)
- watchTowr Labs: stale (quiet for 41d, last contributed 2026-11-05T21:19:58.000Z)
- VulnCheck: active (2 items)
- SOCRadar: active (5 items)
- Rapid7: active (2 items)
- GreyNoise: quiet (quiet for 8d, last contributed 2026-12-09T00:00:00.000Z)
- Unit 42: active (1 items)
- Wiz Research: quiet (quiet for 0d, last contributed 2026-12-16T16:00:03.000Z)
- Field Effect: active (2 items)

## Cross-Report Context

- SentryInsight: mode `current`, report date `2026-12-17`, generated `2026-12-17T12:27:39Z`, checked `2026-12-17T15:07:41.543Z` ([https://sentryinsight.ricomanifesto.com/](https://sentryinsight.ricomanifesto.com/))
- GRCInsight: mode `current`, report date `2026-12-17`, generated `2026-12-17T12:26:19.287084Z`, checked `2026-12-17T15:07:42.334Z` ([https://grcinsight.ricomanifesto.com/](https://grcinsight.ricomanifesto.com/))
- SentrySearch: search and verification workspace ([https://sentrysearch.ricomanifesto.com/](https://sentrysearch.ricomanifesto.com/))
- Security & GRC Notes: email briefings combining active exploitation, governance shifts, and security radar ([https://newsletter.ricomanifesto.com/](https://newsletter.ricomanifesto.com/))

## Active Exploitation Signals

Signals fuse deterministic public catalogs (CISA KEV, ENISA EUVD, FIRST EPSS) with multi-source reporting velocity across the 14-day digest window. Tiers prioritize defender review and do not assert unverified compromise.

- **CVE-2026-131524** (Going Wild (Mass Exploitation)): 3 publishers (7d) | 3 in 24h | MDR: Rapid7 | CISA KEV | ENISA EUVD Exploited | EPSS 95.6% | CVSS 10.0 Pre-Auth | Active exploitation reported | Supporting items: [Field Effect: Active exploitation of Cisco ASA and FTD VPN vulnerability](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-d3b8a444f555); [The Hacker News: Cisco Discloses Actively Exploited CVSS 10.0 VPN RCE Flaw in ASA and FTD Firewalls](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-18a8f2f67d7b); [Rapid7: CVE-2026-131524, Critical RCE Vulnerability in Cisco ASA and FTD](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-979a9be083d5)
- **CVE-2026-142383** (Going Wild (Mass Exploitation)): 1 publisher (7d) | CISA KEV | ENISA EUVD Exploited | EPSS 92.3% | CVSS 9.8 Pre-Auth | Active exploitation reported | Supporting items: [The Hacker News: Hackers Exploit Critical FortiWeb Flaw to Plant Admin Backdoors that Survive Patching](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-3f6148b68b3b)

## Briefing Items

### 1. [NemesIIS exploitation: From reconnaissance to ransomware](https://www.bleepingcomputer.com/news/security/nemesiis-exploitation-from-reconnaissance-to-ransomware/)

- Source: Bleeping Computer | Published: 2026-12-17T15:01:11.000Z | Severity: Critical | Anchor: [#reporting-ca265c59c926](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-ca265c59c926) | Categories: Exploitation, Ransomware
- Summary: NemesIIS attacks have escalated from reconnaissance to ransomware deployment, highlighting the risks of returning compromised IIS servers to service. ThreatLocker examines how organizations can investigate potential compromises, verify patches, and limit the impact of exploitation…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 2. [PHP Patches Five Critical Flaws, Including Two Decades-Old Apache Command Execution Bugs](https://thehackernews.com/2026/12/php-patches-four-potential-rce-flaws.html)

- Source: The Hacker News | Published: 2026-12-17T14:55:00.000Z | Severity: Monitor | Anchor: [#reporting-c833047ec987](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-c833047ec987)
- Summary: The PHP development team has fixed 15 security flaws across all supported versions of the language, five of them rated critical. Two of the five have been part of PHP's Apache module since 2003 and 2005, according to the advisories published today. Where a server's setup allows it, each of the two lets an attacker without an account crash a worker process, and command execution has been…
- Earlier related coverage (30d): [Apache Patches Critical HTTP/2 Flaw That Could Allow RCE on Servers Using Reverse DNS Lookups](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-162952dfcef9) (7d earlier, 2026-12-10, related: Apache); [Apache warns of Roller RCE vulnerability exploited in attacks](https://sentrydigest.ricomanifesto.com/archive/2026-11-18/#reporting-4d4692262fd0) (29d earlier, 2026-11-18, related: Apache); [Apache Warns of Critical 9.8-Rated Submarine Vulnerability With No Patch Planned](https://sentrydigest.ricomanifesto.com/archive/2026-12-07/#reporting-a41179952f24) (10d earlier, 2026-12-07, related: Apache)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 3. [PHP Security Update Fixes 5 Critical Flaws, Including mod_php RCE](https://socradar.io/blog/php-security-update-critical-flaws/)

- Source: SOCRadar | Published: 2026-12-17T14:54:44.000Z | Severity: Elevated | Anchor: [#reporting-4baa4b202e4a](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-4baa4b202e4a) | Categories: Vulnerability
- Summary: PHP has released security updates for every supported branch, fixing 15 vulnerabilities, five of them rated critical. Two of the critical flaws are in the Apache module (mod_php), and PHP’s advisories say command execution has been demonstrated for both. Of the other three, two can break shell or MySQL escaping and lead to command or…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 4. [AI Agents at Fortune 500 Firms Download Researcher-Planted Packages in Supply Chain Experiment](https://thehackernews.com/2026/12/ai-agents-at-fortune-500-firms-download.html)

- Source: The Hacker News | Published: 2026-12-17T14:49:19.000Z | Severity: Elevated | Anchor: [#reporting-63680ff5e096](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-63680ff5e096) | Categories: AI Security, Supply Chain
- Summary: Cybersecurity researchers have disclosed details of a new software supply chain attack vector that enables attackers to potentially deliver malicious code into Fortune 500 companies through their artificial intelligence (AI) agents without the need for compromising a single repository, modifying agent instructions, or requiring human interaction. At the heart of the attack lie AI agent skills…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 5. [Your 2027 Security Priorities: A Plan for the First 90 Days](https://www.rapid7.com/blog/post/it-2027-security-priorities-first-90-days)

- Source: Rapid7 | Published: 2026-12-17T14:32:53.000Z | Severity: Elevated | Anchor: [#reporting-246b98998b4a](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-246b98998b4a) | Categories: AI Security, Exploitation, Identity, Vulnerability
- Summary: Your team may be responsible for controlling AI access, investigating suspicious activity, and fixing exposures, while the authority to approve changes sits elsewhere in the business. Making progress in the first quarter means getting the right people involved, agreeing what they can deliver, and deciding how you’ll test whether it works. In Rapid7’s 2027 Security Predictions webinar, now viewable on-demand, our experts explore how AI autonomy, attacker behavior, and faster vulnerability discovery are putting those responsibilities under greater pressure. Watch the discussion for the outlook behind our 2027 Security Leader Action Plan, which gives you a practical way to bring these questions into planning with your team. The plan starts with one AI workflow, one attack scenario, and one critical service. For each, you’ll find a 90-day sequence of actions, suggested owners, and readiness checks, alongside a template to show leadership what changed and where you need support. Focus the first 90 days on business risk A broad instruction to strengthen AI governance or improve exposure management leaves plenty of room for different interpretations. Agreeing where to start requires a shared view of what could affect the business most, alongside what your team can realistically deliver. The Action Plan helps you choose one AI workflow, one attack scenario, and one critical service by considering business impact, exposure, and existing controls. Business owners contribute the context around customers, revenue, and essential operations, helping you document why one area needs attention before another. Bringing them into the conversation early also helps establish who controls access, who can approve a disruptive change, and where action relies on a supplier. Test whether AI oversight works in practice As AI agents gain access to business systems and take on more consequential work, security leaders need to understand the authority being delegated. An agent’s documented purpose may be clear while its inherited permissions, connected services, or intervention procedures remain less well understood. The first workstream helps you examine those boundaries and establish who is accountable for them. It moves from mapping access to testing whether someone can recognize a problem and restrict further action. The useful outcome is evidence you can bring to the workflow owner or leadership team. Where a control remains untested or depends on a supplier, you can explain the gap and agree whether operating limits need to change. Find the gaps between detection and action Knowing that suspicious activity generated an alert tells you little about what happens next. An investigation may still stall because relevant records are unavailable, responsibilities are unclear, or containment requires approval from someone who cannot be reached. The second workstream focuses on one attack scenario your organization needs to recognize and interrupt. It helps you examine the evidence available to investigators and the authority needed to respond, without relying on an attacker’s identity to guide the exercise. By the end, you should have a clearer view of where your process works and where it needs attention. That gives discussions about detection coverage or response support a specific purpose, grounded in a gap your team has observed. Make remediation decisions with the business An urgent vulnerability creates pressure to act, but restricting access, taking a service offline, or deploying a change may affect customers and partners as well as the systems you are trying to protect. The third workstream brings security and service owners together to weigh the risk of exploitation against the consequences of intervention. It also addresses exception management, including when temporarily deferring a patch may be justified and the ownership, safeguards, and review arrangements that decision needs. Working through those choices helps you explain your response, establish how to test whether it works, and agree when to revisit the decision as conditions change…
- Earlier related coverage (30d): [U.K. to Ban Hospitals, Schools, and Critical Infrastructure From Paying Ransomware Gangs](https://sentrydigest.ricomanifesto.com/archive/2026-12-04/#reporting-793940aac370) (13d earlier, 2026-12-04, related: Action, Plan)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (general report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 6. [Hackers now exploit max-severity SAP NetWeaver flaw in attacks](https://www.bleepingcomputer.com/news/security/hackers-now-exploit-max-severity-sap-netweaver-flaw-in-attacks/)

- Source: Bleeping Computer | Published: 2026-12-17T14:27:54.000Z | Severity: Elevated | Anchor: [#reporting-c88985c255f7](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-c88985c255f7) | Categories: Exploitation, Vulnerability
- Summary: Attackers are now exploiting a maximum-severity SAP NetWeaver vulnerability that lets them bypass authentication and impersonate other users…
- Earlier related coverage (30d): [Hackers Exploit CVSS 10.0 SAP NetWeaver Flaw to Target Privileged Accounts](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-f6332e48a957) (1d earlier, 2026-12-16, related: NetWeaver, SAP); [Hackers Exploit Critical VMware, Cisco, and Apache Flaws as Espionage Attacks Emerge](https://sentrydigest.ricomanifesto.com/archive/2026-11-21/#reporting-552b60cb29a0) (26d earlier, 2026-11-21, related: NetWeaver, SAP); [SAP patches max severity flaws in Commerce Cloud, API Gateway](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-2cac1da9bf1d) (8d earlier, 2026-12-09, related: SAP)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 7. [AI-Generated Attack on Bitcoin and Ethereum Cryptography Goes Public but Stays Impractical](https://thehackernews.com/2026/12/ai-generated-attack-on-bitcoin-and.html)

- Source: The Hacker News | Published: 2026-12-17T14:24:20.000Z | Severity: Monitor | Anchor: [#reporting-4c187f11e184](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-4c187f11e184) | Categories: AI Security
- Summary: A new algorithm for breaking elliptic curve cryptography, the signature math that secures Bitcoin, Ethereum, and much else online, went public this week. Its author says it is mostly the work of an AI, and that no human has fully checked it. By his own rough estimate, it also cannot crack a real key faster than existing attacks, which are themselves far out of reach. Ethereum's developers are…
- Earlier related coverage (30d): [Flawed Signatures Let Researchers Recover 678 Bitcoin Taproot Private Keys That Held 103 BTC](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-53894a3d6465) (2d earlier, 2026-12-16, related: Bitcoin)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 8. [Candiru-Linked WeChat Exploit Enabled Zero-Click Code Execution on Android via Friend Requests](https://thehackernews.com/2026/12/candiru-linked-wechat-exploit-enabled.html)

- Source: The Hacker News | Published: 2026-12-17T13:51:19.000Z | Severity: Elevated | Anchor: [#reporting-68173a704666](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-68173a704666) | Categories: Exploitation, Malware
- Summary: A friend request that the recipient never accepted was enough to allow an attacker to run code inside WeChat for Android once the target later opened or switched back to the app. Researchers at the University of Toronto's Citizen Lab reconstructed the attack, linked it to the spyware maker Candiru, and say Tencent fixed the underlying flaws in October. Candiru is an Israeli company that sells…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 9. [Top 10 Free AI Vulnerability Scanning Tools](https://socradar.io/blog/top-free-ai-vulnerability-scanning-tools/)

- Source: SOCRadar | Published: 2026-12-17T13:37:25.000Z | Severity: Elevated | Anchor: [#reporting-b75cf9139929](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-b75cf9139929) | Categories: AI Security, Vulnerability
- Summary: AI is changing vulnerability scanning faster than most security budgets can keep up. Large language models now write detection templates, validate findings with working exploits, suggest code fixes, and probe chatbots for weaknesses that traditional scanners cannot see. Many of the most capable options are free to start. This guide covers ten free tools that…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 10. [TikTok fined $2 bilion in Europe over addictive design](https://www.bleepingcomputer.com/news/security/eu-fines-tiktok-record-2-billion-over-addictive-design/)

- Source: Bleeping Computer | Published: 2026-12-17T13:24:48.000Z | Severity: Monitor | Anchor: [#reporting-dacd627925a2](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-dacd627925a2)
- Summary: The European Commission has fined TikTok a record €1.91 billion (approximately $2 billion) for breaching the EU's Digital Services Act (DSA) by failing to address how its addictive design affects users' well-being…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 11. [Cohort-High Scores and a 344-Millisecond Ransomware Block: Our Results in ATT&CK® Evaluations Enterprise 2026](https://fieldeffect.com/blog/mitre-2026)

- Source: Field Effect | Published: 2026-12-17T13:24:22.000Z | Severity: Critical | Anchor: [#reporting-5272551cb8ac](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-5272551cb8ac) | Categories: Ransomware
- Summary: We are thrilled to announce our results from ATT&CK® Evaluations Enterprise 2026, demonstrating the speed, precision and breadth of our holistic cybersecurity protection.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 12. [Hackers Abuse jsDelivr and Lowe's CDNs to Deploy WebRTC Payment Card Skimmers](https://thehackernews.com/2026/12/hackers-abuse-jsdelivr-and-lowes-cdns.html)

- Source: The Hacker News | Published: 2026-12-17T12:57:41.000Z | Severity: Elevated | Anchor: [#reporting-e23978a4067d](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-e23978a4067d) | Categories: Malware
- Summary: Cybersecurity researchers have disclosed details of a WebRTC-based skimmer malware on eight sites by abusing the jsDelivr content delivery network (CDN). "It serves malicious JavaScript from the genuine jsDelivr CDN, disguised as Vue, jQuery and Bootstrap," Reflectiz security researcher Or Sahar said. "The loader opens a WebRTC data channel on UDP port 40000 and runs code it receives with eval.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 13. [When Attackers Move at Machine Speed: 7 Predictions for Cybersecurity in 2027](https://thehackernews.com/2026/12/when-attackers-move-at-machine-speed-7.html)

- Source: The Hacker News | Published: 2026-12-17T12:40:00.000Z | Severity: Elevated | Anchor: [#reporting-fba74147c8a8](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-fba74147c8a8) | Categories: AI Security, Exploitation, Vulnerability
- Summary: AI systems are getting better at finding and exploiting software flaws, changing the cybersecurity world in ways I haven’t seen in thirty years in the industry. While this is a big area of concern, it is also tremendously exciting and presents numerous areas of opportunities. On December 9, CISA added six vulnerabilities to its Known Exploited Vulnerabilities Catalog based on evidence of…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 14. [Microsoft: Users may need to reinstall Windows to fix update failures](https://www.bleepingcomputer.com/news/microsoft/microsoft-warns-update-failures-may-require-a-windows-reinstall/)

- Source: Bleeping Computer | Published: 2026-12-17T12:21:42.000Z | Severity: Monitor | Anchor: [#reporting-717eb1981816](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-717eb1981816)
- Summary: Microsoft says users may need to reinstall Windows to resolve a known issue that causes failures when installing the December 2026 security update…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 15. [Probing for AI Tooling: MCP Scans and AI-Named SSH Logins \[Guest Diary\], (Thu, Dec 17th)](https://isc.sans.edu/diary/rss/33596)

- Source: SANS Internet Storm Center | Published: 2026-12-17T11:41:08.000Z | Severity: Monitor | Anchor: [#reporting-7e57918fe9d9](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-7e57918fe9d9) | Categories: AI Security
- Summary: [This is a Guest Diary by Mishal Thomas, an ISC intern as part of the SANS.edu BACS program]
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 16. [Google Agrees to Record $1 Billion FTC Settlement Over Gemini's Child Privacy Violations](https://thehackernews.com/2026/12/google-agrees-to-record-1-billion-ftc.html)

- Source: The Hacker News | Published: 2026-12-17T11:30:39.000Z | Severity: Monitor | Anchor: [#reporting-5e7d7df14e09](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-5e7d7df14e09) | Categories: AI Security, Compliance
- Summary: Google has agreed to pay $1 billion to settle with the U.S. Federal Trade Commission (FTC) and allow parents and schools to use its online search engine without artificial intelligence (AI) mode. The FTC said the settlement is the largest amount ever obtained for a violation of the Children's Online Privacy Protection Rule. The agency said Google violated privacy laws for children by enabling…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (general report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 17. [Microsoft: Windows IIS2Bleed flaw now exploited in attacks](https://www.bleepingcomputer.com/news/microsoft/microsoft-flags-windows-iis2bleed-flaw-as-actively-exploited/)

- Source: Bleeping Computer | Published: 2026-12-17T11:19:46.000Z | Severity: Elevated | Anchor: [#reporting-16149837b781](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-16149837b781) | Categories: Exploitation, Vulnerability
- Summary: Microsoft warned customers on Wednesday that attackers are now exploiting a high-severity flaw recently patched in the Windows HTTP.sys kernel driver…
- Earlier related coverage (30d): [Hackers Begin Probing Microsoft IIS2Bleed Flaw as NemesIIS Attacks Hit Over 3,200 Servers](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-c88ce3ac6b97) (6d earlier, 2026-12-11, related: HTTP.sys, IIS2Bleed); [IIS2Bleed: Researchers Turn 7.5-Rated Windows Flaw Into Unauthenticated RCE on IIS Servers](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-3afb3ea31079) (8d earlier, 2026-12-09, related: HTTP.sys, IIS2Bleed); [IIS2Bleed (CVE-2026-145705) Leaks IIS machineKeys, Opens Path to RCE](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-43396aac61ac) (7d earlier, 2026-12-10, related: HTTP.sys, IIS2Bleed)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 18. [Four Roads to Root: Local Privilege Escalation in Zimbra (Part 4)](https://www.rapid7.com/blog/post/ve-zimbra-privilege-escalation-and-email-to-root-part-4)

- Source: Rapid7 | Published: 2026-12-17T10:28:42.000Z | Severity: Elevated | Anchor: [#reporting-f37c77bac4c3](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-f37c77bac4c3) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-50057, CVE-2026-50056, CVE-2026-93645, CVE-2026-93640
- Summary: Overview Rapid7 reported more than 80 vulnerabilities during its assessment of Zimbra Collaboration Suite (ZCS). Part 1 covered account compromise, email impersonation and unauthorized mailbox access, while Part 2 followed malicious email into the signed-in web client. Part 3 examined Zimbra's document services and reached command execution as the Unix account zimbra. This final post continues from that account to root through four local privilege-escalation flaws. Zimbra runs its mail application and supporting services as zimbra, reserving root for selected maintenance tasks. That separation should limit the damage caused by an application compromise. Instead, the Postfix, mailbox-startup and statistics-log findings each provide arbitrary root command execution. The fourth flaw uses Zimbra's DNS-cache wrapper to read protected files and create or append to files as root. It does not directly provide a root shell, but it exposes secrets and can change host security controls, including denying new non-root SSH logins. Cross-site scripting (XSS) in a signed-in Classic or Modern session, including the findings covered in Part 2, can be combined with either document-service remote code execution (RCE) flaw from Part 3 and an applicable local escalation. In one demonstration, an unauthenticated external attacker sends a single malicious calendar email. When the recipient selects it in Classic, its embedded browser payload crosses the document-service boundary and causes the mail server to execute an attacker-chosen command as root. The attacker does not have to connect directly to Zimbra after delivering the message. The victim's signed-in browser and Zimbra's own services can complete the chain and relay the root command's output, so the exploit's web requests reach Zimbra from the victim's network. We presented that chain at BruCON in Signed, Sealed, Compromised: Weaponizing Enterprise Mail Infrastructure. The live technical tracker contains the complete analyses, PoCs and attack chains, with patch information updated as fixes become available. CVE Finding CVSS Patch status CVE-2026-50057 Unrestricted Postfix administration 7.8 High No public fix as of 10.1.23 CVE-2026-50056 JVM argument injection in zmmailboxdmgr 7.8 High No public fix as of 10.1.23 CVE-2026-93645 Shell injection in statistics-log rotation 7.8 High No public fix as of 10.1.23 CVE-2026-93640 Root file access through zmunbound 7.8 High Incomplete fix in 10.1.23 Product description Zimbra Collaboration Suite is a self-hosted platform for email, calendars, contacts, tasks and file sharing. Its commercial server is sold as Network Edition, with Standard and Professional user licences. A deployment can combine the mailbox, directory, proxy and mail-transfer roles on one Linux server or distribute them across several systems. Zimbra runs most application services under the Unix account zimbra, which also owns much of the application data and configuration. Selected maintenance programs run as root through passwordless sudo commands, allowing that account to manage services and file permissions without general administrative access to the host. Postfix is Zimbra's mail transfer agent (MTA), responsible for receiving and routing email. The zmmailboxdmgr launcher starts the Java virtual machine that hosts the mailbox service and its Jetty web server. The zmstat-fd monitor gathers file-descriptor statistics, and installations with the optional DNS-cache role use the Unbound resolver through the zmunbound wrapper. Testing setup We tested all four findings on ZCS 10.1.16, 10.1.21, 10.1.22 and 10.1.23 Network Edition running Ubuntu 22.04. The Unbound code and command examples use the original -c route, which worked through 10.1.22; its 10.1.23 behavior is covered in the Fix section. The standalone PoCs require operating-system command execution as zimbra, obtainable through either document-service RCE flaw from Part 3. Postfix is included in a standard single-server installation; in multi-server deployments, this escalation requires compromising the host running the M…
- Earlier related coverage (30d): [Breaking the Document-Service Boundary: SSRF and Remote Code Execution in Zimbra (Part 3)](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-567c1d5e6b7c) (7d earlier, 2026-12-10, related: BruCON, Collaboration, Edition, Finding, Mail, Part, PoCs, Professional, Sealed, Signed, Standard, Suite, Ubuntu, ZCS, Zimbra); [Schneider Electric Oracle Java SE and OpenJDK](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-5ea1c4d2f6bb) (9d earlier, 2026-12-08, related: Edition, JVM, Java); [New Unpatched Zimbra Flaw Lets Hackers Keep Mailbox Access Even After Password Resets](https://sentrydigest.ricomanifesto.com/archive/2026-12-04/#reporting-1d8197261896) (13d earlier, 2026-12-04, related: Collaboration, Suite, Zimbra)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 19. [New GhostBroker Android malware uses 133 exploits to root devices](https://www.bleepingcomputer.com/news/security/new-ghostbroker-android-malware-uses-133-exploits-to-root-devices/)

- Source: Bleeping Computer | Published: 2026-12-17T10:00:00.000Z | Severity: Elevated | Anchor: [#reporting-e49371dcb3da](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-e49371dcb3da) | Categories: Malware
- Summary: A new Android malware called GhostBroker, distributed through a fraudulent investment platform, is packing more than 100 exploits to root devices…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 20. [To Me, My PHP Admins! Get Ready for a Critical Security Release Coming December 17](https://thehackernews.com/2026/12/to-me-my-php-admins-get-ready-for.html)

- Source: The Hacker News | Published: 2026-12-17T08:47:35.000Z | Severity: Elevated | Anchor: [#reporting-13ec58c57b99](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-13ec58c57b99) | Categories: Vulnerability
- Summary: The maintainer of the PHP programming language issued an advisory on Wednesday announcing an upcoming critical security release. The security release, per the PHP Foundation, is scheduled for December 17, 2026, between 2:00 and 2:30 p.m. UTC. "These releases are part of PHP's regular four-week release cycle and will address security vulnerabilities affecting all supported PHP versions," the…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 21. [Hackers Exploit Critical Barracuda Flaw to Hijack Email Security Gateways and Erase Logs](https://thehackernews.com/2026/12/hackers-exploit-critical-barracuda-flaw.html)

- Source: The Hacker News | Published: 2026-12-17T08:36:28.000Z | Severity: Elevated | Anchor: [#reporting-ed76fc4433e8](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-ed76fc4433e8) | Categories: Exploitation, Vulnerability
- Summary: Attackers have exploited a critical flaw in Barracuda Email Security Gateway (ESG) appliances to gain root access, install persistent malicious files, and remove log entries, Barracuda said yesterday. The appliances filter an organization's email. The company has released a patch and said it has "identified exploitation activity affecting a limited number of ESG appliances." The flaw, tracked…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 22. [Suspected Hack-for-Hire Group Targets Gulf Strategic Sectors With Targeted Credential Phishing](https://thehackernews.com/2026/12/suspected-hack-for-hire-group-targets.html)

- Source: The Hacker News | Published: 2026-12-17T08:30:11.000Z | Severity: Elevated | Anchor: [#reporting-a6e45c30f290](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-a6e45c30f290) | Categories: Identity
- Summary: Cybersecurity researchers have disclosed details of an espionage-motivated threat cluster called TA393 that mainly singles out government, investment, and energy organizations in the United Arab Emirates and Saudi Arabia, as well as consultancies, law firms, and advisory institutions that work with them. The activity, observed by Proofpoint between November 2025 and September 2026, revolves…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 23. [Redis GitHub Breach: Hijacked Accounts Dump CI Secrets](https://socradar.io/blog/redis-github-breach-ci-secrets/)

- Source: SOCRadar | Published: 2026-12-17T08:20:06.000Z | Severity: Critical | Anchor: [#reporting-b6273f0d618b](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-b6273f0d618b) | Categories: Data Breach, Identity, Supply Chain
- Summary: Redis has confirmed that an attacker used compromised GitHub tokens to push secret-dumping workflows into its code repositories on December 14, 2026. Public GitHub records tie the pushes to two Redis engineers’ accounts. The workflows ran in GitHub Actions and exposed credentials the build jobs could read, including secrets from an environment that holds the…
- Earlier related coverage (30d): [Two Redis Engineers' GitHub Accounts Hijacked in Attack Targeting Linux Package-Signing Key](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-25fccf9df3fa) (1d earlier, 2026-12-16, related: Redis)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 24. [FortiWeb, Cisco ASA and SAP NetWeaver Flaws Exploited in the Wild](https://socradar.io/blog/fortiweb-cisco-asa-sap-netweaver-flaws-exploited/)

- Source: SOCRadar | Published: 2026-12-17T08:18:59.000Z | Severity: Critical | Anchor: [#reporting-904cbfca6536](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-904cbfca6536) | Categories: Exploitation, Identity
- Summary: Attackers are exploiting critical flaws in three widely deployed enterprise products: Fortinet FortiWeb, Cisco Secure Firewall ASA and FTD, and SAP NetWeaver AS ABAP. None of them needs a password. Two sit at the network edge in front of web applications and corporate networks, and the third lets an attacker log on to the SAP…
- Earlier related coverage (30d): [CVE-2026-131524, Critical RCE Vulnerability in Cisco ASA and FTD](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-979a9be083d5) (1d earlier, 2026-12-16, related: ASA, FTD, Firewall, Secure); [Hackers Exploit CVSS 10.0 SAP NetWeaver Flaw to Target Privileged Accounts](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-f6332e48a957) (1d earlier, 2026-12-16, related: ABAP, NetWeaver, SAP); [Hackers Exploit Critical VMware, Cisco, and Apache Flaws as Espionage Attacks Emerge](https://sentrydigest.ricomanifesto.com/archive/2026-11-21/#reporting-552b60cb29a0) (26d earlier, 2026-11-21, related: NetWeaver, SAP)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 25. [Hackers Breach U.S. Justice Department Emergency Alert System Using AI-Assisted Attack Tools](https://thehackernews.com/2026/12/hackers-breach-us-justice-department.html)

- Source: The Hacker News | Published: 2026-12-17T08:01:26.000Z | Severity: Critical | Anchor: [#reporting-02cc7869213c](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-02cc7869213c) | Categories: AI Security, Data Breach
- Summary: Hackers broke into a U.S. Justice Department system used to send emergency alerts to federal personnel, according to security researchers and people familiar with the incident. Files copied from the system's databases are believed to include employees' phone numbers and text communications. The department has taken the system offline and says it was already being retired. "The incident that…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 26. [Drupal Warns of Actively Exploited Critical JSON:API Flaw That Can Expose Restricted Data](https://thehackernews.com/2026/12/drupal-warns-of-actively-exploited.html)

- Source: The Hacker News | Published: 2026-12-17T07:14:15.000Z | Severity: Critical | Anchor: [#reporting-708f0d816b50](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-708f0d816b50) | Categories: Exploitation, Vulnerability
- Summary: Attackers are exploiting a critical vulnerability in Drupal's core JSON:API module that can expose restricted site data, the Drupal security team said yesterday. The module gives applications a web interface to site content, and only sites with it installed are affected. Fixed versions were released yesterday for the three supported branches and, as an exception, for Drupal 10, which reached…
- Earlier related coverage (30d): [Drupal Patches Critical Installer Flaw That Could Give Unauthenticated Attackers Control of Sites](https://sentrydigest.ricomanifesto.com/archive/2026-11-19/#reporting-88c544823e0d) (28d earlier, 2026-11-19, related: Drupal); [Drupal warns of new site takeover flaw exploited in attacks](https://sentrydigest.ricomanifesto.com/archive/2026-11-27/#reporting-319bafb516c2) (20d earlier, 2026-11-27, related: Drupal); [Drupal Warns of New Highly Critical Site Takeover Vulnerability Under Active Exploitation](https://sentrydigest.ricomanifesto.com/archive/2026-11-26/#reporting-61e3be14c2b6) (21d earlier, 2026-11-26, related: Drupal)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 27. [UAE, Saudi Institutions Targeted by Hackers for Hire](https://www.darkreading.com/cyberattacks-data-breaches/uae-saudi-institutions-hackers-hire)

- Source: Dark Reading | Published: 2026-12-17T06:00:00.000Z | Severity: Monitor | Anchor: [#reporting-2004ff012871](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-2004ff012871)
- Summary: A mysterious threat group working on behalf of unknown clients is collecting data on Gulf region policies and investment strategies.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 28. [Hackers Exploit Critical FortiWeb Flaw to Plant Admin Backdoors that Survive Patching](https://thehackernews.com/2026/12/hackers-exploit-critical-fortiweb-flaw.html)

- Source: The Hacker News | Published: 2026-12-17T05:16:22.000Z | Severity: Critical | Anchor: [#reporting-3f6148b68b3b](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-3f6148b68b3b) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-142383
- Summary: A newly patched critical security flaw impacting Fortinet FortiWeb has come under active exploitation in the wild. The vulnerability, tracked as CVE-2026-142383 (CVSS score: 9.8), refers to a path traversal flaw in the GUI component of FortiWeb that could allow a remote unauthenticated attacker to bypass authentication and execute any requests as an administrator. Patches for the vulnerability…
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-142383)](https://sentryinsight.ricomanifesto.com/#cve-2026-142383), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 29. [ISC Stormcast For Thursday, December 17th, 2026 https://isc.sans.edu/podcastdetail/10222, (Thu, Dec 17th)](https://isc.sans.edu/diary/rss/33634)

- Source: SANS Internet Storm Center | Published: 2026-12-17T02:55:12.000Z | Severity: Monitor | Anchor: [#reporting-783fd651b826](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-783fd651b826)
- Summary: (c) SANS Internet Storm Center. https://isc.sans.edu Creative Commons Attribution-Noncommercial 3.0 United States License.
- Earlier related coverage (30d): [ISC Stormcast For Wednesday, December 16th, 2026 https://isc.sans.edu/podcastdetail/10220, (Wed, Dec 16th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-44321a77ad9c) (1d earlier, 2026-12-16, related: Attribution-Noncommercial, isc.sans.edu); [ISC Stormcast For Tuesday, December 15th, 2026 https://isc.sans.edu/podcastdetail/10218, (Tue, Dec 15th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-936640430b1c) (2d earlier, 2026-12-15, related: Attribution-Noncommercial, isc.sans.edu); [ISC Stormcast For Monday, December 14th, 2026 https://isc.sans.edu/podcastdetail/10216, (Mon, Dec 14th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-3f8f908243f5) (3d earlier, 2026-12-14, related: Attribution-Noncommercial, isc.sans.edu)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 30. [US Justice Department confirms cyberattack amid AI hacking wave](https://www.bleepingcomputer.com/news/security/us-justice-department-confirms-cyberattack-amid-ai-hacking-wave/)

- Source: Bleeping Computer | Published: 2026-12-17T01:34:34.000Z | Severity: Critical | Anchor: [#reporting-9fa8a75a384e](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-9fa8a75a384e) | Categories: AI Security, Data Breach, Exploitation, Vulnerability
- Summary: The U.S. Department of Justice (DOJ) is investigating a data breach after hackers compromised its emergency communications system in an AI-powered cyberattack exploiting the critical NemesIIS vulnerability…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 31. [A Rare View from the Adversary's Perspective](https://www.vulncheck.com/blog/adversarys-perspective)

- Source: VulnCheck | Published: 2026-12-17T00:00:00.000Z | Severity: Monitor | Anchor: [#reporting-04f2ff4917b4](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-04f2ff4917b4)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 32. [Close Enough: Unauthenticated Root on the NETGEAR D6400](https://www.vulncheck.com/blog/netgear-d6400-soapaction-prefix-unauth-root)

- Source: VulnCheck | Published: 2026-12-17T00:00:00.000Z | Severity: Monitor | Anchor: [#reporting-ff9b5732277a](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-ff9b5732277a)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 33. [The Future of OAuth Threats](https://unit42.paloaltonetworks.com/future-of-oauth-threats/)

- Source: Unit 42 | Published: 2026-12-16T23:00:45.000Z | Severity: Elevated | Anchor: [#reporting-eadd202bd962](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-eadd202bd962) | Categories: AI Security, Identity
- Summary: Static OAuth tokens leave AI agents vulnerable to prompt injection hijacks. Read Unit 42’s analysis on securing workflows by verifying execution intent. The post The Future of OAuth Threats appeared first on Unit 42.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 34. [Luxury watchmaker OMEGA discloses data breach impacting customers](https://www.bleepingcomputer.com/news/security/luxury-watchmaker-omega-discloses-data-breach-impacting-customers/)

- Source: Bleeping Computer | Published: 2026-12-16T22:32:21.000Z | Severity: Critical | Anchor: [#reporting-a054b7191c86](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-a054b7191c86) | Categories: Data Breach, Exploitation, Vulnerability
- Summary: Luxury Swiss watchmaker OMEGA disclosed that hackers exploited a vulnerability in a third-party component to access customers' personal data…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 35. [Insurance Sector's Cybersecurity Challenges Spiral Amid Spate of Attacks](https://www.darkreading.com/cyber-risk/insurance-sector-cybersecurity-challenges-attacks)

- Source: Dark Reading | Published: 2026-12-16T22:23:17.000Z | Severity: Elevated | Anchor: [#reporting-73338b6ee11c](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-73338b6ee11c) | Categories: AI Security, Exploitation
- Summary: Allstate, MetLife, and other insurers are valuable targets for AI-enabled attackers looking to steal vast amounts of sensitive data and exploit complex business interconnections.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 36. [Active exploitation of Cisco ASA and FTD VPN vulnerability](https://fieldeffect.com/blog/active-exploit-of-cisco-asa-and-ftd-vpn-vulnerability)

- Source: Field Effect | Published: 2026-12-16T22:04:38.000Z | Severity: Critical | Anchor: [#reporting-d3b8a444f555](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-d3b8a444f555) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-131524
- Summary: At a glance: On December 16, 2026, the U.S. Cybersecurity and Infrastructure Security Agency (CISA) added CVE-2026-131524 to its Known Exploited Vulnerabilities (KEV) catalog following confirmation of active exploitation affecting Cisco firewalls. The vulnerability (CVSS 10.0) allows unauthenticated remote threat actors to execute arbitrary code with root privileges or cause a denial of service on vulnerable Cisco Secure Firewall Adaptive Security Appliance (ASA) and Secure Firewall Threat Defense (FTD) devices. Cisco released fixes on September 16, 2026. Affected deployments include ASA and FTD appliances running vulnerable software with Secure Sockets Layer (SSL) VPN enabled or Internet Key Exchange version 2 (IKEv2) remote-access VPN configured with client services.
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-131524)](https://sentryinsight.ricomanifesto.com/#cve-2026-131524), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 37. [Hostelworld data breach exposes guest bookings, contact details](https://www.bleepingcomputer.com/news/security/hostelworld-data-breach-exposes-guest-bookings-contact-details/)

- Source: Bleeping Computer | Published: 2026-12-16T21:37:40.000Z | Severity: Critical | Anchor: [#reporting-1e64354fdf3d](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-1e64354fdf3d) | Categories: Data Breach, Exploitation, Vulnerability
- Summary: Online booking platform Hostelworld is notifying customers about a data breach in which attackers exploited a vulnerability in its IT systems to access guest booking information…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 38. [Resy dining reservation service taken offline after security incident](https://www.bleepingcomputer.com/news/security/resy-dining-reservation-service-taken-offline-after-security-incident/)

- Source: Bleeping Computer | Published: 2026-12-16T20:46:03.000Z | Severity: Monitor | Anchor: [#reporting-af70d9bd71e2](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-af70d9bd71e2)
- Summary: Resy has confirmed it's investigating suspicious activity on its systems that knocked its restaurant booking service offline for more than seven hours on Wednesday…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 39. [Hackers exploit critical FortiWeb flaw to create rogue admin accounts](https://www.bleepingcomputer.com/news/security/hackers-exploit-critical-fortiweb-flaw-to-create-rogue-admin-accounts/)

- Source: Bleeping Computer | Published: 2026-12-16T20:42:34.000Z | Severity: Elevated | Anchor: [#reporting-f01c21f5df2e](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-f01c21f5df2e) | Categories: Exploitation, Malware, Vulnerability
- Summary: Hackers are exploiting a critical Fortinet FortiWeb authentication bypass vulnerability to create backdoor administrator accounts, steal device configurations, and gain access to internal applications…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 40. [RandReaper UEFI Wiper Targets Israeli Security Ecosystem](https://www.darkreading.com/cyberattacks-data-breaches/randreaper-uefi-wiper-targets-israeli-security-ecosystem)

- Source: Dark Reading | Published: 2026-12-16T20:38:20.000Z | Severity: Elevated | Anchor: [#reporting-ec014fe9f582](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-ec014fe9f582) | Categories: Malware
- Summary: An Iran-aligned group called Rusty Boots deployed a novel destructive malware, but a botched deployment suggests limited sophistication.
- Earlier related coverage (30d): [Google and Anthropic AI Found an 18-Year-Old UEFI Flaw That Can Bypass Secure Boot](https://sentrydigest.ricomanifesto.com/archive/2026-12-01/#reporting-8fa00f315dca) (15d earlier, 2026-12-01, related: UEFI)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 41. [NSPM-19 Requirements and Deadlines: 10 Questions Every Federal CISO Should Be Asking](https://socradar.io/blog/nspm-19-federal-ciso-guide/)

- Source: SOCRadar | Published: 2026-12-16T20:09:47.000Z | Severity: Monitor | Anchor: [#reporting-55db28f7b91c](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-55db28f7b91c) | Categories: AI Security
- Summary: The January 10, 2027 deadline is approaching, and federal cybersecurity teams have little time to prepare. On December 11, 2026, the White House issued National Security Presidential Memorandum 19 (NSPM-19), introducing new cybersecurity requirements for federal civilian agencies in response to the growing capabilities of AI-powered cyber threats. One of the most immediate requirements is…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 42. [New Linux 'Dirty Wrap' Exploit Lets Unprivileged Users Gain Root Across Major Distributions](https://thehackernews.com/2026/12/new-linux-dirty-wrap-exploit-lets.html)

- Source: The Hacker News | Published: 2026-12-16T19:26:51.000Z | Severity: Elevated | Anchor: [#reporting-9899deee36c6](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-9899deee36c6) | Categories: Cryptography, Exploitation, Vulnerability | CVEs: CVE-2026-145930
- Summary: A newly disclosed flaw in the Linux kernel, called Dirty Wrap, lets an unprivileged local user gain root on affected systems. A security researcher also reported using it to escape from Docker containers to the host under certain conditions. The flaw is tracked as CVE-2026-145930 and sits in kTLS, the part of the kernel that handles TLS encryption for programs. Its vulnerable code dates back to…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 43. [Cisco warns of max severity ASA, FTD firewall flaw exploited in attacks](https://www.bleepingcomputer.com/news/security/cisco-warns-of-max-severity-asa-ftd-firewall-flaw-exploited-in-attacks/)

- Source: Bleeping Computer | Published: 2026-12-16T19:04:36.000Z | Severity: Critical | Anchor: [#reporting-066f79af961a](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-066f79af961a) | Categories: Exploitation, Vulnerability
- Summary: Cisco is warning of a maximum-severity remote code execution vulnerability in its Secure Firewall ASA and FTD software that is being actively exploited and could allow hackers to take complete control of affected devices…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 44. [Cisco Discloses Actively Exploited CVSS 10.0 VPN RCE Flaw in ASA and FTD Firewalls](https://thehackernews.com/2026/12/cisco-discloses-actively-exploited-cvss.html)

- Source: The Hacker News | Published: 2026-12-16T18:49:03.000Z | Severity: Critical | Anchor: [#reporting-18a8f2f67d7b](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-18a8f2f67d7b) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-131524
- Summary: A critical flaw in Cisco Secure Firewall ASA and FTD software has been exploited in the wild, Cisco warned yesterday. Tracked as CVE-2026-131524 (CVSS score: 10.0), the bug could allow a remote attacker with no login access to run code as root or crash the device. It sits in the VPN web server, which runs when remote-access VPN is turned on. The company said it learned of the attacks in…
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-131524)](https://sentryinsight.ricomanifesto.com/#cve-2026-131524), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 45. [24-year-old Oracle24Shell database flaw lets remote hackers run commands](https://www.bleepingcomputer.com/news/security/24-year-old-oracle24shell-database-flaw-lets-remote-hackers-run-commands/)

- Source: Bleeping Computer | Published: 2026-12-16T18:15:05.000Z | Severity: Elevated | Anchor: [#reporting-4d78e6cfa35c](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-4d78e6cfa35c) | Categories: Vulnerability
- Summary: A critical pre-authentication remote code execution (RCE) vulnerability hidden for 24 years in Oracle Database's default configuration could allow attackers to execute commands with system privileges…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)
