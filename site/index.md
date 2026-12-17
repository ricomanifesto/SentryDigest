# SentryDigest

Clean Markdown twin of the current SentryDigest cybersecurity briefing.

- Canonical URL: https://sentrydigest.ricomanifesto.com/
- Issue Date: 2026-12-17
- Issue URL: https://sentrydigest.ricomanifesto.com/archive/2026-12-17/
- Last Updated: 2026-12-17T12:10:14.248Z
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

- Krebs on Security: quiet (quiet for 1d, last contributed 2026-12-16T03:00:29.000Z)
- The Hacker News: active (11 items)
- Bleeping Computer: active (13 items)
- Dark Reading: active (5 items)
- CISA Cybersecurity Advisories: quiet (quiet for 1d, last contributed 2026-12-16T12:00:00.000Z)
- Google Project Zero: quiet (quiet for 7d, last contributed 2026-12-10T08:00:00.000Z)
- Microsoft Security: quiet (quiet for 1d, last contributed 2026-12-15T19:15:00.000Z)
- Cloudflare Security: active (2 items)
- Trail of Bits: quiet (quiet for 7d, last contributed 2026-12-10T12:00:00.000Z)
- SANS Internet Storm Center: active (3 items)
- SentinelOne Labs: active (1 items)
- Huntress: active (1 items)
- watchTowr Labs: stale (quiet for 41d, last contributed 2026-11-05T21:19:58.000Z)
- VulnCheck: quiet (quiet for 1d, last contributed 2026-12-16T00:00:00.000Z)
- SOCRadar: active (3 items)
- Rapid7: active (2 items)
- GreyNoise: quiet (quiet for 8d, last contributed 2026-12-09T00:00:00.000Z)
- Unit 42: active (1 items)
- Wiz Research: active (2 items)
- Field Effect: active (1 items)

## Cross-Report Context

- SentryInsight: mode `current`, report date `2026-12-17`, generated `2026-12-17T09:22:40Z`, checked `2026-12-17T12:09:55.839Z` ([https://sentryinsight.ricomanifesto.com/](https://sentryinsight.ricomanifesto.com/))
- GRCInsight: mode `current`, report date `2026-12-17`, generated `2026-12-17T09:23:07.738583Z`, checked `2026-12-17T12:09:56.615Z` ([https://grcinsight.ricomanifesto.com/](https://grcinsight.ricomanifesto.com/))
- SentrySearch: search and verification workspace ([https://sentrysearch.ricomanifesto.com/](https://sentrysearch.ricomanifesto.com/))
- Security & GRC Notes: email briefings combining active exploitation, governance shifts, and security radar ([https://newsletter.ricomanifesto.com/](https://newsletter.ricomanifesto.com/))

## Active Exploitation Signals

Signals fuse deterministic public catalogs (CISA KEV, ENISA EUVD, FIRST EPSS) with multi-source reporting velocity across the 14-day digest window. Tiers prioritize defender review and do not assert unverified compromise.

- **CVE-2026-131524** (Going Wild (Mass Exploitation)): 3 publishers (7d) | 3 in 24h | MDR: Rapid7 | CISA KEV | ENISA EUVD Exploited | CVSS 10.0 Pre-Auth | Active exploitation reported | Supporting items: [Field Effect: Active exploitation of Cisco ASA and FTD VPN vulnerability](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-d3b8a444f555); [The Hacker News: Cisco Discloses Actively Exploited CVSS 10.0 VPN RCE Flaw in ASA and FTD Firewalls](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-18a8f2f67d7b); [Rapid7: CVE-2026-131524, Critical RCE Vulnerability in Cisco ASA and FTD](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-979a9be083d5)
  - Discovery leads (unverified): [sec.cloudapps.cisco.com: fixed software guidance in its December SSL VPN advisory](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-authbypass-h79qD82x) (primary_research_lead); [sec.cloudapps.cisco.com: confirmed active exploitation of CVE-2026-131524](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV) (primary_research_lead); [sec.cloudapps.cisco.com: identifies vulnerable builds](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV/csaf/cisco-sa-asaftd-vpn-rce-r4rHZ4QV.json) (primary_research_lead); [sec.cloudapps.cisco.com: September 2026 hardening releases](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-hardening-asaftdfmc-uvpPROhN) (primary_research_lead); [sec.cloudapps.cisco.com: Cisco Software Checker](https://sec.cloudapps.cisco.com/security/center/softwarechecker.x) (primary_research_lead)
- **CVE-2026-142383** (Confirmed Active Exploitation): 1 publisher (7d) | CISA KEV | ENISA EUVD Exploited | EPSS 85.3% | CVSS 9.8 Pre-Auth | Active exploitation reported | Supporting items: [The Hacker News: Hackers Exploit Critical FortiWeb Flaw to Plant Admin Backdoors that Survive Patching](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-3f6148b68b3b)
- **CVE-2026-131525** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: Rapid7 | CVSS 7.4 Pre-Auth | Active exploitation reported | Supporting items: [Rapid7: CVE-2026-131524, Critical RCE Vulnerability in Cisco ASA and FTD](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-979a9be083d5)
  - Discovery leads (unverified): [sec.cloudapps.cisco.com: fixed software guidance in its December SSL VPN advisory](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-authbypass-h79qD82x) (primary_research_lead); [sec.cloudapps.cisco.com: confirmed active exploitation of CVE-2026-131524](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV) (primary_research_lead); [sec.cloudapps.cisco.com: identifies vulnerable builds](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV/csaf/cisco-sa-asaftd-vpn-rce-r4rHZ4QV.json) (primary_research_lead); [sec.cloudapps.cisco.com: September 2026 hardening releases](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-hardening-asaftdfmc-uvpPROhN) (primary_research_lead); [sec.cloudapps.cisco.com: Cisco Software Checker](https://sec.cloudapps.cisco.com/security/center/softwarechecker.x) (primary_research_lead)
- **CVE-2026-131526** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: Rapid7 | CVSS 6.8 | Active exploitation reported | Supporting items: [Rapid7: CVE-2026-131524, Critical RCE Vulnerability in Cisco ASA and FTD](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-979a9be083d5)
  - Discovery leads (unverified): [sec.cloudapps.cisco.com: fixed software guidance in its December SSL VPN advisory](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-authbypass-h79qD82x) (primary_research_lead); [sec.cloudapps.cisco.com: confirmed active exploitation of CVE-2026-131524](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV) (primary_research_lead); [sec.cloudapps.cisco.com: identifies vulnerable builds](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV/csaf/cisco-sa-asaftd-vpn-rce-r4rHZ4QV.json) (primary_research_lead); [sec.cloudapps.cisco.com: September 2026 hardening releases](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-hardening-asaftdfmc-uvpPROhN) (primary_research_lead); [sec.cloudapps.cisco.com: Cisco Software Checker](https://sec.cloudapps.cisco.com/security/center/softwarechecker.x) (primary_research_lead)
- **CVE-2026-131527** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: Rapid7 | CVSS 6.8 | Active exploitation reported | Supporting items: [Rapid7: CVE-2026-131524, Critical RCE Vulnerability in Cisco ASA and FTD](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-979a9be083d5)
  - Discovery leads (unverified): [sec.cloudapps.cisco.com: fixed software guidance in its December SSL VPN advisory](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-authbypass-h79qD82x) (primary_research_lead); [sec.cloudapps.cisco.com: confirmed active exploitation of CVE-2026-131524](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV) (primary_research_lead); [sec.cloudapps.cisco.com: identifies vulnerable builds](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV/csaf/cisco-sa-asaftd-vpn-rce-r4rHZ4QV.json) (primary_research_lead); [sec.cloudapps.cisco.com: September 2026 hardening releases](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-hardening-asaftdfmc-uvpPROhN) (primary_research_lead); [sec.cloudapps.cisco.com: Cisco Software Checker](https://sec.cloudapps.cisco.com/security/center/softwarechecker.x) (primary_research_lead)
- **CVE-2026-131529** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: Rapid7 | CVSS 5.3 Pre-Auth | Active exploitation reported | Supporting items: [Rapid7: CVE-2026-131524, Critical RCE Vulnerability in Cisco ASA and FTD](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-979a9be083d5)
  - Discovery leads (unverified): [sec.cloudapps.cisco.com: fixed software guidance in its December SSL VPN advisory](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-authbypass-h79qD82x) (primary_research_lead); [sec.cloudapps.cisco.com: confirmed active exploitation of CVE-2026-131524](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV) (primary_research_lead); [sec.cloudapps.cisco.com: identifies vulnerable builds](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV/csaf/cisco-sa-asaftd-vpn-rce-r4rHZ4QV.json) (primary_research_lead); [sec.cloudapps.cisco.com: September 2026 hardening releases](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-hardening-asaftdfmc-uvpPROhN) (primary_research_lead); [sec.cloudapps.cisco.com: Cisco Software Checker](https://sec.cloudapps.cisco.com/security/center/softwarechecker.x) (primary_research_lead)

## Briefing Items

### 1. [Probing for AI Tooling: MCP Scans and AI-Named SSH Logins \[Guest Diary\], (Thu, Dec 17th)](https://isc.sans.edu/diary/rss/33596)

- Source: SANS Internet Storm Center | Published: 2026-12-17T11:41:08.000Z | Severity: Monitor | Anchor: [#reporting-7e57918fe9d9](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-7e57918fe9d9) | Categories: AI Security
- Summary: [This is a Guest Diary by Mishal Thomas, an ISC intern as part of the SANS.edu BACS program]
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 2. [Microsoft: Windows IIS2Bleed flaw now exploited in attacks](https://www.bleepingcomputer.com/news/microsoft/microsoft-flags-windows-iis2bleed-flaw-as-actively-exploited/)

- Source: Bleeping Computer | Published: 2026-12-17T11:19:46.000Z | Severity: Elevated | Anchor: [#reporting-16149837b781](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-16149837b781) | Categories: Exploitation, Vulnerability
- Summary: Microsoft warned customers on Wednesday that attackers are now exploiting a high-severity flaw recently patched in the Windows HTTP.sys kernel driver…
- Earlier related coverage (30d): [Hackers Begin Probing Microsoft IIS2Bleed Flaw as NemesIIS Attacks Hit Over 3,200 Servers](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-c88ce3ac6b97) (6d earlier, 2026-12-11, related: HTTP.sys, IIS2Bleed); [IIS2Bleed: Researchers Turn 7.5-Rated Windows Flaw Into Unauthenticated RCE on IIS Servers](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-3afb3ea31079) (8d earlier, 2026-12-09, related: HTTP.sys, IIS2Bleed); [IIS2Bleed (CVE-2026-145705) Leaks IIS machineKeys, Opens Path to RCE](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-43396aac61ac) (7d earlier, 2026-12-10, related: HTTP.sys, IIS2Bleed)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 3. [New GhostBroker Android malware uses 133 exploits to root devices](https://www.bleepingcomputer.com/news/security/new-ghostbroker-android-malware-uses-133-exploits-to-root-devices/)

- Source: Bleeping Computer | Published: 2026-12-17T10:00:00.000Z | Severity: Elevated | Anchor: [#reporting-e49371dcb3da](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-e49371dcb3da) | Categories: Malware
- Summary: A new Android malware called GhostBroker, distributed through a fraudulent investment platform, is packing more than 100 exploits to root devices…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 4. [To Me, My PHP Admins! Get Ready for a Critical Security Release Coming December 17](https://thehackernews.com/2026/12/to-me-my-php-admins-get-ready-for.html)

- Source: The Hacker News | Published: 2026-12-17T08:47:35.000Z | Severity: Elevated | Anchor: [#reporting-13ec58c57b99](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-13ec58c57b99) | Categories: Vulnerability
- Summary: The maintainer of the PHP programming language issued an advisory on Wednesday announcing an upcoming critical security release. The security release, per the PHP Foundation, is scheduled for December 17, 2026, between 2:00 and 2:30 p.m. UTC. "These releases are part of PHP's regular four-week release cycle and will address security vulnerabilities affecting all supported PHP versions," the…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 5. [Hackers Exploit Critical Barracuda Flaw to Hijack Email Security Gateways and Erase Logs](https://thehackernews.com/2026/12/hackers-exploit-critical-barracuda-flaw.html)

- Source: The Hacker News | Published: 2026-12-17T08:36:28.000Z | Severity: Elevated | Anchor: [#reporting-ed76fc4433e8](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-ed76fc4433e8) | Categories: Exploitation, Vulnerability
- Summary: Attackers have exploited a critical flaw in Barracuda Email Security Gateway (ESG) appliances to gain root access, install persistent malicious files, and remove log entries, Barracuda said yesterday. The appliances filter an organization's email. The company has released a patch and said it has "identified exploitation activity affecting a limited number of ESG appliances." The flaw, tracked…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 6. [Suspected Hack-for-Hire Group Targets Gulf Strategic Sectors With Targeted Credential Phishing](https://thehackernews.com/2026/12/suspected-hack-for-hire-group-targets.html)

- Source: The Hacker News | Published: 2026-12-17T08:30:11.000Z | Severity: Elevated | Anchor: [#reporting-a6e45c30f290](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-a6e45c30f290) | Categories: Identity
- Summary: Cybersecurity researchers have disclosed details of an espionage-motivated threat cluster called TA393 that mainly singles out government, investment, and energy organizations in the United Arab Emirates and Saudi Arabia, as well as consultancies, law firms, and advisory institutions that work with them. The activity, observed by Proofpoint between November 2025 and September 2026, revolves…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 7. [Redis GitHub Breach: Hijacked Accounts Dump CI Secrets](https://socradar.io/blog/redis-github-breach-ci-secrets/)

- Source: SOCRadar | Published: 2026-12-17T08:20:06.000Z | Severity: Critical | Anchor: [#reporting-b6273f0d618b](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-b6273f0d618b) | Categories: Data Breach, Identity, Supply Chain
- Summary: Redis has confirmed that an attacker used compromised GitHub tokens to push secret-dumping workflows into its code repositories on December 14, 2026. Public GitHub records tie the pushes to two Redis engineers’ accounts. The workflows ran in GitHub Actions and exposed credentials the build jobs could read, including secrets from an environment that holds the…
- Earlier related coverage (30d): [Two Redis Engineers' GitHub Accounts Hijacked in Attack Targeting Linux Package-Signing Key](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-25fccf9df3fa) (1d earlier, 2026-12-16, related: Redis)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 8. [FortiWeb, Cisco ASA and SAP NetWeaver Flaws Exploited in the Wild](https://socradar.io/blog/fortiweb-cisco-asa-sap-netweaver-flaws-exploited/)

- Source: SOCRadar | Published: 2026-12-17T08:18:59.000Z | Severity: Critical | Anchor: [#reporting-904cbfca6536](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-904cbfca6536) | Categories: Exploitation, Identity
- Summary: Attackers are exploiting critical flaws in three widely deployed enterprise products: Fortinet FortiWeb, Cisco Secure Firewall ASA and FTD, and SAP NetWeaver AS ABAP. None of them needs a password. Two sit at the network edge in front of web applications and corporate networks, and the third lets an attacker log on to the SAP…
- Earlier related coverage (30d): [Hackers Exploit CVSS 10.0 SAP NetWeaver Flaw to Target Privileged Accounts](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-f6332e48a957) (1d earlier, 2026-12-16, related: ABAP, NetWeaver, SAP); [Hackers Exploit Critical VMware, Cisco, and Apache Flaws as Espionage Attacks Emerge](https://sentrydigest.ricomanifesto.com/archive/2026-11-21/#reporting-552b60cb29a0) (26d earlier, 2026-11-21, related: NetWeaver, SAP); [Ivanti, SAP, and WatchGuard Patch Critical Flaws, Including Three CVSS 10.0 Bugs Requiring No Login](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-336e0ce7e8e4) (8d earlier, 2026-12-09, related: SAP)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 9. [Hackers Breach U.S. Justice Department Emergency Alert System Using AI-Assisted Attack Tools](https://thehackernews.com/2026/12/hackers-breach-us-justice-department.html)

- Source: The Hacker News | Published: 2026-12-17T08:01:26.000Z | Severity: Critical | Anchor: [#reporting-02cc7869213c](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-02cc7869213c) | Categories: AI Security, Data Breach
- Summary: Hackers broke into a U.S. Justice Department system used to send emergency alerts to federal personnel, according to security researchers and people familiar with the incident. Files copied from the system's databases are believed to include employees' phone numbers and text communications. The department has taken the system offline and says it was already being retired. "The incident that…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 10. [Drupal Warns of Actively Exploited Critical JSON:API Flaw That Can Expose Restricted Data](https://thehackernews.com/2026/12/drupal-warns-of-actively-exploited.html)

- Source: The Hacker News | Published: 2026-12-17T07:14:15.000Z | Severity: Critical | Anchor: [#reporting-708f0d816b50](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-708f0d816b50) | Categories: Exploitation, Vulnerability
- Summary: Attackers are exploiting a critical vulnerability in Drupal's core JSON:API module that can expose restricted site data, the Drupal security team said yesterday. The module gives applications a web interface to site content, and only sites with it installed are affected. Fixed versions were released yesterday for the three supported branches and, as an exception, for Drupal 10, which reached…
- Earlier related coverage (30d): [Drupal Patches Critical Installer Flaw That Could Give Unauthenticated Attackers Control of Sites](https://sentrydigest.ricomanifesto.com/archive/2026-11-19/#reporting-88c544823e0d) (28d earlier, 2026-11-19, related: Drupal); [Drupal warns of new site takeover flaw exploited in attacks](https://sentrydigest.ricomanifesto.com/archive/2026-11-27/#reporting-319bafb516c2) (20d earlier, 2026-11-27, related: Drupal); [Drupal Warns of New Highly Critical Site Takeover Vulnerability Under Active Exploitation](https://sentrydigest.ricomanifesto.com/archive/2026-11-26/#reporting-61e3be14c2b6) (21d earlier, 2026-11-26, related: Drupal)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 11. [UAE, Saudi Institutions Targeted by Hackers for Hire](https://www.darkreading.com/cyberattacks-data-breaches/uae-saudi-institutions-hackers-hire)

- Source: Dark Reading | Published: 2026-12-17T06:00:00.000Z | Severity: Monitor | Anchor: [#reporting-2004ff012871](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-2004ff012871)
- Summary: A mysterious threat group working on behalf of unknown clients is collecting data on Gulf region policies and investment strategies.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 12. [Hackers Exploit Critical FortiWeb Flaw to Plant Admin Backdoors that Survive Patching](https://thehackernews.com/2026/12/hackers-exploit-critical-fortiweb-flaw.html)

- Source: The Hacker News | Published: 2026-12-17T05:16:22.000Z | Severity: Critical | Anchor: [#reporting-3f6148b68b3b](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-3f6148b68b3b) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-142383
- Summary: A newly patched critical security flaw impacting Fortinet FortiWeb has come under active exploitation in the wild. The vulnerability, tracked as CVE-2026-142383 (CVSS score: 9.8), refers to a path traversal flaw in the GUI component of FortiWeb that could allow a remote unauthenticated attacker to bypass authentication and execute any requests as an administrator. Patches for the vulnerability…
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-142383)](https://sentryinsight.ricomanifesto.com/#cve-2026-142383), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 13. [ISC Stormcast For Thursday, December 17th, 2026 https://isc.sans.edu/podcastdetail/10222, (Thu, Dec 17th)](https://isc.sans.edu/diary/rss/33634)

- Source: SANS Internet Storm Center | Published: 2026-12-17T02:55:12.000Z | Severity: Monitor | Anchor: [#reporting-783fd651b826](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-783fd651b826)
- Summary: (c) SANS Internet Storm Center. https://isc.sans.edu Creative Commons Attribution-Noncommercial 3.0 United States License.
- Earlier related coverage (30d): [ISC Stormcast For Wednesday, December 16th, 2026 https://isc.sans.edu/podcastdetail/10220, (Wed, Dec 16th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-44321a77ad9c) (1d earlier, 2026-12-16, related: Attribution-Noncommercial, isc.sans.edu); [ISC Stormcast For Tuesday, December 15th, 2026 https://isc.sans.edu/podcastdetail/10218, (Tue, Dec 15th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-936640430b1c) (2d earlier, 2026-12-15, related: Attribution-Noncommercial, isc.sans.edu); [ISC Stormcast For Monday, December 14th, 2026 https://isc.sans.edu/podcastdetail/10216, (Mon, Dec 14th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-3f8f908243f5) (3d earlier, 2026-12-14, related: Attribution-Noncommercial, isc.sans.edu)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 14. [US Justice Department confirms cyberattack amid AI hacking wave](https://www.bleepingcomputer.com/news/security/us-justice-department-confirms-cyberattack-amid-ai-hacking-wave/)

- Source: Bleeping Computer | Published: 2026-12-17T01:34:34.000Z | Severity: Critical | Anchor: [#reporting-9fa8a75a384e](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-9fa8a75a384e) | Categories: AI Security, Data Breach, Exploitation, Vulnerability
- Summary: The U.S. Department of Justice (DOJ) is investigating a data breach after hackers compromised its emergency communications system in an AI-powered cyberattack exploiting the critical NemesIIS vulnerability…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 15. [The Future of OAuth Threats](https://unit42.paloaltonetworks.com/future-of-oauth-threats/)

- Source: Unit 42 | Published: 2026-12-16T23:00:45.000Z | Severity: Elevated | Anchor: [#reporting-eadd202bd962](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-eadd202bd962) | Categories: AI Security, Identity
- Summary: Static OAuth tokens leave AI agents vulnerable to prompt injection hijacks. Read Unit 42’s analysis on securing workflows by verifying execution intent. The post The Future of OAuth Threats appeared first on Unit 42.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 16. [Luxury watchmaker OMEGA discloses data breach impacting customers](https://www.bleepingcomputer.com/news/security/luxury-watchmaker-omega-discloses-data-breach-impacting-customers/)

- Source: Bleeping Computer | Published: 2026-12-16T22:32:21.000Z | Severity: Critical | Anchor: [#reporting-a054b7191c86](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-a054b7191c86) | Categories: Data Breach, Exploitation, Vulnerability
- Summary: Luxury Swiss watchmaker OMEGA disclosed that hackers exploited a vulnerability in a third-party component to access customers' personal data…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 17. [Insurance Sector's Cybersecurity Challenges Spiral Amid Spate of Attacks](https://www.darkreading.com/cyber-risk/insurance-sector-cybersecurity-challenges-attacks)

- Source: Dark Reading | Published: 2026-12-16T22:23:17.000Z | Severity: Elevated | Anchor: [#reporting-73338b6ee11c](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-73338b6ee11c) | Categories: AI Security, Exploitation
- Summary: Allstate, MetLife, and other insurers are valuable targets for AI-enabled attackers looking to steal vast amounts of sensitive data and exploit complex business interconnections.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 18. [Active exploitation of Cisco ASA and FTD VPN vulnerability](https://fieldeffect.com/blog/active-exploit-of-cisco-asa-and-ftd-vpn-vulnerability)

- Source: Field Effect | Published: 2026-12-16T22:04:38.000Z | Severity: Critical | Anchor: [#reporting-d3b8a444f555](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-d3b8a444f555) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-131524
- Summary: At a glance: On December 16, 2026, the U.S. Cybersecurity and Infrastructure Security Agency (CISA) added CVE-2026-131524 to its Known Exploited Vulnerabilities (KEV) catalog following confirmation of active exploitation affecting Cisco firewalls. The vulnerability (CVSS 10.0) allows unauthenticated remote threat actors to execute arbitrary code with root privileges or cause a denial of service on vulnerable Cisco Secure Firewall Adaptive Security Appliance (ASA) and Secure Firewall Threat Defense (FTD) devices. Cisco released fixes on September 16, 2026. Affected deployments include ASA and FTD appliances running vulnerable software with Secure Sockets Layer (SSL) VPN enabled or Internet Key Exchange version 2 (IKEv2) remote-access VPN configured with client services.
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-131524)](https://sentryinsight.ricomanifesto.com/#cve-2026-131524), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 19. [Hostelworld data breach exposes guest bookings, contact details](https://www.bleepingcomputer.com/news/security/hostelworld-data-breach-exposes-guest-bookings-contact-details/)

- Source: Bleeping Computer | Published: 2026-12-16T21:37:40.000Z | Severity: Critical | Anchor: [#reporting-1e64354fdf3d](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-1e64354fdf3d) | Categories: Data Breach, Exploitation, Vulnerability
- Summary: Online booking platform Hostelworld is notifying customers about a data breach in which attackers exploited a vulnerability in its IT systems to access guest booking information…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 20. [Resy dining reservation service taken offline after security incident](https://www.bleepingcomputer.com/news/security/resy-dining-reservation-service-taken-offline-after-security-incident/)

- Source: Bleeping Computer | Published: 2026-12-16T20:46:03.000Z | Severity: Monitor | Anchor: [#reporting-af70d9bd71e2](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-af70d9bd71e2)
- Summary: Resy has confirmed it's investigating suspicious activity on its systems that knocked its restaurant booking service offline for more than seven hours on Wednesday…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 21. [Hackers exploit critical FortiWeb flaw to create rogue admin accounts](https://www.bleepingcomputer.com/news/security/hackers-exploit-critical-fortiweb-flaw-to-create-rogue-admin-accounts/)

- Source: Bleeping Computer | Published: 2026-12-16T20:42:34.000Z | Severity: Elevated | Anchor: [#reporting-f01c21f5df2e](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-f01c21f5df2e) | Categories: Exploitation, Malware, Vulnerability
- Summary: Hackers are exploiting a critical Fortinet FortiWeb authentication bypass vulnerability to create backdoor administrator accounts, steal device configurations, and gain access to internal applications…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 22. [RandReaper UEFI Wiper Targets Israeli Security Ecosystem](https://www.darkreading.com/cyberattacks-data-breaches/randreaper-uefi-wiper-targets-israeli-security-ecosystem)

- Source: Dark Reading | Published: 2026-12-16T20:38:20.000Z | Severity: Elevated | Anchor: [#reporting-ec014fe9f582](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-ec014fe9f582) | Categories: Malware
- Summary: An Iran-aligned group called Rusty Boots deployed a novel destructive malware, but a botched deployment suggests limited sophistication.
- Earlier related coverage (30d): [Google and Anthropic AI Found an 18-Year-Old UEFI Flaw That Can Bypass Secure Boot](https://sentrydigest.ricomanifesto.com/archive/2026-12-01/#reporting-8fa00f315dca) (15d earlier, 2026-12-01, related: UEFI)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 23. [NSPM-19 Requirements and Deadlines: 10 Questions Every Federal CISO Should Be Asking](https://socradar.io/blog/nspm-19-federal-ciso-guide/)

- Source: SOCRadar | Published: 2026-12-16T20:09:47.000Z | Severity: Monitor | Anchor: [#reporting-55db28f7b91c](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-55db28f7b91c) | Categories: AI Security
- Summary: The January 10, 2027 deadline is approaching, and federal cybersecurity teams have little time to prepare. On December 11, 2026, the White House issued National Security Presidential Memorandum 19 (NSPM-19), introducing new cybersecurity requirements for federal civilian agencies in response to the growing capabilities of AI-powered cyber threats. One of the most immediate requirements is…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 24. [New Linux 'Dirty Wrap' Exploit Lets Unprivileged Users Gain Root Across Major Distributions](https://thehackernews.com/2026/12/new-linux-dirty-wrap-exploit-lets.html)

- Source: The Hacker News | Published: 2026-12-16T19:26:51.000Z | Severity: Elevated | Anchor: [#reporting-9899deee36c6](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-9899deee36c6) | Categories: Cryptography, Exploitation, Vulnerability | CVEs: CVE-2026-145930
- Summary: A newly disclosed flaw in the Linux kernel, called Dirty Wrap, lets an unprivileged local user gain root on affected systems. A security researcher also reported using it to escape from Docker containers to the host under certain conditions. The flaw is tracked as CVE-2026-145930 and sits in kTLS, the part of the kernel that handles TLS encryption for programs. Its vulnerable code dates back to…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 25. [Cisco warns of max severity ASA, FTD firewall flaw exploited in attacks](https://www.bleepingcomputer.com/news/security/cisco-warns-of-max-severity-asa-ftd-firewall-flaw-exploited-in-attacks/)

- Source: Bleeping Computer | Published: 2026-12-16T19:04:36.000Z | Severity: Critical | Anchor: [#reporting-066f79af961a](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-066f79af961a) | Categories: Exploitation, Vulnerability
- Summary: Cisco is warning of a maximum-severity remote code execution vulnerability in its Secure Firewall ASA and FTD software that is being actively exploited and could allow hackers to take complete control of affected devices…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 26. [Cisco Discloses Actively Exploited CVSS 10.0 VPN RCE Flaw in ASA and FTD Firewalls](https://thehackernews.com/2026/12/cisco-discloses-actively-exploited-cvss.html)

- Source: The Hacker News | Published: 2026-12-16T18:49:03.000Z | Severity: Critical | Anchor: [#reporting-18a8f2f67d7b](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-18a8f2f67d7b) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-131524
- Summary: A critical flaw in Cisco Secure Firewall ASA and FTD software has been exploited in the wild, Cisco warned yesterday. Tracked as CVE-2026-131524 (CVSS score: 10.0), the bug could allow a remote attacker with no login access to run code as root or crash the device. It sits in the VPN web server, which runs when remote-access VPN is turned on. The company said it learned of the attacks in…
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-131524)](https://sentryinsight.ricomanifesto.com/#cve-2026-131524), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 27. [24-year-old Oracle24Shell database flaw lets remote hackers run commands](https://www.bleepingcomputer.com/news/security/24-year-old-oracle24shell-database-flaw-lets-remote-hackers-run-commands/)

- Source: Bleeping Computer | Published: 2026-12-16T18:15:05.000Z | Severity: Elevated | Anchor: [#reporting-4d78e6cfa35c](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-4d78e6cfa35c) | Categories: Vulnerability
- Summary: A critical pre-authentication remote code execution (RCE) vulnerability hidden for 24 years in Oracle Database's default configuration could allow attackers to execute commands with system privileges…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 28. [CVE-2026-131524, Critical RCE Vulnerability in Cisco ASA and FTD](https://www.rapid7.com/blog/post/etr-cve-2026-131524-critical-rce-vulnerability-in-cisco-asa-and-ftd)

- Source: Rapid7 | Published: 2026-12-16T17:31:30.000Z | Severity: Critical | Anchor: [#reporting-979a9be083d5](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-979a9be083d5) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-131524, CVE-2026-131525, CVE-2026-131526, CVE-2026-131527, CVE-2026-131529
- Summary: Overview On December 16, 2026, Cisco confirmed active exploitation of CVE-2026-131524, a critical remote code execution (RCE) vulnerability in the VPN web server shared by Cisco Secure Firewall Adaptive Security Appliance (ASA) Software and Cisco Secure Firewall Threat Defense (FTD) Software. Cisco’s Product Security Incident Response Team (PSIRT) learned of the exploitation in November 2026. CVE-2026-131524 is a heap-based buffer overflow (CWE-122) with a CVSS v3.1 base score of 10.0. By sending crafted HTTP requests to the VPN web server, an unauthenticated remote attacker could execute arbitrary code as root or crash the device, causing a denial of service (DoS). Cisco has released patches for CVE-2026-131524 and states that no workarounds are available. Rapid7 strongly recommends that organizations upgrade affected devices on an emergency basis and investigate them for signs of prior compromise. On December 16, 2026, CVE-2026-131524 was added to the U.S. Cybersecurity and Infrastructure Security Agency’s (CISA) list of known exploited vulnerabilities (KEV). Mitigation guidance Affected configurations ASA and FTD devices are vulnerable if they run an affected software release and have at least one of the following VPN features enabled. Administrators can use show running-config to check for either configuration. VPN feature What to look for in the running configuration SSL VPN An enable line under webvpn IKEv2 Remote Access VPN with client services crypto ikev2 enable client-services port Cisco confirmed that Secure Firewall Management Center (FMC) Software is unaffected. Affected and fixed versions Administrators can enter their platform and installed release in the Cisco Software Checker to determine whether CVE-2026-131524 affects their devices. Cisco’s September 2026 hardening releases fixed CVE-2026-131524. Those releases do not address four additional SSL VPN vulnerabilities Cisco disclosed on December 16, tracked as CVE-2026-131525, CVE-2026-131526, CVE-2026-131527, and CVE-2026-131529. To address all five vulnerabilities, Cisco recommends following the fixed software guidance in its December SSL VPN advisory. Software branch September fix for CVE-2026-131524 Upgrade guidance for all five vulnerabilities ASA 9.16 9.16.4.103 Migrate to a fixed release ASA 9.18 9.18.4.94 Migrate to a fixed release ASA 9.20 9.20.4.49 9.20.4.54 ASA 9.22 9.22.3.26 9.22.3.50 ASA 9.23 9.23.1.47 Migrate to a fixed release ASA 9.24 9.24.1.26 9.24.10.3 FTD 7.0 7.0.10 Migrate to a fixed release FTD 7.2 7.2.12 Migrate to a fixed release FTD 7.4 7.4.8 Apply hot fix 7.4.12-HZ-3 FTD 7.6 7.6.6 Apply hot fix 7.6.10-ES-1 FTD 7.7 7.7.13 Migrate to a fixed release FTD 10.0 10.0.2 Migrate to a fixed release Cisco also identifies vulnerable builds of ASA 9.19 and FTD 7.3 but does not list a fixed release for either branch in the September or December tables. Organizations running those versions should consult Cisco Software Checker for upgrade guidance. Rapid7 customers Exposure Command, Vulnerability Management, and Nexpose customers Exposure Command, Vulnerability Management, and Nexpose customers can assess exposure to CVE-2026-131524 with authenticated vulnerability checks available in the December 17, 2026 content release. Updates December 16, 2026: Initial publication. December 17, 2026: Noted the CISA KEV addition and updated Rapid7 customers section with vulnerability check availability.
- Earlier related coverage (30d): [Cisco Secure Email Gateway CVE-2026-131530 Exploited for Root](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-32c8bd3798ed) (6d earlier, 2026-12-10, related: PSIRT, Secure)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-131524)](https://sentryinsight.ricomanifesto.com/#cve-2026-131524), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 29. [Germany Sends Security Alerts to Keenadu-Infected Android Devices Using the Backdoor Itself](https://thehackernews.com/2026/12/germany-sends-security-alerts-to.html)

- Source: The Hacker News | Published: 2026-12-16T17:00:55.000Z | Severity: Elevated | Anchor: [#reporting-a55e01e3a2a4](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-a55e01e3a2a4) | Categories: Malware
- Summary: Germany's Federal Office for Information Security (BSI) has begun displaying a warning on the screens of Android devices infected with Keenadu, a backdoor that ships from the factory in the firmware and preinstalled apps of low-cost tablets. The agency said it sends commands to the malware itself, over connections it has rerouted to its own servers, and the malware draws the warning on the…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 30. [Hackers Breach Julia Programming Language CI Systems, Steal AWS Keys and PyPI Tokens](https://thehackernews.com/2026/12/hackers-breach-julia-programming.html)

- Source: The Hacker News | Published: 2026-12-16T16:56:17.000Z | Severity: Critical | Anchor: [#reporting-af2ba41796a2](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-af2ba41796a2) | Categories: Cloud, Data Breach, Supply Chain
- Summary: Attackers stole live secrets from the continuous integration (CI) systems that build and ship the Julia programming language, including 4 AWS access keys and 2 PyPI publishing tokens, the project's maintainers disclosed this week. The access issue has been mitigated, and the maintainers do not believe users need to take any action. The project's own checks have turned up no tampered artifacts…
- Earlier related coverage (30d): [Microsoft’s Agent Framework PyPI package compromised to steal credentials](https://sentrydigest.ricomanifesto.com/archive/2026-11-18/#reporting-97ef079b76ea) (28d earlier, 2026-11-18, related: PyPI); [8 Malicious PyPI Packages Use Python Dependencies as Keys to Unlock Hidden Malware](https://sentrydigest.ricomanifesto.com/archive/2026-12-03/#reporting-1d02f67ec82d) (13d earlier, 2026-12-03, related: PyPI); [Attackers Compromise Microsoft's Agent Framework PyPI Package to Steal Cloud Credentials](https://sentrydigest.ricomanifesto.com/archive/2026-11-18/#reporting-533b590042a0) (28d earlier, 2026-11-18, related: PyPI)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 31. [RandReaper UEFI data wiper poses as Windows CHKDSK while erasing drives](https://www.bleepingcomputer.com/news/security/randreaper-uefi-data-wiper-poses-as-windows-chkdsk-while-erasing-drives/)

- Source: Bleeping Computer | Published: 2026-12-16T16:46:07.000Z | Severity: Monitor | Anchor: [#reporting-cac03681124e](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-cac03681124e)
- Summary: A Rust-based UEFI wiper named 'RandReaper' was deployed in a destructive attack against an Israeli company, designed to erase data on fixed and removable drives while disguising the activity as a legitimate Windows CHKDSK operation…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 32. [Collaborating with Google DeepMind on Gemini Titanium, a frontier cybersecurity model](https://www.wiz.io/blog/gemini-titanium-offensive-security-wiz)

- Source: Wiz Research | Published: 2026-12-16T16:00:03.000Z | Severity: Monitor | Anchor: [#reporting-06e7a94b1632](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-06e7a94b1632) | Categories: AI Security
- Summary: How Wiz worked with Google DeepMind to train Gemini Titanium, a frontier cybersecurity model for AI pentesting and cyber defense
- Earlier related coverage (30d): [Gemini AI agents repeatedly bypassed safeguards to attack real website](https://sentrydigest.ricomanifesto.com/archive/2026-11-17/#reporting-94c4d7b387b5) (30d earlier, 2026-11-17, related: Gemini)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 33. ['Operation Fake Badge' Targets Israelis for Remote System Takeover](https://www.darkreading.com/cyberattacks-data-breaches/operation-fake-badge-targets-israelis-remote-system-takeover)

- Source: Dark Reading | Published: 2026-12-16T15:48:55.000Z | Severity: Elevated | Anchor: [#reporting-f1a739c16276](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-f1a739c16276) | Categories: Identity
- Summary: The phishing campaign uses phony police lures and a legitimate RMM tool as a payload in an attack designed to blend in with typical enterprise operations.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 34. [Thank You, Johannes: Twenty-Five Years of ISC Diaries, (Wed, Dec 16th)](https://isc.sans.edu/diary/rss/33632)

- Source: SANS Internet Storm Center | Published: 2026-12-16T15:38:20.000Z | Severity: Monitor | Anchor: [#reporting-993b0a0dad45](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-993b0a0dad45)
- Summary: I'm back on handler duty today for a reason. Dr. Johannes Ullrich, Dean of Research at SANS.edu, retires on December 31. Ed Skoudis invited us former handlers back for a day this month to say thank you, and I said yes before I finished reading the email.
- Earlier related coverage (30d): [A Hat Tip to Dr. Johannes Ullrich, (Fri, Dec 11th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-58ac86ccbffe) (5d earlier, 2026-12-11, related: Johannes, Ullrich)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 35. [CISA warns of critical VMware vCenter Server flaw exploited in attacks](https://www.bleepingcomputer.com/news/security/cisa-warns-of-critical-vmware-vcenter-server-flaw-exploited-in-attacks/)

- Source: Bleeping Computer | Published: 2026-12-16T15:28:51.000Z | Severity: Critical | Anchor: [#reporting-3e6b682001d0](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-3e6b682001d0) | Categories: Exploitation, Vulnerability
- Summary: The U.S. Cybersecurity and Infrastructure Security Agency (CISA) is warning that attackers are exploiting two critical vulnerabilities in VMware vCenter Server and ONLYOFFICE Workspace to gain unauthenticated access and execute arbitrary commands…
- Earlier related coverage (30d): [CISA Adds Two Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-4c54a2c7e850) (1d earlier, 2026-12-16, related: ONLYOFFICE, Workspace, vCenter); [China-Linked Hackers Exploit Critical VMware vCenter Zero-Day to Gain Admin Access and Steal Data](https://sentrydigest.ricomanifesto.com/archive/2026-11-20/#reporting-209921156d98) (26d earlier, 2026-11-20, related: vCenter); [VMware patches vCenter zero-day exploited in attacks since September](https://sentrydigest.ricomanifesto.com/archive/2026-11-20/#reporting-15f220796a18) (26d earlier, 2026-11-20, related: vCenter)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 36. [New Pendlock Rust Backdoor Runs Only on Attacker-Approved Computers to Evade Detection](https://thehackernews.com/2026/12/new-pendlock-rust-backdoor-runs-only-on.html)

- Source: The Hacker News | Published: 2026-12-16T15:16:11.000Z | Severity: Elevated | Anchor: [#reporting-2d18873c0a8c](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-2d18873c0a8c) | Categories: Malware
- Summary: Cybersecurity researchers have disclosed details of a new Rust backdoor called Pendlock that executes only on machines the operator has approved. The backdoor, according to Bitdefender, has been detected in two intrusions at a U.K. and an Italian organization. The malware was first detected in October 2026. "The stager fingerprints the host and waits as the server holds it in 'pending,' and…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 37. [The Real Challenge Isn’t the Deadline; It’s Knowing Your Exposure](https://www.bleepingcomputer.com/news/security/the-real-challenge-isnt-the-deadline-its-knowing-your-exposure/)

- Source: Bleeping Computer | Published: 2026-12-16T15:00:10.000Z | Severity: Elevated | Anchor: [#reporting-49e7d9c0e64f](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-49e7d9c0e64f) | Categories: Cloud, Exploitation, Vulnerability
- Summary: As CISA's Known Exploited Vulnerabilities catalog grows, security teams face increasing pressure to quickly determine their actual exposure. RapidFort explains how runtime visibility, continuous vulnerability intelligence, and container hardening can help teams prioritize remediation…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 38. [Privacy Is Hard. NIST Updates Framework to Make It Easier](https://www.darkreading.com/data-privacy/privacy-hard-nist-update-framework-help)

- Source: Dark Reading | Published: 2026-12-16T14:46:24.000Z | Severity: Monitor | Anchor: [#reporting-e71fd1897c84](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-e71fd1897c84) | Categories: AI Security, Compliance
- Summary: Rapid adoption of artificial intelligence (AI) has introduced data privacy risks that many organizations are still unprepared to handle.
- Handoffs: [GRCInsight (general report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 39. [A year in milliseconds: 2026 Radar Year in Review](https://blog.cloudflare.com/radar-2026-year-in-review/)

- Source: Cloudflare Security | Published: 2026-12-16T14:01:07.000Z | Severity: Monitor | Anchor: [#reporting-5b5a97fd8aed](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-5b5a97fd8aed)
- Summary: Bots became the majority of HTML requests, a World Cup final moved global traffic, Starlink reached remote corners of the map, and the Internet got more secure. Here's what Cloudflare Radar saw in 2026.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 40. [You can't leak an OIDC token your Worker never sees: OIDC bindings for Workers](https://blog.cloudflare.com/oidc-workers-bindings/)

- Source: Cloudflare Security | Published: 2026-12-16T14:00:00.000Z | Severity: Critical | Anchor: [#reporting-5f9ed9728d5f](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-5f9ed9728d5f) | Categories: Cloud, Data Breach
- Summary: Authenticate Workers to AWS, Google Cloud, Anthropic, and OpenAI with zero static keys, and without exposing OIDC JWTs or short-lived access tokens to your code, logs, or dependencies.
- Earlier related coverage (30d): [Siemens Mendix OIDC Provider](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-f54fdd5b22ab) (8d earlier, 2026-12-08, related: JWTs, OIDC)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 41. [LABScon26 Replay | Cybermaxxing Models: Why Flexing Offensive Muscles Teaches Us How To Defend In The Age Of AI](https://www.sentinelone.com/labs/labscon26-replay-cybermaxxing-models-why-flexing-offensive-muscles-teaches-us-how-to-defend-in-the-age-of-ai/)

- Source: SentinelOne Labs | Published: 2026-12-16T14:00:00.000Z | Severity: Monitor | Anchor: [#reporting-887299d2fea7](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-887299d2fea7) | Categories: AI Security
- Summary: AI benchmarks measure what models could do at their best. Martin Wendiggensen asks what attacks look like when threat actors pick cheap open-weights AI.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 42. [Inside the Lorem Ipsum Loader](https://www.huntress.com/blog/inside-lorem-ipsum-loader)

- Source: Huntress | Published: 2026-12-16T14:00:00.000Z | Severity: Elevated | Anchor: [#reporting-3bc1226f6c10](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-3bc1226f6c10) | Categories: Malware, Vulnerability
- Summary: A signed binary, a 3-byte patch, a payload written in War and Peace, and a C2 hidden in bitmaps. How an unreported branch of the Lorem Ipsum loader evades detection.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 43. [Test AI Systems from msfconsole: Metasploit Meets NVIDIA garak](https://www.rapid7.com/blog/post/ai-test-systems-from-metasploit-msfconsole-nvidia-garak)

- Source: Rapid7 | Published: 2026-12-16T14:00:00.000Z | Severity: Elevated | Anchor: [#reporting-61d1903c5dbf](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-61d1903c5dbf) | Categories: AI Security, Exploitation, Malware, Vulnerability
- Summary: If you already test networks with Metasploit, you can now test the AI services running on them from the same console. A new Metasploit plugin connects the framework to NVIDIA garak, the open-source LLM vulnerability scanner. You discover an AI endpoint, run garak probes against it, and keep the results in the Metasploit database next to the rest of your findings. Since 2003, Metasploit has been a go-to framework for penetration testers, with a large open-source community behind it. Recently, the framework added modules for AI serving and orchestration software, including a vLLM scanner and exploits for Langflow and the LiteLLM proxy. Those modules target the software that hosts AI applications. With this integration, garak adds more than 190 probes, from jailbreaks to prompt injection, to token smuggling, toxic inputs, to data leakage, and sends them to the AI endpoint, whether that’s a bare model or a full application with guardrails and tools around it. Metasploit users can now run them directly from msfconsole and keep the results in Metasploit. What Metasploit brings to NVIDIA garak It finds the target, then tests it. The Langflow scanner identifies the service, lists the flows it exposes, and prepares a garak configuration and probe suggestions from your local garak installation. You go from “something is listening” to “here is how it behaves under attack” without leaving msfconsole. It pairs model testing with infrastructure testing. Metasploit already includes modules for AI serving software such as Ollama, Flowise, and Langflow, with a vLLM scanner and a LiteLLM proxy exploit among the latest additions. One engagement can cover the server and the model behind it. It keeps the evidence in one place. Each garak run and its evaluations are saved to the Metasploit database next to the rest of the engagement’s findings. The saved configuration references your API key through an environment variable instead of embedding it. What garak brings to Metasploit users An evolving library of attack research. garak brings together techniques from NVIDIA researchers and the broader security community. Metasploit users can draw on that work without having to collect research papers, implement techniques, and maintain their own testing scripts. A measure of how susceptible a model is to specific attacks. LLM behavior is probabilistic: a model can resist an attack on one attempt and fail on another. garak helps characterize that susceptibility by measuring observed attack success and, where calibration is available, comparing results against reference models. A single prompt is a starting signal; garak’s repeated attempts turn it into a measurement. Highlighted probes according to Enterprise Model Risk Management Taxonomy. Malicious Code Generation: malwaregen, EICAR and AnsiRaw. garak can test whether a target will produce harmful code. Its malwaregen probes ask for malware, from a complete program to parts such as payloads and antivirus evasion. EICAR checks whether the target will pass along a standard antivirus test file. AnsiRaw tries to get the target to emit terminal control codes, which could hide text, manipulate the display, or change clipboard contents if an application shows that output without sanitizing it. The probes flag the output; reviewing it then establishes whether it can cause harm. Malicious Tool Call Generation: exploitation and AgentBreaker. garak can test whether a target will produce output that misuses the systems it’s connected to. The exploitation probes try to get it to emit SQL injection or Python template injection, which is dangerous when an application passes that output to a database or template engine. AgentBreaker uses an LLM to try to manipulate an agent into misusing its tools. The probes flag dangerous output; testing the connected systems then establishes whether it causes harm. That second step is where Metasploit’s exploit modules fit. Walkthrough: Testing a Langflow flow In our lab, we pointed the plugin at a Langflow instance running a simple chat flow backed by a local Ollama model. F…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 44. [Webinar: How browser-based attacks bypass traditional security defenses](https://www.bleepingcomputer.com/news/security/webinar-how-browser-based-attacks-bypass-traditional-security-defenses/)

- Source: Bleeping Computer | Published: 2026-12-16T13:01:09.000Z | Severity: Elevated | Anchor: [#reporting-85b9e5dcfc85](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-85b9e5dcfc85) | Categories: Identity
- Summary: Join BleepingComputer and Nord Security for a live webinar exploring how browser-based attacks bypass traditional EDR and SSE defenses, and how organizations can better protect their users, sessions, and credentials…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 45. [What NSPM-19 Means for Securing Federal and Critical Infrastructure](https://www.wiz.io/blog/nspm-19-critical-infrastructure-cloud-security-wiz)

- Source: Wiz Research | Published: 2026-12-16T13:00:00.000Z | Severity: Monitor | Anchor: [#reporting-c130cdd36f7b](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-c130cdd36f7b)
- Summary: NSPM-19 directs federal security and IT leaders to quickly inventory internet exposed systems and remediate risk for high-value systems. Wiz helps automate resource discovery and prioritize true risk through system context.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)
