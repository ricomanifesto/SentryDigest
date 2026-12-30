# SentryDigest

Clean Markdown twin of the current SentryDigest cybersecurity briefing.

- Author: [Michael Rico](https://ricomanifesto.com/)
- Source Repository: https://github.com/ricomanifesto/SentryDigest
- Canonical URL: https://sentrydigest.ricomanifesto.com/
- Issue Date: 2026-12-30
- Issue URL: https://sentrydigest.ricomanifesto.com/archive/2026-12-30/
- Last Updated: 2026-12-30T21:07:40.693Z
- Items: 45
- Machine Snapshot: https://sentrydigest.ricomanifesto.com/digest-bundle.json
- Prior Coverage (30d): https://sentrydigest.ricomanifesto.com/connections-30d.json
- Exploitation Signals (14d): https://sentrydigest.ricomanifesto.com/cve-signals.json
- CVE Discovery Leads: https://sentrydigest.ricomanifesto.com/cve-discovery-leads.json
- RSS Feed: https://sentrydigest.ricomanifesto.com/feed.xml
- LLM Context Index: https://sentrydigest.ricomanifesto.com/llms.txt

## Situation & Signal Velocity

- Exploitation signal tiers (14d): going_wild: 3 (CVE-2026-90436, CVE-2026-19490, CVE-2026-152654); confirmed_exploited: 10 (CVE-2020-15175, CVE-2026-81735, CVE-2026-160619, CVE-2026-149566, CVE-2026-107101, CVE-2026-107105, CVE-2026-94182, CVE-2026-13403, CVE-2026-160618, CVE-2026-160616); weaponization_watch: 0
- Developing threads (30d): 21 items linked across 50 prior-coverage connections
- Stale feeds (>=30d quiet): 2 (Google Security Blog: quiet for 250d; watchTowr Labs: quiet for 54d) | Quiet feeds (<30d): 14

## Active Exploitation Signals

Signals fuse deterministic public catalogs (CISA KEV, ENISA EUVD, FIRST EPSS) with multi-source reporting velocity across the 14-day digest window. Tiers prioritize defender review and do not assert unverified compromise.

- **CVE-2026-90436** (Going Wild (Mass Exploitation)): 1 publisher (7d) | CISA KEV | ENISA EUVD Exploited | EPSS 99.69% (percentile 100.0) | CVSS 9.8 Pre-Auth | Supporting items: [Field Effect: Apache Axis flaw exploited in Citrix Endpoint Management](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-ad52328d8122)
- **CVE-2026-19490** (Going Wild (Mass Exploitation)): 2 publishers (7d) | MDR: SOCRadar | CISA KEV | ENISA EUVD Exploited | EPSS 74.24% (percentile 99.5) | CVSS 9.3 Pre-Auth | Active exploitation reported | Supporting items: [The Hacker News: Hacker Exploits Critical Citrix NetScaler Flaw to Obtain 94 Unauthorized Sessions in 8 Seconds](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-730228ec4da3); [SOCRadar: CVE-2026-19490 Mass Exploitation Hits 94 NetScaler Endpoints](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-8eb9afe2ab7f)
  - Discovery leads (unverified): [attack.mitre.org: T1059.004](https://attack.mitre.org/techniques/T1059/004/) (primary_research_lead); [attack.mitre.org: T1090](https://attack.mitre.org/techniques/T1090/) (primary_research_lead); [attack.mitre.org: T1190](https://attack.mitre.org/techniques/T1190/) (primary_research_lead); [attack.mitre.org: T1499.004](https://attack.mitre.org/techniques/T1499/004/) (primary_research_lead); [attack.mitre.org: T1583.003](https://attack.mitre.org/techniques/T1583/003/) (primary_research_lead); [attack.mitre.org: T1588.005](https://attack.mitre.org/techniques/T1588/005/) (primary_research_lead); [attack.mitre.org: T1595.002](https://attack.mitre.org/techniques/T1595/002/) (primary_research_lead); [bishopfox.com: research](https://bishopfox.com/blog/mind-the-config-detecting-and-weaponizing-netscaler-cve-2026-19490) (primary_research_lead)
- **CVE-2026-152654** (Going Wild (Mass Exploitation)): 2 publishers (7d) | MDR: CISA Cybersecurity Advisories, SOCRadar | CISA KEV | ENISA EUVD Exploited | EPSS 2.70% (percentile 86.9) | CVSS 9.8 Pre-Auth | Active exploitation reported | Supporting items: [SOCRadar: CVE-2026-152654: SonicWall SMA 1000 Flaw Exploited for Auth Bypass](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-e68fc42ec220); [CISA Cybersecurity Advisories: CISA Adds Three Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-253932536ab0); [Field Effect: SonicWall SMA 1000 flaw: Suspected exploitation](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-00ca36226648); [The Hacker News: SonicWall Warns of Suspected Exploitation Attempts Targeting Critical SMA 1000 Vulnerability](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-725df4eb37f7)
  - Discovery leads (unverified): [psirt.global.sonicwall.com: security advisory](https://psirt.global.sonicwall.com/vuln-detail/SNWLID-2026-0024) (vendor_advisory_or_waf); [cve.socradar.io: CVE-2026-83549](https://cve.socradar.io/cve/CVE-2026-83549) (primary_research_lead); [sonicwall.com: product notice](https://www.sonicwall.com/support/notices/product-notice-sma-1000-series-12-4-3-firmware-affected-by-vulnerability/kA1VN000002vTyb0AE) (primary_research_lead)
- **CVE-2020-15175** (Confirmed Active Exploitation): 2 publishers (7d) | 2 in 24h | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 69.75% (percentile 99.4) | CVSS 7.4 Pre-Auth | Active exploitation reported | Supporting items: [The Hacker News: CISA Flags 4 Actively Exploited Flaws in GLPI, CAREL and Nu.Validator Behind W3C Breach](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-08226f8f9e10); [CISA Cybersecurity Advisories: CISA Adds Four Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-9a277e787e17)
- **CVE-2026-81735** (Confirmed Active Exploitation): 2 publishers (7d) | 2 in 24h | EPSS 0.56% (percentile 47.8) | CVSS 10.0 Pre-Auth | Active exploitation reported | Supporting items: [Bleeping Computer: Hackers exploit critical RCE flaw in ByteDance AI agent](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-eaf74871c5d0); [The Hacker News: Hackers Exploit CVSS 10.0 ByteDance UI-TARS Flaw Still Unpatched in 3 npm Packages](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-342f77946780)
- **CVE-2026-160619** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 1.48% (percentile 75.5) | CVSS 9.2 Pre-Auth | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds Eight Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-7a6fc9134672)
- **CVE-2026-149566** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 1.26% (percentile 71.4) | CVSS 7.2 | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds Eight Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-7a6fc9134672)
- **CVE-2026-107101** (Confirmed Active Exploitation): 2 publishers (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 0.81% (percentile 58.7) | CVSS 9.2 Pre-Auth | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds Eight Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-7a6fc9134672); [The Hacker News: Attackers Exploit 3 Critical Trellix HX Flaws, Including a CVSS 10.0 Command Execution Flaw](https://sentrydigest.ricomanifesto.com/archive/2026-12-24/#reporting-ce0a01345b9e)
- **CVE-2026-107105** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 0.80% (percentile 58.4) | CVSS 9.2 Pre-Auth | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds Eight Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-7a6fc9134672)
- **CVE-2026-94182** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 0.76% (percentile 57.1) | CVSS 9.3 Pre-Auth | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds Eight Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-7a6fc9134672)
- **CVE-2026-13403** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 0.68% (percentile 54.0) | CVSS 10.0 Pre-Auth | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds Eight Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-7a6fc9134672)
- **CVE-2026-160618** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 0.61% (percentile 50.8) | CVSS 5.9 | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds Eight Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-7a6fc9134672)
- **CVE-2026-160616** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 0.54% (percentile 46.7) | CVSS 7.1 | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds Eight Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-7a6fc9134672)

## Source Health Summary

- Configured sources: 26
- Enabled sources: 26
- Contributing sources: 10

- Krebs on Security: active (1 items)
- The Hacker News: active (13 items)
- Bleeping Computer: active (13 items)
- Dark Reading: active (4 items)
- CISA Cybersecurity Advisories: active (1 items)
- Google Project Zero: quiet (quiet for 12d, last contributed 2026-12-18T08:00:00.000Z)
- Microsoft Security: quiet (quiet for 6d, last contributed 2026-12-23T22:22:29.000Z)
- Cloudflare Security: quiet (quiet for 8d, last contributed 2026-12-22T20:50:57.000Z)
- Trail of Bits: quiet (quiet for 7d, last contributed 2026-12-23T12:00:00.000Z)
- SANS Internet Storm Center: active (2 items)
- SentinelOne Labs: quiet (quiet for 14d, last contributed 2026-12-16T14:00:00.000Z)
- Huntress: active (1 items)
- watchTowr Labs: stale (quiet for 54d, last contributed 2026-11-05T21:19:58.000Z)
- VulnCheck: quiet (quiet for 2d, last contributed 2026-12-28T00:00:00.000Z)
- SOCRadar: active (7 items)
- Rapid7: quiet (quiet for 8d, last contributed 2026-12-22T17:17:56.000Z)
- GreyNoise: quiet (quiet for 9d, last contributed 2026-12-21T00:00:00.000Z)
- Unit 42: quiet (quiet for 2d, last contributed 2026-12-28T15:00:14.000Z)
- Wiz Research: quiet (quiet for 7d, last contributed 2026-12-23T16:46:14.000Z)
- Field Effect: active (2 items)
- Google Security Blog: stale (quiet for 250d, last contributed 2026-04-23T21:38:00.001Z)
- Google Safety & Security: active (1 items)
- Google DeepMind: quiet (quiet for 3d, last contributed 2026-12-27T14:50:31.000Z)
- Embrace The Red: quiet (quiet for 1d, last contributed 2026-12-29T06:17:26.000Z)
- OpenAI News: quiet (quiet for 7d, last contributed 2026-12-23T00:00:00.000Z)
- Railway Blog: quiet (quiet for 13d, last contributed 2026-12-17T20:29:00.000Z)

## Cross-Report Context

- SentryInsight: mode `current`, report date `2026-12-30`, generated `2026-12-30T18:24:08Z`, checked `2026-12-30T21:07:31.615Z` ([https://sentryinsight.ricomanifesto.com/](https://sentryinsight.ricomanifesto.com/))
- GRCInsight: mode `current`, report date `2026-12-30`, generated `2026-12-30T18:16:50.052492Z`, checked `2026-12-30T21:07:32.573Z` ([https://grcinsight.ricomanifesto.com/](https://grcinsight.ricomanifesto.com/))
- SentrySearch: search and verification workspace ([https://sentrysearch.ricomanifesto.com/](https://sentrysearch.ricomanifesto.com/))
- Security & GRC Notes: email briefings combining active exploitation, governance shifts, and security radar ([https://newsletter.ricomanifesto.com/](https://newsletter.ricomanifesto.com/))

## Briefing Items

### 1. [Ubiquiti patches three critical UniFi OS flaws](https://fieldeffect.com/blog/ubiquiti-patches-three-critical-unifi-os-flaws)

- Source: Field Effect | Published: 2026-12-30T18:49:23.000Z | Severity: Elevated | Anchor: [#reporting-29fd91044b64](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-29fd91044b64) | Categories: Exploitation, Identity, Vulnerability
- Summary: At a glance: On December 30, 2026, Ubiquiti disclosed ten vulnerabilities in UniFi Operating System (OS), including three critical flaws that could allow a threat actor to bypass authentication and access the host device, or use a low-privileged account to obtain information for changing accounts in an external directory. Successful exploitation could expose the network edge and connected identity systems, and updating is the only mitigation listed in the advisory. UniFi OS 6.1.12 and earlier is affected on most devices and fixed in 6.1.13, with separate fixed versions for Express, Express 7, and UniFi OS Server. Exploitation had yet to be reported as of December 30, 2026.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 2. [Princess Cruises phishing emails use real customer booking data](https://www.bleepingcomputer.com/news/security/princess-cruises-phishing-emails-use-real-customer-booking-data/)

- Source: Bleeping Computer | Published: 2026-12-30T16:31:42.000Z | Severity: Elevated | Anchor: [#reporting-629a24309f39](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-629a24309f39) | Categories: Identity
- Summary: Princess Cruises customers are being targeted in a phishing campaign that uses legitimate reservation information and company emails to trick recipients into sharing their credit card information…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 3. [People Remember how you Make them Feel, (Wed, Dec 30th)](https://isc.sans.edu/diary/rss/33662)

- Source: SANS Internet Storm Center | Published: 2026-12-30T15:45:03.000Z | Severity: Monitor | Anchor: [#reporting-abab90d6b6bc](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-abab90d6b6bc) | Categories: AI Security
- Summary: All Human, No AI (yes spellcheck)... It has been a sincere privilege Dr J! At first, when I sat down to write this, it was going to be a harsh rant on physical security and human behavior, staring at the copious volumes of books I overpaid for, on my shelves and seeing how long I can make this run on sentence go, to break grammar and cause any AI to have a fit and scream to correct it.... Done...
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 4. [Fake IT support hackers moved 44 GB of data to the cloud in 80 minutes](https://www.bleepingcomputer.com/news/security/fake-it-support-hackers-moved-44-gb-of-data-to-the-cloud-in-80-minutes/)

- Source: Bleeping Computer | Published: 2026-12-30T15:26:18.000Z | Severity: Elevated | Anchor: [#reporting-57c79ee1ef3b](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-57c79ee1ef3b) | Categories: Cloud, Malware
- Summary: An attacker using variants of the SynkLoader malware in fake IT support campaigns exfiltrated more than 43GB of data from a single organization in about 80 minutes…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 5. [Hacker Exploits Critical Citrix NetScaler Flaw to Obtain 94 Unauthorized Sessions in 8 Seconds](https://thehackernews.com/2026/12/hacker-exploits-critical-citrix.html)

- Source: The Hacker News | Published: 2026-12-30T15:18:58.000Z | Severity: Elevated | Anchor: [#reporting-730228ec4da3](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-730228ec4da3) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-19490
- Summary: A mass exploitation campaign has targeted thousands of Citrix NetScaler endpoints using a now-patched authentication bypass vulnerability, according to new findings from SOCRadar. The activity, which took place on December 24, 2026, scanned 9,337 Citrix NetScaler endpoints located in 69 countries for CVE-2026-19490 (CVSS score: 9.3), an authentication bypass vulnerability that was patched by…
- Earlier related coverage (30d): [Suspected AI Agent Exploits Critical Citrix NetScaler Flaw, Steals Configs in Six-Hour Attack](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-0523098e8283) (15d earlier, 2026-12-15, related: Citrix, NetScaler); [Suspected AI-driven exploitation of critical Citrix NetScaler vulnerability](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-45baf99cc495) (15d earlier, 2026-12-16, related: Citrix, NetScaler); [Citrix Patches Six Critical NetScaler Flaws That Could Allow RCE and Authentication Bypass](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-92816ec7acd8) (19d earlier, 2026-12-11, related: Citrix, NetScaler)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-19490)](https://sentryinsight.ricomanifesto.com/reports/2026-12-30T182408Z.html#cve-2026-19490), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 6. [Ubiquiti Patches Critical Authentication Bypass Flaw in UniFi Routers, Gateways, and Firewalls](https://thehackernews.com/2026/12/ubiquiti-patches-critical.html)

- Source: The Hacker News | Published: 2026-12-30T15:07:26.000Z | Severity: Elevated | Anchor: [#reporting-ba716f0bd7e7](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-ba716f0bd7e7) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-162355
- Summary: UniFi has released security updates to address 10 security flaws in UniFi OS, including critical bugs that could be exploited to expose sensitive information and bypass authentication. The list of critical- and high-severity flaws is below - CVE-2026-162355 (CVSS score: 9.6) - An external control of file name or path vulnerability that could be exploited by an attacker with access to the…
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-162355)](https://sentryinsight.ricomanifesto.com/reports/2026-12-30T182408Z.html#cve-2026-162355), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 7. [Africa, Latin America Face Cyber-Risks as Digital Transformation Accelerates](https://www.darkreading.com/cyber-risk/africa-latin-america-cyber-risks-digital-transformation)

- Source: Dark Reading | Published: 2026-12-30T14:00:00.000Z | Severity: Monitor | Anchor: [#reporting-694fa6073bd0](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-694fa6073bd0)
- Summary: The two areas have vied for the questionable honor of riskiest region in 2026, with more than 3,400 attacks targeting organizations, on average, each week.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 8. [Apache Software Foundation discloses breach, resets credentials](https://www.bleepingcomputer.com/news/security/apache-software-foundation-discloses-breach-resets-credentials/)

- Source: Bleeping Computer | Published: 2026-12-30T13:58:29.000Z | Severity: Critical | Anchor: [#reporting-051b920a557d](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-051b920a557d) | Categories: Data Breach, Identity
- Summary: The Apache Software Foundation (ASF) disclosed a security breach after attackers gained access to internal systems and backups in an early December incident…
- Earlier related coverage (30d): [Apache Traffic Server Patches 39 Vulnerabilities, Including Two CVSS 3.1 Flaws Scoring 10.0](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-45fe1c412d64) (12d earlier, 2026-12-18, related: Apache, Foundation); [Apache Patches Critical HTTP/2 Flaw That Could Allow RCE on Servers Using Reverse DNS Lookups](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-162952dfcef9) (20d earlier, 2026-12-10, related: Apache, Foundation); [Apache Warns of Critical 9.8-Rated Submarine Vulnerability With No Patch Planned](https://sentrydigest.ricomanifesto.com/archive/2026-12-07/#reporting-a41179952f24) (23d earlier, 2026-12-07, related: Apache)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 9. [Webinar: Why protecting passwords is no longer enough](https://www.bleepingcomputer.com/news/security/webinar-why-protecting-passwords-is-no-longer-enough/)

- Source: Bleeping Computer | Published: 2026-12-30T13:10:18.000Z | Severity: Elevated | Anchor: [#reporting-786c14349dc7](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-786c14349dc7) | Categories: Identity
- Summary: Attackers don't always need to steal passwords to compromise corporate accounts. Join BleepingComputer and Nord Security for a live webinar exploring browser-based attacks and the security blind spots they expose…
- Earlier related coverage (30d): [Webinar: How browser-based attacks bypass traditional security defenses](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-85b9e5dcfc85) (14d earlier, 2026-12-16, related: Nord, Webinar)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 10. [SDR Career Path: How Huntress SDRs Get Promoted](https://www.huntress.com/blog/sdr-career-growth-launchpad)

- Source: Huntress | Published: 2026-12-30T13:00:00.000Z | Severity: Monitor | Anchor: [#reporting-e50d4dea1ef3](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-e50d4dea1ef3)
- Summary: 14 Huntress SDRs moved into new roles in 2026, from sales to ops to engineering. See how six alumni got there and what the team does to make it happen.
- Earlier related coverage (30d): [Hostile Harbor Phishing Kit: Scripted Account Takeover | Huntress](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-e5dc5938f3f6) (16d earlier, 2026-12-14, related: Huntress)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 11. [26-year-old Linux glibc flaw gives hackers root on most distros](https://www.bleepingcomputer.com/news/linux/26-year-old-linux-glibc-flaw-gives-hackers-root-on-most-distros/)

- Source: Bleeping Computer | Published: 2026-12-30T12:51:52.000Z | Severity: Elevated | Anchor: [#reporting-3adb4cae8fc3](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-3adb4cae8fc3) | Categories: Vulnerability
- Summary: A 26-year-old local privilege escalation flaw in the GNU C Library (glibc) allows unprivileged local attackers to gain root on default installations of major Linux distributions…
- Earlier related coverage (30d): [26-Year-Old glibc Flaw Could Let Local Attackers Escalate Privileges on Ubuntu and Debian](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-180c455b0154) (21d earlier, 2026-12-09, related: 26-Year-Old, GNU)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 12. [CISA Adds Eight Known Exploited Vulnerabilities to Catalog](https://www.cisa.gov/news-events/alerts/2026/12/30/cisa-adds-eight-known-exploited-vulnerabilities-catalog)

- Source: CISA Cybersecurity Advisories | Published: 2026-12-30T12:00:00.000Z | Severity: Critical | Anchor: [#reporting-7a6fc9134672](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-7a6fc9134672) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-13403, CVE-2026-94182, CVE-2026-107101, CVE-2026-107105, CVE-2026-149566, CVE-2026-160616, CVE-2026-160618, CVE-2026-160619
- Summary: CISA has added eight new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog, based on evidence of active exploitation. CVE-2026-13403 Trellix HX Console Server-Side Request Forgery Vulnerability CVE-2026-94182 PaperCut NG/MF Weak Authentication Vulnerability CVE-2026-107101 Trellix HX Console Authentication Bypass by Spoofing Vulnerability CVE-2026-107105 Trellix HX Console Authentication Bypass Using an Alternate Path or Channel Vulnerability CVE-2026-149566 Broadcom VMware vCenter OS Command Injection Vulnerability CVE-2026-160616 PaperCut NG/MF Insufficient Granularity of Access Control Vulnerability CVE-2026-160618 PaperCut MF External Control of File Name or Path Vulnerability CVE-2026-160619 PaperCut MF Deserialization of Untrusted Data Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) listed in CISA’s KEV Catalog on publicly exposed assets that grant total control of the asset post-exploitation, while deferring action for lower-risk vulnerabilities. BOD 26-04 further establishes basic expectations for when agencies must check whether threat actors compromised the system before the patch was applied. While BOD 26-04 applies only to FCEB agencies, CISA encourages all organizations to adopt risk-based vulnerability management and prioritize remediation of KEV Catalog vulnerabilities. CISA will continue to add vulnerabilities to the catalog that meet the specified criteria. Aware of an exploited vulnerability not currently listed in the KEV Catalog? Submit it for potential addition through CISA’s KEV Nomination Form. Potential KEV additions must have a CVE ID, evidence of exploitation, and clear mitigation guidance.
- Earlier related coverage (30d): [Attackers Exploit 3 Critical Trellix HX Flaws, Including a CVSS 10.0 Command Execution Flaw](https://sentrydigest.ricomanifesto.com/archive/2026-12-24/#reporting-ce0a01345b9e) (6d earlier, 2026-12-24, same CVE: CVE-2026-107101); [CISA Flags Critical VMware vCenter and ONLYOFFICE Flaws Exploited in Real-World Attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-60487b18e119) (14d earlier, 2026-12-16, related: VMware, vCenter); [CISA warns of critical VMware vCenter Server flaw exploited in attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-3e6b682001d0) (14d earlier, 2026-12-16, related: VMware, vCenter)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 13. [New macOS RPG Stealer Poses as Chrome Update to Steal Passwords and Hijack Browser Sessions](https://thehackernews.com/2026/12/new-macos-rpg-stealer-poses-as-chrome.html)

- Source: The Hacker News | Published: 2026-12-30T11:42:48.000Z | Severity: Elevated | Anchor: [#reporting-ffd98c4b9480](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-ffd98c4b9480) | Categories: AI Security, Identity, Malware
- Summary: Cybersecurity researchers have disclosed a new macOS information stealer named RPG Stealer that masquerades as a Google Chrome updater and can harvest a wide range of data from compromised Macs. According to Jamf Threat Labs, the malware can steal browser passwords, cryptocurrency wallet data, and credentials for artificial intelligence (AI) coding tools, including Claude Code, Codex, and…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 14. [Ansible Galaxy Breach Exposed Admin Credentials and GitHub Tokens](https://socradar.io/blog/ansible-galaxy-breach-collections-github-tokens/)

- Source: SOCRadar | Published: 2026-12-30T11:22:13.000Z | Severity: Critical | Anchor: [#reporting-f22b9c861a61](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-f22b9c861a61) | Categories: Data Breach, Identity
- Summary: Ansible Galaxy, the public registry where the Ansible community shares roles and collections, has been offline since December 26, 2026. An attacker had run code on its production servers on December 7, which leaves almost three weeks of downloads for users to review. Researchers at Lava, who uncovered the Ansible Galaxy breach, report that the…
- Earlier related coverage (30d): [Hackers Breached Ansible Galaxy and Planted Code Targeting Users’ GitHub OAuth Tokens](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-4421ce592d73) (1d earlier, 2026-12-29, related: Ansible, Galaxy)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 15. [CVE-2026-152654: SonicWall SMA 1000 Flaw Exploited for Auth Bypass](https://socradar.io/blog/sonicwall-sma-1000-cve-2026-152654-exploited/)

- Source: SOCRadar | Published: 2026-12-30T11:00:38.000Z | Severity: Elevated | Anchor: [#reporting-e68fc42ec220](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-e68fc42ec220) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-152654
- Summary: Attackers are exploiting a critical authentication bypass in SonicWall SMA 1000 remote access appliances. On December 28, 2026, CISA added the flaw, tracked as CVE-2026-152654, to its list of vulnerabilities known to be exploited. That listing raises the stakes. When SonicWall released the fix on December 17, it had only suspected attempts to report. On…
- Earlier related coverage (30d): [CISA Adds Three Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-253932536ab0) (2d earlier, 2026-12-28, same CVE: CVE-2026-152654); [SonicWall SMA 1000 flaw: Suspected exploitation](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-00ca36226648) (12d earlier, 2026-12-18, same CVE: CVE-2026-152654); [SonicWall Warns of Suspected Exploitation Attempts Targeting Critical SMA 1000 Vulnerability](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-725df4eb37f7) (12d earlier, 2026-12-18, same CVE: CVE-2026-152654)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-152654)](https://sentryinsight.ricomanifesto.com/reports/2026-12-30T182408Z.html#cve-2026-152654), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 16. [HexStrike AI: From Pentest Tool to Attacker Toolkit](https://socradar.io/blog/hexstrike-ai-attacker-toolkit/)

- Source: SOCRadar | Published: 2026-12-30T10:32:44.000Z | Severity: Monitor | Anchor: [#reporting-bc2c0b78f3c5](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-bc2c0b78f3c5) | Categories: AI Security
- Summary: HexStrike AI is an open-source Model Context Protocol (MCP) server that lets AI assistants run about 150 security tools, such as Nmap, Nuclei, and sqlmap, from plain-language instructions. Developer Muhammad Osama published it in July 2025 for penetration testers, bug bounty hunters, and Capture the Flag (CTF) players. Attackers have picked it up too. On…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 17. [Coinbase says Christmas Day hack didn't affect customer funds](https://www.bleepingcomputer.com/news/security/coinbase-says-december-crypto-theft-didnt-affect-customers/)

- Source: Bleeping Computer | Published: 2026-12-30T09:16:32.000Z | Severity: Monitor | Anchor: [#reporting-e302be09ecac](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-e302be09ecac)
- Summary: Coinbase, one of the world's largest cryptocurrency exchanges, says that attackers behind a crypto theft incident on Christmas Day didn't steal any customer funds…
- Earlier related coverage (30d): [Coinbase confirms Christmas Day exploit after $80 million in crypto withdrawals](https://sentrydigest.ricomanifesto.com/archive/2026-12-26/#reporting-a5074d175fa4) (4d earlier, 2026-12-26, related: Christmas, Coinbase); [Hackers Exploit Coinbase Deposit Processing Bug to Steal Corporate Funds](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-29356c40f4d4) (5d earlier, 2026-12-25, related: Coinbase); [Coinbase discloses vendor data breach exposing KYC verification info](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-caa805b824a9) (9d earlier, 2026-12-22, related: Coinbase)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 18. [New BunkerBuster Linux kernel flaw lets attackers bypass firewalls](https://www.bleepingcomputer.com/news/security/new-bunkerbuster-linux-kernel-flaw-lets-attackers-bypass-firewalls/)

- Source: Bleeping Computer | Published: 2026-12-30T08:14:11.000Z | Severity: Elevated | Anchor: [#reporting-587a6d821979](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-587a6d821979) | Categories: Vulnerability
- Summary: A 12-year-old Linux kernel security flaw (dubbed BunkerBuster) can let remote attackers bypass host-based IPv6 firewall rules and reach internal or restricted network services like SSH, even when the firewall explicitly blocks external access…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 19. [Thousands of iPhones Infected With Malware That Reads C2 Addresses Hidden in Brand Logos](https://thehackernews.com/2026/12/thousands-of-iphones-infected-with.html)

- Source: The Hacker News | Published: 2026-12-30T07:57:59.000Z | Severity: Elevated | Anchor: [#reporting-66b76588d560](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-66b76588d560) | Categories: Identity, Malware
- Summary: An active campaign has been observed using stolen images of well-known logos to conceal the command-and-control (C2) servers of a data stealer that has infected thousands of iPhones across more than 90 countries and territories in late December 2026. The stealer, dubbed P7, is equipped to steal passwords, cryptocurrency wallet data, and WeChat messages, and transmit them to those servers…
- Earlier related coverage (30d): [WhatsApp blocks logins on iPhones running older iOS versions](https://sentrydigest.ricomanifesto.com/archive/2026-12-02/#reporting-7818bac7e14a) (28d earlier, 2026-12-02, related: iPhones)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 20. [CISA Flags 4 Actively Exploited Flaws in GLPI, CAREL and Nu.Validator Behind W3C Breach](https://thehackernews.com/2026/12/cisa-flags-4-actively-exploited-flaws.html)

- Source: The Hacker News | Published: 2026-12-30T05:18:45.000Z | Severity: Critical | Anchor: [#reporting-08226f8f9e10](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-08226f8f9e10) | Categories: Data Breach, Exploitation, Vulnerability | CVEs: CVE-2020-15175
- Summary: The U.S. Cybersecurity and Infrastructure Security Agency (CISA) on Tuesday placed four vulnerabilities affecting Teclib GLPI, pluginsGLPI, CAREL boss supervisors, and Nu.Validator to its Known Exploited Vulnerabilities (KEV) catalog, citing evidence of active exploitation. Details of the flaws are below - CVE-2020-15175 (CVSS score: 7.4) - A files or directories accessible to external…
- Earlier related coverage (30d): [CISA Adds Four Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-29/#reporting-9a277e787e17) (1d earlier, 2026-12-29, same CVE: CVE-2020-15175); [⚡ Recap: iPhone 0-Day, Halo2Shell, Uncensored AI Models, W3C Breach, Coinbase Hack and More](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-38d99e058ae2) (2d earlier, 2026-12-28, related: W3C); [W3C resets all account passwords after hackers breach its systems](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-fd56b5cbea44) (7d earlier, 2026-12-23, related: W3C)
- Handoffs: [SentryInsight (CVE analysis: CVE-2020-15175)](https://sentryinsight.ricomanifesto.com/reports/2026-12-30T182408Z.html#cve-2020-15175), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 21. [Apache Software Foundation Breached via Public Syncope Demo, Exposing Backups and Credentials](https://thehackernews.com/2026/12/apache-software-foundation-breached-via.html)

- Source: The Hacker News | Published: 2026-12-30T02:38:42.000Z | Severity: Elevated | Anchor: [#reporting-fcefd9a3dd7a](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-fcefd9a3dd7a) | Categories: Identity
- Summary: An intruder gained access to some of the Apache Software Foundation's internal systems, backups, and the credentials stored there, the foundation said in a security notice posted last week. The way in was a public demo of Apache Syncope, the foundation's own identity management software, and the intrusion was identified on December 8. The demo gave visitors administrator credentials for…
- Earlier related coverage (30d): [Apache Traffic Server Patches 39 Vulnerabilities, Including Two CVSS 3.1 Flaws Scoring 10.0](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-45fe1c412d64) (12d earlier, 2026-12-18, related: Apache, Foundation); [Apache Patches Critical HTTP/2 Flaw That Could Allow RCE on Servers Using Reverse DNS Lookups](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-162952dfcef9) (20d earlier, 2026-12-10, related: Apache, Foundation); [Apache Warns of Critical 9.8-Rated Submarine Vulnerability With No Patch Planned](https://sentrydigest.ricomanifesto.com/archive/2026-12-07/#reporting-a41179952f24) (23d earlier, 2026-12-07, related: Apache)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 22. [Why One-Size-Fits-All AI Governance Fails in APAC](https://www.darkreading.com/cybersecurity-operations/one-size-ai-governance-fails-apac)

- Source: Dark Reading | Published: 2026-12-30T02:00:00.000Z | Severity: Monitor | Anchor: [#reporting-f082ecd6a78e](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-f082ecd6a78e) | Categories: AI Security
- Summary: Global AI strategies often fall short in the Asia-Pacific region. In this video Q&A, IQSIGHT's Sudhir Tiku explains why localized governance, edge AI, and data sovereignty matter, and how to find a better approach.
- Handoffs: [GRCInsight (general report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 23. [Apache Axis flaw exploited in Citrix Endpoint Management](https://fieldeffect.com/blog/citrix-cloud-breach-exposes-customer-credentials)

- Source: Field Effect | Published: 2026-12-29T23:38:19.000Z | Severity: Critical | Anchor: [#reporting-ad52328d8122](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-ad52328d8122) | Categories: Data Breach, Exploitation, Identity, Vulnerability | CVEs: CVE-2026-90436
- Summary: At a glance: CVE-2026-90436, a vulnerability in Apache Axis, has been exploited in both the cloud-hosted Citrix Endpoint Management (CEM) service and self-hosted XenMobile Server deployments. On December 24, 2026, a threat actor breached the CEM cloud service and stole customer data, including credentials, access tokens, certificates, and keys. Citrix has secured the service. All CEM cloud customers are advised to rotate credentials configured through the service, including those who have not received a breach notification. XenMobile Server versions earlier than 10.15 Rolling Patch 15 and 10.16 Rolling Patch 10 are vulnerable. Citrix has released security updates and confirmed exploitation against unpatched installations.
- Earlier related coverage (30d): [Suspected AI-driven exploitation of critical Citrix NetScaler vulnerability](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-45baf99cc495) (14d earlier, 2026-12-16, related: Citrix); [PHP patches five critical flaws, including Apache RCE](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-50a546ac800d) (12d earlier, 2026-12-17, related: Apache); [Apache Traffic Server Patches 39 Vulnerabilities, Including Two CVSS 3.1 Flaws Scoring 10.0](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-45fe1c412d64) (11d earlier, 2026-12-18, related: Apache)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-90436)](https://sentryinsight.ricomanifesto.com/reports/2026-12-30T182408Z.html#cve-2026-90436), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 24. [Happy 17th Birthday to KrebsOnSecurity.com](https://krebsonsecurity.com/2026/12/happy-17th-birthday-to-krebsonsecurity-com/)

- Source: Krebs on Security | Published: 2026-12-29T23:17:21.000Z | Severity: Monitor | Anchor: [#reporting-f58461bea72b](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-f58461bea72b)
- Summary: KrebsOnSecurity celebrates its 17th anniversary today! Congratulations on making it through a rather tumultuous year that ceaselessly tested us on nearly everything we've learned about security. Despite featuring far fewer stories than ever before, somehow this blog attracted a record number of eyeballs in 2026. So thank you for your readership -- long-timers, newcomers and drive-by critics alike.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 25. [PaperCut patches seven flaws exploited in zero-day attacks](https://www.bleepingcomputer.com/news/security/papercut-patches-seven-flaws-exploited-in-zero-day-attacks/)

- Source: Bleeping Computer | Published: 2026-12-29T20:36:45.000Z | Severity: Critical | Anchor: [#reporting-4366badecf79](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-4366badecf79) | Categories: Exploitation, Vulnerability
- Summary: PaperCut has released emergency security updates for its NG and MF print management software, addressing seven flaws, some of them exploited in attacks against internet-exposed servers…
- Earlier related coverage (30d): [PaperCut Warns of Active Exploitation of Multiple Unpatched Flaws in Internet-Facing NG/MF Servers](https://sentrydigest.ricomanifesto.com/archive/2026-12-24/#reporting-d99f24c7d7d1) (5d earlier, 2026-12-24, related: PaperCut); [PaperCut NG, MF servers targeted in AI-assisted zero-day attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-24/#reporting-af18d1c017e4) (5d earlier, 2026-12-24, related: PaperCut); [PaperCut NG/MF Zero-Days Hit by AI-Generated Attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-197b9bbae26d) (4d earlier, 2026-12-25, related: PaperCut)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 26. [Hackers exploit critical RCE flaw in ByteDance AI agent](https://www.bleepingcomputer.com/news/security/hackers-exploit-critical-rce-flaw-in-bytedance-ai-agent/)

- Source: Bleeping Computer | Published: 2026-12-29T19:17:32.000Z | Severity: Critical | Anchor: [#reporting-eaf74871c5d0](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-eaf74871c5d0) | Categories: AI Security, Exploitation, Vulnerability | CVEs: CVE-2026-81735
- Summary: A critical vulnerability (CVE-2026-81735) in UI-TARS, ByteDance's open-source AI agent project, is being exploited in attacks to execute commands without authentication…
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-81735)](https://sentryinsight.ricomanifesto.com/reports/2026-12-30T182408Z.html#cve-2026-81735), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 27. [Wyoming declares state of emergency after flood of cyberattacks](https://www.bleepingcomputer.com/news/security/wyoming-declares-state-of-emergency-after-flood-of-cyberattacks/)

- Source: Bleeping Computer | Published: 2026-12-29T16:32:43.000Z | Severity: Monitor | Anchor: [#reporting-207195024306](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-207195024306)
- Summary: The State of Wyoming declared a state of emergency on Monday following multiple cyberattacks, the most recent of which affected government systems this month…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 28. [Google Confirms Hackers Stole Gemini 4 AI Model Code in Christmas Cyberattack](https://thehackernews.com/2026/12/google-confirms-hackers-stole-gemini-4.html)

- Source: The Hacker News | Published: 2026-12-29T16:11:48.000Z | Severity: Critical | Anchor: [#reporting-c31ad91e91a5](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-c31ad91e91a5) | Categories: AI Security, Data Breach, Exploitation, Vulnerability
- Summary: Google on Tuesday disclosed that an unknown attacker exploited a flaw involving an employee credential to breach a testing environment and steal copies of Gemini 4 Hydrogen and Carbon code. The cyber intrusion, which took place on December 24 and 25, 2026, targeted a standalone cloud testing environment hosting Gemini models. "The attacker exploited a vulnerability involving an employee…
- Earlier related coverage (30d): [Collaborating with Google DeepMind on Gemini Titanium, a frontier cybersecurity model](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-06e7a94b1632) (13d earlier, 2026-12-16, related: Gemini); [Google Bans Use of Gemini to Crack Encryption Following OpenAI and Anthropic](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-49fdd605ecb5) (1d earlier, 2026-12-28, related: Gemini); [How we got Gemini back to the frontier](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-3dfee51dbd73) (7d earlier, 2026-12-23, related: Gemini)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 29. [Anthropic Removes Hidden Claude Desktop Fingerprinting Module, Disables Similar Android and iOS Code](https://thehackernews.com/2026/12/anthropic-removes-hidden-claude-desktop.html)

- Source: The Hacker News | Published: 2026-12-29T16:11:45.000Z | Severity: Monitor | Anchor: [#reporting-de87d45eda48](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-de87d45eda48) | Categories: AI Security
- Summary: Anthropic on Tuesday said it has removed an "intrusive module" that was quietly slipped into the Claude Desktop app, and that it plans to remove similar code from its Android and iOS apps. In a statement posted today, the artificial intelligence (AI) company said it discontinued what it described as a "fraud prevention test" that was run on less than 10% of Free, Pro, Max, and Ultra accounts.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 30. [QEMU VM Escape Flaw Forces VPS Power Cycles as Hosting Provider Warns Reboots Aren't Enough](https://thehackernews.com/2026/12/qemu-vm-escape-flaw-forces-vps-power.html)

- Source: The Hacker News | Published: 2026-12-29T16:07:53.000Z | Severity: Elevated | Anchor: [#reporting-809908d1d23c](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-809908d1d23c) | Categories: Vulnerability
- Summary: Customers of the German hosting provider netcup must switch their virtual servers off and back on to apply a fix for a high-severity flaw in QEMU, the virtualization software running underneath them. The flaw can allow an attacker with admin rights inside a virtual machine to run code on the host machine itself. A reboot from inside the server does not count, and the provider says it will…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 31. [ISC Stormcast For Tuesday, December 29th, 2026 https://isc.sans.edu/podcastdetail/10232, (Tue, Dec 29th)](https://isc.sans.edu/diary/rss/33660)

- Source: SANS Internet Storm Center | Published: 2026-12-29T15:39:31.000Z | Severity: Monitor | Anchor: [#reporting-96627362fba8](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-96627362fba8)
- Summary: (c) SANS Internet Storm Center. https://isc.sans.edu Creative Commons Attribution-Noncommercial 3.0 United States License.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 32. [Google confirms hackers stole Gemini 4 AI model code in breach](https://www.bleepingcomputer.com/news/security/google-confirms-hackers-stole-gemini-4-ai-model-code-in-breach/)

- Source: Bleeping Computer | Published: 2026-12-29T15:00:16.000Z | Severity: Critical | Anchor: [#reporting-61e898a4bad8](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-61e898a4bad8) | Categories: AI Security, Cloud, Data Breach
- Summary: Google has disclosed a cybersecurity incident where a threat actor breached a cloud testing environment and stole code from two of its Gemini artificial intelligence models…
- Earlier related coverage (30d): [Google Bans Use of Gemini to Crack Encryption Following OpenAI and Anthropic](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-49fdd605ecb5) (1d earlier, 2026-12-28, related: Gemini); [Collaborating with Google DeepMind on Gemini Titanium, a frontier cybersecurity model](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-06e7a94b1632) (13d earlier, 2026-12-16, related: Gemini); [How we got Gemini back to the frontier](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-3dfee51dbd73) (7d earlier, 2026-12-23, related: Gemini)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 33. [Hidden Claude Code data collector used on less than 10% of users](https://www.bleepingcomputer.com/news/security/anthropic-says-hidden-claude-code-data-collector-impacts-10-percent-of-users/)

- Source: Bleeping Computer | Published: 2026-12-29T14:43:10.000Z | Severity: Monitor | Anchor: [#reporting-2f3dff4861db](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-2f3dff4861db)
- Summary: Anthropic confirmed that it removed the device-fingerprinting mechanism in Claude Desktop and is deleting all data collected during the test…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 34. [3 AI Adoption Risks That Can Be Corrected - If You Act Now](https://www.darkreading.com/cybersecurity-operations/ai-adoption-risks-corrected-act-now)

- Source: Dark Reading | Published: 2026-12-29T14:30:00.000Z | Severity: Monitor | Anchor: [#reporting-a32c9f589b9f](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-a32c9f589b9f) | Categories: AI Security
- Summary: Rapid deployment of AI has expanded enterprise attack surfaces with insecure MCP servers, over-privileged agents, and other issues that threat actors are all too eager to weaponize.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 35. [Voided Forum Breach: What Its Private Messages Reveal](https://socradar.io/blog/voided-forum-breach-private-messages/)

- Source: SOCRadar | Published: 2026-12-29T14:11:47.000Z | Severity: Critical | Anchor: [#reporting-a86bf1af33cb](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-a86bf1af33cb) | Categories: Data Breach
- Summary: On December 28, 2026, an actor using the handle dlresv published a database dump of Voided, an English-language cracking forum whose threads are mostly combolists. The release covers 14,435 accounts and the forum’s private message store. The Voided forum breach came five days after the same actor claimed a dump of DarkForums, whose administrator later…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 36. [Unauthorized exfiltration from a testing environment](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/)

- Source: Google Safety & Security | Published: 2026-12-29T14:00:00.000Z | Severity: Monitor | Anchor: [#reporting-06faff96d109](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-06faff96d109)
- Summary: Security teams recently identified unauthorized external access to a standalone testing environment. Here's what we know.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 37. [Panic, Prepare & Nothing Happens: The Paradox of Crisis Prevention](https://www.darkreading.com/cyber-risk/panic-prepare-nothing-paradox-crisis-prevention)

- Source: Dark Reading | Published: 2026-12-29T14:00:00.000Z | Severity: Monitor | Anchor: [#reporting-71c1b6d59cb0](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-71c1b6d59cb0) | Categories: Cryptography
- Summary: Y2K’s real lesson was not that nothing failed, but that early action kept failure contained. The post-quantum transition now calls for that same discipline.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 38. [CVE-2026-19490 Mass Exploitation Hits 94 NetScaler Endpoints](https://socradar.io/blog/cve-2026-19490-netscaler-mass-exploitation/)

- Source: SOCRadar | Published: 2026-12-29T13:57:29.000Z | Severity: Elevated | Anchor: [#reporting-8eb9afe2ab7f](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-8eb9afe2ab7f) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-19490
- Summary: On the morning of December 24, 2026, an operator scanned 9,337 Citrix NetScaler endpoints in 69 countries for CVE-2026-19490, an authentication bypass that Citrix had fixed four months earlier. Less than four minutes after the scan began, 94 of those endpoints (92 unique IP addresses) had issued the operator a valid session without a login…
- Earlier related coverage (30d): [Suspected AI-driven exploitation of critical Citrix NetScaler vulnerability](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-45baf99cc495) (14d earlier, 2026-12-16, related: Citrix, NetScaler); [Suspected AI Agent Exploits Critical Citrix NetScaler Flaw, Steals Configs in Six-Hour Attack](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-0523098e8283) (14d earlier, 2026-12-15, related: Citrix, NetScaler); [Citrix Patches Six Critical NetScaler Flaws That Could Allow RCE and Authentication Bypass](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-92816ec7acd8) (18d earlier, 2026-12-11, related: Citrix, NetScaler)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-19490)](https://sentryinsight.ricomanifesto.com/reports/2026-12-30T182408Z.html#cve-2026-19490), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 39. [Recent Cyberattacks on Banks: What 232 Incidents Say About 2027](https://socradar.io/blog/2026-cyberattacks-on-banks/)

- Source: SOCRadar | Published: 2026-12-29T13:39:59.000Z | Severity: Monitor | Anchor: [#reporting-e3ad7d53023a](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-e3ad7d53023a)
- Summary: Half of the cyber incidents we tracked at banks in late 2026 reached them through a supplier, and just five suppliers were behind most of those. Between October 30 and December 28, 2026, SOCRadar monitored 232 cyber incidents affecting banks and credit unions in 52 countries. Each one was confirmed by the institution or an…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 40. [Citrix Endpoint Management Cloud Breach Exposes Customer Secrets](https://socradar.io/blog/citrix-endpoint-management-cloud-breach/)

- Source: SOCRadar | Published: 2026-12-29T13:16:45.000Z | Severity: Critical | Anchor: [#reporting-3f278d7cff9f](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-3f278d7cff9f) | Categories: Cloud, Data Breach, Identity
- Summary: Citrix says an attacker got into the production environment of its Citrix Endpoint Management (CEM) cloud service on December 24, 2026. The intruder copied customer data from the service, including the passwords, tokens, certificates and keys customers kept there. The company disclosed the intrusion in an incident notice on December 28. The way in was…
- Earlier related coverage (30d): [Suspected AI-driven exploitation of critical Citrix NetScaler vulnerability](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-45baf99cc495) (14d earlier, 2026-12-16, related: Citrix); [Citrix Patches Six Critical NetScaler Flaws That Could Allow RCE and Authentication Bypass](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-92816ec7acd8) (18d earlier, 2026-12-11, related: Citrix)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 41. [New "BunkerBuster" Linux Kernel Flaw Lets Attackers Reach Services Blocked by IPv6 Firewall Rules](https://thehackernews.com/2026/12/new-bunkerbuster-linux-kernel-flaw-lets.html)

- Source: The Hacker News | Published: 2026-12-29T12:46:39.000Z | Severity: Elevated | Anchor: [#reporting-de7af41a0586](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-de7af41a0586) | Categories: Vulnerability | CVEs: CVE-2026-157642
- Summary: A flaw in the Linux kernel can let traffic from the public IPv6 internet reach an SSH service that the server's own firewall blocks, researchers at Ikotas Labs, a security research firm, demonstrated yesterday. The flaw, called BunkerBuster and tracked as CVE-2026-157642, needs its own fix, separate from an earlier IPv6 firewall bypass patched this month. The demonstration stopped at SSH's…
- Earlier related coverage (30d): [Critical 21-Year-Old Linux Kernel Flaw Lets Attackers Bypass Firewalls with Crafted IPv6 Packets](https://sentrydigest.ricomanifesto.com/archive/2026-12-04/#reporting-dcfb10888b4c) (26d earlier, 2026-12-04, related: IPv6)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-157642)](https://sentryinsight.ricomanifesto.com/reports/2026-12-30T182408Z.html#cve-2026-157642), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 42. [Laravel Livewire Patches Critical Flaw That Could Let Unauthenticated Attackers Execute PHP Code](https://thehackernews.com/2026/12/laravel-livewire-patches-critical-flaw.html)

- Source: The Hacker News | Published: 2026-12-29T12:31:15.000Z | Severity: Elevated | Anchor: [#reporting-9b064897a592](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-9b064897a592) | Categories: Exploitation, Vulnerability
- Summary: Livewire, a full-stack framework for Laravel, has released patches for a critical security flaw that, if successfully exploited, could result in remote code execution. The vulnerability, which does not have a CVE identifier, is tracked by the GitHub Security Advisories (GHSA) identifier GHSA-cj62-77f8-5j8p. It has been described as a shortcoming arising from the use of unvalidated external…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 43. [Red Hat takes Ansible Galaxy offline following security breach](https://www.bleepingcomputer.com/news/security/red-hat-takes-ansible-galaxy-offline-following-security-breach/)

- Source: Bleeping Computer | Published: 2026-12-29T12:28:42.000Z | Severity: Critical | Anchor: [#reporting-384c237ec414](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-384c237ec414) | Categories: Data Breach
- Summary: Red Hat has taken its Ansible Galaxy community hub offline while it investigates a security breach that cybersecurity firm Lava reported over the weekend…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 44. [A Defensive Framework to Mitigate Agentic Attacks](https://thehackernews.com/2026/12/a-defensive-framework-to-mitigate.html)

- Source: The Hacker News | Published: 2026-12-29T12:15:11.000Z | Severity: Elevated | Anchor: [#reporting-be18a232f8b6](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-be18a232f8b6) | Categories: AI Security
- Summary: The intrusion attack no longer needs a person Attackers now hand the whole intrusion to software. Agentic offensive frameworks give AI agents a goal and a set of ordinary hacking tools. The agents scan, try, read the result and try again, day and night, with a planner assigning each one its next job. To understand the agentic attacks, imagine an orchestra of Agents each with their expertise and…
- Earlier related coverage (30d): [Agentic offensive framework used in software supply chain attack affecting hundreds](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-dbe3e58ab684) (15d earlier, 2026-12-15, related: Agentic); [Oktos: An Agentic C2 Framework for Post-Exploitation](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-17ce7d189f2a) (13d earlier, 2026-12-16, related: Agentic); [Breaking the Agentic Attack Lifecycle: Tactical Defense Against Agentic Offensive Frameworks](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-11da7a6afb9d) (8d earlier, 2026-12-22, related: Agentic)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 45. [CISA Warns of Active Attacks Exploiting SonicWall, Movable Type, and Rocket Software Flaws](https://thehackernews.com/2026/12/cisa-warns-of-active-exploitation-of.html)

- Source: The Hacker News | Published: 2026-12-29T12:03:05.000Z | Severity: Critical | Anchor: [#reporting-d64f7e627609](https://sentrydigest.ricomanifesto.com/archive/2026-12-30/#reporting-d64f7e627609) | Categories: Exploitation, Vulnerability
- Summary: The U.S. Cybersecurity and Infrastructure Security Agency (CISA) on Monday added three security flaws impacting Six Apart Movable Type, SonicWall Secure Mobile Access 1000 (SMA 1000) series appliances, and Rocket Software Rocket Terminal Emulator to its Known Exploited Vulnerabilities (KEV) catalog, citing evidence of active exploitation. The vulnerabilities are listed below -…
- Earlier related coverage (30d): [CISA Adds Three Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-28/#reporting-253932536ab0) (1d earlier, 2026-12-28, related: Apart, Emulator, Movable, Rocket, SonicWall, Terminal, Type); [Hackers Exploit Two Quantum CatDV Zero-Days to Create Admin Accounts and Write Files](https://sentrydigest.ricomanifesto.com/archive/2026-12-24/#reporting-345cdcb168dd) (5d earlier, 2026-12-24, related: Apart, Movable, Type); [CISA Adds Four Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-c231f62fa340) (6d earlier, 2026-12-23, related: Apart, Movable, Type)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)
