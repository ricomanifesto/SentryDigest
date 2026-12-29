# SentryDigest

Clean Markdown twin of the current SentryDigest cybersecurity briefing.

- Author: [Michael Rico](https://ricomanifesto.com/)
- Source Repository: https://github.com/ricomanifesto/SentryDigest
- Canonical URL: https://sentrydigest.ricomanifesto.com/
- Issue Date: 2026-12-29
- Issue URL: https://sentrydigest.ricomanifesto.com/archive/2026-12-29/
- Last Updated: 2026-12-29T12:11:14.828Z
- Items: 45
- Machine Snapshot: https://sentrydigest.ricomanifesto.com/digest-bundle.json
- Prior Coverage (30d): https://sentrydigest.ricomanifesto.com/connections-30d.json
- Exploitation Signals (14d): https://sentrydigest.ricomanifesto.com/cve-signals.json
- CVE Discovery Leads: https://sentrydigest.ricomanifesto.com/cve-discovery-leads.json
- RSS Feed: https://sentrydigest.ricomanifesto.com/feed.xml
- LLM Context Index: https://sentrydigest.ricomanifesto.com/llms.txt

## Situation & Signal Velocity

- Exploitation signal tiers (14d): going_wild: 0; confirmed_exploited: 3 (CVE-2026-139968, CVE-2026-152654, CVE-2026-155261); weaponization_watch: 1 (CVE-2026-81735)
- Developing threads (30d): 18 items linked across 38 prior-coverage connections
- Stale feeds (>=30d quiet): 2 (Google Security Blog: quiet for 249d; watchTowr Labs: quiet for 53d) | Quiet feeds (<30d): 13

## Active Exploitation Signals

Signals fuse deterministic public catalogs (CISA KEV, ENISA EUVD, FIRST EPSS) with multi-source reporting velocity across the 14-day digest window. Tiers prioritize defender review and do not assert unverified compromise.

- **CVE-2026-139968** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 2.23% (percentile 83.8) | CVSS 9.3 Pre-Auth | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds Three Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-253932536ab0)
- **CVE-2026-152654** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 1.99% (percentile 81.9) | CVSS 9.8 Pre-Auth | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds Three Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-253932536ab0); [Field Effect: SonicWall SMA 1000 flaw: Suspected exploitation](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-00ca36226648); [The Hacker News: SonicWall Warns of Suspected Exploitation Attempts Targeting Critical SMA 1000 Vulnerability](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-725df4eb37f7)
- **CVE-2026-155261** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 0.58% (percentile 49.3) | CVSS 6.9 Pre-Auth | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds Three Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-253932536ab0)

## Source Health Summary

- Configured sources: 26
- Enabled sources: 26
- Contributing sources: 11

- Krebs on Security: quiet (quiet for 7d, last contributed 2026-12-21T23:05:56.000Z)
- The Hacker News: active (18 items)
- Bleeping Computer: active (12 items)
- Dark Reading: active (2 items)
- CISA Cybersecurity Advisories: active (1 items)
- Google Project Zero: quiet (quiet for 11d, last contributed 2026-12-18T08:00:00.000Z)
- Microsoft Security: quiet (quiet for 5d, last contributed 2026-12-23T22:22:29.000Z)
- Cloudflare Security: quiet (quiet for 6d, last contributed 2026-12-22T20:50:57.000Z)
- Trail of Bits: quiet (quiet for 6d, last contributed 2026-12-23T12:00:00.000Z)
- SANS Internet Storm Center: active (1 items)
- SentinelOne Labs: quiet (quiet for 12d, last contributed 2026-12-16T14:00:00.000Z)
- Huntress: active (4 items)
- watchTowr Labs: stale (quiet for 53d, last contributed 2026-11-05T21:19:58.000Z)
- VulnCheck: active (1 items)
- SOCRadar: active (1 items)
- Rapid7: quiet (quiet for 6d, last contributed 2026-12-22T17:17:56.000Z)
- GreyNoise: quiet (quiet for 8d, last contributed 2026-12-21T00:00:00.000Z)
- Unit 42: active (1 items)
- Wiz Research: quiet (quiet for 5d, last contributed 2026-12-23T16:46:14.000Z)
- Field Effect: active (3 items)
- Google Security Blog: stale (quiet for 249d, last contributed 2026-04-23T21:38:00.001Z)
- Google Safety & Security: quiet (quiet for 6d, last contributed 2026-12-22T19:20:00.000Z)
- Google DeepMind: quiet (quiet for 1d, last contributed 2026-12-27T14:50:31.000Z)
- Embrace The Red: active (1 items)
- OpenAI News: quiet (quiet for 6d, last contributed 2026-12-23T00:00:00.000Z)
- Railway Blog: quiet (quiet for 11d, last contributed 2026-12-17T20:29:00.000Z)

## Cross-Report Context

- SentryInsight: mode `retained`, report date `2026-12-27`, generated `2026-12-27T20:23:46Z`, checked `2026-12-29T12:11:07.795Z` ([https://sentryinsight.ricomanifesto.com/](https://sentryinsight.ricomanifesto.com/))
- GRCInsight: mode `current`, report date `2026-12-29`, generated `2026-12-29T09:20:07.183551Z`, checked `2026-12-29T12:11:08.094Z` ([https://grcinsight.ricomanifesto.com/](https://grcinsight.ricomanifesto.com/))
- SentrySearch: search and verification workspace ([https://sentrysearch.ricomanifesto.com/](https://sentrysearch.ricomanifesto.com/))
- Security & GRC Notes: email briefings combining active exploitation, governance shifts, and security radar ([https://newsletter.ricomanifesto.com/](https://newsletter.ricomanifesto.com/))

## Briefing Items

### 1. [Scan or Attack? 51 ToolShell Requests Hit My Honeypot \[Guest Diary\], (Tue, Dec 29th)](https://isc.sans.edu/diary/rss/33658)

- Source: SANS Internet Storm Center | Published: 2026-12-29T11:22:43.000Z | Severity: Monitor | Anchor: [#reporting-d9548819061d](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-d9548819061d)
- Summary: [This is a Guest Diary by Trevor Baumann, an ISC intern as part of the SANS.edu BACS program]
- Earlier related coverage (30d): [How One Script Turned Thousands of Honeypot Events Into Attack Observations \[Guest Diary\], (Mon, Dec 21st)](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-7d78099d88e3) (8d earlier, 2026-12-21, related: BACS, Diary, Guest, SANS.edu); [Probing for AI Tooling: MCP Scans and AI-Named SSH Logins \[Guest Diary\], (Thu, Dec 17th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-7e57918fe9d9) (12d earlier, 2026-12-17, related: BACS, Diary, Guest, SANS.edu)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 2. [Microsoft Defender fails to block malicious sites on iPhones](https://www.bleepingcomputer.com/news/microsoft/microsoft-defender-fails-to-block-malicious-sites-on-iphones/)

- Source: Bleeping Computer | Published: 2026-12-29T10:56:50.000Z | Severity: Monitor | Anchor: [#reporting-78317cad05ec](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-78317cad05ec)
- Summary: Microsoft says iPhone users who updated to iOS 27 can still open malicious websites that IT teams have blocked using Microsoft Defender for Endpoint Web Protection…
- Earlier related coverage (30d): [iOS Certificate Flaw Could Let Nearby Attackers Force iPhones to Open AirDrop PDFs Without a Tap](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-959925edd58a) (4d earlier, 2026-12-25, related: iPhones); [WhatsApp blocks logins on iPhones running older iOS versions](https://sentrydigest.ricomanifesto.com/archive/2026-12-02/#reporting-7818bac7e14a) (27d earlier, 2026-12-02, related: iPhones)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 3. [CISA confirms SonicWall auth bypass now exploited in attacks](https://www.bleepingcomputer.com/news/security/cisa-confirms-sonicwall-auth-bypass-now-exploited-in-attacks/)

- Source: Bleeping Computer | Published: 2026-12-29T09:16:32.000Z | Severity: Elevated | Anchor: [#reporting-f1b4936fcbba](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-f1b4936fcbba) | Categories: Exploitation, Vulnerability
- Summary: The US Cybersecurity and Infrastructure Security Agency (CISA) has confirmed that a recently patched SonicWall authentication bypass flaw is now being exploited in attacks and ordered federal agencies to secure their systems by Thursday…
- Earlier related coverage (30d): [SonicWall warns of critical SMA1000 flaw targeted in attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-397dab330672) (11d earlier, 2026-12-18, related: SonicWall); [SonicWall SMA 1000 flaw: Suspected exploitation](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-00ca36226648) (11d earlier, 2026-12-18, related: SonicWall); [SonicWall Warns of Suspected Exploitation Attempts Targeting Critical SMA 1000 Vulnerability](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-725df4eb37f7) (11d earlier, 2026-12-18, related: SonicWall)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 4. [Citrix discloses breach, urges customers to rotate credentials](https://www.bleepingcomputer.com/news/security/citrix-urges-customers-to-rotate-api-keys-access-tokens-after-cloud-breach/)

- Source: Bleeping Computer | Published: 2026-12-29T08:14:58.000Z | Severity: Critical | Anchor: [#reporting-e19ccfcf9c60](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-e19ccfcf9c60) | Categories: Cloud, Data Breach, Identity
- Summary: Citrix warned customers that attackers who breached its Endpoint Management cloud service on Christmas Eve stole sensitive data, including credentials and API keys…
- Earlier related coverage (30d): [Suspected AI-driven exploitation of critical Citrix NetScaler vulnerability](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-45baf99cc495) (14d earlier, 2026-12-16, related: Citrix); [Citrix Patches Six Critical NetScaler Flaws That Could Allow RCE and Authentication Bypass](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-92816ec7acd8) (18d earlier, 2026-12-11, related: Citrix)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 5. [Hackers Exploit CVSS 10.0 ByteDance UI-TARS Flaw Still Unpatched in 3 npm Packages](https://thehackernews.com/2026/12/hackers-exploit-cvss-100-bytedance-ui.html)

- Source: The Hacker News | Published: 2026-12-29T07:50:25.000Z | Severity: Critical | Anchor: [#reporting-342f77946780](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-342f77946780) | Categories: AI Security, Exploitation, Supply Chain, Vulnerability | CVEs: CVE-2026-81735
- Summary: A maximum-severity security flaw impacting ByteDance UI-TARS, an open-source artificial intelligence (AI) agent, has come under active exploitation in the wild. The vulnerability, tracked as CVE-2026-81735 (CVSS score: 10.0), is a case of missing authentication for a critical function that could allow arbitrary command execution as the user running the server. According to Pluto Security…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 6. [Elevation of Privilege Vulnerability in Azure Arc SQL Server (CVE-2026-62895)](https://embracethered.com/blog/posts/2026/hacking-azure-arc-sql-server-extension-with-claude/)

- Source: Embrace The Red | Published: 2026-12-29T06:17:26.000Z | Severity: Elevated | Anchor: [#reporting-f6a304da3c6b](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-f6a304da3c6b) | Categories: AI Security, Cloud, Vulnerability | CVEs: CVE-2026-62895
- Summary: Earlier this year I used Claude Code to investigate the Azure Arc SQL Server Extension. A missing signature check on the auth token led to a local elevation of privilege. A permissive CORS policy made the flaw reachable from the browser. Combined with a stored SQL injection, a website the user visits could run arbitrary T-SQL as the service account. I talked about this in my NahamCon and Prompt2Pwn keynote in November as an example of how I use AI to find issues. But I realized I had never written it up on the blog. So, here we go. I have been on the road for the last five weeks, and a post about Prompt2Pwn will follow in a day or two.
- Earlier related coverage (30d): [CISA warns of Microsoft Azure vulnerability exploited in attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-ec032da732ad) (22d earlier, 2026-12-08, related: Azure); [CISA warns of actively exploited Microsoft Azure vulnerability](https://sentrydigest.ricomanifesto.com/archive/2026-12-07/#reporting-9c2be9c0187f) (22d earlier, 2026-12-07, related: Azure); [CISA Warns of 3 Critical PingIDM and Azure API Management Flaws Under Active Exploitation](https://sentrydigest.ricomanifesto.com/archive/2026-12-05/#reporting-161b9f91c0fe) (24d earlier, 2026-12-05, related: Azure)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 7. [2027 Cybercrime Report](https://www.huntress.com/blog/cybercrime-trends-2027)

- Source: Huntress | Published: 2026-12-29T05:00:00.000Z | Severity: Monitor | Anchor: [#reporting-516195424998](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-516195424998) | Categories: AI Security
- Summary: New Huntress survey data shows nearly 1 in 5 organizations saw attacks on their AI infrastructure this year. Discover 9 cybercrime trends shaping 2027.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 8. [Halo Confirms Hackers Are Exploiting Halo2Shell on Unpatched Self-Hosted HaloPSA Servers](https://thehackernews.com/2026/12/halo-confirms-hackers-are-exploiting.html)

- Source: The Hacker News | Published: 2026-12-29T04:18:04.000Z | Severity: Critical | Anchor: [#reporting-456897b9712a](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-456897b9712a) | Categories: Exploitation, Vulnerability
- Summary: Halo has disclosed that it's seeing limited exploitation associated with a newly disclosed critical security flaw in the HaloPSA Professional Services Automation (PSA) platform. "Exploitation of the zero-day vulnerability published yesterday has now been observed in some unpatched self-hosted instances," the company said in an update. "Hosted instances are all patched and show no evidence of…
- Earlier related coverage (30d): [SOCRadar Halo Integration: Turn Alarms Into HaloPSA and HaloITSM Tickets](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-db927f8e3566) (18d earlier, 2026-12-11, related: Halo, HaloPSA)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 9. [Lantern VPN Breach Exposed Android and Linux Signing Keys, Direct APK Downloads Still Use One](https://thehackernews.com/2026/12/lantern-vpn-breach-exposed-android-and.html)

- Source: The Hacker News | Published: 2026-12-29T04:07:44.000Z | Severity: Critical | Anchor: [#reporting-3bc5bd7cdf77](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-3bc5bd7cdf77) | Categories: Data Breach
- Summary: Lantern, a nonprofit VPN built to get around internet censorship, kept signing the Android app on its own download channel with a key exposed in its December breach. A test build released on Sunday still carries that signature, a check by The Hacker News confirmed today. There is no public evidence that anyone has used the key to push a fake update. The developers left the key in place on…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 10. [Citrix Says Hacker Stole Customer Data in Endpoint Management Cloud Breach, Urges Credential Rotation](https://thehackernews.com/2026/12/citrix-says-hacker-stole-customer-data.html)

- Source: The Hacker News | Published: 2026-12-29T03:48:40.000Z | Severity: Critical | Anchor: [#reporting-25292a9e203e](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-25292a9e203e) | Categories: Cloud, Data Breach, Identity
- Summary: An attacker broke into Citrix Endpoint Management (CEM), a cloud service that companies use to manage employee devices, and copied customer data last Thursday, Citrix said on Monday. The theft affected some customers, but the advice is for all of them: rotate every credential configured through the service, even at organizations the company has not contacted. The service stores secrets that…
- Earlier related coverage (30d): [Suspected AI-driven exploitation of critical Citrix NetScaler vulnerability](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-45baf99cc495) (14d earlier, 2026-12-16, related: Citrix); [Citrix Patches Six Critical NetScaler Flaws That Could Allow RCE and Authentication Bypass](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-92816ec7acd8) (18d earlier, 2026-12-11, related: Citrix)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 11. [PaperCut Ships Urgent Patches After Attackers Chain Up to 4 Flaws for Remote Code Execution](https://thehackernews.com/2026/12/papercut-ships-urgent-patches-after.html)

- Source: The Hacker News | Published: 2026-12-29T03:36:54.000Z | Severity: Elevated | Anchor: [#reporting-2eedbe0bb410](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-2eedbe0bb410) | Categories: Vulnerability
- Summary: PaperCut has released security updates for its NG and MF print management software after attackers chained up to four vulnerabilities to run code remotely on internet-facing servers, the company said. The updates, versions 26.0.8 and 25.0.15, went out today and address seven vulnerabilities, two of them rated critical. The company is aware of a small number of targeted attacks and has not…
- Earlier related coverage (30d): [PaperCut Warns of Active Exploitation of Multiple Unpatched Flaws in Internet-Facing NG/MF Servers](https://sentrydigest.ricomanifesto.com/archive/2026-12-24/#reporting-d99f24c7d7d1) (5d earlier, 2026-12-24, related: PaperCut); [PaperCut NG, MF servers targeted in AI-assisted zero-day attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-24/#reporting-af18d1c017e4) (5d earlier, 2026-12-24, related: PaperCut); [PaperCut NG/MF Zero-Days Hit by AI-Generated Attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-197b9bbae26d) (4d earlier, 2026-12-25, related: PaperCut)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 12. [What Happens When Security Teams Give AI a Goal Instead of a Task](https://thehackernews.com/2026/12/what-happens-when-security-teams-give.html)

- Source: The Hacker News | Published: 2026-12-29T03:18:00.000Z | Severity: Elevated | Anchor: [#reporting-507c76e35e2e](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-507c76e35e2e) | Categories: AI Security, Exploitation
- Summary: At 2 a.m., an attacker points AI at a target and lets the campaign run itself. It finds an exposed VPN gateway, tries an exploit, fails, automatically rewrites it, and tries again. Twenty minutes later it's inside, and nobody on the attacking side has touched a keyboard. Defenders have AI too, mostly as agents that take one task at a time: summarize an advisory, write a detection, hunt a hash…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 13. [Hackers Breached Ansible Galaxy and Planted Code Targeting Users’ GitHub OAuth Tokens](https://thehackernews.com/2026/12/hackers-breached-ansible-galaxy-and.html)

- Source: The Hacker News | Published: 2026-12-29T03:17:05.000Z | Severity: Critical | Anchor: [#reporting-4421ce592d73](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-4421ce592d73) | Categories: Data Breach, Identity
- Summary: Attackers compromised Ansible Galaxy, the public registry where teams download shared Ansible automation code, and uploaded collections built to run on its servers and steal credentials, security company StepSecurity said yesterday. The last of the uploads queries Galaxy's database for users' GitHub OAuth tokens, the access keys created when someone signs in to Galaxy with a GitHub account.
- Earlier related coverage (30d): [The Future of OAuth Threats](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-eadd202bd962) (13d earlier, 2026-12-17, related: OAuth)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 14. [mailcow Warns of Attacks Targeting SOGo Flaw That Can Expose Every Mailbox on a Server](https://thehackernews.com/2026/12/mailcow-warns-of-attacks-targeting-sogo.html)

- Source: The Hacker News | Published: 2026-12-29T03:01:25.000Z | Severity: Elevated | Anchor: [#reporting-cd012c811f7f](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-cd012c811f7f) | Categories: Cloud, Exploitation, Vulnerability
- Summary: Attackers are exploiting a flaw in SOGo, the webmail and calendar service that the open-source mail server suite mailcow turns on by default, the project warned yesterday after receiving reports of attacks. The bug lets anyone read files inside the SOGo container without signing in, and it says the information in those files can give access to every mailbox on the server. The only release with…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 15. [Japan suspends some online services after My Number Portal breach](https://www.bleepingcomputer.com/news/security/japan-suspends-some-online-services-after-my-number-portal-breach/)

- Source: Bleeping Computer | Published: 2026-12-28T22:51:08.000Z | Severity: Critical | Anchor: [#reporting-60cc62fe113a](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-60cc62fe113a) | Categories: Data Breach
- Summary: Japan's Digital Agency has disclosed a cybersecurity incident involving unauthorized access to government application systems that has potentially exposed the data of 300,000 people…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 16. [Cacti flaws require immediate mitigation](https://fieldeffect.com/blog/two-unpatched-cacti-vulnerabilities-require-mitigation)

- Source: Field Effect | Published: 2026-12-28T22:44:12.000Z | Severity: Elevated | Anchor: [#reporting-45ef0bf97fa2](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-45ef0bf97fa2) | Categories: Exploitation, Vulnerability
- Summary: At a glance: Two vulnerabilities affecting Cacti remain unpatched in the latest release, version 1.2.31, as of December 28, 2026. A critical authentication bypass allows unauthenticated threat actors to create administrator accounts on Cacti servers using certain nginx configurations. A separate vulnerability, known as 4HTTP2SHELL, can lead to remote command execution and has been exploited. Public proof-of-concept (PoC) exploits are available for both vulnerabilities. Mitigations include restricting access to Cacti, correcting vulnerable nginx configurations, disabling guest access, applying the available 4HTTP2SHELL code patch, and checking for signs of compromise.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 17. [Blackboard confirms security breach behind global LMS outage](https://www.bleepingcomputer.com/news/security/blackboard-confirms-security-breach-behind-global-lms-outage/)

- Source: Bleeping Computer | Published: 2026-12-28T21:37:41.000Z | Severity: Critical | Anchor: [#reporting-fe0500f066b8](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-fe0500f066b8) | Categories: Data Breach
- Summary: Blackboard has confirmed that it took its Learning Management System (LMS) service offline after a security breach that impacted some customer environments…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 18. [HaloPSA urges self-hosted users to go offline amid zero-day attacks](https://www.bleepingcomputer.com/news/security/halopsa-urges-self-hosted-users-to-go-offline-amid-zero-day-attacks/)

- Source: Bleeping Computer | Published: 2026-12-28T19:59:35.000Z | Severity: Critical | Anchor: [#reporting-88d1867898fb](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-88d1867898fb) | Categories: Exploitation, Vulnerability
- Summary: Hackers are exploiting a critical vulnerability in unpatched, self-hosted HaloPSA platforms used by IT service providers, after the exploit code became publicly available…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 19. [⚡ Recap: iPhone 0-Day, Halo2Shell, Uncensored AI Models, W3C Breach, Coinbase Exploit, and More](https://thehackernews.com/2026/12/recap-iphone-0-day-halo2shell.html)

- Source: The Hacker News | Published: 2026-12-28T17:00:39.000Z | Severity: Critical | Anchor: [#reporting-38d99e058ae2](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-38d99e058ae2) | Categories: AI Security, Data Breach, Exploitation, Vulnerability
- Summary: Cover up the first half of a few stories this week and try to guess how the attackers got in. Someone's been digging through the board's emails for bank details. Would you have guessed a bug in the tool that checks the code on web pages? Or that a break-in that reached customers' databases started with a tool developers use to keep an eye on software builds? It works the other way around, too.
- Earlier related coverage (30d): [W3C resets all account passwords after hackers breach its systems](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-fd56b5cbea44) (5d earlier, 2026-12-23, related: W3C); [Hacker Breaches W3C via Critical HTML Validator Flaw, Steals Account Password Hashes](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-103d800d193f) (6d earlier, 2026-12-22, related: W3C)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 20. [90+ Data Breach Statistics for 2027 (+ What They Mean)](https://www.huntress.com/blog/data-breach-statistics)

- Source: Huntress | Published: 2026-12-28T17:00:00.000Z | Severity: Critical | Anchor: [#reporting-aa75ed065555](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-aa75ed065555) | Categories: Data Breach
- Summary: Wondering what attackers target most? Explore key data breach statistics, real cleanup costs, and practical steps you can take to keep your business safe.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 21. [What Is Cookie Hijacking? Attacks & Prevention](https://www.huntress.com/blog/why-hackers-don't-need-passwords-anymore)

- Source: Huntress | Published: 2026-12-28T17:00:00.000Z | Severity: Elevated | Anchor: [#reporting-274f25fb3dca](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-274f25fb3dca) | Categories: Identity
- Summary: Cookie hijacking lets attackers skip passwords and MFA with a stolen session cookie. Learn how these attacks work, the tools behind them, and how to stop them.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 22. [React2Shell Attacker Steals LiteLLM Master Key, Creates Virtual Key With $1 Million Budget](https://thehackernews.com/2026/12/react2shell-attacker-steals-litellm.html)

- Source: The Hacker News | Published: 2026-12-28T16:27:40.000Z | Severity: Elevated | Anchor: [#reporting-25cd586db4c2](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-25cd586db4c2) | Categories: AI Security, Identity
- Summary: Cybersecurity researchers have disclosed details of two campaigns that compromise LiteLLM deployments via different routes to target artificial intelligence (AI) provider credentials stored in the gateways. The activity, according to Lupovis, involved two different operators and two different entry points, but targeted the same database table at the end of both routes. "One reached a company's…
- Earlier related coverage (30d): [Critical LiteLLM Proxy Flaws Enable Admin Takeover and AI Provider API Key Theft](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-cc0805a8f1cf) (10d earlier, 2026-12-18, related: LiteLLM); ['React2Keys' Campaign Plunders Org Credentials via React2Shell](https://sentrydigest.ricomanifesto.com/archive/2026-11-30/#reporting-8f83da2c206e) (28d earlier, 2026-11-30, related: React2Shell)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 23. [Hackers Backdoor 9 AdalFlow Releases on PyPI With Stealer That Can Survive Uninstallation](https://thehackernews.com/2026/12/nine-backdoored-adalflow-releases-on.html)

- Source: The Hacker News | Published: 2026-12-28T16:09:24.000Z | Severity: Elevated | Anchor: [#reporting-4f0ea43b164b](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-4f0ea43b164b) | Categories: AI Security, Cloud, Identity, Malware
- Summary: Unknown threat actors managed to push nine malicious versions of a Python library named adalflow over a span of two hours to push a credential stealer, according to findings from StepSecurity. The incident, which took place on December 24, 2026, involved backdoored versions 1.1.5 to 1.1.13 that run a credential stealer targeting artificial intelligence (AI) API keys, cloud credentials, SSH…
- Earlier related coverage (30d): [Hackers Abuse PyMilvus Release Pipeline to Target Cloud and AI Developer Credentials](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-cff8b466aade) (6d earlier, 2026-12-22, related: PyPI, StepSecurity); [8 Malicious PyPI Packages Use Python Dependencies as Keys to Unlock Hidden Malware](https://sentrydigest.ricomanifesto.com/archive/2026-12-03/#reporting-1d02f67ec82d) (25d earlier, 2026-12-03, related: PyPI); [Hackers Breach Julia Programming Language CI Systems, Steal AWS Keys and PyPI Tokens](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-af2ba41796a2) (12d earlier, 2026-12-16, related: PyPI)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 24. [CryRaster Hides 64 MB Windows Installer for CryBound RAT in npm Package's SVG Logo](https://thehackernews.com/2026/12/cryraster-hides-64-mb-windows-installer.html)

- Source: The Hacker News | Published: 2026-12-28T16:04:50.000Z | Severity: Elevated | Anchor: [#reporting-574c930342af](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-574c930342af) | Categories: Malware, Supply Chain
- Summary: Cybersecurity researchers have disclosed details of a sophisticated malware campaign dubbed CryRaster that employs three seemingly harmless npm packages to distribute a Windows remote access trojan (RAT). The malware kit, according to SafeDep, is split across the three packages so that no single package detonates the attack. The packages in question, which have been taken down from npm, are…
- Earlier related coverage (30d): [Q-Dir and DesktopOK Windows utilities compromised to push Python RAT](https://sentrydigest.ricomanifesto.com/archive/2026-11-29/#reporting-f8b6c594d05d) (30d earlier, 2026-11-29, related: RAT)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 25. [Google Bans Use of Gemini to Crack Encryption Following OpenAI and Anthropic](https://thehackernews.com/2026/12/google-bans-use-of-gemini-to-crack.html)

- Source: The Hacker News | Published: 2026-12-28T15:47:05.000Z | Severity: Monitor | Anchor: [#reporting-49fdd605ecb5](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-49fdd605ecb5) | Categories: AI Security
- Summary: Google on Sunday said it has started rolling out safeguards into its latest Gemini artificial intelligence (AI) models to prevent them from being used to crack widely-used cryptographic schemes, following similar moves by Anthropic and OpenAI. To that end, the company has updated its Generative AI Prohibited Use Policy to explicitly prohibit the use of its models to break or reduce the security…
- Earlier related coverage (30d): [Collaborating with Google DeepMind on Gemini Titanium, a frontier cybersecurity model](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-06e7a94b1632) (12d earlier, 2026-12-16, related: Gemini); [Dedicated cryptanalysis safeguards for Gemini](https://sentrydigest.ricomanifesto.com/archive/2026-12-27/#reporting-a696edd28276) (1d earlier, 2026-12-27, related: Gemini); [How we got Gemini back to the frontier](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-3dfee51dbd73) (6d earlier, 2026-12-23, related: Gemini)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 26. [Mistral AI discloses breach, asks users to rotate credentials](https://www.bleepingcomputer.com/news/security/mistral-ai-urges-vibe-sandbox-users-to-rotate-creds-after-breach/)

- Source: Bleeping Computer | Published: 2026-12-28T15:45:22.000Z | Severity: Critical | Anchor: [#reporting-253a7835f2b9](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-253a7835f2b9) | Categories: AI Security, Data Breach, Identity
- Summary: Paris-based artificial intelligence (AI) company Mistral AI notified customers of a security breach after attackers accessed their Vibe sandboxes in early November…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 27. [Anthropic removes Claude app system scanner after privacy backlash](https://www.bleepingcomputer.com/news/security/anthropic-removes-claude-app-system-scanner-after-backlash/)

- Source: Bleeping Computer | Published: 2026-12-28T15:23:54.000Z | Severity: Monitor | Anchor: [#reporting-d4219c9c6918](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-d4219c9c6918) | Categories: Compliance
- Summary: Anthropic has disabled a device-fingerprinting mechanism in Claude Desktop for Windows and macOS after a researcher uncovered an extensive data-collection module called Umber Finch…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (general report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 28. [Abuse With RMMs: The Needle in a Haystack](https://unit42.paloaltonetworks.com/rmm-abuse-threat-hunting/)

- Source: Unit 42 | Published: 2026-12-28T15:00:14.000Z | Severity: Elevated | Anchor: [#reporting-d3fdbe319e35](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-d3fdbe319e35) | Categories: Exploitation, Malware
- Summary: Discover how attackers exploit legitimate RMM tools like ScreenConnect and AnyDesk to deploy malware, and how defenders can hunt malicious RMM abuse. The post Abuse With RMMs: The Needle in a Haystack appeared first on Unit 42.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 29. [Microsoft to disable Exchange Online basic auth by default in January](https://www.bleepingcomputer.com/news/microsoft/microsoft-will-disable-exchange-online-basic-auth-in-january/)

- Source: Bleeping Computer | Published: 2026-12-28T14:39:18.000Z | Severity: Monitor | Anchor: [#reporting-8acc890e49f2](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-8acc890e49f2)
- Summary: Microsoft warned customers that it will start turning off SMTP basic authentication for Exchange Online by default in late January 2027…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 30. [A Tour of Hacktivism in the United States](https://www.darkreading.com/cyber-risk/tour-of-hacktivism-united-states)

- Source: Dark Reading | Published: 2026-12-28T14:30:00.000Z | Severity: Monitor | Anchor: [#reporting-e7b7152fc30c](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-e7b7152fc30c)
- Summary: Dark Reading Confidential Episode 24: Threat landscape experts offer an overview of hacktivism in the US, including what is and isn't hacktivism, and who needs to care about it.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 31. [Re-Evaluating the Cyber Crystal Ball: Did 2026 Live Up to Expectations?](https://www.darkreading.com/threat-intelligence/cyber-crystal-ball-2026-expectation)

- Source: Dark Reading | Published: 2026-12-28T14:00:00.000Z | Severity: Monitor | Anchor: [#reporting-f414adcdde69](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-f414adcdde69) | Categories: AI Security
- Summary: A year after Dark Reading’s 2026 prediction roundup, the results show which cybersecurity trends accelerated, which stalled, and where AI changed the story without rewriting the fundamentals.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 32. [Microsoft Teams now lets admins block custom file extensions](https://www.bleepingcomputer.com/news/microsoft/microsoft-teams-now-lets-admins-block-custom-file-extensions/)

- Source: Bleeping Computer | Published: 2026-12-28T13:28:56.000Z | Severity: Monitor | Anchor: [#reporting-a10e6d78103d](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-a10e6d78103d)
- Summary: Microsoft Teams now lets administrators modify the list of file extensions commonly associated with security threats to meet their company's security requirements…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 33. [Academic publishing giant Springer Nature hit by cyberattack](https://www.bleepingcomputer.com/news/security/academic-publishing-giant-springer-nature-hit-by-cyberattack/)

- Source: Bleeping Computer | Published: 2026-12-28T12:23:41.000Z | Severity: Monitor | Anchor: [#reporting-017f14f3972e](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-017f14f3972e)
- Summary: Academic publishing giant Springer Nature has taken some systems and digital platforms offline while investigating a cyberattack detected on Christmas Eve…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 34. [CISA Adds Three Known Exploited Vulnerabilities to Catalog](https://www.cisa.gov/news-events/alerts/2026/12/28/cisa-adds-three-known-exploited-vulnerabilities-catalog)

- Source: CISA Cybersecurity Advisories | Published: 2026-12-28T12:00:00.000Z | Severity: Critical | Anchor: [#reporting-253932536ab0](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-253932536ab0) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-139968, CVE-2026-152654, CVE-2026-155261
- Summary: CISA has added three new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog, based on evidence of active exploitation. CVE-2026-139968 Six Apart Movable Type Code Injection Vulnerability CVE-2026-152654 SonicWall SMA1000 Appliances Authentication Bypass Using an Alternate Path or Channel Vulnerability CVE-2026-155261 Rocket Software Rocket Terminal Emulator Missing Authentication for Critical Function Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) listed in CISA’s KEV Catalog on publicly exposed assets that grant total control of the asset post-exploitation, while deferring action for lower-risk vulnerabilities. BOD 26-04 further establishes basic expectations for when agencies must check whether threat actors compromised the system before the patch was applied. While BOD 26-04 applies only to FCEB agencies, CISA encourages all organizations to adopt risk-based vulnerability management and prioritize remediation of KEV Catalog vulnerabilities. CISA will continue to add vulnerabilities to the catalog that meet the specified criteria. Aware of an exploited vulnerability not currently listed in the KEV Catalog? Submit it for potential addition through CISA’s KEV Nomination Form. Potential KEV additions must have a CVE ID, evidence of exploitation, and clear mitigation guidance.
- Earlier related coverage (30d): [SonicWall SMA 1000 flaw: Suspected exploitation](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-00ca36226648) (10d earlier, 2026-12-18, same CVE: CVE-2026-152654); [SonicWall Warns of Suspected Exploitation Attempts Targeting Critical SMA 1000 Vulnerability](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-725df4eb37f7) (10d earlier, 2026-12-18, same CVE: CVE-2026-152654); [SonicWall warns of critical SMA1000 flaw targeted in attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-397dab330672) (10d earlier, 2026-12-18, related: SMA1000, SonicWall)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-139968)](https://sentryinsight.ricomanifesto.com/reports/2026-12-27T202346Z.html#cve-2026-139968), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 35. [Ecuador Registry, eBay, US Sanctions Files, iBUYPOWER, Mouser, Shopify Stores, and Zero-Day Broker](https://socradar.io/blog/ecuador-civil-registry-ebay-ibuypower-mouser/)

- Source: SOCRadar | Published: 2026-12-28T08:17:10.000Z | Severity: Critical | Anchor: [#reporting-a72f46bc0eca](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-a72f46bc0eca) | Categories: Data Breach, Ransomware, Vulnerability
- Summary: The SOCRadar Dark Web Team observed several notable underground posts this week, including an alleged breach of Ecuador’s Civil Registry with 166 million fingerprint records, a 13.3-million-line eBay database, U.S. sanctions documents offered to Russian intelligence, 701,000 iBUYPOWER records attributed to Takahashi ransomware, Mouser data tied to an Emagia SaaS flaw, access to 826 Shopify…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 36. [Critical Cacti Flaw Lets Attackers Create Admin Accounts Without Logging In on Some Nginx Setups](https://thehackernews.com/2026/12/critical-cacti-flaw-lets-attackers.html)

- Source: The Hacker News | Published: 2026-12-28T05:46:55.000Z | Severity: Elevated | Anchor: [#reporting-fe5e5d7699d5](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-fe5e5d7699d5) | Categories: Vulnerability
- Summary: A critical flaw in the Cacti network monitoring tool lets someone with no login create a permanent administrator account, a researcher has found. The bypass works only where nginx hands requests to PHP-FPM without first checking that the requested file exists. The advisory, published yesterday on the Cacti project's GitHub page, lists versions 1.2.0 through 1.2.31 as affected, scores the flaw…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 37. [Intruder Breached Mistral AI's Vibe Sandboxes, Exposure of Customer Code and Secrets Unresolved](https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html)

- Source: The Hacker News | Published: 2026-12-28T04:34:56.000Z | Severity: Monitor | Anchor: [#reporting-c9236509423e](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-c9236509423e) | Categories: AI Security, Cloud
- Summary: An unidentified intruder accessed a limited number of Vibe sandboxes in early November, the French company Mistral AI told affected customers in an email last week. The sandboxes are temporary cloud workspaces where its Vibe assistant runs coding and office tasks. Depending on the task, an affected sandbox may have held a customer's source code from GitHub repositories, files uploaded to Vibe…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 38. [Critical Apache ActiveMQ Flaw Allows Unauthenticated RCE on Brokers with WebSockets Enabled](https://thehackernews.com/2026/12/critical-apache-activemq-flaw-allows.html)

- Source: The Hacker News | Published: 2026-12-28T04:16:20.000Z | Severity: Elevated | Anchor: [#reporting-7554ecbe47e3](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-7554ecbe47e3) | Categories: Vulnerability
- Summary: A critical flaw in the Apache ActiveMQ Classic message broker can allow an attacker to run code without logging in on any installation that keeps a WebSocket connector enabled and reachable. The fixed releases, 5.19.13 and 6.4.1, were already out when Apache disclosed the flaw over the weekend, alongside 11 advisories for Apache Airflow provider packages. The vulnerability, tracked as…
- Earlier related coverage (30d): [PHP patches five critical flaws, including Apache RCE](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-50a546ac800d) (11d earlier, 2026-12-17, related: Apache); [PHP fixes two critical RCE flaws in Apache mod_php](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-53ccede5130c) (11d earlier, 2026-12-17, related: Apache); [PHP Patches 5 Critical Flaws, Including Decades-Old Command Execution Bugs in Its Apache Module](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-c833047ec987) (11d earlier, 2026-12-17, related: Apache)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 39. [Halo Takes Its Entire Hosted PSA Platform Offline After a No-Login Exploit for HaloPSA Goes Public](https://thehackernews.com/2026/12/halo-takes-its-entire-hosted-psa.html)

- Source: The Hacker News | Published: 2026-12-28T03:49:24.000Z | Severity: Elevated | Anchor: [#reporting-6b6899539012](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-6b6899539012) | Categories: Exploitation
- Summary: Attackers can run code on HaloPSA servers without signing in by using an exploit chain published yesterday that includes working proof-of-concept code, according to the researcher who developed it and the security companies that reviewed his code. HaloPSA is a platform that managed service providers (MSPs) and IT teams use to manage support tickets, billing, and client work, and its servers can…
- Earlier related coverage (30d): [SOCRadar Halo Integration: Turn Alarms Into HaloPSA and HaloITSM Tickets](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-db927f8e3566) (17d earlier, 2026-12-11, related: HaloPSA)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 40. [Vim Flaw Can Run Commands When Users Open a Text File Despite Strict Modeline Checks](https://thehackernews.com/2026/12/vim-flaw-can-run-commands-when-users.html)

- Source: The Hacker News | Published: 2026-12-28T03:04:29.000Z | Severity: Elevated | Anchor: [#reporting-a7016433e97b](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-a7016433e97b) | Categories: Vulnerability | CVEs: CVE-2026-160591
- Summary: Opening a specially crafted text file in a vulnerable version of terminal Vim can run operating system commands with the privileges of the person who opened it, the Vim project warned yesterday. The editor's strict modeline setting, which limits what a file is allowed to change, does not prevent it. Patch 9.2.1608 fixes the flaw. The flaw, tracked as CVE-2026-160591 and rated 8.5 (High) on the…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 41. [Public "Halo2Shell" Exploit Gives Unauthenticated Attackers SYSTEM Access on HaloPSA Servers](https://www.huntress.com/blog/halo2shell-halopsa)

- Source: Huntress | Published: 2026-12-28T00:00:00.000Z | Severity: Elevated | Anchor: [#reporting-2026589bc42a](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-2026589bc42a) | Categories: Exploitation, Identity
- Summary: Public exploit code lets an unauthenticated attacker take full control of a self-hosted HaloPSA server, then use the credentials it stores to reach the MSP's clients. On-premises customers should take HaloPSA offline now.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 42. [How to Export VulnCheck Canary Data to VictoriaLogs](https://www.vulncheck.com/blog/vlogs_tutorial)

- Source: VulnCheck | Published: 2026-12-28T00:00:00.000Z | Severity: Monitor | Anchor: [#reporting-04c885ca9d72](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-04c885ca9d72)
- Earlier related coverage (30d): [Hunting for Agentic Offensive Frameworks in VulnCheck Canary Intelligence](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-3a19894f83d0) (7d earlier, 2026-12-21, related: VulnCheck)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 43. [Halo2Shell could compromise Windows servers](https://fieldeffect.com/blog/halo2shell-could-compromise-windows-servers)

- Source: Field Effect | Published: 2026-12-27T22:45:00.000Z | Severity: Monitor | Anchor: [#reporting-c8493ceb2b90](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-c8493ceb2b90)
- Summary: At a glance
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 44. [Rewst Classic US security incident](https://fieldeffect.com/blog/rewst-classic-us-security-incident)

- Source: Field Effect | Published: 2026-12-27T22:00:00.000Z | Severity: Critical | Anchor: [#reporting-18af89c29233](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-18af89c29233) | Categories: Compliance, Data Breach, Identity
- Summary: At a glance: On December 26, 2026, Rewst identified and blocked unauthorized access to the US instance of Rewst Classic, an automation platform used by managed service providers (MSPs) to run workflows across client environments. Rewst instructed Rewst Classic users to rotate all passwords and API keys associated with their integrations, including secrets stored in organization variables, and review audit logs from December 26 onward. Credentials stored in Rewst Classic may provide access to Microsoft 365 tenants, remote monitoring and management (RMM) platforms, and documentation tools. Rewst has not confirmed credential theft or downstream customer compromise.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (general report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 45. [Vodafone data breach exposes banking details of some UK customers](https://www.bleepingcomputer.com/news/security/vodafone-data-breach-exposes-banking-details-of-some-uk-customers/)

- Source: Bleeping Computer | Published: 2026-12-27T16:40:59.000Z | Severity: Critical | Anchor: [#reporting-38569d1f2dc8](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-38569d1f2dc8) | Categories: Data Breach
- Summary: Vodafone has confirmed a data breach affecting fewer than 25,000 UK customers, potentially exposing personal information, bank account details, and partial payment card information…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)
