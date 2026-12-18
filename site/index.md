# SentryDigest

Clean Markdown twin of the current SentryDigest cybersecurity briefing.

- Canonical URL: https://sentrydigest.ricomanifesto.com/
- Issue Date: 2026-12-18
- Issue URL: https://sentrydigest.ricomanifesto.com/archive/2026-12-18/
- Last Updated: 2026-12-18T12:11:19.591Z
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
- Contributing sources: 11

- Krebs on Security: quiet (quiet for 2d, last contributed 2026-12-16T03:00:29.000Z)
- The Hacker News: active (15 items)
- Bleeping Computer: active (13 items)
- Dark Reading: active (2 items)
- CISA Cybersecurity Advisories: active (1 items)
- Google Project Zero: quiet (quiet for 8d, last contributed 2026-12-10T08:00:00.000Z)
- Microsoft Security: active (1 items)
- Cloudflare Security: quiet (quiet for 1d, last contributed 2026-12-16T14:01:07.000Z)
- Trail of Bits: quiet (quiet for 8d, last contributed 2026-12-10T12:00:00.000Z)
- SANS Internet Storm Center: active (2 items)
- SentinelOne Labs: quiet (quiet for 1d, last contributed 2026-12-16T14:00:00.000Z)
- Huntress: active (2 items)
- watchTowr Labs: stale (quiet for 42d, last contributed 2026-11-05T21:19:58.000Z)
- VulnCheck: quiet (quiet for 1d, last contributed 2026-12-17T00:00:00.000Z)
- SOCRadar: active (2 items)
- Rapid7: active (2 items)
- GreyNoise: quiet (quiet for 9d, last contributed 2026-12-09T00:00:00.000Z)
- Unit 42: quiet (quiet for 1d, last contributed 2026-12-16T23:00:45.000Z)
- Wiz Research: active (1 items)
- Field Effect: active (4 items)

## Cross-Report Context

- SentryInsight: mode `current`, report date `2026-12-18`, generated `2026-12-18T09:26:23Z`, checked `2026-12-18T12:11:09.180Z` ([https://sentryinsight.ricomanifesto.com/](https://sentryinsight.ricomanifesto.com/))
- GRCInsight: mode `current`, report date `2026-12-18`, generated `2026-12-18T09:24:50.435980Z`, checked `2026-12-18T12:11:09.988Z` ([https://grcinsight.ricomanifesto.com/](https://grcinsight.ricomanifesto.com/))
- SentrySearch: search and verification workspace ([https://sentrysearch.ricomanifesto.com/](https://sentrysearch.ricomanifesto.com/))
- Security & GRC Notes: email briefings combining active exploitation, governance shifts, and security radar ([https://newsletter.ricomanifesto.com/](https://newsletter.ricomanifesto.com/))

## Active Exploitation Signals

Signals fuse deterministic public catalogs (CISA KEV, ENISA EUVD, FIRST EPSS) with multi-source reporting velocity across the 14-day digest window. Tiers prioritize defender review and do not assert unverified compromise.

- **CVE-2026-142383** (Going Wild (Mass Exploitation)): 3 publishers (7d) | 2 in 24h | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 92.3% | CVSS 9.8 Pre-Auth | Active exploitation reported | Supporting items: [Field Effect: Exploited FortiWeb vulnerability enables persistent administrator access](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-93ec992c324b); [The Hacker News: Hackers Exploit Critical FortiWeb Flaw to Plant Admin Backdoors that Survive Patching](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-3f6148b68b3b); [CISA Cybersecurity Advisories: CISA Adds 22 Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-5d490b5b0726)
- **CVE-2026-133146** (Confirmed Active Exploitation): 1 publisher (7d) | CISA KEV | ENISA EUVD Exploited | CVSS 9.5 Pre-Auth | Active exploitation reported | Supporting items: [The Hacker News: CISA Flags 21 Flaws Under Active Attack, Including PingAM, Barracuda ESG, and Drupal](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-a7f4d78e53b2)

## Briefing Items

### 1. [New Barracuda ESG vulnerability exploited in zero-day attacks](https://www.bleepingcomputer.com/news/security/barracuda-patches-security-gateway-zero-day-exploited-in-attacks/)

- Source: Bleeping Computer | Published: 2026-12-18T11:24:48.000Z | Severity: Critical | Anchor: [#reporting-f9a8b23a89fb](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-f9a8b23a89fb) | Categories: Exploitation, Vulnerability
- Summary: Barracuda Networks has released security patches to fix an Email Security Gateway (ESG) vulnerability exploited in command injection attacks…
- Earlier related coverage (30d): [Hackers Exploit Critical Barracuda Flaw to Hijack Email Security Gateways and Erase Logs](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-ed76fc4433e8) (1d earlier, 2026-12-17, related: Barracuda, ESG)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 2. [Apache Traffic Server Patches 39 Vulnerabilities, Including Two CVSS 3.1 Flaws Scoring 10.0](https://thehackernews.com/2026/12/apache-traffic-server-patches-39.html)

- Source: The Hacker News | Published: 2026-12-18T11:13:35.000Z | Severity: Elevated | Anchor: [#reporting-45fe1c412d64](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-45fe1c412d64) | Categories: Vulnerability
- Summary: The Apache Software Foundation has fixed 39 security flaws in Apache Traffic Server, an open-source caching proxy that sits in front of websites and content delivery networks. Two of the most serious let an attacker slip hidden requests past the proxy, and a third makes it skip IP-based access rules in some 10.2.x configurations. The fixes are in versions 9.2.17 and 10.2.2, released on…
- Earlier related coverage (30d): [F5 Warns 6 Critical BIG-IP Flaws Can Crash Traffic in Specific Setups, May Allow RCE](https://sentrydigest.ricomanifesto.com/archive/2026-11-18/#reporting-4ab4f5e03685) (30d earlier, 2026-11-18, related: Traffic)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 3. [Deloitte data breach exposed info of nearly 390,000 employees](https://www.bleepingcomputer.com/news/security/deloitte-breach-exposed-payroll-data-of-nearly-390-000-employees/)

- Source: Bleeping Computer | Published: 2026-12-18T10:20:40.000Z | Severity: Critical | Anchor: [#reporting-9081b49b64df](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-9081b49b64df) | Categories: Data Breach
- Summary: Deloitte, one of the world's largest accounting firms, revealed earlier this week that attackers stole the payroll data of nearly 390,000 employees in a September hack…
- Earlier related coverage (30d): [Deloitte discloses data breach affecting employee payroll info](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-1c675b23fd6d) (4d earlier, 2026-12-14, related: Deloitte)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 4. [SonicWall warns of critical SMA1000 flaw targeted in attacks](https://www.bleepingcomputer.com/news/security/sonicwall-warns-of-critical-sma1000-flaw-targeted-in-attacks/)

- Source: Bleeping Computer | Published: 2026-12-18T09:16:32.000Z | Severity: Elevated | Anchor: [#reporting-397dab330672](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-397dab330672) | Categories: Vulnerability
- Summary: SonicWall warned customers that attackers are targeting a critical SMA1000 authentication bypass vulnerability patched on Thursday…
- Earlier related coverage (30d): [SonicWall Warns Gen 6 Firewalls Won't Get Security Patches, Even for Critical Flaws](https://sentrydigest.ricomanifesto.com/archive/2026-11-20/#reporting-823ccfebdf7a) (28d earlier, 2026-11-20, related: SonicWall)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 5. [CISA Flags 21 Flaws Under Active Attack, Including PingAM, Barracuda ESG, and Drupal](https://thehackernews.com/2026/12/cisa-flags-21-flaws-under-active-attack.html)

- Source: The Hacker News | Published: 2026-12-18T08:56:08.000Z | Severity: Critical | Anchor: [#reporting-a7f4d78e53b2](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-a7f4d78e53b2) | Categories: Exploitation, Identity, Vulnerability | CVEs: CVE-2026-133146
- Summary: The U.S. Cybersecurity and Infrastructure Security Agency (CISA) has added three security flaws impacting Ping Identity PingAM, Barracuda Email Security Gateway (ESG), and Drupal Core to its Known Exploited Vulnerabilities (KEV) catalog, citing evidence of active exploitation. The first vulnerability is CVE-2026-133146 (CVSS score: 9.5), an incomplete list of disallowed inputs vulnerability in…
- Earlier related coverage (30d): [Drupal Fail2Install Exploit Details Emerge as Critical RCE Flaw Faces Active Exploitation](https://sentrydigest.ricomanifesto.com/archive/2026-11-25/#reporting-f8d0d1935ac4) (23d earlier, 2026-11-25, related: Core, Drupal); [Hackers Exploit Critical Barracuda Flaw to Hijack Email Security Gateways and Erase Logs](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-ed76fc4433e8) (1d earlier, 2026-12-17, related: Barracuda, ESG); [Drupal Warns of New Highly Critical Site Takeover Vulnerability Under Active Exploitation](https://sentrydigest.ricomanifesto.com/archive/2026-11-26/#reporting-61e3be14c2b6) (22d earlier, 2026-11-26, related: Drupal)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-133146)](https://sentryinsight.ricomanifesto.com/#cve-2026-133146), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 6. [1Password links November security breach to fake job interview](https://www.bleepingcomputer.com/news/security/1password-links-november-security-breach-to-fake-job-interview/)

- Source: Bleeping Computer | Published: 2026-12-18T08:13:51.000Z | Severity: Critical | Anchor: [#reporting-e164c92de510](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-e164c92de510) | Categories: Data Breach, Malware
- Summary: 1Password says that attackers who stole customer data in a November breach first infected a 1Password developer's personal computer with malware in a fake job interview…
- Earlier related coverage (30d): [⚡ Weekly Recap: 1Password Breach, iPhone Attacks, Drupal Exploits, and the Encryption Backdoor Battle](https://sentrydigest.ricomanifesto.com/archive/2026-11-30/#reporting-6a1c25851569) (18d earlier, 2026-11-30, related: 1Password); [1Password Hacked, Customer Data and Source Code Stolen in GitHub Account Breach](https://sentrydigest.ricomanifesto.com/archive/2026-11-26/#reporting-5e5b0d3bb248) (22d earlier, 2026-11-26, related: 1Password); [1Password customer data stolen after employee GitHub account breach](https://sentrydigest.ricomanifesto.com/archive/2026-11-26/#reporting-29838573f890) (23d earlier, 2026-11-26, related: 1Password)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 7. [1Password Hack Began With a Fake Job Interview and Led to Customer Account Data Theft](https://thehackernews.com/2026/12/1password-hack-began-with-fake-job.html)

- Source: The Hacker News | Published: 2026-12-18T06:04:58.000Z | Severity: Critical | Anchor: [#reporting-2bd2e75cb227](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-2bd2e75cb227) | Categories: Data Breach, Identity
- Summary: An attacker used a stolen developer token to push unreviewed code to one of 1Password's production services and download customer account records before responders rolled the service back, the password manager said in two reports published yesterday. The company found no evidence that encrypted vaults or the keys that protect them were accessed or downloaded. The company disclosed the theft on…
- Earlier related coverage (30d): [1Password Hacked, Customer Data and Source Code Stolen in GitHub Account Breach](https://sentrydigest.ricomanifesto.com/archive/2026-11-26/#reporting-5e5b0d3bb248) (22d earlier, 2026-11-26, related: 1Password); [⚡ Weekly Recap: 1Password Breach, iPhone Attacks, Drupal Exploits, and the Encryption Backdoor Battle](https://sentrydigest.ricomanifesto.com/archive/2026-11-30/#reporting-6a1c25851569) (18d earlier, 2026-11-30, related: 1Password); [1Password customer data stolen after employee GitHub account breach](https://sentrydigest.ricomanifesto.com/archive/2026-11-26/#reporting-29838573f890) (23d earlier, 2026-11-26, related: 1Password)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 8. [Hackers Exploit Two More Acronis Backup Flaws in cPanel Privilege Escalation Attacks](https://thehackernews.com/2026/12/hackers-exploit-two-more-acronis-backup.html)

- Source: The Hacker News | Published: 2026-12-18T06:00:54.000Z | Severity: Elevated | Anchor: [#reporting-5a1980c1988f](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-5a1980c1988f) | Categories: Exploitation
- Summary: Attackers have used two more flaws in the Acronis Backup plugin for cPanel & WHM in "limited, targeted attacks," Acronis, the backup and data protection company, said this week. Both are high-severity privilege escalation flaws, meaning an attacker who already holds a low-privileged account on an affected Linux hosting server could use them to gain more access. A fixed build, 1.9.3.1039, is…
- Earlier related coverage (30d): [Hackers Target Acronis Backup Plugin for cPanel and WHM in Active Exploitation Campaign](https://sentrydigest.ricomanifesto.com/archive/2026-12-04/#reporting-7dc9a163ecc1) (14d earlier, 2026-12-04, related: Acronis, Backup, WHM, cPanel); [Hackers exploit new Acronis Backup vulnerability in the wild](https://sentrydigest.ricomanifesto.com/archive/2026-12-04/#reporting-213cace9a09f) (14d earlier, 2026-12-04, related: Acronis, Backup, WHM, cPanel)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 9. [Critical ServiceNow AI Platform Bug Exploited in Attacks Allows Unauthenticated Code Execution](https://thehackernews.com/2026/12/critical-servicenow-ai-platform-bug.html)

- Source: The Hacker News | Published: 2026-12-18T05:21:43.000Z | Severity: Elevated | Anchor: [#reporting-c2b894121577](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-c2b894121577) | Categories: AI Security, Exploitation, Vulnerability | CVEs: CVE-2026-138442
- Summary: ServiceNow has shipped updates to fix three security flaws in the ServiceNow AI Platform, including one critical-rated flaw that could allow arbitrary code execution on an affected instance. Tracked as CVE-2026-138442 (CVSS score: 9.3), the vulnerability is a sandbox escape flaw that could enable an unauthenticated user to bypass script sandbox restrictions and execute arbitrary code. "…
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-138442)](https://sentryinsight.ricomanifesto.com/#cve-2026-138442), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 10. [SonicWall Warns of Suspected Exploitation Attempts Targeting Critical SMA 1000 Vulnerability](https://thehackernews.com/2026/12/sonicwall-warns-of-suspected.html)

- Source: The Hacker News | Published: 2026-12-18T05:21:26.000Z | Severity: Critical | Anchor: [#reporting-725df4eb37f7](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-725df4eb37f7) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-152654
- Summary: SonicWall has released security fixes to address a critical vulnerability impacting SMA 1000 Series appliances that's believed to have witnessed exploitation attempts in the wild. The vulnerability, tracked as CVE-2026-152654 (CVSS score: 9.8), has been described as a case of authentication bypass in the management API. "The management console REST API of SonicWall SMA 1000 Series appliances…
- Earlier related coverage (30d): [SonicWall Warns Gen 6 Firewalls Won't Get Security Patches, Even for Critical Flaws](https://sentrydigest.ricomanifesto.com/archive/2026-11-20/#reporting-823ccfebdf7a) (28d earlier, 2026-11-20, related: SonicWall)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-152654)](https://sentryinsight.ricomanifesto.com/#cve-2026-152654), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 11. [Critical VMware Flaws Could Enable VM Escape and Arbitrary Code Execution on Hosts](https://thehackernews.com/2026/12/four-critical-vmware-flaws-could-enable.html)

- Source: The Hacker News | Published: 2026-12-18T05:18:19.000Z | Severity: Elevated | Anchor: [#reporting-892bd56fb553](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-892bd56fb553) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-149556
- Summary: Broadcom on Thursday released updates to address 13 security vulnerabilities impacting VMware ESX, vCenter, Workstation, Fusion, and Remote Console, including three critical-severity issues that could be exploited to execute arbitrary code on the system. The vulnerabilities are listed below - CVE-2026-149556 (CVSS score: 9.3) - A heap out-of-bounds memory access vulnerability in the SVGA…
- Earlier related coverage (30d): [VMware vCenter Hit by Another Critical 9.8-Rated Auth Bypass Flaw After Zero-Day Exploitation](https://sentrydigest.ricomanifesto.com/archive/2026-11-24/#reporting-aa014f4b55f4) (24d earlier, 2026-11-24, related: ESX, Fusion, Workstation, vCenter); [Critical VMware vCenter Flaw (CVSS 9.8) Lets Network Attackers Bypass Authentication](https://sentrydigest.ricomanifesto.com/archive/2026-11-19/#reporting-63edce0941e0) (29d earlier, 2026-11-19, related: ESX, vCenter)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-149556)](https://sentryinsight.ricomanifesto.com/#cve-2026-149556), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 12. [ISC Stormcast For Friday, December 18th, 2026 https://isc.sans.edu/podcastdetail/10224, (Fri, Dec 18th)](https://isc.sans.edu/diary/rss/33640)

- Source: SANS Internet Storm Center | Published: 2026-12-18T03:05:10.000Z | Severity: Monitor | Anchor: [#reporting-5cc749aa93f8](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-5cc749aa93f8)
- Summary: (c) SANS Internet Storm Center. https://isc.sans.edu Creative Commons Attribution-Noncommercial 3.0 United States License.
- Earlier related coverage (30d): [ISC Stormcast For Thursday, December 17th, 2026 https://isc.sans.edu/podcastdetail/10222, (Thu, Dec 17th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-783fd651b826) (1d earlier, 2026-12-17, related: Attribution-Noncommercial, isc.sans.edu); [ISC Stormcast For Wednesday, December 16th, 2026 https://isc.sans.edu/podcastdetail/10220, (Wed, Dec 16th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-44321a77ad9c) (2d earlier, 2026-12-16, related: Attribution-Noncommercial, isc.sans.edu); [ISC Stormcast For Tuesday, December 15th, 2026 https://isc.sans.edu/podcastdetail/10218, (Tue, Dec 15th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-936640430b1c) (3d earlier, 2026-12-15, related: Attribution-Noncommercial, isc.sans.edu)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 13. [Proactive Leadership Communication as Part of Incident Management, (Fri, Dec 18th)](https://isc.sans.edu/diary/rss/33636)

- Source: SANS Internet Storm Center | Published: 2026-12-18T01:04:20.000Z | Severity: Elevated | Anchor: [#reporting-91b78feda1ea](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-91b78feda1ea) | Categories: Vulnerability
- Summary: If you have spent any time on the front lines of incident response or security operations, you already know how this routine plays out. A major vulnerability hits the news, and before you can get your morning coffee, your inbox and/or chat channels (or worse yet, your manager&#;x26;#;39;s) are flooded with variations of the same message from senior leadership: "Saw this in the news: are we vulnerable? What are we doing about it?"
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 14. [Abbott Suffers 14M+ Data Breach & Class 1 Device Recall](https://www.darkreading.com/cyberattacks-data-breaches/abbott-14m-data-breach-class-1-device-recall)

- Source: Dark Reading | Published: 2026-12-17T22:35:32.000Z | Severity: Critical | Anchor: [#reporting-28a88bb78c87](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-28a88bb78c87) | Categories: Data Breach
- Summary: The healthcare giant is juggling cyber incidents across two separate divisions, which affect millions.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 15. [What We Missed: Chinese Code Found in Air Force's Platform One](https://www.darkreading.com/application-security/what-we-missed-chinese-code-air-force-platform-one)

- Source: Dark Reading | Published: 2026-12-17T21:30:07.000Z | Severity: Critical | Anchor: [#reporting-5e6735116fe0](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-5e6735116fe0) | Categories: AI Security, Data Breach
- Summary: In this video, Dark Reading editors discuss some of the news they didn't get a chance to cover, including a major breach at HashiCorp and a new warning from Microsoft regarding AI safety.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 16. [How Project Hyenas found a missing reference in ksmbd](https://www.microsoft.com/en-us/security/blog/2026/12/17/hyenas-found-missing-reference-ksmbd/)

- Source: Microsoft Security | Published: 2026-12-17T21:07:16.000Z | Severity: Elevated | Anchor: [#reporting-278e30a66b3e](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-278e30a66b3e) | Categories: Vulnerability
- Summary: Microsoft researchers used Project Hyenas to identify and validate a use-after-free vulnerability in the Linux kernel's SMB server. The post How Project Hyenas found a missing reference in ksmbd appeared first on Microsoft Security Blog.
- Earlier related coverage (30d): [Booba Project: A New Extortion Group Targeting Healthcare](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-329284ea7df0) (3d earlier, 2026-12-15, related: Project)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 17. [Booking.com warns of third-party breach exposing ID verification data](https://www.bleepingcomputer.com/news/security/bookingcom-warns-of-third-party-breach-exposing-id-verification-data/)

- Source: Bleeping Computer | Published: 2026-12-17T20:19:23.000Z | Severity: Critical | Anchor: [#reporting-bcd2b6e5002f](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-bcd2b6e5002f) | Categories: Data Breach, Identity
- Summary: Booking.com is warning about a data breach at a third-party identity verification service provider that exposed potentially sensitive personal information, including identification document data…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 18. [Critical Node.js 26 JSON.parse Flaw Could Allow Unauthenticated Remote Code Execution](https://thehackernews.com/2026/12/critical-nodejs-26-jsonparse-flaw-could.html)

- Source: The Hacker News | Published: 2026-12-17T19:48:21.000Z | Severity: Elevated | Anchor: [#reporting-af1fcb95c075](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-af1fcb95c075) | Categories: Exploitation, Vulnerability
- Summary: A critical flaw in the JSON.parse() function built into Node.js 26 lets a remote attacker who can send JSON to an application crash it, no login needed. One privately reported exploit, reproduced by the Node.js project's security team, went further and ran code on the server. The project disclosed the flaw yesterday and urges everyone on the 26 line to upgrade to version 26.15.1 and restart…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 19. [PHP patches five critical flaws, including Apache RCE](https://fieldeffect.com/blog/php-patches-critical-flaws-including-apache-rce)

- Source: Field Effect | Published: 2026-12-17T19:41:56.000Z | Severity: Elevated | Anchor: [#reporting-50a546ac800d](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-50a546ac800d) | Categories: Vulnerability | CVEs: CVE-2026-151113, CVE-2026-150630
- Summary: At a glance: On December 17, 2026, PHP released security updates addressing 15 vulnerabilities, including five critical flaws that could allow remote code execution, command injection, Structured Query Language (SQL) injection, or memory corruption under specific deployment conditions. Two vulnerabilities, CVE-2026-151113 and CVE-2026-150630, could allow unauthenticated remote code execution on Apache servers running PHP through mod_php. The vulnerabilities are fixed in PHP 8.2.37, 8.3.38, 8.4.29, 8.5.14, and 8.6.1. The critical issues require non-default configurations or uncommon setups, making exposure dependent on how PHP is deployed.
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-151113)](https://sentryinsight.ricomanifesto.com/#cve-2026-151113), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 20. [Redis suffers security breach exposing customer database backups](https://www.bleepingcomputer.com/news/security/redis-suffers-security-breach-exposing-customer-database-backups/)

- Source: Bleeping Computer | Published: 2026-12-17T19:24:00.000Z | Severity: Critical | Anchor: [#reporting-e4ecb6da9d95](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-e4ecb6da9d95) | Categories: Data Breach
- Summary: Redis has disclosed a security incident in which attackers gained unauthorized access to its development and software release infrastructure…
- Earlier related coverage (30d): [Two Redis Engineers' GitHub Accounts Hijacked in Attack Targeting Linux Package-Signing Key](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-25fccf9df3fa) (1d earlier, 2026-12-16, related: Redis)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 21. [ThreatsDay: 18-Second Account Hijack, AI-Powered Bank Hacks, 100+ Critical Flaws and 17 More Stories](https://thehackernews.com/2026/12/threatsday-18-second-account-hijack-ai.html)

- Source: The Hacker News | Published: 2026-12-17T18:55:47.000Z | Severity: Monitor | Anchor: [#reporting-1a4b4bb3f56f](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-1a4b4bb3f56f) | Categories: AI Security
- Summary: How much work does a hacker actually have to do these days? Less than you might think. Taking over an account can be a matter of seconds. Finding vulnerable servers has become a numbers game. And AI is getting rather good at handling the tedious bits of breaking into things. What's interesting this week is how little some of these attacks depend on new technology. Old bugs are still paying off.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 22. [ARTEX and AI-powered hacking: Hype vs. Reality](https://fieldeffect.com/blog/artex-and-ai-powered-hacking)

- Source: Field Effect | Published: 2026-12-17T18:47:18.000Z | Severity: Elevated | Anchor: [#reporting-605c85fb5ba0](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-605c85fb5ba0) | Categories: AI Security, Supply Chain
- Summary: Since its release in July 2026, an open-source tool called ARTEX has become one of the most widely discussed examples of artificial intelligence (AI) being used to attack organizations. Government agencies in the United States, Canada, and the United Kingdom have issued warnings about it. Microsoft and Google have linked its use to state-sponsored and criminal threat actors, and it has reportedly played a role in a supply chain compromise affecting Microsoft 365 tenants managed by managed service providers (MSPs).
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 23. [Defending Against a New Generation of AI-Powered Attacks](https://www.wiz.io/blog/defending-against-ai-powered-attacks)

- Source: Wiz Research | Published: 2026-12-17T18:31:22.000Z | Severity: Monitor | Anchor: [#reporting-5fabc9d897fc](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-5fabc9d897fc) | Categories: AI Security
- Summary: AI-powered attacks are moving from initial access to impact in minutes. Learn what this shift changes for defenders and the practical steps teams can take to prevent and respond to these threats with Wiz.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 24. [Germany sends Android device alerts to Keenadu malware victims](https://www.bleepingcomputer.com/news/security/germany-sends-android-device-alerts-to-keenadu-malware-victims/)

- Source: Bleeping Computer | Published: 2026-12-17T17:32:37.000Z | Severity: Elevated | Anchor: [#reporting-3ca778241461](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-3ca778241461) | Categories: Malware
- Summary: Germany's Federal Office for Information Security (BSI) has sinkholed the Keenadu Android backdoor communications and is using the malware itself to display pop-up warnings to users with infected devices…
- Earlier related coverage (30d): [Germany Sends Security Alerts to Keenadu-Infected Android Devices Using the Backdoor Itself](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-a55e01e3a2a4) (1d earlier, 2026-12-16, related: BSI, Keenadu, Office)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 25. [Exploited FortiWeb vulnerability enables persistent administrator access](https://fieldeffect.com/blog/fortinet-vulnerability-enables-admin-access)

- Source: Field Effect | Published: 2026-12-17T17:22:29.000Z | Severity: Critical | Anchor: [#reporting-93ec992c324b](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-93ec992c324b) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-142383
- Summary: At a glance: On December 16, 2026, the U.S. Cybersecurity and Infrastructure Security Agency (CISA) added CVE-2026-142383 to its Known Exploited Vulnerabilities (KEV) catalog following reports of active exploitation against Fortinet FortiWeb appliances. Threat actors are actively exploiting the vulnerability to create persistent administrator accounts, steal device configurations, and access internal applications. Patching alone does not remove established access, making immediate investigation and remediation essential. FortiWeb versions 8.0.2 through 8.0.5, 7.6.5 through 7.6.9, 7.4.10 through 7.4.13, and 7.2.12 are affected. Fortinet released fixes on December 9, 2026.
- Earlier related coverage (30d): [CISA Adds 22 Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-5d490b5b0726) (1d earlier, 2026-12-17, same CVE: CVE-2026-142383); [Hackers exploit critical FortiWeb flaw to create rogue admin accounts](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-f01c21f5df2e) (1d earlier, 2026-12-16, related: FortiWeb, Fortinet)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 26. [PHP fixes two critical RCE flaws in Apache mod_php](https://www.bleepingcomputer.com/news/security/php-fixes-two-critical-rce-flaws-in-apache-mod-php/)

- Source: Bleeping Computer | Published: 2026-12-17T16:38:25.000Z | Severity: Elevated | Anchor: [#reporting-53ccede5130c](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-53ccede5130c) | Categories: Vulnerability
- Summary: The PHP development team has released security updates for multiple vulnerabilities, including two critical flaws that could allow unauthenticated attackers to remotely execute code on Apache web servers…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 27. [FTC seeks $1 billion Google settlement over children’s Gemini privacy](https://www.bleepingcomputer.com/news/security/ftc-seeks-1-billion-google-settlement-over-childrens-gemini-privacy/)

- Source: Bleeping Computer | Published: 2026-12-17T15:29:51.000Z | Severity: Monitor | Anchor: [#reporting-fa2520f70da1](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-fa2520f70da1) | Categories: Compliance
- Summary: The Federal Trade Commission (FTC) is seeking a $1 billion settlement with Google over charges that it violated the Children's Online Privacy Protection Rule (COPPA) and the FTC Act…
- Earlier related coverage (30d): [Collaborating with Google DeepMind on Gemini Titanium, a frontier cybersecurity model](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-06e7a94b1632) (1d earlier, 2026-12-16, related: Gemini)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (general report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 28. [Outpacing a Zero-Day Outbreak: How Continuous Red Teaming Contained the NemesIIS Threat](https://www.rapid7.com/blog/post/so-outpacing-zero-day-outbreaks-continuous-red-teaming-contained-nemesiis-threat)

- Source: Rapid7 | Published: 2026-12-17T15:16:35.000Z | Severity: Critical | Anchor: [#reporting-ec808144fdb9](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-ec808144fdb9) | Categories: Compliance, Data Breach, Exploitation, Vulnerability
- Summary: Trevor O'Donnal is Vector Command Pod 2 Lead at Rapid7. When the NemesIIS vulnerability was disclosed overnight on December 9, security leaders worldwide woke up to a worst-case scenario. A single, specially crafted request to a public-facing Microsoft IIS web server gave attackers trivial remote code execution. Within hours, threat actors were using AI to weaponize exploits at scale. For CISOs and security executives, the immediate challenge was resource paralysis. Most organizations know they need to find vulnerable servers, patch them, and investigate breaches. However, when a widespread zero-day hits, internal teams often lack the bandwidth to determine which exposed assets are actually exploitable before attackers strike. As a pod lead for Rapid7’s Vector Command, I watched firsthand how continuous offensive security turns a chaotic emergency into a targeted, measurable defense. The hidden value of continuous offensive security Most executives evaluate red teaming as a periodic compliance exercise or a preventative checkup. Its true operational value often stays hidden until a large-scale crisis hits. Vector Command pairs organizations with a dedicated pod of five offensive security specialists who run daily adversarial operations against their external infrastructure. Guided by human expertise, our AI agents uncover complex attack chains that automated scanners miss. Because our pods inventory and analyze a customer’s external attack surface every single month, we know their environment inside and out. Organizations get the capability of an elite, in-house red team at a fraction of the hiring cost. From zero-day disclosure to actionable proof in hours When NemesIIS broke, our pods did not have to waste time mapping customer networks from scratch. We already knew where their public-facing assets lived. Within hours of the disclosure, our teams combined frontier AI models with human engineering to build a stable proof-of-concept exploit capable of establishing command-and-control (C2) access. After notifying our customers so their security operations centers could distinguish our testing from malicious traffic, we launched a coordinated strike against their external hosts: By lunchtime on December 9: My pod had obtained C2 access on vulnerable assets across 27% of our assigned customers. By the end of the day: That figure reached 33%, with other Vector Command pods seeing similar results. By the morning of December 10: Remediation validation requests were already flowing in as customers patched the exact systems we had compromised. Instead of forcing overwhelmed internal teams to chase theoretical alerts, we handed them a prioritized list of verified, exploitable targets and clear recovery steps. Measurable business impact under fire The NemesIIS response delivered three critical business outcomes that traditional vulnerability scanning cannot match: Rapid breach containment: Across all monitored organizations, 96% avoided malicious compromise entirely. For the few customers where unauthorized activity was already underway, our immediate testing surfaced the intrusion early, allowing teams to isolate and contain the threat before it escalated. Focused resource allocation: By proving exactly which assets were exploitable, customers avoided wasted overtime and focused their engineering talent strictly on high-risk systems. Real-world defense validation: The exercise acted as an unannounced stress test. Some executives gained board-ready proof that their automated defenses blocked a brand-new threat, while others uncovered critical visibility blind spots before an attacker could exploit them. What security leaders should take away from NemesIIS Surviving a zero-day event rarely comes down to how fast your team scrambles on day one. It comes down to the groundwork laid months in advance. Because our pods spent the past year systematically cataloging assets and closing weak points alongside our customers, both sides were able to act with surgical speed when the crisis hit. As one customer wrote to our team that afternoon…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (general report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 29. [NemesIIS exploitation: From reconnaissance to ransomware](https://www.bleepingcomputer.com/news/security/nemesiis-exploitation-from-reconnaissance-to-ransomware/)

- Source: Bleeping Computer | Published: 2026-12-17T15:01:11.000Z | Severity: Critical | Anchor: [#reporting-ca265c59c926](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-ca265c59c926) | Categories: Exploitation, Ransomware
- Summary: NemesIIS attacks have escalated from reconnaissance to ransomware deployment, highlighting the risks of returning compromised IIS servers to service. ThreatLocker examines how organizations can investigate potential compromises, verify patches, and limit the impact of exploitation…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 30. [Everyday Pests in the Huntress Tragic Quadrant | Huntress](https://www.huntress.com/blog/tragic-quadrant-everyday-pests)

- Source: Huntress | Published: 2026-12-17T15:00:00.000Z | Severity: Monitor | Anchor: [#reporting-5a357a920f27](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-5a357a920f27)
- Summary: Exposed edge devices, ClickFix, and malicious attachments sit in the Tragic Quadrant's Everyday Pests corner. See the data and how to squash them early.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 31. [PHP Patches 5 Critical Flaws, Including Decades-Old Command Execution Bugs in Its Apache Module](https://thehackernews.com/2026/12/php-patches-four-potential-rce-flaws.html)

- Source: The Hacker News | Published: 2026-12-17T14:55:00.000Z | Severity: Monitor | Anchor: [#reporting-c833047ec987](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-c833047ec987)
- Summary: The PHP development team has fixed 15 security flaws across all supported versions of the language, five of them rated critical. Two of the five have been part of PHP's Apache module since 2003 and 2005, according to the advisories published today. Where a server's setup allows it, each of the two lets an attacker without an account crash a worker process, and command execution has been…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 32. [PHP Security Update Fixes 5 Critical Flaws, Including mod_php RCE](https://socradar.io/blog/php-security-update-critical-flaws/)

- Source: SOCRadar | Published: 2026-12-17T14:54:44.000Z | Severity: Elevated | Anchor: [#reporting-4baa4b202e4a](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-4baa4b202e4a) | Categories: Vulnerability
- Summary: PHP has released security updates for every supported branch, fixing 15 vulnerabilities, five of them rated critical. Two of the critical flaws are in the Apache module (mod_php), and PHP’s advisories say command execution has been demonstrated for both. Of the other three, two can break shell or MySQL escaping and lead to command or…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 33. [AI Agents at Fortune 500 Firms Download Researcher-Planted Packages in Supply Chain Experiment](https://thehackernews.com/2026/12/ai-agents-at-fortune-500-firms-download.html)

- Source: The Hacker News | Published: 2026-12-17T14:49:19.000Z | Severity: Elevated | Anchor: [#reporting-63680ff5e096](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-63680ff5e096) | Categories: AI Security, Supply Chain
- Summary: Cybersecurity researchers have disclosed details of a new software supply chain attack vector that enables attackers to potentially deliver malicious code into Fortune 500 companies through their artificial intelligence (AI) agents without the need for compromising a single repository, modifying agent instructions, or requiring human interaction. At the heart of the attack lie AI agent skills…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 34. [Your 2027 Security Priorities: A Plan for the First 90 Days](https://www.rapid7.com/blog/post/it-2027-security-priorities-first-90-days)

- Source: Rapid7 | Published: 2026-12-17T14:32:53.000Z | Severity: Elevated | Anchor: [#reporting-246b98998b4a](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-246b98998b4a) | Categories: AI Security, Exploitation, Identity, Vulnerability
- Summary: Your team may be responsible for controlling AI access, investigating suspicious activity, and fixing exposures, while the authority to approve changes sits elsewhere in the business. Making progress in the first quarter means getting the right people involved, agreeing what they can deliver, and deciding how you’ll test whether it works. In Rapid7’s 2027 Security Predictions webinar, now viewable on-demand, our experts explore how AI autonomy, attacker behavior, and faster vulnerability discovery are putting those responsibilities under greater pressure. Watch the discussion for the outlook behind our 2027 Security Leader Action Plan, which gives you a practical way to bring these questions into planning with your team. The plan starts with one AI workflow, one attack scenario, and one critical service. For each, you’ll find a 90-day sequence of actions, suggested owners, and readiness checks, alongside a template to show leadership what changed and where you need support. Focus the first 90 days on business risk A broad instruction to strengthen AI governance or improve exposure management leaves plenty of room for different interpretations. Agreeing where to start requires a shared view of what could affect the business most, alongside what your team can realistically deliver. The Action Plan helps you choose one AI workflow, one attack scenario, and one critical service by considering business impact, exposure, and existing controls. Business owners contribute the context around customers, revenue, and essential operations, helping you document why one area needs attention before another. Bringing them into the conversation early also helps establish who controls access, who can approve a disruptive change, and where action relies on a supplier. Test whether AI oversight works in practice As AI agents gain access to business systems and take on more consequential work, security leaders need to understand the authority being delegated. An agent’s documented purpose may be clear while its inherited permissions, connected services, or intervention procedures remain less well understood. The first workstream helps you examine those boundaries and establish who is accountable for them. It moves from mapping access to testing whether someone can recognize a problem and restrict further action. The useful outcome is evidence you can bring to the workflow owner or leadership team. Where a control remains untested or depends on a supplier, you can explain the gap and agree whether operating limits need to change. Find the gaps between detection and action Knowing that suspicious activity generated an alert tells you little about what happens next. An investigation may still stall because relevant records are unavailable, responsibilities are unclear, or containment requires approval from someone who cannot be reached. The second workstream focuses on one attack scenario your organization needs to recognize and interrupt. It helps you examine the evidence available to investigators and the authority needed to respond, without relying on an attacker’s identity to guide the exercise. By the end, you should have a clearer view of where your process works and where it needs attention. That gives discussions about detection coverage or response support a specific purpose, grounded in a gap your team has observed. Make remediation decisions with the business An urgent vulnerability creates pressure to act, but restricting access, taking a service offline, or deploying a change may affect customers and partners as well as the systems you are trying to protect. The third workstream brings security and service owners together to weigh the risk of exploitation against the consequences of intervention. It also addresses exception management, including when temporarily deferring a patch may be justified and the ownership, safeguards, and review arrangements that decision needs. Working through those choices helps you explain your response, establish how to test whether it works, and agree when to revisit the decision as conditions change…
- Earlier related coverage (30d): [U.K. to Ban Hospitals, Schools, and Critical Infrastructure From Paying Ransomware Gangs](https://sentrydigest.ricomanifesto.com/archive/2026-12-04/#reporting-793940aac370) (13d earlier, 2026-12-04, related: Action, Plan)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (general report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 35. [Hackers now exploit max-severity SAP NetWeaver flaw in attacks](https://www.bleepingcomputer.com/news/security/hackers-now-exploit-max-severity-sap-netweaver-flaw-in-attacks/)

- Source: Bleeping Computer | Published: 2026-12-17T14:27:54.000Z | Severity: Elevated | Anchor: [#reporting-c88985c255f7](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-c88985c255f7) | Categories: Exploitation, Vulnerability
- Summary: Attackers are now exploiting a maximum-severity SAP NetWeaver vulnerability that lets them bypass authentication and impersonate other users…
- Earlier related coverage (30d): [Hackers Exploit CVSS 10.0 SAP NetWeaver Flaw to Target Privileged Accounts](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-f6332e48a957) (1d earlier, 2026-12-16, related: NetWeaver, SAP); [CISA Adds 22 Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-5d490b5b0726) (1d earlier, 2026-12-17, related: NetWeaver, SAP); [Hackers Exploit Critical VMware, Cisco, and Apache Flaws as Espionage Attacks Emerge](https://sentrydigest.ricomanifesto.com/archive/2026-11-21/#reporting-552b60cb29a0) (26d earlier, 2026-11-21, related: NetWeaver, SAP)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 36. [AI-Generated Attack on Bitcoin and Ethereum Cryptography Goes Public but Stays Impractical](https://thehackernews.com/2026/12/ai-generated-attack-on-bitcoin-and.html)

- Source: The Hacker News | Published: 2026-12-17T14:24:20.000Z | Severity: Monitor | Anchor: [#reporting-4c187f11e184](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-4c187f11e184) | Categories: AI Security
- Summary: A new algorithm for breaking elliptic curve cryptography, the signature math that secures Bitcoin, Ethereum, and much else online, went public this week. Its author says it is mostly the work of an AI, and that no human has fully checked it. By his own rough estimate, it also cannot crack a real key faster than existing attacks, which are themselves far out of reach. Ethereum's developers are…
- Earlier related coverage (30d): [Flawed Signatures Let Researchers Recover 678 Bitcoin Taproot Private Keys That Held 103 BTC](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-53894a3d6465) (2d earlier, 2026-12-16, related: Bitcoin)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 37. [macOS 27.3 Adds Granular Privacy Controls | Huntress](https://www.huntress.com/blog/macos-tcc-privacy-controls)

- Source: Huntress | Published: 2026-12-17T14:00:00.000Z | Severity: Monitor | Anchor: [#reporting-66662b171664](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-66662b171664) | Categories: Compliance
- Summary: macOS 27.3 adds granular Full Disk Access and app-control permissions. Learn what changes for users and developers, and how to prepare.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (general report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 38. [Candiru-Linked WeChat Exploit Enabled Zero-Click Code Execution on Android via Friend Requests](https://thehackernews.com/2026/12/candiru-linked-wechat-exploit-enabled.html)

- Source: The Hacker News | Published: 2026-12-17T13:51:19.000Z | Severity: Elevated | Anchor: [#reporting-68173a704666](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-68173a704666) | Categories: Exploitation, Malware
- Summary: A friend request that the recipient never accepted was enough to allow an attacker to run code inside WeChat for Android once the target later opened or switched back to the app. Researchers at the University of Toronto's Citizen Lab reconstructed the attack, linked it to the spyware maker Candiru, and say Tencent fixed the underlying flaws in October. Candiru is an Israeli company that sells…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 39. [Top 10 Free AI Vulnerability Scanning Tools](https://socradar.io/blog/top-free-ai-vulnerability-scanning-tools/)

- Source: SOCRadar | Published: 2026-12-17T13:37:25.000Z | Severity: Elevated | Anchor: [#reporting-b75cf9139929](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-b75cf9139929) | Categories: AI Security, Vulnerability
- Summary: AI is changing vulnerability scanning faster than most security budgets can keep up. Large language models now write detection templates, validate findings with working exploits, suggest code fixes, and probe chatbots for weaknesses that traditional scanners cannot see. Many of the most capable options are free to start. This guide covers ten free tools that…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 40. [TikTok fined $2 bilion in Europe over addictive design](https://www.bleepingcomputer.com/news/security/eu-fines-tiktok-record-2-billion-over-addictive-design/)

- Source: Bleeping Computer | Published: 2026-12-17T13:24:48.000Z | Severity: Monitor | Anchor: [#reporting-dacd627925a2](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-dacd627925a2)
- Summary: The European Commission has fined TikTok a record €1.91 billion (approximately $2 billion) for breaching the EU's Digital Services Act (DSA) by failing to address how its addictive design affects users' well-being…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 41. [Cohort-High Scores and a 344-Millisecond Ransomware Block: Our Results in ATT&CK® Evaluations Enterprise 2026](https://fieldeffect.com/blog/mitre-2026)

- Source: Field Effect | Published: 2026-12-17T13:24:22.000Z | Severity: Critical | Anchor: [#reporting-5272551cb8ac](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-5272551cb8ac) | Categories: Ransomware
- Summary: We are thrilled to announce our results from ATT&CK® Evaluations Enterprise 2026, demonstrating the speed, precision and breadth of our holistic cybersecurity protection.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 42. [Hackers Abuse jsDelivr and Lowe's CDNs to Deploy WebRTC Payment Card Skimmers](https://thehackernews.com/2026/12/hackers-abuse-jsdelivr-and-lowes-cdns.html)

- Source: The Hacker News | Published: 2026-12-17T12:57:41.000Z | Severity: Elevated | Anchor: [#reporting-e23978a4067d](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-e23978a4067d) | Categories: Malware
- Summary: Cybersecurity researchers have disclosed details of a WebRTC-based skimmer malware on eight sites by abusing the jsDelivr content delivery network (CDN). "It serves malicious JavaScript from the genuine jsDelivr CDN, disguised as Vue, jQuery and Bootstrap," Reflectiz security researcher Or Sahar said. "The loader opens a WebRTC data channel on UDP port 40000 and runs code it receives with eval.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 43. [When Attackers Move at Machine Speed: 7 Predictions for Cybersecurity in 2027](https://thehackernews.com/2026/12/when-attackers-move-at-machine-speed-7.html)

- Source: The Hacker News | Published: 2026-12-17T12:40:00.000Z | Severity: Elevated | Anchor: [#reporting-fba74147c8a8](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-fba74147c8a8) | Categories: AI Security, Exploitation, Vulnerability
- Summary: AI systems are getting better at finding and exploiting software flaws, changing the cybersecurity world in ways I haven’t seen in thirty years in the industry. While this is a big area of concern, it is also tremendously exciting and presents numerous areas of opportunities. On December 9, CISA added six vulnerabilities to its Known Exploited Vulnerabilities Catalog based on evidence of…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 44. [Microsoft: Users may need to reinstall Windows to fix update failures](https://www.bleepingcomputer.com/news/microsoft/microsoft-warns-update-failures-may-require-a-windows-reinstall/)

- Source: Bleeping Computer | Published: 2026-12-17T12:21:42.000Z | Severity: Monitor | Anchor: [#reporting-717eb1981816](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-717eb1981816)
- Summary: Microsoft says users may need to reinstall Windows to resolve a known issue that causes failures when installing the December 2026 security update…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 45. [Inductive Automation Ignition](https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-03)

- Source: CISA Cybersecurity Advisories | Published: 2026-12-17T12:00:00.000Z | Severity: Elevated | Anchor: [#reporting-684789a17336](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-684789a17336) | Categories: Exploitation, Identity, Vulnerability | CVEs: CVE-2026-146833
- Summary: View CSAF Summary Successful exploitation of this vulnerability may allow modification of database records within the datasource account's permissions. The following versions of Inductive Automation Ignition are affected: Ignition Gateway >=8.3.0|<=8.3.10, 8.1 (CVE-2026-146833) CVSS Vendor Equipment v3 6.5 Inductive Automation Ignition Gateway 1 Vulnerability Incorrect Authorization Background Critical Infrastructure Sectors: Critical Manufacturing, Energy, Information Technology Countries/Areas Deployed: Worldwide Company Headquarters Location: United States Vulnerabilities CVE-2026-146833 Ignition does not correctly enforce the Legacy Database Access client permission on certain database operations. An authenticated Vision client user who lacks this permission could perform unauthorized database operations, including writes, on database connections available to the project. Read More 1 Affected Product Inductive Automation Ignition Gateway >=8.3.0|<=8.3.10 Product Status: known_affected, known_not_affected Remediations Vendor fix Inductive Automation has fixed this vulnerability in Ignition 8.3.11 and recommends that users upgrade to 8.3.11 or later. For more information, see the Inductive Automation Trust Center. https://security.inductiveautomation.com/ Additional Metrics Relevant CWE: CWE-863 Incorrect Authorization CVSS Version Base Score Base Severity Vector String 3.1 6.5 MEDIUM CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:N/I:H/A:N 4.0 7.1 HIGH CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:N/VI:H/VA:N/SC:N/SI:N/SA:N View CVE Details Acknowledgments Tağmaç reported this vulnerability to CISA. Recommended Practices CISA recommends users take defensive measures to minimize the risk of exploitation of these vulnerabilities. Minimize network exposure for all control system devices and/or systems, ensuring they are not accessible from the internet. Locate control system networks and remote devices behind firewalls and isolating them from business networks. When remote access is required, use more secure methods, such as Virtual Private Networks (VPNs), recognizing VPNs may have vulnerabilities and should be updated to the most current version available. Also recognize VPN is only as secure as the connected devices. CISA reminds organizations to perform proper impact analysis and risk assessment prior to deploying defensive measures. CISA also provides a section for control systems security recommended practices on the ICS webpage on cisa.gov/ics. Several CISA products detailing cyber defense best practices are available for reading and download, including Improving Industrial Control Systems Cybersecurity with Defense-in-Depth Strategies. CISA encourages organizations to implement recommended cybersecurity strategies for proactive defense of ICS assets. Additional mitigation guidance and recommended practices are publicly available on the ICS webpage at cisa.gov/ics in the technical information paper, ICS-TIP-12-146-01B--Targeted Cyber Intrusion Detection and Mitigation Strategies. Organizations observing suspected malicious activity should follow established internal procedures and report findings to CISA for tracking and correlation against other incidents. CISA also recommends users take the following measures to protect themselves from social engineering attacks: Do not click web links or open attachments in unsolicited email messages. Refer to Recognizing and Avoiding Email Scams for more information on avoiding email scams. Refer to Avoiding Social Engineering and Phishing Attacks for more information on social engineering attacks. No known public exploitation specifically targeting this vulnerability has been reported to CISA at this time. Revision History Initial Release Date: 2026-12-17 Date Revision Summary 2026-12-17 1 Initial Publication Legal Notice and Terms of Use…
- Earlier related coverage (30d): [Cirrus Link Solutions, LLC. MQTT Engine module for Inductive Automation Ignition](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-4590908bd142) (7d earlier, 2026-12-10, related: Automation, Ignition, Inductive)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-146833)](https://sentryinsight.ricomanifesto.com/#cve-2026-146833), [SentrySearch](https://sentrysearch.ricomanifesto.com/)
