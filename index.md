# SentryDigest

Clean Markdown twin of the current SentryDigest cybersecurity briefing.

- Canonical URL: https://sentrydigest.ricomanifesto.com/
- Issue Date: 2026-12-17
- Issue URL: https://sentrydigest.ricomanifesto.com/archive/2026-12-17/
- Last Updated: 2026-12-17T06:13:53.924Z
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

- Krebs on Security: quiet (quiet for 1d, last contributed 2026-12-16T03:00:29.000Z)
- The Hacker News: active (10 items)
- Bleeping Computer: active (12 items)
- Dark Reading: active (5 items)
- CISA Cybersecurity Advisories: active (1 items)
- Google Project Zero: quiet (quiet for 6d, last contributed 2026-12-10T08:00:00.000Z)
- Microsoft Security: quiet (quiet for 1d, last contributed 2026-12-15T19:15:00.000Z)
- Cloudflare Security: active (2 items)
- Trail of Bits: quiet (quiet for 6d, last contributed 2026-12-10T12:00:00.000Z)
- SANS Internet Storm Center: active (2 items)
- SentinelOne Labs: active (1 items)
- Huntress: active (1 items)
- watchTowr Labs: stale (quiet for 41d, last contributed 2026-11-05T21:19:58.000Z)
- VulnCheck: quiet (quiet for 1d, last contributed 2026-12-16T00:00:00.000Z)
- SOCRadar: active (3 items)
- Rapid7: active (2 items)
- GreyNoise: quiet (quiet for 8d, last contributed 2026-12-09T00:00:00.000Z)
- Unit 42: active (1 items)
- Wiz Research: active (4 items)
- Field Effect: active (1 items)

## Cross-Report Context

- SentryInsight: mode `current`, report date `2026-12-17`, generated `2026-12-17T03:25:26Z`, checked `2026-12-17T06:13:39.072Z` ([https://sentryinsight.ricomanifesto.com/](https://sentryinsight.ricomanifesto.com/))
- GRCInsight: mode `current`, report date `2026-12-17`, generated `2026-12-17T03:23:16.681907Z`, checked `2026-12-17T06:13:39.656Z` ([https://grcinsight.ricomanifesto.com/](https://grcinsight.ricomanifesto.com/))
- SentrySearch: search and verification workspace ([https://sentrysearch.ricomanifesto.com/](https://sentrysearch.ricomanifesto.com/))
- Security & GRC Notes: email briefings combining active exploitation, governance shifts, and security radar ([https://newsletter.ricomanifesto.com/](https://newsletter.ricomanifesto.com/))

## Active Exploitation Signals

Signals fuse deterministic public catalogs (CISA KEV, ENISA EUVD, FIRST EPSS) with multi-source reporting velocity across the 14-day digest window. Tiers prioritize defender review and do not assert unverified compromise.

- **CVE-2026-131524** (Going Wild (Mass Exploitation)): 4 publishers (7d) | 4 in 24h | MDR: CISA Cybersecurity Advisories, Rapid7 | CISA KEV | ENISA EUVD Exploited | CVSS 10.0 Pre-Auth | Active exploitation reported | Supporting items: [Field Effect: Active exploitation of Cisco ASA and FTD VPN vulnerability](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-d3b8a444f555); [The Hacker News: Cisco Discloses Actively Exploited CVSS 10.0 VPN RCE Flaw in ASA and FTD Firewalls](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-18a8f2f67d7b); [Rapid7: CVE-2026-131524, Critical RCE Vulnerability in Cisco ASA and FTD](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-979a9be083d5); [CISA Cybersecurity Advisories: CISA Adds 22 Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-5d490b5b0726)
  - Discovery leads (unverified): [cisasurvey.gov1.qualtrics.com: KEV Nomination Form](https://cisasurvey.gov1.qualtrics.com/jfe/form/SV_1Zwu52kgK2OYf3w) (primary_research_lead); [sec.cloudapps.cisco.com: fixed software guidance in its December SSL VPN advisory](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-authbypass-h79qD82x) (primary_research_lead); [sec.cloudapps.cisco.com: confirmed active exploitation of CVE-2026-131524](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV) (primary_research_lead); [sec.cloudapps.cisco.com: identifies vulnerable builds](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV/csaf/cisco-sa-asaftd-vpn-rce-r4rHZ4QV.json) (primary_research_lead); [sec.cloudapps.cisco.com: September 2026 hardening releases](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-hardening-asaftdfmc-uvpPROhN) (primary_research_lead); [sec.cloudapps.cisco.com: Cisco Software Checker](https://sec.cloudapps.cisco.com/security/center/softwarechecker.x) (primary_research_lead)
- **CVE-2025-29927** (Going Wild (Mass Exploitation)): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 99.9% | CVSS 9.1 Pre-Auth | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds 22 Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-5d490b5b0726)
  - Discovery leads (unverified): [cisasurvey.gov1.qualtrics.com: KEV Nomination Form](https://cisasurvey.gov1.qualtrics.com/jfe/form/SV_1Zwu52kgK2OYf3w) (primary_research_lead)
- **CVE-2022-0342** (Going Wild (Mass Exploitation)): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 99.9% | CVSS 9.8 Pre-Auth | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds 22 Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-5d490b5b0726)
  - Discovery leads (unverified): [cisasurvey.gov1.qualtrics.com: KEV Nomination Form](https://cisasurvey.gov1.qualtrics.com/jfe/form/SV_1Zwu52kgK2OYf3w) (primary_research_lead)
- **CVE-2026-145705** (Going Wild (Mass Exploitation)): 4 publishers (7d) | MDR: CISA Cybersecurity Advisories, SOCRadar | CISA KEV | ENISA EUVD Exploited | EPSS 99.6% | CVSS 7.5 Pre-Auth | Active exploitation reported | PoC / Weaponization | Supporting items: [CISA Cybersecurity Advisories: CISA Adds 22 Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-5d490b5b0726); [The Hacker News: Etherscan Says Attackers Exploited ASP.NET and IIS Flaws to Breach Some Servers](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-891a414a1001); [The Hacker News: Hackers Begin Probing Microsoft IIS2Bleed Flaw as NemesIIS Attacks Hit Over 3,200 Servers](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-c88ce3ac6b97); [SOCRadar: IIS2Bleed (CVE-2026-145705) Leaks IIS machineKeys, Opens Path to RCE](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-43396aac61ac); [Bleeping Computer: Windows IIS2Bleed flaw lets hackers steal ASP.NET keys, gain RCE](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-c9e11de9164c)
  - Discovery leads (unverified): [cisasurvey.gov1.qualtrics.com: KEV Nomination Form](https://cisasurvey.gov1.qualtrics.com/jfe/form/SV_1Zwu52kgK2OYf3w) (primary_research_lead)
- **CVE-2026-142383** (Confirmed Active Exploitation): 2 publishers (7d) | 2 in 24h | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 85.3% | CVSS 9.8 Pre-Auth | Active exploitation reported | Supporting items: [The Hacker News: Hackers Exploit Critical FortiWeb Flaw to Plant Admin Backdoors that Survive Patching](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-3f6148b68b3b); [CISA Cybersecurity Advisories: CISA Adds 22 Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-5d490b5b0726)
  - Discovery leads (unverified): [cisasurvey.gov1.qualtrics.com: KEV Nomination Form](https://cisasurvey.gov1.qualtrics.com/jfe/form/SV_1Zwu52kgK2OYf3w) (primary_research_lead)
- **CVE-2026-120017** (Confirmed Active Exploitation): 2 publishers (7d) | 2 in 24h | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 39.9% | CVSS 10.0 Pre-Auth | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds 22 Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-5d490b5b0726); [The Hacker News: Hackers Exploit CVSS 10.0 SAP NetWeaver Flaw to Target Privileged Accounts](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-f6332e48a957)
  - Discovery leads (unverified): [cisasurvey.gov1.qualtrics.com: KEV Nomination Form](https://cisasurvey.gov1.qualtrics.com/jfe/form/SV_1Zwu52kgK2OYf3w) (primary_research_lead)
- **CVE-2025-4123** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 99.9% | CVSS 7.6 | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds 22 Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-5d490b5b0726)
  - Discovery leads (unverified): [cisasurvey.gov1.qualtrics.com: KEV Nomination Form](https://cisasurvey.gov1.qualtrics.com/jfe/form/SV_1Zwu52kgK2OYf3w) (primary_research_lead)
- **CVE-2023-45648** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 93.5% | CVSS 5.3 Pre-Auth | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds 22 Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-5d490b5b0726)
  - Discovery leads (unverified): [cisasurvey.gov1.qualtrics.com: KEV Nomination Form](https://cisasurvey.gov1.qualtrics.com/jfe/form/SV_1Zwu52kgK2OYf3w) (primary_research_lead)
- **CVE-2025-4388** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 90.7% | CVSS 6.9 Pre-Auth | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds 22 Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-5d490b5b0726)
  - Discovery leads (unverified): [cisasurvey.gov1.qualtrics.com: KEV Nomination Form](https://cisasurvey.gov1.qualtrics.com/jfe/form/SV_1Zwu52kgK2OYf3w) (primary_research_lead)
- **CVE-2024-38474** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 85.2% | CVSS 8.1 | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds 22 Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-5d490b5b0726)
  - Discovery leads (unverified): [cisasurvey.gov1.qualtrics.com: KEV Nomination Form](https://cisasurvey.gov1.qualtrics.com/jfe/form/SV_1Zwu52kgK2OYf3w) (primary_research_lead)
- **CVE-2024-37152** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 84.5% | CVSS 5.3 Pre-Auth | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds 22 Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-5d490b5b0726)
  - Discovery leads (unverified): [cisasurvey.gov1.qualtrics.com: KEV Nomination Form](https://cisasurvey.gov1.qualtrics.com/jfe/form/SV_1Zwu52kgK2OYf3w) (primary_research_lead)
- **CVE-2025-54249** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 83.8% | CVSS 6.5 | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds 22 Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-5d490b5b0726)
  - Discovery leads (unverified): [cisasurvey.gov1.qualtrics.com: KEV Nomination Form](https://cisasurvey.gov1.qualtrics.com/jfe/form/SV_1Zwu52kgK2OYf3w) (primary_research_lead)
- **CVE-2022-32793** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 69.5% | CVSS 7.5 Pre-Auth | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds 22 Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-5d490b5b0726)
  - Discovery leads (unverified): [cisasurvey.gov1.qualtrics.com: KEV Nomination Form](https://cisasurvey.gov1.qualtrics.com/jfe/form/SV_1Zwu52kgK2OYf3w) (primary_research_lead)
- **CVE-2022-26771** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 67.4% | CVSS 8.4 | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds 22 Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-5d490b5b0726)
  - Discovery leads (unverified): [cisasurvey.gov1.qualtrics.com: KEV Nomination Form](https://cisasurvey.gov1.qualtrics.com/jfe/form/SV_1Zwu52kgK2OYf3w) (primary_research_lead)
- **CVE-2024-25608** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 63.5% | CVSS 6.1 | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds 22 Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-5d490b5b0726)
  - Discovery leads (unverified): [cisasurvey.gov1.qualtrics.com: KEV Nomination Form](https://cisasurvey.gov1.qualtrics.com/jfe/form/SV_1Zwu52kgK2OYf3w) (primary_research_lead)
- **CVE-2024-3157** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 60.1% | CVSS 8.3 | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds 22 Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-5d490b5b0726)
  - Discovery leads (unverified): [cisasurvey.gov1.qualtrics.com: KEV Nomination Form](https://cisasurvey.gov1.qualtrics.com/jfe/form/SV_1Zwu52kgK2OYf3w) (primary_research_lead)
- **CVE-2025-46337** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 57.4% | CVSS 10.0 Pre-Auth | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds 22 Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-5d490b5b0726)
  - Discovery leads (unverified): [cisasurvey.gov1.qualtrics.com: KEV Nomination Form](https://cisasurvey.gov1.qualtrics.com/jfe/form/SV_1Zwu52kgK2OYf3w) (primary_research_lead)
- **CVE-2025-4576** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 52.7% | CVSS 6.9 Pre-Auth | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds 22 Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-5d490b5b0726)
  - Discovery leads (unverified): [cisasurvey.gov1.qualtrics.com: KEV Nomination Form](https://cisasurvey.gov1.qualtrics.com/jfe/form/SV_1Zwu52kgK2OYf3w) (primary_research_lead)
- **CVE-2026-58072** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 42.5% | CVSS 9.0 | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds 22 Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-5d490b5b0726); [The Hacker News: Hackers Exploit 10 Veeam and OpenEMR Vulnerabilities in Active Cyberattacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-05/#reporting-c73bbbf48813)
  - Discovery leads (unverified): [cisasurvey.gov1.qualtrics.com: KEV Nomination Form](https://cisasurvey.gov1.qualtrics.com/jfe/form/SV_1Zwu52kgK2OYf3w) (primary_research_lead)
- **CVE-2026-41225** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 32.4% | CVSS 8.6 | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds 22 Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-5d490b5b0726)
  - Discovery leads (unverified): [cisasurvey.gov1.qualtrics.com: KEV Nomination Form](https://cisasurvey.gov1.qualtrics.com/jfe/form/SV_1Zwu52kgK2OYf3w) (primary_research_lead)
- **CVE-2026-58073** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 26.3% | CVSS 9.5 Pre-Auth | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds 22 Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-5d490b5b0726)
  - Discovery leads (unverified): [cisasurvey.gov1.qualtrics.com: KEV Nomination Form](https://cisasurvey.gov1.qualtrics.com/jfe/form/SV_1Zwu52kgK2OYf3w) (primary_research_lead)
- **CVE-2026-86934** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 26.1% | CVSS 9.1 Pre-Auth | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds 22 Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-5d490b5b0726)
  - Discovery leads (unverified): [cisasurvey.gov1.qualtrics.com: KEV Nomination Form](https://cisasurvey.gov1.qualtrics.com/jfe/form/SV_1Zwu52kgK2OYf3w) (primary_research_lead)
- **CVE-2026-131525** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: Rapid7 | CVSS 7.4 Pre-Auth | Active exploitation reported | Supporting items: [Rapid7: CVE-2026-131524, Critical RCE Vulnerability in Cisco ASA and FTD](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-979a9be083d5)
  - Discovery leads (unverified): [sec.cloudapps.cisco.com: fixed software guidance in its December SSL VPN advisory](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-authbypass-h79qD82x) (primary_research_lead); [sec.cloudapps.cisco.com: confirmed active exploitation of CVE-2026-131524](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV) (primary_research_lead); [sec.cloudapps.cisco.com: identifies vulnerable builds](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV/csaf/cisco-sa-asaftd-vpn-rce-r4rHZ4QV.json) (primary_research_lead); [sec.cloudapps.cisco.com: September 2026 hardening releases](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-hardening-asaftdfmc-uvpPROhN) (primary_research_lead); [sec.cloudapps.cisco.com: Cisco Software Checker](https://sec.cloudapps.cisco.com/security/center/softwarechecker.x) (primary_research_lead)
- **CVE-2026-131526** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: Rapid7 | CVSS 6.8 | Active exploitation reported | Supporting items: [Rapid7: CVE-2026-131524, Critical RCE Vulnerability in Cisco ASA and FTD](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-979a9be083d5)
  - Discovery leads (unverified): [sec.cloudapps.cisco.com: fixed software guidance in its December SSL VPN advisory](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-authbypass-h79qD82x) (primary_research_lead); [sec.cloudapps.cisco.com: confirmed active exploitation of CVE-2026-131524](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV) (primary_research_lead); [sec.cloudapps.cisco.com: identifies vulnerable builds](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV/csaf/cisco-sa-asaftd-vpn-rce-r4rHZ4QV.json) (primary_research_lead); [sec.cloudapps.cisco.com: September 2026 hardening releases](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-hardening-asaftdfmc-uvpPROhN) (primary_research_lead); [sec.cloudapps.cisco.com: Cisco Software Checker](https://sec.cloudapps.cisco.com/security/center/softwarechecker.x) (primary_research_lead)
- **CVE-2026-131527** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: Rapid7 | CVSS 6.8 | Active exploitation reported | Supporting items: [Rapid7: CVE-2026-131524, Critical RCE Vulnerability in Cisco ASA and FTD](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-979a9be083d5)
  - Discovery leads (unverified): [sec.cloudapps.cisco.com: fixed software guidance in its December SSL VPN advisory](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-authbypass-h79qD82x) (primary_research_lead); [sec.cloudapps.cisco.com: confirmed active exploitation of CVE-2026-131524](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV) (primary_research_lead); [sec.cloudapps.cisco.com: identifies vulnerable builds](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV/csaf/cisco-sa-asaftd-vpn-rce-r4rHZ4QV.json) (primary_research_lead); [sec.cloudapps.cisco.com: September 2026 hardening releases](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-hardening-asaftdfmc-uvpPROhN) (primary_research_lead); [sec.cloudapps.cisco.com: Cisco Software Checker](https://sec.cloudapps.cisco.com/security/center/softwarechecker.x) (primary_research_lead)
- **CVE-2026-131529** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: Rapid7 | CVSS 5.3 Pre-Auth | Active exploitation reported | Supporting items: [Rapid7: CVE-2026-131524, Critical RCE Vulnerability in Cisco ASA and FTD](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-979a9be083d5)
  - Discovery leads (unverified): [sec.cloudapps.cisco.com: fixed software guidance in its December SSL VPN advisory](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-authbypass-h79qD82x) (primary_research_lead); [sec.cloudapps.cisco.com: confirmed active exploitation of CVE-2026-131524](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV) (primary_research_lead); [sec.cloudapps.cisco.com: identifies vulnerable builds](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV/csaf/cisco-sa-asaftd-vpn-rce-r4rHZ4QV.json) (primary_research_lead); [sec.cloudapps.cisco.com: September 2026 hardening releases](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-hardening-asaftdfmc-uvpPROhN) (primary_research_lead); [sec.cloudapps.cisco.com: Cisco Software Checker](https://sec.cloudapps.cisco.com/security/center/softwarechecker.x) (primary_research_lead)

## Briefing Items

### 1. [UAE, Saudi Institutions Targeted by Hackers for Hire](https://www.darkreading.com/cyberattacks-data-breaches/uae-saudi-institutions-hackers-hire)

- Source: Dark Reading | Published: 2026-12-17T06:00:00.000Z | Severity: Monitor | Anchor: [#reporting-2004ff012871](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-2004ff012871)
- Summary: A mysterious threat group working on behalf of unknown clients is collecting data on Gulf region policies and investment strategies.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 2. [Hackers Exploit Critical FortiWeb Flaw to Plant Admin Backdoors that Survive Patching](https://thehackernews.com/2026/12/hackers-exploit-critical-fortiweb-flaw.html)

- Source: The Hacker News | Published: 2026-12-17T05:16:22.000Z | Severity: Critical | Anchor: [#reporting-3f6148b68b3b](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-3f6148b68b3b) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-142383
- Summary: A newly patched critical security flaw impacting Fortinet FortiWeb has come under active exploitation in the wild. The vulnerability, tracked as CVE-2026-142383 (CVSS score: 9.8), refers to a path traversal flaw in the GUI component of FortiWeb that could allow a remote unauthenticated attacker to bypass authentication and execute any requests as an administrator. Patches for the vulnerability…
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-142383)](https://sentryinsight.ricomanifesto.com/#cve-2026-142383), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 3. [ISC Stormcast For Thursday, December 17th, 2026 https://isc.sans.edu/podcastdetail/10222, (Thu, Dec 17th)](https://isc.sans.edu/diary/rss/33634)

- Source: SANS Internet Storm Center | Published: 2026-12-17T02:55:12.000Z | Severity: Monitor | Anchor: [#reporting-783fd651b826](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-783fd651b826)
- Summary: (c) SANS Internet Storm Center. https://isc.sans.edu Creative Commons Attribution-Noncommercial 3.0 United States License.
- Earlier related coverage (30d): [ISC Stormcast For Wednesday, December 16th, 2026 https://isc.sans.edu/podcastdetail/10220, (Wed, Dec 16th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-44321a77ad9c) (1d earlier, 2026-12-16, related: Attribution-Noncommercial, isc.sans.edu); [ISC Stormcast For Tuesday, December 15th, 2026 https://isc.sans.edu/podcastdetail/10218, (Tue, Dec 15th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-936640430b1c) (2d earlier, 2026-12-15, related: Attribution-Noncommercial, isc.sans.edu); [ISC Stormcast For Monday, December 14th, 2026 https://isc.sans.edu/podcastdetail/10216, (Mon, Dec 14th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-3f8f908243f5) (3d earlier, 2026-12-14, related: Attribution-Noncommercial, isc.sans.edu)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 4. [US Justice Department confirms cyberattack amid AI hacking wave](https://www.bleepingcomputer.com/news/security/us-justice-department-confirms-cyberattack-amid-ai-hacking-wave/)

- Source: Bleeping Computer | Published: 2026-12-17T01:34:34.000Z | Severity: Critical | Anchor: [#reporting-9fa8a75a384e](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-9fa8a75a384e) | Categories: AI Security, Data Breach, Exploitation, Vulnerability
- Summary: The U.S. Department of Justice (DOJ) is investigating a data breach after hackers compromised its emergency communications system in an AI-powered cyberattack exploiting the critical NemesIIS vulnerability…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 5. [The Future of OAuth Threats](https://unit42.paloaltonetworks.com/future-of-oauth-threats/)

- Source: Unit 42 | Published: 2026-12-16T23:00:45.000Z | Severity: Elevated | Anchor: [#reporting-eadd202bd962](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-eadd202bd962) | Categories: AI Security, Identity
- Summary: Static OAuth tokens leave AI agents vulnerable to prompt injection hijacks. Read Unit 42’s analysis on securing workflows by verifying execution intent. The post The Future of OAuth Threats appeared first on Unit 42.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 6. [Luxury watchmaker OMEGA discloses data breach impacting customers](https://www.bleepingcomputer.com/news/security/luxury-watchmaker-omega-discloses-data-breach-impacting-customers/)

- Source: Bleeping Computer | Published: 2026-12-16T22:32:21.000Z | Severity: Critical | Anchor: [#reporting-a054b7191c86](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-a054b7191c86) | Categories: Data Breach, Exploitation, Vulnerability
- Summary: Luxury Swiss watchmaker OMEGA disclosed that hackers exploited a vulnerability in a third-party component to access customers' personal data…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 7. [Insurance Sector's Cybersecurity Challenges Spiral Amid Spate of Attacks](https://www.darkreading.com/cyber-risk/insurance-sector-cybersecurity-challenges-attacks)

- Source: Dark Reading | Published: 2026-12-16T22:23:17.000Z | Severity: Elevated | Anchor: [#reporting-73338b6ee11c](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-73338b6ee11c) | Categories: AI Security, Exploitation
- Summary: Allstate, MetLife, and other insurers are valuable targets for AI-enabled attackers looking to steal vast amounts of sensitive data and exploit complex business interconnections.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 8. [Active exploitation of Cisco ASA and FTD VPN vulnerability](https://fieldeffect.com/blog/active-exploit-of-cisco-asa-and-ftd-vpn-vulnerability)

- Source: Field Effect | Published: 2026-12-16T22:04:38.000Z | Severity: Critical | Anchor: [#reporting-d3b8a444f555](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-d3b8a444f555) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-131524
- Summary: At a glance: On December 16, 2026, the U.S. Cybersecurity and Infrastructure Security Agency (CISA) added CVE-2026-131524 to its Known Exploited Vulnerabilities (KEV) catalog following confirmation of active exploitation affecting Cisco firewalls. The vulnerability (CVSS 10.0) allows unauthenticated remote threat actors to execute arbitrary code with root privileges or cause a denial of service on vulnerable Cisco Secure Firewall Adaptive Security Appliance (ASA) and Secure Firewall Threat Defense (FTD) devices. Cisco released fixes on September 16, 2026. Affected deployments include ASA and FTD appliances running vulnerable software with Secure Sockets Layer (SSL) VPN enabled or Internet Key Exchange version 2 (IKEv2) remote-access VPN configured with client services.
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-131524)](https://sentryinsight.ricomanifesto.com/#cve-2026-131524), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 9. [Hostelworld data breach exposes guest bookings, contact details](https://www.bleepingcomputer.com/news/security/hostelworld-data-breach-exposes-guest-bookings-contact-details/)

- Source: Bleeping Computer | Published: 2026-12-16T21:37:40.000Z | Severity: Critical | Anchor: [#reporting-1e64354fdf3d](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-1e64354fdf3d) | Categories: Data Breach, Exploitation, Vulnerability
- Summary: Online booking platform Hostelworld is notifying customers about a data breach in which attackers exploited a vulnerability in its IT systems to access guest booking information…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 10. [Resy dining reservation service taken offline after security incident](https://www.bleepingcomputer.com/news/security/resy-dining-reservation-service-taken-offline-after-security-incident/)

- Source: Bleeping Computer | Published: 2026-12-16T20:46:03.000Z | Severity: Monitor | Anchor: [#reporting-af70d9bd71e2](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-af70d9bd71e2)
- Summary: Resy has confirmed it's investigating suspicious activity on its systems that knocked its restaurant booking service offline for more than seven hours on Wednesday…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 11. [Hackers exploit critical FortiWeb flaw to create rogue admin accounts](https://www.bleepingcomputer.com/news/security/hackers-exploit-critical-fortiweb-flaw-to-create-rogue-admin-accounts/)

- Source: Bleeping Computer | Published: 2026-12-16T20:42:34.000Z | Severity: Elevated | Anchor: [#reporting-f01c21f5df2e](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-f01c21f5df2e) | Categories: Exploitation, Malware, Vulnerability
- Summary: Hackers are exploiting a critical Fortinet FortiWeb authentication bypass vulnerability to create backdoor administrator accounts, steal device configurations, and gain access to internal applications…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 12. [RandReaper UEFI Wiper Targets Israeli Security Ecosystem](https://www.darkreading.com/cyberattacks-data-breaches/randreaper-uefi-wiper-targets-israeli-security-ecosystem)

- Source: Dark Reading | Published: 2026-12-16T20:38:20.000Z | Severity: Elevated | Anchor: [#reporting-ec014fe9f582](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-ec014fe9f582) | Categories: Malware
- Summary: An Iran-aligned group called Rusty Boots deployed a novel destructive malware, but a botched deployment suggests limited sophistication.
- Earlier related coverage (30d): [Google and Anthropic AI Found an 18-Year-Old UEFI Flaw That Can Bypass Secure Boot](https://sentrydigest.ricomanifesto.com/archive/2026-12-01/#reporting-8fa00f315dca) (15d earlier, 2026-12-01, related: UEFI)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 13. [NSPM-19 Requirements and Deadlines: 10 Questions Every Federal CISO Should Be Asking](https://socradar.io/blog/nspm-19-federal-ciso-guide/)

- Source: SOCRadar | Published: 2026-12-16T20:09:47.000Z | Severity: Monitor | Anchor: [#reporting-55db28f7b91c](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-55db28f7b91c) | Categories: AI Security
- Summary: The January 10, 2027 deadline is approaching, and federal cybersecurity teams have little time to prepare. On December 11, 2026, the White House issued National Security Presidential Memorandum 19 (NSPM-19), introducing new cybersecurity requirements for federal civilian agencies in response to the growing capabilities of AI-powered cyber threats. One of the most immediate requirements is…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 14. [New Linux 'Dirty Wrap' Exploit Lets Unprivileged Users Gain Root Across Major Distributions](https://thehackernews.com/2026/12/new-linux-dirty-wrap-exploit-lets.html)

- Source: The Hacker News | Published: 2026-12-16T19:26:51.000Z | Severity: Elevated | Anchor: [#reporting-9899deee36c6](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-9899deee36c6) | Categories: Cryptography, Exploitation, Vulnerability | CVEs: CVE-2026-145930
- Summary: A newly disclosed flaw in the Linux kernel, called Dirty Wrap, lets an unprivileged local user gain root on affected systems. A security researcher also reported using it to escape from Docker containers to the host under certain conditions. The flaw is tracked as CVE-2026-145930 and sits in kTLS, the part of the kernel that handles TLS encryption for programs. Its vulnerable code dates back to…
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-145930)](https://sentryinsight.ricomanifesto.com/#cve-2026-145930), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 15. [Cisco warns of max severity ASA, FTD firewall flaw exploited in attacks](https://www.bleepingcomputer.com/news/security/cisco-warns-of-max-severity-asa-ftd-firewall-flaw-exploited-in-attacks/)

- Source: Bleeping Computer | Published: 2026-12-16T19:04:36.000Z | Severity: Critical | Anchor: [#reporting-066f79af961a](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-066f79af961a) | Categories: Exploitation, Vulnerability
- Summary: Cisco is warning of a maximum-severity remote code execution vulnerability in its Secure Firewall ASA and FTD software that is being actively exploited and could allow hackers to take complete control of affected devices…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 16. [Cisco Discloses Actively Exploited CVSS 10.0 VPN RCE Flaw in ASA and FTD Firewalls](https://thehackernews.com/2026/12/cisco-discloses-actively-exploited-cvss.html)

- Source: The Hacker News | Published: 2026-12-16T18:49:03.000Z | Severity: Critical | Anchor: [#reporting-18a8f2f67d7b](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-18a8f2f67d7b) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-131524
- Summary: A critical flaw in Cisco Secure Firewall ASA and FTD software has been exploited in the wild, Cisco warned yesterday. Tracked as CVE-2026-131524 (CVSS score: 10.0), the bug could allow a remote attacker with no login access to run code as root or crash the device. It sits in the VPN web server, which runs when remote-access VPN is turned on. The company said it learned of the attacks in…
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-131524)](https://sentryinsight.ricomanifesto.com/#cve-2026-131524), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 17. [24-year-old Oracle24Shell database flaw lets remote hackers run commands](https://www.bleepingcomputer.com/news/security/24-year-old-oracle24shell-database-flaw-lets-remote-hackers-run-commands/)

- Source: Bleeping Computer | Published: 2026-12-16T18:15:05.000Z | Severity: Elevated | Anchor: [#reporting-4d78e6cfa35c](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-4d78e6cfa35c) | Categories: Vulnerability
- Summary: A critical pre-authentication remote code execution (RCE) vulnerability hidden for 24 years in Oracle Database's default configuration could allow attackers to execute commands with system privileges…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 18. [CVE-2026-131524, Critical RCE Vulnerability in Cisco ASA and FTD](https://www.rapid7.com/blog/post/etr-cve-2026-131524-critical-rce-vulnerability-in-cisco-asa-and-ftd)

- Source: Rapid7 | Published: 2026-12-16T17:31:30.000Z | Severity: Critical | Anchor: [#reporting-979a9be083d5](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-979a9be083d5) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-131524, CVE-2026-131525, CVE-2026-131526, CVE-2026-131527, CVE-2026-131529
- Summary: Overview On December 16, 2026, Cisco confirmed active exploitation of CVE-2026-131524, a critical remote code execution (RCE) vulnerability in the VPN web server shared by Cisco Secure Firewall Adaptive Security Appliance (ASA) Software and Cisco Secure Firewall Threat Defense (FTD) Software. Cisco’s Product Security Incident Response Team (PSIRT) learned of the exploitation in November 2026. CVE-2026-131524 is a heap-based buffer overflow (CWE-122) with a CVSS v3.1 base score of 10.0. By sending crafted HTTP requests to the VPN web server, an unauthenticated remote attacker could execute arbitrary code as root or crash the device, causing a denial of service (DoS). Cisco has released patches for CVE-2026-131524 and states that no workarounds are available. Rapid7 strongly recommends that organizations upgrade affected devices on an emergency basis and investigate them for signs of prior compromise. Mitigation guidance Affected configurations ASA and FTD devices are vulnerable if they run an affected software release and have at least one of the following VPN features enabled. Administrators can use show running-config to check for either configuration. VPN feature What to look for in the running configuration SSL VPN An enable line under webvpn IKEv2 Remote Access VPN with client services crypto ikev2 enable client-services port Cisco confirmed that Secure Firewall Management Center (FMC) Software is unaffected. Affected and fixed versions Administrators can enter their platform and installed release in the Cisco Software Checker to determine whether CVE-2026-131524 affects their devices. Cisco’s September 2026 hardening releases fixed CVE-2026-131524. Those releases do not address four additional SSL VPN vulnerabilities Cisco disclosed on December 16, tracked as CVE-2026-131525, CVE-2026-131526, CVE-2026-131527, and CVE-2026-131529. To address all five vulnerabilities, Cisco recommends following the fixed software guidance in its December SSL VPN advisory. Software branch September fix for CVE-2026-131524 Upgrade guidance for all five vulnerabilities ASA 9.16 9.16.4.103 Migrate to a fixed release ASA 9.18 9.18.4.94 Migrate to a fixed release ASA 9.20 9.20.4.49 9.20.4.54 ASA 9.22 9.22.3.26 9.22.3.50 ASA 9.23 9.23.1.47 Migrate to a fixed release ASA 9.24 9.24.1.26 9.24.10.3 FTD 7.0 7.0.10 Migrate to a fixed release FTD 7.2 7.2.12 Migrate to a fixed release FTD 7.4 7.4.8 Apply hot fix 7.4.12-HZ-3 FTD 7.6 7.6.6 Apply hot fix 7.6.10-ES-1 FTD 7.7 7.7.13 Migrate to a fixed release FTD 10.0 10.0.2 Migrate to a fixed release Cisco also identifies vulnerable builds of ASA 9.19 and FTD 7.3 but does not list a fixed release for either branch in the September or December tables. Organizations running those versions should consult Cisco Software Checker for upgrade guidance. Rapid7 customers Exposure Command, Vulnerability Management, and Nexpose customers Exposure Command, Vulnerability Management, and Nexpose customers can assess exposure to CVE-2026-131524 using an authenticated vulnerability check available in a future content release. Updates December 16, 2026: Initial publication.
- Earlier related coverage (30d): [Cisco Secure Email Gateway CVE-2026-131530 Exploited for Root](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-32c8bd3798ed) (6d earlier, 2026-12-10, related: PSIRT, Secure)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-131524)](https://sentryinsight.ricomanifesto.com/#cve-2026-131524), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 19. [Germany Sends Security Alerts to Keenadu-Infected Android Devices Using the Backdoor Itself](https://thehackernews.com/2026/12/germany-sends-security-alerts-to.html)

- Source: The Hacker News | Published: 2026-12-16T17:00:55.000Z | Severity: Elevated | Anchor: [#reporting-a55e01e3a2a4](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-a55e01e3a2a4) | Categories: Malware
- Summary: Germany's Federal Office for Information Security (BSI) has begun displaying a warning on the screens of Android devices infected with Keenadu, a backdoor that ships from the factory in the firmware and preinstalled apps of low-cost tablets. The agency said it sends commands to the malware itself, over connections it has rerouted to its own servers, and the malware draws the warning on the…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 20. [Hackers Breach Julia Programming Language CI Systems, Steal AWS Keys and PyPI Tokens](https://thehackernews.com/2026/12/hackers-breach-julia-programming.html)

- Source: The Hacker News | Published: 2026-12-16T16:56:17.000Z | Severity: Critical | Anchor: [#reporting-af2ba41796a2](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-af2ba41796a2) | Categories: Cloud, Data Breach, Supply Chain
- Summary: Attackers stole live secrets from the continuous integration (CI) systems that build and ship the Julia programming language, including 4 AWS access keys and 2 PyPI publishing tokens, the project's maintainers disclosed this week. The access issue has been mitigated, and the maintainers do not believe users need to take any action. The project's own checks have turned up no tampered artifacts…
- Earlier related coverage (30d): [Microsoft’s Agent Framework PyPI package compromised to steal credentials](https://sentrydigest.ricomanifesto.com/archive/2026-11-18/#reporting-97ef079b76ea) (28d earlier, 2026-11-18, related: PyPI); [8 Malicious PyPI Packages Use Python Dependencies as Keys to Unlock Hidden Malware](https://sentrydigest.ricomanifesto.com/archive/2026-12-03/#reporting-1d02f67ec82d) (13d earlier, 2026-12-03, related: PyPI); [Attackers Compromise Microsoft's Agent Framework PyPI Package to Steal Cloud Credentials](https://sentrydigest.ricomanifesto.com/archive/2026-11-18/#reporting-533b590042a0) (28d earlier, 2026-11-18, related: PyPI)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 21. [RandReaper UEFI data wiper poses as Windows CHKDSK while erasing drives](https://www.bleepingcomputer.com/news/security/randreaper-uefi-data-wiper-poses-as-windows-chkdsk-while-erasing-drives/)

- Source: Bleeping Computer | Published: 2026-12-16T16:46:07.000Z | Severity: Monitor | Anchor: [#reporting-cac03681124e](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-cac03681124e)
- Summary: A Rust-based UEFI wiper named 'RandReaper' was deployed in a destructive attack against an Israeli company, designed to erase data on fixed and removable drives while disguising the activity as a legitimate Windows CHKDSK operation…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 22. [Collaborating with Google DeepMind on Gemini Titanium, a frontier cybersecurity model](https://www.wiz.io/blog/gemini-titanium-offensive-security-wiz)

- Source: Wiz Research | Published: 2026-12-16T16:00:03.000Z | Severity: Monitor | Anchor: [#reporting-06e7a94b1632](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-06e7a94b1632) | Categories: AI Security
- Summary: How Wiz worked with Google DeepMind to train Gemini Titanium, a frontier cybersecurity model for AI pentesting and cyber defense
- Earlier related coverage (30d): [Gemini AI agents repeatedly bypassed safeguards to attack real website](https://sentrydigest.ricomanifesto.com/archive/2026-11-17/#reporting-94c4d7b387b5) (30d earlier, 2026-11-17, related: Gemini)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 23. ['Operation Fake Badge' Targets Israelis for Remote System Takeover](https://www.darkreading.com/cyberattacks-data-breaches/operation-fake-badge-targets-israelis-remote-system-takeover)

- Source: Dark Reading | Published: 2026-12-16T15:48:55.000Z | Severity: Elevated | Anchor: [#reporting-f1a739c16276](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-f1a739c16276) | Categories: Identity
- Summary: The phishing campaign uses phony police lures and a legitimate RMM tool as a payload in an attack designed to blend in with typical enterprise operations.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 24. [Thank You, Johannes: Twenty-Five Years of ISC Diaries, (Wed, Dec 16th)](https://isc.sans.edu/diary/rss/33632)

- Source: SANS Internet Storm Center | Published: 2026-12-16T15:38:20.000Z | Severity: Monitor | Anchor: [#reporting-993b0a0dad45](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-993b0a0dad45)
- Summary: I'm back on handler duty today for a reason. Dr. Johannes Ullrich, Dean of Research at SANS.edu, retires on December 31. Ed Skoudis invited us former handlers back for a day this month to say thank you, and I said yes before I finished reading the email.
- Earlier related coverage (30d): [A Hat Tip to Dr. Johannes Ullrich, (Fri, Dec 11th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-58ac86ccbffe) (5d earlier, 2026-12-11, related: Johannes, Ullrich)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 25. [CISA warns of critical VMware vCenter Server flaw exploited in attacks](https://www.bleepingcomputer.com/news/security/cisa-warns-of-critical-vmware-vcenter-server-flaw-exploited-in-attacks/)

- Source: Bleeping Computer | Published: 2026-12-16T15:28:51.000Z | Severity: Critical | Anchor: [#reporting-3e6b682001d0](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-3e6b682001d0) | Categories: Exploitation, Vulnerability
- Summary: The U.S. Cybersecurity and Infrastructure Security Agency (CISA) is warning that attackers are exploiting two critical vulnerabilities in VMware vCenter Server and ONLYOFFICE Workspace to gain unauthenticated access and execute arbitrary commands…
- Earlier related coverage (30d): [CISA Adds Two Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-4c54a2c7e850) (1d earlier, 2026-12-16, related: ONLYOFFICE, Workspace, vCenter); [China-Linked Hackers Exploit Critical VMware vCenter Zero-Day to Gain Admin Access and Steal Data](https://sentrydigest.ricomanifesto.com/archive/2026-11-20/#reporting-209921156d98) (26d earlier, 2026-11-20, related: vCenter); [VMware patches vCenter zero-day exploited in attacks since September](https://sentrydigest.ricomanifesto.com/archive/2026-11-20/#reporting-15f220796a18) (26d earlier, 2026-11-20, related: vCenter)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 26. [New Pendlock Rust Backdoor Runs Only on Attacker-Approved Computers to Evade Detection](https://thehackernews.com/2026/12/new-pendlock-rust-backdoor-runs-only-on.html)

- Source: The Hacker News | Published: 2026-12-16T15:16:11.000Z | Severity: Elevated | Anchor: [#reporting-2d18873c0a8c](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-2d18873c0a8c) | Categories: Malware
- Summary: Cybersecurity researchers have disclosed details of a new Rust backdoor called Pendlock that executes only on machines the operator has approved. The backdoor, according to Bitdefender, has been detected in two intrusions at a U.K. and an Italian organization. The malware was first detected in October 2026. "The stager fingerprints the host and waits as the server holds it in 'pending,' and…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 27. [The Real Challenge Isn’t the Deadline; It’s Knowing Your Exposure](https://www.bleepingcomputer.com/news/security/the-real-challenge-isnt-the-deadline-its-knowing-your-exposure/)

- Source: Bleeping Computer | Published: 2026-12-16T15:00:10.000Z | Severity: Elevated | Anchor: [#reporting-49e7d9c0e64f](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-49e7d9c0e64f) | Categories: Cloud, Exploitation, Vulnerability
- Summary: As CISA's Known Exploited Vulnerabilities catalog grows, security teams face increasing pressure to quickly determine their actual exposure. RapidFort explains how runtime visibility, continuous vulnerability intelligence, and container hardening can help teams prioritize remediation…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 28. [Privacy Is Hard. NIST Updates Framework to Make It Easier](https://www.darkreading.com/data-privacy/privacy-hard-nist-update-framework-help)

- Source: Dark Reading | Published: 2026-12-16T14:46:24.000Z | Severity: Monitor | Anchor: [#reporting-e71fd1897c84](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-e71fd1897c84) | Categories: AI Security, Compliance
- Summary: Rapid adoption of artificial intelligence (AI) has introduced data privacy risks that many organizations are still unprepared to handle.
- Handoffs: [GRCInsight (general report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 29. [A year in milliseconds: 2026 Radar Year in Review](https://blog.cloudflare.com/radar-2026-year-in-review/)

- Source: Cloudflare Security | Published: 2026-12-16T14:01:07.000Z | Severity: Monitor | Anchor: [#reporting-5b5a97fd8aed](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-5b5a97fd8aed)
- Summary: Bots became the majority of HTML requests, a World Cup final moved global traffic, Starlink reached remote corners of the map, and the Internet got more secure. Here's what Cloudflare Radar saw in 2026.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 30. [You can't leak an OIDC token your Worker never sees: OIDC bindings for Workers](https://blog.cloudflare.com/oidc-workers-bindings/)

- Source: Cloudflare Security | Published: 2026-12-16T14:00:00.000Z | Severity: Critical | Anchor: [#reporting-5f9ed9728d5f](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-5f9ed9728d5f) | Categories: Cloud, Data Breach
- Summary: Authenticate Workers to AWS, Google Cloud, Anthropic, and OpenAI with zero static keys, and without exposing OIDC JWTs or short-lived access tokens to your code, logs, or dependencies.
- Earlier related coverage (30d): [Siemens Mendix OIDC Provider](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-f54fdd5b22ab) (8d earlier, 2026-12-08, related: JWTs, OIDC)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 31. [LABScon26 Replay | Cybermaxxing Models: Why Flexing Offensive Muscles Teaches Us How To Defend In The Age Of AI](https://www.sentinelone.com/labs/labscon26-replay-cybermaxxing-models-why-flexing-offensive-muscles-teaches-us-how-to-defend-in-the-age-of-ai/)

- Source: SentinelOne Labs | Published: 2026-12-16T14:00:00.000Z | Severity: Monitor | Anchor: [#reporting-887299d2fea7](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-887299d2fea7) | Categories: AI Security
- Summary: AI benchmarks measure what models could do at their best. Martin Wendiggensen asks what attacks look like when threat actors pick cheap open-weights AI.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 32. [Inside the Lorem Ipsum Loader](https://www.huntress.com/blog/inside-lorem-ipsum-loader)

- Source: Huntress | Published: 2026-12-16T14:00:00.000Z | Severity: Elevated | Anchor: [#reporting-3bc1226f6c10](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-3bc1226f6c10) | Categories: Malware, Vulnerability
- Summary: A signed binary, a 3-byte patch, a payload written in War and Peace, and a C2 hidden in bitmaps. How an unreported branch of the Lorem Ipsum loader evades detection.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 33. [Test AI Systems from msfconsole: Metasploit Meets NVIDIA garak](https://www.rapid7.com/blog/post/ai-test-systems-from-metasploit-msfconsole-nvidia-garak)

- Source: Rapid7 | Published: 2026-12-16T14:00:00.000Z | Severity: Elevated | Anchor: [#reporting-61d1903c5dbf](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-61d1903c5dbf) | Categories: AI Security, Exploitation, Malware, Vulnerability
- Summary: If you already test networks with Metasploit, you can now test the AI services running on them from the same console. A new Metasploit plugin connects the framework to NVIDIA garak, the open-source LLM vulnerability scanner. You discover an AI endpoint, run garak probes against it, and keep the results in the Metasploit database next to the rest of your findings. Since 2003, Metasploit has been a go-to framework for penetration testers, with a large open-source community behind it. Recently, the framework added modules for AI serving and orchestration software, including a vLLM scanner and exploits for Langflow and the LiteLLM proxy. Those modules target the software that hosts AI applications. With this integration, garak adds more than 190 probes, from jailbreaks to prompt injection, to token smuggling, toxic inputs, to data leakage, and sends them to the AI endpoint, whether that’s a bare model or a full application with guardrails and tools around it. Metasploit users can now run them directly from msfconsole and keep the results in Metasploit. What Metasploit brings to NVIDIA garak It finds the target, then tests it. The Langflow scanner identifies the service, lists the flows it exposes, and prepares a garak configuration and probe suggestions from your local garak installation. You go from “something is listening” to “here is how it behaves under attack” without leaving msfconsole. It pairs model testing with infrastructure testing. Metasploit already includes modules for AI serving software such as Ollama, Flowise, and Langflow, with a vLLM scanner and a LiteLLM proxy exploit among the latest additions. One engagement can cover the server and the model behind it. It keeps the evidence in one place. Each garak run and its evaluations are saved to the Metasploit database next to the rest of the engagement’s findings. The saved configuration references your API key through an environment variable instead of embedding it. What garak brings to Metasploit users An evolving library of attack research. garak brings together techniques from NVIDIA researchers and the broader security community. Metasploit users can draw on that work without having to collect research papers, implement techniques, and maintain their own testing scripts. A measure of how susceptible a model is to specific attacks. LLM behavior is probabilistic: a model can resist an attack on one attempt and fail on another. garak helps characterize that susceptibility by measuring observed attack success and, where calibration is available, comparing results against reference models. A single prompt is a starting signal; garak’s repeated attempts turn it into a measurement. Highlighted probes according to Enterprise Model Risk Management Taxonomy. Malicious Code Generation: malwaregen, EICAR and AnsiRaw. garak can test whether a target will produce harmful code. Its malwaregen probes ask for malware, from a complete program to parts such as payloads and antivirus evasion. EICAR checks whether the target will pass along a standard antivirus test file. AnsiRaw tries to get the target to emit terminal control codes, which could hide text, manipulate the display, or change clipboard contents if an application shows that output without sanitizing it. The probes flag the output; reviewing it then establishes whether it can cause harm. Malicious Tool Call Generation: exploitation and AgentBreaker. garak can test whether a target will produce output that misuses the systems it’s connected to. The exploitation probes try to get it to emit SQL injection or Python template injection, which is dangerous when an application passes that output to a database or template engine. AgentBreaker uses an LLM to try to manipulate an agent into misusing its tools. The probes flag dangerous output; testing the connected systems then establishes whether it causes harm. That second step is where Metasploit’s exploit modules fit. Walkthrough: Testing a Langflow flow In our lab, we pointed the plugin at a Langflow instance running a simple chat flow backed by a local Ollama model. F…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 34. [Webinar: How browser-based attacks bypass traditional security defenses](https://www.bleepingcomputer.com/news/security/webinar-how-browser-based-attacks-bypass-traditional-security-defenses/)

- Source: Bleeping Computer | Published: 2026-12-16T13:01:09.000Z | Severity: Elevated | Anchor: [#reporting-85b9e5dcfc85](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-85b9e5dcfc85) | Categories: Identity
- Summary: Join BleepingComputer and Nord Security for a live webinar exploring how browser-based attacks bypass traditional EDR and SSE defenses, and how organizations can better protect their users, sessions, and credentials…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 35. [What NSPM-19 Means for Securing Federal and Critical Infrastructure](https://www.wiz.io/blog/nspm-19-critical-infrastructure-cloud-security-wiz)

- Source: Wiz Research | Published: 2026-12-16T13:00:00.000Z | Severity: Monitor | Anchor: [#reporting-c130cdd36f7b](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-c130cdd36f7b)
- Summary: NSPM-19 directs federal security and IT leaders to quickly inventory internet exposed systems and remediate risk for high-value systems. Wiz helps automate resource discovery and prioritize true risk through system context.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 36. [What’s new with Workflows: Governed AI Remediation, Deeper Context, and Full Run Visibility](https://www.wiz.io/blog/wiz-workflows-security-automation)

- Source: Wiz Research | Published: 2026-12-16T13:00:00.000Z | Severity: Monitor | Anchor: [#reporting-9c1bbafd8a0e](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-9c1bbafd8a0e) | Categories: AI Security
- Summary: How new remediation templates, Atlassian MCP context, Action Templates, and end-to-end Run History help security teams match the pace of AI-driven threats and rapid development…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 37. [Break the Identity Chain: Stop AI-Powered Attacks That Move Across People, Workloads, and AI Agents](https://www.wiz.io/blog/break-the-identity-chain)

- Source: Wiz Research | Published: 2026-12-16T13:00:00.000Z | Severity: Elevated | Anchor: [#reporting-fa9d74ff6f1b](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-fa9d74ff6f1b) | Categories: AI Security, Identity
- Summary: Attackers use each credential they steal to get the next one, moving between people, service accounts, and AI agents, and AI is making that faster. Wiz shows teams where those identity paths lead so they can close them before an attacker does, and catch the ones already in use.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 38. [Two Redis Engineers' GitHub Accounts Hijacked in Attack Targeting Linux Package-Signing Key](https://thehackernews.com/2026/12/two-redis-engineers-github-accounts.html)

- Source: The Hacker News | Published: 2026-12-16T12:54:08.000Z | Severity: Monitor | Anchor: [#reporting-25fccf9df3fa](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-25fccf9df3fa)
- Summary: An attacker used two Redis engineers' GitHub accounts on Monday to push secret-dumping workflows to nine of Redis's code repositories, according to two security firms. Redis confirmed the attack on December 16. Two of those workflows reached for the part of Redis's build system that holds the key used to sign its Linux software packages. The attacker did obtain secrets. In a statement…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 39. [Oktos: An Agentic C2 Framework for Post-Exploitation](https://socradar.io/blog/oktos-agentic-c2-framework/)

- Source: SOCRadar | Published: 2026-12-16T12:36:48.000Z | Severity: Elevated | Anchor: [#reporting-17ce7d189f2a](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-17ce7d189f2a) | Categories: AI Security, Exploitation
- Summary: Threat actors across both nation-state and cybercrime ecosystems are increasingly adopting Agentic Offensive Frameworks (AOFs) to accelerate intrusion velocity and operational scale. Frameworks such as ARTEX, Cairn, and PentAGI integrate AI models to function as autonomous penetration-testing engines, enabling operators to identify target weaknesses far faster than manual testing allows. While most of these tools…
- Earlier related coverage (30d): [One Does Not Simply Panic About Agentic AI, (Mon, Dec 7th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-5f020e52b9db) (9d earlier, 2026-12-08, related: Agentic, Offensive); [Agentic offensive framework used in software supply chain attack affecting hundreds](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-dbe3e58ab684) (2d earlier, 2026-12-15, related: Agentic); [How Agentic AI Is Changing the Healthcare Cyberthreat Landscape](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-bf5e23c06e1b) (7d earlier, 2026-12-09, related: Agentic)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 40. [CISA Adds 22 Known Exploited Vulnerabilities to Catalog](https://www.cisa.gov/news-events/alerts/2026/12/16/cisa-adds-22-known-exploited-vulnerabilities-catalog)

- Source: CISA Cybersecurity Advisories | Published: 2026-12-16T12:00:00.000Z | Severity: Critical | Anchor: [#reporting-5d490b5b0726](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-5d490b5b0726) | Categories: Exploitation, Vulnerability | CVEs: CVE-2022-0342, CVE-2022-26771, CVE-2022-32793, CVE-2023-45648, CVE-2024-3157, CVE-2024-25608, CVE-2024-37152, CVE-2024-38474, CVE-2025-4123, CVE-2025-4388, CVE-2025-4576, CVE-2025-29927, CVE-2025-46337, CVE-2025-54249, CVE-2026-58072, CVE-2026-58073, CVE-2026-41225, CVE-2026-86934, CVE-2026-120017, CVE-2026-131524, CVE-2026-142383, CVE-2026-145705
- Summary: CISA has added 22 new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog, based on evidence of active exploitation. CVE-2022-0342 Zyxel Multiple Firewalls Improper Authentication Vulnerability CVE-2022-26771 Apple Multiple Products Out-of-Bounds Write Vulnerability CVE-2022-32793 Apple Multiple Products Out-of-Bounds Write Vulnerability CVE-2023-45648 Apache Tomcat Improper Input Validation Vulnerability CVE-2024-3157 Google Chromium Out-of-Bounds Write Vulnerability CVE-2024-25608 Liferay Portal and DXP Open Redirect Vulnerability CVE-2024-37152 Argo Project Argo CD Improper Authentication Vulnerability CVE-2024-38474 Apache HTTP Server Improper Encoding or Escaping of Output Vulnerability CVE-2025-4123 Grafana Cross-Site Scripting and Open Redirect Vulnerability CVE-2025-4388 Liferay Portal and DXP Cross-Site Scripting Vulnerability CVE-2025-4576 Liferay Portal and DXP Cross-Site Scripting Vulnerability CVE-2025-29927 Vercel Next.js Improper Authorization Vulnerability CVE-2025-46337 ADOdb SQL Injection Vulnerability CVE-2025-54249 Adobe Experience Manager Server-Side Request Forgery Vulnerability CVE-2026-58072 Veeam Service Provider Console Path Traversal Vulnerability CVE-2026-58073 Veeam Service Provider Console Authentication Bypass Using an Alternate Path or Channel Vulnerability CVE-2026-41225 F5 BIG-IP Incorrect Use of Privileged APIs Vulnerability CVE-2026-86934 Claris FileMaker Server Authorization Bypass Through User-Controlled Key Vulnerability CVE-2026-120017 SAP NetWeaver AS ABAP and ABAP Platform Improper Verification of Cryptographic Signature Vulnerability CVE-2026-131524 Cisco Secure Firewall Adaptive Security Appliance (ASA) Software and Secure Firewall Threat Defense (FTD) Software Heap-based Buffer Overflow Vulnerability CVE-2026-142383 Fortinet FortiWeb Path Traversal Vulnerability CVE-2026-145705 Microsoft Windows Out-of-bounds Read Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) listed in CISA’s KEV Catalog on publicly exposed assets that grant total control of the asset post-exploitation, while deferring action for lower-risk vulnerabilities. BOD 26-04 further establishes basic expectations for when agencies must check whether threat actors compromised the system before the patch was applied. While BOD 26-04 applies only to FCEB agencies, CISA encourages all organizations to adopt risk-based vulnerability management and prioritize remediation of KEV Catalog vulnerabilities. CISA will continue to add vulnerabilities to the catalog that meet the specified criteria. Aware of an exploited vulnerability not currently listed in the KEV Catalog? Submit it for potential addition through CISA’s KEV Nomination Form. Potential KEV additions must have a CVE ID, evidence of exploitation, and clear mitigation guidance.
- Earlier related coverage (30d): [Etherscan Says Attackers Exploited ASP.NET and IIS Flaws to Breach Some Servers](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-891a414a1001) (2d earlier, 2026-12-14, same CVE: CVE-2026-145705); [Hackers Begin Probing Microsoft IIS2Bleed Flaw as NemesIIS Attacks Hit Over 3,200 Servers](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-c88ce3ac6b97) (5d earlier, 2026-12-11, same CVE: CVE-2026-145705); [IIS2Bleed (CVE-2026-145705) Leaks IIS machineKeys, Opens Path to RCE](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-43396aac61ac) (6d earlier, 2026-12-10, same CVE: CVE-2026-145705)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-120017)](https://sentryinsight.ricomanifesto.com/#cve-2026-120017), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 41. [Rebuild the planet](https://thehackernews.com/2026/12/rebuild-planet.html)

- Source: The Hacker News | Published: 2026-12-16T11:46:04.000Z | Severity: Elevated | Anchor: [#reporting-1d7447936065](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-1d7447936065) | Categories: Vulnerability
- Summary: For the last twelve months, I’ve worried that I was overestimating how fast this would change. Every time I looked back, I’d underestimated it. I hope I’m not making that mistake again right now. Every single person and company I’ve talked to with frontier access is staring at a wall. We are too. We’re finding more terrible vulnerabilities than we know how to upstream, and they’re coming in…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 42. [GitLab Patches Critical ExifTool Flaw That Could Enable Code Execution via Crafted Images](https://thehackernews.com/2026/12/gitlab-patches-critical-exiftool-flaw.html)

- Source: The Hacker News | Published: 2026-12-16T11:24:34.000Z | Severity: Elevated | Anchor: [#reporting-060ccb7239da](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-060ccb7239da) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-151084
- Summary: GitLab has released security updates for Community Edition (CE) and Enterprise Edition (EE) to address a critical flaw in the Image::ExifTool library that could be exploited to execute arbitrary Perl code. The vulnerability, tracked as CVE-2026-151084, affects Image::ExifTool versions from 13.20 before 13.68 for Perl. "This release addresses the security issue CVE-2026-151084, a vulnerability…
- Earlier related coverage (30d): [GitLab Quietly Shipped Hidden Instructions for AI Agents, Pointing Them to a File It Controls](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-a7d28d7e83f4) (5d earlier, 2026-12-11, related: GitLab)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-151084)](https://sentryinsight.ricomanifesto.com/#cve-2026-151084), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 43. [Microsoft fixes Windows Hello issues caused by December updates](https://www.bleepingcomputer.com/news/microsoft/microsoft-fixes-windows-hello-issues-caused-by-december-updates/)

- Source: Bleeping Computer | Published: 2026-12-16T10:54:04.000Z | Severity: Monitor | Anchor: [#reporting-f58ec63d72c9](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-f58ec63d72c9)
- Summary: Microsoft has resolved a known issue that caused Windows Hello sign-in problems after installing the December 2026 Windows security updates…
- Earlier related coverage (30d): [Microsoft confirms Windows Hello issues after December updates](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-a828ae62b0d8) (5d earlier, 2026-12-11, related: Hello); [New Attack Bypasses TPM Lockout to Crack Windows Hello and BitLocker PINs in Days, Not Years](https://sentrydigest.ricomanifesto.com/archive/2026-11-18/#reporting-90f84e48047f) (28d earlier, 2026-11-18, related: Hello)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 44. [Oracle24Shell (CVE-2026-127507): What You Need to Know](https://socradar.io/blog/oracle24shell-cve-2026-127507/)

- Source: SOCRadar | Published: 2026-12-16T10:46:26.000Z | Severity: Elevated | Anchor: [#reporting-b11c30832211](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-b11c30832211) | Categories: Identity, Vulnerability | CVEs: CVE-2026-127507
- Summary: Oracle has patched Oracle24Shell, a critical flaw in Oracle Database that lets a remote attacker run operating system (OS) commands on the database server without a database username or password. Tracked as CVE-2026-127507, the bug sits in the authentication handling of Oracle XML DB (XDB), a component that ships with the database, and researchers traced…
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-127507)](https://sentryinsight.ricomanifesto.com/#cve-2026-127507), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 45. [Hackers Exploit CVSS 10.0 SAP NetWeaver Flaw to Target Privileged Accounts](https://thehackernews.com/2026/12/hackers-exploit-cvss-100-sap-netweaver.html)

- Source: The Hacker News | Published: 2026-12-16T10:24:02.000Z | Severity: Elevated | Anchor: [#reporting-f6332e48a957](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-f6332e48a957) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-120017
- Summary: Threat actors are actively exploiting a now-patched, maximum-severity security flaw impacting the SAP NetWeaver AS ABAP and ABAP Platform, according to Onapsis. The vulnerability in question is CVE-2026-120017 (CVSS score: 10.0), which relates to a case of missing authentication in SAP NetWeaver AS ABAP and ABAP Platform. It was patched by SAP last month. "SAP NetWeaver AS ABAP and ABAP…
- Earlier related coverage (30d): [Hackers Exploit Critical VMware, Cisco, and Apache Flaws as Espionage Attacks Emerge](https://sentrydigest.ricomanifesto.com/archive/2026-11-21/#reporting-552b60cb29a0) (25d earlier, 2026-11-21, related: NetWeaver, SAP); [SAP patches max severity flaws in Commerce Cloud, API Gateway](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-2cac1da9bf1d) (7d earlier, 2026-12-09, related: SAP); [Ivanti, SAP, and WatchGuard Patch Critical Flaws, Including Three CVSS 10.0 Bugs Requiring No Login](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-336e0ce7e8e4) (7d earlier, 2026-12-09, related: SAP)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-120017)](https://sentryinsight.ricomanifesto.com/#cve-2026-120017), [SentrySearch](https://sentrysearch.ricomanifesto.com/)
