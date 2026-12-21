# SentryDigest

Clean Markdown twin of the current SentryDigest cybersecurity briefing.

- Canonical URL: https://sentrydigest.ricomanifesto.com/
- Issue Date: 2026-12-21
- Issue URL: https://sentrydigest.ricomanifesto.com/archive/2026-12-21/
- Last Updated: 2026-12-21T06:18:28.625Z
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

- Krebs on Security: quiet (quiet for 5d, last contributed 2026-12-16T03:00:29.000Z)
- The Hacker News: active (15 items)
- Bleeping Computer: active (13 items)
- Dark Reading: active (5 items)
- CISA Cybersecurity Advisories: active (1 items)
- Google Project Zero: active (1 items)
- Microsoft Security: active (2 items)
- Cloudflare Security: quiet (quiet for 4d, last contributed 2026-12-16T14:01:07.000Z)
- Trail of Bits: quiet (quiet for 10d, last contributed 2026-12-10T12:00:00.000Z)
- SANS Internet Storm Center: active (1 items)
- SentinelOne Labs: quiet (quiet for 4d, last contributed 2026-12-16T14:00:00.000Z)
- Huntress: active (1 items)
- watchTowr Labs: stale (quiet for 45d, last contributed 2026-11-05T21:19:58.000Z)
- VulnCheck: quiet (quiet for 4d, last contributed 2026-12-17T00:00:00.000Z)
- SOCRadar: active (2 items)
- Rapid7: active (1 items)
- GreyNoise: quiet (quiet for 12d, last contributed 2026-12-09T00:00:00.000Z)
- Unit 42: active (1 items)
- Wiz Research: quiet (quiet for 3d, last contributed 2026-12-17T18:31:22.000Z)
- Field Effect: active (2 items)

## Cross-Report Context

- SentryInsight: mode `current`, report date `2026-12-21`, generated `2026-12-21T03:31:01Z`, checked `2026-12-21T06:18:10.311Z` ([https://sentryinsight.ricomanifesto.com/](https://sentryinsight.ricomanifesto.com/))
- GRCInsight: mode `current`, report date `2026-12-19`, generated `2026-12-19T09:20:12.834548Z`, checked `2026-12-21T06:18:11.077Z` ([https://grcinsight.ricomanifesto.com/](https://grcinsight.ricomanifesto.com/))
- SentrySearch: search and verification workspace ([https://sentrysearch.ricomanifesto.com/](https://sentrysearch.ricomanifesto.com/))
- Security & GRC Notes: email briefings combining active exploitation, governance shifts, and security radar ([https://newsletter.ricomanifesto.com/](https://newsletter.ricomanifesto.com/))

## Active Exploitation Signals

Signals fuse deterministic public catalogs (CISA KEV, ENISA EUVD, FIRST EPSS) with multi-source reporting velocity across the 14-day digest window. Tiers prioritize defender review and do not assert unverified compromise.

- **CVE-2026-146888** (Confirmed Active Exploitation): 2 publishers (7d) | 2 in 24h | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 88.3% | CVSS 9.0 Pre-Auth | Active exploitation reported | Supporting items: [The Hacker News: Hackers Exploit Eight Mitel MiCollab and MiVoice Flaws, Including Critical RCE Bugs](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-6842dc17ec39); [CISA Cybersecurity Advisories: CISA Adds 10 Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-74d895ac5f35)
  - Discovery leads (unverified): [cisasurvey.gov1.qualtrics.com: KEV Nomination Form](https://cisasurvey.gov1.qualtrics.com/jfe/form/SV_1Zwu52kgK2OYf3w) (primary_research_lead)
- **CVE-2026-133146** (Confirmed Active Exploitation): 2 publishers (7d) | 2 in 24h | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 86.8% | CVSS 9.5 Pre-Auth | Active exploitation reported | Supporting items: [The Hacker News: CISA Flags 21 Flaws Under Active Attack, Including PingAM, Barracuda ESG, and Drupal](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-a7f4d78e53b2); [CISA Cybersecurity Advisories: CISA Adds Three Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-00298a31d02f)
- **CVE-2026-152654** (Confirmed Active Exploitation): 2 publishers (7d) | 2 in 24h | EPSS 81.1% | CVSS 9.8 Pre-Auth | Active exploitation reported | Supporting items: [Field Effect: SonicWall SMA 1000 flaw: Suspected exploitation](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-00ca36226648); [The Hacker News: SonicWall Warns of Suspected Exploitation Attempts Targeting Critical SMA 1000 Vulnerability](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-725df4eb37f7)
- **CVE-2026-138442** (Confirmed Active Exploitation): 2 publishers (7d) | 2 in 24h | MDR: SOCRadar | EPSS 76.9% | CVSS 9.3 Pre-Auth | Active exploitation reported | Supporting items: [SOCRadar: ServiceNow AI Platform Sandbox Escape Exploited for Code Execution](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-ce2f32877f64); [The Hacker News: Critical ServiceNow AI Platform Bug Exploited in Attacks Allows Unauthenticated Code Execution](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-c2b894121577)
  - Discovery leads (unverified): [psirt.global.sonicwall.com](https://psirt.global.sonicwall.com/vuln-detail/SNWLID-2026-0024) (vendor_advisory_or_waf); [support.servicenow.com: security advisory](https://support.servicenow.com/kb?id=kb_article_view&sysparm_article=KB3241765) (vendor_advisory_or_waf)
- **CVE-2026-152079** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 89.8% | CVSS 8.8 | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds 10 Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-74d895ac5f35)
  - Discovery leads (unverified): [cisasurvey.gov1.qualtrics.com: KEV Nomination Form](https://cisasurvey.gov1.qualtrics.com/jfe/form/SV_1Zwu52kgK2OYf3w) (primary_research_lead)
- **CVE-2026-146859** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 89.5% | CVSS 7.2 | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds 10 Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-74d895ac5f35)
  - Discovery leads (unverified): [cisasurvey.gov1.qualtrics.com: KEV Nomination Form](https://cisasurvey.gov1.qualtrics.com/jfe/form/SV_1Zwu52kgK2OYf3w) (primary_research_lead)
- **CVE-2026-155112** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 88.9% | CVSS 8.8 | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds 10 Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-74d895ac5f35)
  - Discovery leads (unverified): [cisasurvey.gov1.qualtrics.com: KEV Nomination Form](https://cisasurvey.gov1.qualtrics.com/jfe/form/SV_1Zwu52kgK2OYf3w) (primary_research_lead)
- **CVE-2026-146868** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 82.7% | CVSS 9.9 | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds 10 Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-74d895ac5f35)
  - Discovery leads (unverified): [cisasurvey.gov1.qualtrics.com: KEV Nomination Form](https://cisasurvey.gov1.qualtrics.com/jfe/form/SV_1Zwu52kgK2OYf3w) (primary_research_lead)
- **CVE-2026-146857** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 77.8% | CVSS 7.2 | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds 10 Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-74d895ac5f35)
  - Discovery leads (unverified): [cisasurvey.gov1.qualtrics.com: KEV Nomination Form](https://cisasurvey.gov1.qualtrics.com/jfe/form/SV_1Zwu52kgK2OYf3w) (primary_research_lead)
- **CVE-2026-155111** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 77.7% | CVSS 8.1 Pre-Auth | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds 10 Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-74d895ac5f35)
  - Discovery leads (unverified): [cisasurvey.gov1.qualtrics.com: KEV Nomination Form](https://cisasurvey.gov1.qualtrics.com/jfe/form/SV_1Zwu52kgK2OYf3w) (primary_research_lead)
- **CVE-2026-146879** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 76.8% | CVSS 6.5 Pre-Auth | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds 10 Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-74d895ac5f35)
  - Discovery leads (unverified): [cisasurvey.gov1.qualtrics.com: KEV Nomination Form](https://cisasurvey.gov1.qualtrics.com/jfe/form/SV_1Zwu52kgK2OYf3w) (primary_research_lead)
- **CVE-2026-152070** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 58.5% | CVSS 8.8 | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds 10 Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-74d895ac5f35)
  - Discovery leads (unverified): [cisasurvey.gov1.qualtrics.com: KEV Nomination Form](https://cisasurvey.gov1.qualtrics.com/jfe/form/SV_1Zwu52kgK2OYf3w) (primary_research_lead)
- **CVE-2026-155117** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 50.4% | CVSS 7.8 | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds 10 Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-74d895ac5f35)
  - Discovery leads (unverified): [cisasurvey.gov1.qualtrics.com: KEV Nomination Form](https://cisasurvey.gov1.qualtrics.com/jfe/form/SV_1Zwu52kgK2OYf3w) (primary_research_lead)

## Briefing Items

### 1. [Critical Keycloak flaw reportedly exploited to hijack accounts](https://www.bleepingcomputer.com/news/security/critical-keycloak-flaw-reportedly-exploited-to-hijack-accounts/)

- Source: Bleeping Computer | Published: 2026-12-21T03:53:54.000Z | Severity: Elevated | Anchor: [#reporting-3caf7667a010](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-3caf7667a010) | Categories: Exploitation, Identity, Vulnerability
- Summary: A critical Keycloak authentication bypass vulnerability is reportedly being exploited in attacks, allowing threat actors to take over user accounts, including administrators' accounts, without knowing their passwords or completing multi-factor authentication (MFA)…
- Earlier related coverage (30d): [Exposing a Vulnerable Keycloak Server to the Internet, (Fri, Dec 4th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-06/#reporting-d896f99dd4cb) (17d earlier, 2026-12-06, related: Keycloak)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 2. [ISC Stormcast For Monday, December 21st, 2026 https://isc.sans.edu/podcastdetail/10226, (Mon, Dec 21st)](https://isc.sans.edu/diary/rss/33642)

- Source: SANS Internet Storm Center | Published: 2026-12-21T02:05:17.000Z | Severity: Monitor | Anchor: [#reporting-43c3e0293698](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-43c3e0293698)
- Summary: (c) SANS Internet Storm Center. https://isc.sans.edu Creative Commons Attribution-Noncommercial 3.0 United States License.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 3. [Hacker sentenced for Russian-backed attacks on U.S. energy sector](https://www.bleepingcomputer.com/news/security/hacker-sentenced-for-russian-backed-attacks-on-us-energy-sector/)

- Source: Bleeping Computer | Published: 2026-12-20T15:26:44.000Z | Severity: Critical | Anchor: [#reporting-64c9a29ff2bc](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-64c9a29ff2bc) | Categories: Data Breach
- Summary: A hacker has been sentenced to 100 months in prison for working with a Russian state-sponsored attack group to breach and disrupt systems at oil and gas infrastructure facilities in the United States…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 4. [Fake fixes in OpenAI Codex, Claude Code GitHub Issues push malware](https://www.bleepingcomputer.com/news/security/fake-fixes-in-openai-codex-claude-code-github-issues-push-malware/)

- Source: Bleeping Computer | Published: 2026-12-19T15:26:32.000Z | Severity: Elevated | Anchor: [#reporting-69409391dcca](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-69409391dcca) | Categories: Malware
- Summary: Threat actors are replying to GitHub bug reports with tailored fake fixes that trick users into running a PowerShell command that installs malware. The comments have appeared on issues in OpenAI's Codex and Anthropic's Claude Code repositories, among dozens of other projects…
- Earlier related coverage (30d): [Attackers Exploit Critical Vite Bug to Plant Backdoor Targeting Claude Code and Codex](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-7bb9572f2d6a) (5d earlier, 2026-12-14, related: Claude, Codex); [Meet Wiz Dev Companion, security that works inside your coding agent](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-58e01c34aee6) (9d earlier, 2026-12-10, related: Claude, Codex); [Put Your Security Data to Work in the AI Tools You Choose](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-c6e4e9d35fa9) (9d earlier, 2026-12-10, related: Claude, Codex)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 5. [Konami breach impacts up to 2.24 million accounts dating back to 2003](https://www.bleepingcomputer.com/news/security/konami-breach-impacts-up-to-224-million-accounts-dating-back-to-2003/)

- Source: Bleeping Computer | Published: 2026-12-19T15:17:34.000Z | Severity: Critical | Anchor: [#reporting-6ef2aa8a4036](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-6ef2aa8a4036) | Categories: Data Breach
- Summary: Japanese gaming giant Konami disclosed that hackers accessed systems storing account data dating back to 2003 on its online store, Konami Style…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 6. [Google Finds New Way to Trigger Critical Linux Kernel Flaw Without Multipath TCP](https://thehackernews.com/2026/12/google-finds-new-way-to-trigger.html)

- Source: The Hacker News | Published: 2026-12-19T07:23:54.000Z | Severity: Elevated | Anchor: [#reporting-237f9ceaedca](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-237f9ceaedca) | Categories: Vulnerability
- Summary: A critical flaw in the Linux kernel's TCP code has been triggered over a single ordinary TCP connection, in a lab test that Google Project Zero researcher Jann Horn published yesterday. The result shows that a server is not out of the flaw's reach just because Multipath TCP is switched off. A kernel fix has been available since October. Horn ran the test on a modified kernel that widened the…
- Earlier related coverage (30d): [Two New Linux TCP/IP Bugs Give a Low-Privilege Account Root Without a User Namespace](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-6c191db69bb7) (9d earlier, 2026-12-10, related: TCP); [Linux Issues 2,300+ CVE Notices in 2 Weeks, Including 9-Year-Old TCP Port Hijacking Flaw](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-cb0be675e5d0) (11d earlier, 2026-12-08, related: TCP)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 7. [Five Fake Meta Muse Apps on Apple's App Store Hijack Facebook Accounts Despite 2FA](https://thehackernews.com/2026/12/five-fake-meta-muse-apps-on-apples-app.html)

- Source: The Hacker News | Published: 2026-12-19T06:57:04.000Z | Severity: Monitor | Anchor: [#reporting-492f9b46b46e](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-492f9b46b46e) | Categories: AI Security
- Summary: Meta is introducing a new optional feature called Interests to its Muse artificial intelligence (AI) agent that lets it share users' interests and shopping preferences with Facebook and Instagram. "This will help personalise your experience and show you better content, including more relevant ads and shopping recommendations," the social media giant said. The company has described Interests as…
- Earlier related coverage (30d): [Meta faces massive EU fine over Facebook, Instagram scam ads](https://sentrydigest.ricomanifesto.com/archive/2026-12-04/#reporting-edc2f3c402fc) (15d earlier, 2026-12-04, related: Facebook, Instagram); [Fake Meta Ads Manager apps in App Store stole Facebook accounts](https://sentrydigest.ricomanifesto.com/archive/2026-12-04/#reporting-c7b610eb86ea) (16d earlier, 2026-12-04, related: Facebook); [A Single Malicious Webpage Let Researchers Hijack Meta Muse and Access Private Chats](https://sentrydigest.ricomanifesto.com/archive/2026-11-21/#reporting-059e30cfca73) (28d earlier, 2026-11-21, related: Muse)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 8. [Hackers Exploit Two Acronis Backup Plugin Flaws Threatening Linux Hosting Servers](https://thehackernews.com/2026/12/hackers-exploit-two-acronis-backup.html)

- Source: The Hacker News | Published: 2026-12-19T06:49:06.000Z | Severity: Critical | Anchor: [#reporting-712f9ddd456c](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-712f9ddd456c) | Categories: Exploitation, Vulnerability
- Summary: The U.S. Cybersecurity and Infrastructure Security Agency (CISA), on Friday, added two high-severity security vulnerabilities impacting impacting Acronis Backup plugin for cPanel and WebHost Manager (WHM) to its Known Exploited Vulnerabilities (KEV) catalog, following reports of active exploitation. The pair of vulnerabilities affects the Acronis Backup plugin for cPanel and WHM for Linux…
- Earlier related coverage (30d): [Hackers Target Acronis Backup Plugin for cPanel and WHM in Active Exploitation Campaign](https://sentrydigest.ricomanifesto.com/archive/2026-12-04/#reporting-7dc9a163ecc1) (15d earlier, 2026-12-04, related: Acronis, Backup, WHM, WebHost, cPanel); [Hackers exploit new Acronis Backup vulnerability in the wild](https://sentrydigest.ricomanifesto.com/archive/2026-12-04/#reporting-213cace9a09f) (15d earlier, 2026-12-04, related: Acronis, Backup, WHM, WebHost, cPanel); [Backup is now a security control: Building the 2027 MSP stack](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-391332787282) (5d earlier, 2026-12-14, related: Backup)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 9. [Quest Diagnostics breach exposes health data of 2.45 million patients](https://www.bleepingcomputer.com/news/security/quest-diagnostics-breach-exposes-health-data-of-245-million-patients/)

- Source: Bleeping Computer | Published: 2026-12-18T22:41:27.000Z | Severity: Critical | Anchor: [#reporting-d457d4f47937](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-d457d4f47937) | Categories: Data Breach
- Summary: Clinical laboratory giant Quest Diagnostics has confirmed that a data breach disclosed in October has exposed the personal and medical information of approximately 2.45 million individuals…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 10. [Hackers Hit 2 Polish Energy Companies, Cause Disruption](https://www.darkreading.com/cyberattacks-data-breaches/hackers-hit-2-polish-energy-companies-disruption)

- Source: Dark Reading | Published: 2026-12-18T21:36:22.000Z | Severity: Monitor | Anchor: [#reporting-442463ddeaca](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-442463ddeaca) | Categories: AI Security
- Summary: Governments are warning that major attacks on critical infrastructure targets like Poland's will grow more and more common in the AI era.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 11. [FreshBooks takes accounting platform offline after security threat](https://www.bleepingcomputer.com/news/security/freshbooks-takes-accounting-platform-offline-after-security-threat/)

- Source: Bleeping Computer | Published: 2026-12-18T21:11:31.000Z | Severity: Monitor | Anchor: [#reporting-a9d9c2845c9f](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-a9d9c2845c9f) | Categories: Cloud
- Summary: Cloud-based accounting and invoicing platform FreshBooks took its systems offline on Thursday after detecting a security threat, leaving customers unable to access their accounts for more than 24 hours…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 12. [Polish energy giants hit by cyberattacks disrupting gas station sales](https://www.bleepingcomputer.com/news/security/polish-energy-giants-hit-by-cyberattacks-disrupting-gas-station-sales/)

- Source: Bleeping Computer | Published: 2026-12-18T20:12:09.000Z | Severity: Monitor | Anchor: [#reporting-a0648b0097d0](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-a0648b0097d0)
- Summary: Two major Polish energy firms, Orlen and Tauron, have been hit by cyberattacks that disrupted operations and may have compromised data…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 13. [How CISOs Are Compressing Post-Quantum Migration Plans](https://www.darkreading.com/cybersecurity-operations/how-ciso-compressing-post-quantum-migration-plans)

- Source: Dark Reading | Published: 2026-12-18T20:11:56.000Z | Severity: Monitor | Anchor: [#reporting-a4c35f7c7a6c](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-a4c35f7c7a6c) | Categories: Cryptography
- Summary: Recent warnings about cryptographic weaknesses have security leaders accelerating their post-quantum cryptography migration plans, but moving faster without breaking things is hard.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 14. [Side-channel attack could leak 1Password vault data to any site](https://www.bleepingcomputer.com/news/security/side-channel-attack-could-leak-1password-vault-data-to-any-site/)

- Source: Bleeping Computer | Published: 2026-12-18T19:54:51.000Z | Severity: Critical | Anchor: [#reporting-534a0c47b295](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-534a0c47b295) | Categories: Data Breach, Identity, Vulnerability
- Summary: A vulnerability in the 1Password browser extension, in its default configuration, could leak email addresses, users' names, and credit card data to any website users visit with their password vault is unlocked…
- Earlier related coverage (30d): [⚡ Weekly Recap: 1Password Breach, iPhone Attacks, Drupal Exploits, and the Encryption Backdoor Battle](https://sentrydigest.ricomanifesto.com/archive/2026-11-30/#reporting-6a1c25851569) (18d earlier, 2026-11-30, related: 1Password); [1Password Hacked, Customer Data and Source Code Stolen in GitHub Account Breach](https://sentrydigest.ricomanifesto.com/archive/2026-11-26/#reporting-5e5b0d3bb248) (22d earlier, 2026-11-26, related: 1Password)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 15. [SonicWall SMA 1000 flaw: Suspected exploitation](https://fieldeffect.com/blog/sonicwall-sma-1000-flaw-suspected-exploitation)

- Source: Field Effect | Published: 2026-12-18T19:38:04.000Z | Severity: Elevated | Anchor: [#reporting-00ca36226648](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-00ca36226648) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-152654
- Summary: At a glance: On December 17, 2026, SonicWall released security updates for CVE-2026-152654 (CVSS 9.8), a critical authentication bypass vulnerability affecting Secure Mobile Access (SMA) 1000 Series appliances, and reported suspected exploitation attempts. The vulnerability allows unauthenticated threat actors to access appliance configurations, modify security settings, and potentially take control of the underlying operating system where Secure Shell (SSH) is reachable. SMA 1000 models 6210, 7210, and 8200v running firmware version 12.4.3-03670 and earlier 12.4.x builds are affected. Firmware version 12.4.3-04052 and later addresses the vulnerability.
- Earlier related coverage (30d): [SonicWall Warns Gen 6 Firewalls Won't Get Security Patches, Even for Critical Flaws](https://sentrydigest.ricomanifesto.com/archive/2026-11-21/#reporting-823ccfebdf7a) (28d earlier, 2026-11-21, related: SonicWall)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-152654)](https://sentryinsight.ricomanifesto.com/reports/2026-12-21T033101Z.html#cve-2026-152654), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 16. [Max-Severity Cisco, Barracuda Edge Device Flaws Under Attack](https://www.darkreading.com/perimeter/max-severity-cisco-barracuda-edge-device-flaws-under-attack)

- Source: Dark Reading | Published: 2026-12-18T18:38:26.000Z | Severity: Elevated | Anchor: [#reporting-d7cddb018c40](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-d7cddb018c40) | Categories: Exploitation, Vulnerability
- Summary: Organizations need to patch or replace their edge devices quickly to protect against exploitation of the bugs, now listed in CISA's Known Exploited Vulnerabilities catalog.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 17. [New Rust-Based SUOMIRAT Backdoor With Worming Capabilities Deployed via ClickFix Attacks](https://thehackernews.com/2026/12/new-rust-based-suomirat-backdoor-with.html)

- Source: The Hacker News | Published: 2026-12-18T17:45:31.000Z | Severity: Elevated | Anchor: [#reporting-0841f86686a7](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-0841f86686a7) | Categories: Malware
- Summary: ClickFix social engineering lures served on compromised WordPress sites and delivered via the KongTuke traffic distribution system (TDS) are being used to deploy a new Rust-based backdoor called SUOMIRAT. "SUOMIRAT is delivered as a malicious loader DLL that decrypts, decompresses, and manually maps an embedded Rust agent into memory," Elastic Security Labs researchers Daniel Stepanic and Jia…
- Earlier related coverage (30d): [ClickFix attacks install OpenCode AI agent to steal victim’s data](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-671702f3fca8) (9d earlier, 2026-12-09, related: ClickFix); [ClickFix campaign targets crypto users with AI coding agent](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-cc4ac10108b5) (10d earlier, 2026-12-09, related: ClickFix); [How Attackers Are Adapting ClickFix Into Longer Attack Chains](https://sentrydigest.ricomanifesto.com/archive/2026-12-03/#reporting-456662bd5057) (15d earlier, 2026-12-03, related: ClickFix)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 18. [Hackers Exploit Eight Mitel MiCollab and MiVoice Flaws, Including Critical RCE Bugs](https://thehackernews.com/2026/12/hackers-exploit-eight-mitel-micollab.html)

- Source: The Hacker News | Published: 2026-12-18T17:44:35.000Z | Severity: Elevated | Anchor: [#reporting-6842dc17ec39](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-6842dc17ec39) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-146888
- Summary: Mitel on Thursday confirmed that threat actors are exploiting eight vulnerabilities in MiCollab and MiVoice Business Solution Virtual Instance (MiVB SVI), days after it released an updated hardening script to help customers mitigate their exposure. The list of exploited vulnerabilities is below - CVE-2026-146888 (CVSS score: 9.0) - A command injection vulnerability in the Audio, Web and…
- Earlier related coverage (30d): [Mitel Issues Revised MiCollab Hardening Script for Actively Exploited Flaws Ahead of Patches](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-61c2d5348399) (4d earlier, 2026-12-14, related: Business, Instance, MiCollab, MiVB, MiVoice, Mitel, SVI, Solution); [Hackers Exploit 10 Vulnerabilities Across Mitel, Juniper, Vates, and Danfoss Products](https://sentrydigest.ricomanifesto.com/archive/2026-11-26/#reporting-451f3a785e32) (22d earlier, 2026-11-26, related: Audio, MiCollab, Mitel)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-146888)](https://sentryinsight.ricomanifesto.com/reports/2026-12-21T033101Z.html#cve-2026-146888), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 19. [Accelerating the transition to stronger cryptography](https://www.microsoft.com/en-us/security/blog/2026/12/18/accelerating-the-transition-to-stronger-cryptography/)

- Source: Microsoft Security | Published: 2026-12-18T17:00:00.000Z | Severity: Monitor | Anchor: [#reporting-73bebdd06a33](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-73bebdd06a33) | Categories: Cryptography
- Summary: The move to post-quantum cryptography will be one of the most consequential security transitions our industry has faced. The post Accelerating the transition to stronger cryptography appeared first on Microsoft Security Blog.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 20. [MDASH helps teams strengthen cryptography in source code](https://www.microsoft.com/en-us/security/blog/2026/12/18/mdash-helps-teams-strengthen-cryptography-in-source-code/)

- Source: Microsoft Security | Published: 2026-12-18T17:00:00.000Z | Severity: Monitor | Anchor: [#reporting-94e033c1ef77](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-94e033c1ef77) | Categories: Cryptography
- Summary: New cryptographic detection in MDASH helps teams strengthen cryptography in source code, understand the security impact, and plan the transition to post-quantum cryptography. The post MDASH helps teams strengthen cryptography in source code appeared first on Microsoft Security Blog.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 21. [The Com’s Identity-Centric Extortion Operations Are Using Cloud-Enabled Lateral Movement](https://unit42.paloaltonetworks.com/identity-extortion-cloud-lateral-movement/)

- Source: Unit 42 | Published: 2026-12-18T15:00:21.000Z | Severity: Critical | Anchor: [#reporting-9b0476340146](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-9b0476340146) | Categories: Cloud, Identity, Ransomware
- Summary: Explore how Com-affiliated attackers hijack enterprise identities for cloud lateral movement and extortion, and learn how defenders detect them. The post The Com’s Identity-Centric Extortion Operations Are Using Cloud-Enabled Lateral Movement appeared first on Unit 42.
- Earlier related coverage (30d): [Com-Affiliated Hackers Hijack Cloud Accounts via Vishing for Data Theft and Extortion](https://sentrydigest.ricomanifesto.com/archive/2026-11-25/#reporting-da2703c97fc2) (23d earlier, 2026-11-25, related: Com-affiliated, Unit)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 22. [Chatbots Are Your Frontline and Your Biggest Risk](https://www.bleepingcomputer.com/news/security/chatbots-are-your-frontline-and-your-biggest-risk/)

- Source: Bleeping Computer | Published: 2026-12-18T15:00:10.000Z | Severity: Monitor | Anchor: [#reporting-7ee42d518a19](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-7ee42d518a19) | Categories: AI Security
- Summary: AI chatbots can violate company policies, disclose sensitive information, and create regulatory risks even when interacting with well-intentioned users. Anaconda explains why organizations need automated security testing and continuously updated guardrails to govern chatbot behavior…
- Handoffs: [GRCInsight (general report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 23. [Time to Ownership Is Your Largest Hidden Delay in Reducing Risk](https://www.darkreading.com/cyber-risk/ownership-is-your-largest-hidden-delay-reducing-risk)

- Source: Dark Reading | Published: 2026-12-18T15:00:00.000Z | Severity: Monitor | Anchor: [#reporting-dcee594f4384](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-dcee594f4384)
- Summary: If your team can't report time to ownership, you need to build that metric.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 24. [Amid Increasing Attacks, Small Businesses Need More Government Support](https://www.darkreading.com/cybersecurity-operations/increasing-attacks-small-businesses-government-support)

- Source: Dark Reading | Published: 2026-12-18T14:00:00.000Z | Severity: Monitor | Anchor: [#reporting-eb8a037e5cb7](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-eb8a037e5cb7)
- Summary: The G7 Working Group on Cybersecurity says attacks on small and midsize enterprises (SMEs) put supply chains and the great economy at risk.
- Earlier related coverage (30d): [G7 Cybersecurity Working Group Statement on Strengthening Small and Medium-Sized Enterprises’ Cybersecurity Capabilities](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-8034c732c0f9) (4d earlier, 2026-12-14, related: G7, Working)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 25. [Rapid Response Rewind: 2026 Incident Recap | Huntress](https://www.huntress.com/blog/2026-rapid-response-rewind)

- Source: Huntress | Published: 2026-12-18T14:00:00.000Z | Severity: Monitor | Anchor: [#reporting-c7af86e51d33](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-c7af86e51d33)
- Summary: Tradecraft Tuesday recap: how Huntress runs a cybersecurity Rapid Response, 2026's biggest incidents, lessons learned and predictions for 2027.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 26. [Metasploit Wrapup: NemesIIS, PHP2Shell, and a plugin to use NVIDIA’s garak scanner straight from Metasploit](https://www.rapid7.com/blog/post/pt-metasploit-wrapup-nemesiis-php2shell-nvidia-garak-plugin)

- Source: Rapid7 | Published: 2026-12-18T14:00:00.000Z | Severity: Monitor | Anchor: [#reporting-dcffc89b6f20](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-dcffc89b6f20)
- Earlier related coverage (30d): [Test AI Systems from msfconsole: Metasploit Meets NVIDIA garak](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-61d1903c5dbf) (2d earlier, 2026-12-16, related: Metasploit)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 27. [Field Effect MDR Earns Cohort-High Score in 2026 MITRE ATT&CK® Evaluations](https://fieldeffect.com/blog/mitre-attck-evaluations-results-2026)

- Source: Field Effect | Published: 2026-12-18T13:45:36.000Z | Severity: Elevated | Anchor: [#reporting-f1493d3b9983](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-f1493d3b9983) | Categories: AI Security, Exploitation
- Summary: The 2026 MITRE ATT&CK® Evaluations are in! Field Effect has once again delivered standout results, demonstrating the capabilities needed to outpace today’s AI-powered attackers which increasingly rely on exploiting trust.
- Earlier related coverage (30d): [Cohort-High Scores and a 344-Millisecond Ransomware Block: Our Results in ATT&CK® Evaluations Enterprise 2026](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-5272551cb8ac) (1d earlier, 2026-12-17, related: ATT, Evaluations); [Mass exploitation of NemesIIS (CVE-2026-142748) against IIS servers](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-84d3dd553416) (9d earlier, 2026-12-10, related: Effect, Field)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 28. [ServiceNow AI Platform Sandbox Escape Exploited for Code Execution](https://socradar.io/blog/servicenow-ai-platform-sandbox-escape-cve-2026-138442/)

- Source: SOCRadar | Published: 2026-12-18T13:20:00.000Z | Severity: Elevated | Anchor: [#reporting-ce2f32877f64](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-ce2f32877f64) | Categories: AI Security, Exploitation, Vulnerability | CVEs: CVE-2026-138442
- Summary: ServiceNow has patched a critical sandbox escape in its AI Platform that lets an unauthenticated attacker run arbitrary code on an affected instance, and the company says attackers got to it first. Tracked as CVE-2026-138442, the flaw was disclosed on December 17, 2026, alongside two other unauthenticated bugs, and ServiceNow says it detected limited exploitation…
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-138442)](https://sentryinsight.ricomanifesto.com/reports/2026-12-21T033101Z.html#cve-2026-138442), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 29. [CVE-2026-143945: Node.js 26 JSON.parse() Flaw Can Lead to RCE](https://socradar.io/blog/cve-2026-143945-nodejs-json-parse-rce/)

- Source: SOCRadar | Published: 2026-12-18T12:52:02.000Z | Severity: Elevated | Anchor: [#reporting-d752d78b4b13](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-d752d78b4b13) | Categories: Vulnerability | CVEs: CVE-2026-143945
- Summary: Node.js has fixed a critical memory corruption flaw in JSON.parse() that can crash Node.js 26 servers and, under specific conditions, let a remote attacker run code on them. Tracked as CVE-2026-143945, the bug sits in the JSON parser of V8, the JavaScript engine that Node.js bundles, and it needs no authentication: an attacker only has…
- Earlier related coverage (30d): [Breaking the Document-Service Boundary: SSRF and Remote Code Execution in Zimbra (Part 3)](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-567c1d5e6b7c) (8d earlier, 2026-12-10, related: JSON.parse, JavaScript); [Critical Node.js 26 JSON.parse Flaw Could Allow Unauthenticated Remote Code Execution](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-af1fcb95c075) (1d earlier, 2026-12-17, related: JSON.parse, Node.js)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-143945)](https://sentryinsight.ricomanifesto.com/reports/2026-12-21T033101Z.html#cve-2026-143945), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 30. [Critical LiteLLM Proxy Flaws Enable Admin Takeover and AI Provider API Key Theft](https://thehackernews.com/2026/12/critical-litellm-proxy-flaws-enable.html)

- Source: The Hacker News | Published: 2026-12-18T12:02:23.000Z | Severity: Monitor | Anchor: [#reporting-cc0805a8f1cf](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-cc0805a8f1cf) | Categories: AI Security
- Summary: Flaws in the LiteLLM proxy could let a caller with any valid key take full administrative control of the gateway and read the secrets it holds, including AI provider keys and its master key, the project's maintainers disclosed today in five security advisories. LiteLLM is an open-source AI gateway that sits between a company's applications and its AI model providers, holding the keys for those…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 31. [CISA Adds 10 Known Exploited Vulnerabilities to Catalog](https://www.cisa.gov/news-events/alerts/2026/12/18/cisa-adds-10-known-exploited-vulnerabilities-catalog)

- Source: CISA Cybersecurity Advisories | Published: 2026-12-18T12:00:00.000Z | Severity: Critical | Anchor: [#reporting-74d895ac5f35](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-74d895ac5f35) | Categories: Exploitation, Identity, Vulnerability | CVEs: CVE-2026-146857, CVE-2026-146859, CVE-2026-146868, CVE-2026-146879, CVE-2026-146888, CVE-2026-152070, CVE-2026-152079, CVE-2026-155111, CVE-2026-155112, CVE-2026-155117
- Summary: CISA has added 10 new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog, based on evidence of active exploitation. CVE-2026-146857 Mitel MiCollab SQL Injection Vulnerability CVE-2026-146859 Mitel MiCollab OS Command Injection Vulnerability CVE-2026-146868 Mitel MiCollab and MiVoice Unrestricted Upload of File with Dangerous Type Vulnerability CVE-2026-146879 Mitel MiCollab Use of Hard-coded Credentials Vulnerability CVE-2026-146888 Mitel MiCollab OS Command Injection Vulnerability CVE-2026-152070 Acronis Backup Improper Authorization Vulnerability CVE-2026-152079 Acronis Backup OS Command Injection Vulnerability CVE-2026-155111 Mitel MiCollab OS Command Injection Vulnerability CVE-2026-155112 Mitel MiCollab OS Command Injection Vulnerability CVE-2026-155117 Mitel MiCollab Improper Input Validation Privilege Escalation Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) listed in CISA’s KEV Catalog on publicly exposed assets that grant total control of the asset post-exploitation, while deferring action for lower-risk vulnerabilities. BOD 26-04 further establishes basic expectations for when agencies must check whether threat actors compromised the system before the patch was applied. While BOD 26-04 applies only to FCEB agencies, CISA encourages all organizations to adopt risk-based vulnerability management and prioritize remediation of KEV Catalog vulnerabilities. CISA will continue to add vulnerabilities to the catalog that meet the specified criteria. Aware of an exploited vulnerability not currently listed in the KEV Catalog? Submit it for potential addition through CISA’s KEV Nomination Form. Potential KEV additions must have a CVE ID, evidence of exploitation, and clear mitigation guidance.
- Earlier related coverage (30d): [Mitel Issues Revised MiCollab Hardening Script for Actively Exploited Flaws Ahead of Patches](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-61c2d5348399) (4d earlier, 2026-12-14, related: MiCollab, MiVoice, Mitel); [Hackers Target Acronis Backup Plugin for cPanel and WHM in Active Exploitation Campaign](https://sentrydigest.ricomanifesto.com/archive/2026-12-04/#reporting-7dc9a163ecc1) (14d earlier, 2026-12-04, related: Acronis, Backup); [Hackers Exploit 10 Vulnerabilities Across Mitel, Juniper, Vates, and Danfoss Products](https://sentrydigest.ricomanifesto.com/archive/2026-11-26/#reporting-451f3a785e32) (22d earlier, 2026-11-26, related: MiCollab, Mitel)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-146857)](https://sentryinsight.ricomanifesto.com/reports/2026-12-21T033101Z.html#cve-2026-146857), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 32. [Suspected Iranian Hackers Use Fake Atlantic Council and CBS News Sites to Deliver Backdoors](https://thehackernews.com/2026/12/suspected-iranian-hackers-use-fake.html)

- Source: The Hacker News | Published: 2026-12-18T11:37:38.000Z | Severity: Monitor | Anchor: [#reporting-f2b31041d236](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-f2b31041d236)
- Summary: A suspected Iranian cyber espionage campaign has leveraged fake Atlantic Council and CBS News pages to host macOS and Windows backdoors, according to new findings from Iru. It's assessed that the goal of the campaign is to target think-tank fellows, former officials, and outside experts. First signs of the activity were recorded in July 2026. "The July and December infrastructure point to the…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 33. [How to Prove Your AI Guardrails Stop Real Attacks](https://thehackernews.com/2026/12/how-to-prove-your-ai-guardrails-stop.html)

- Source: The Hacker News | Published: 2026-12-18T11:25:19.000Z | Severity: Monitor | Anchor: [#reporting-f820ea709164](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-f820ea709164) | Categories: AI Security
- Summary: Security teams test their firewalls, EDR systems, and email gateways on a schedule, because experience has taught them that a configured control is not necessarily an effective one. The controls around AI applications haven't progressed to the same standard yet. Most went into production configured, switched on, and reported as done, without facing a real prompt injection or jailbreak. And…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 34. [New Barracuda ESG vulnerability exploited in zero-day attacks](https://www.bleepingcomputer.com/news/security/barracuda-patches-security-gateway-zero-day-exploited-in-attacks/)

- Source: Bleeping Computer | Published: 2026-12-18T11:24:48.000Z | Severity: Critical | Anchor: [#reporting-f9a8b23a89fb](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-f9a8b23a89fb) | Categories: Exploitation, Vulnerability
- Summary: Barracuda Networks has released security patches to fix an Email Security Gateway (ESG) vulnerability exploited in command injection attacks…
- Earlier related coverage (30d): [Hackers Exploit Critical Barracuda Flaw to Hijack Email Security Gateways and Erase Logs](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-ed76fc4433e8) (1d earlier, 2026-12-17, related: Barracuda, ESG)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 35. [Apache Traffic Server Patches 39 Vulnerabilities, Including Two CVSS 3.1 Flaws Scoring 10.0](https://thehackernews.com/2026/12/apache-traffic-server-patches-39.html)

- Source: The Hacker News | Published: 2026-12-18T11:13:35.000Z | Severity: Elevated | Anchor: [#reporting-45fe1c412d64](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-45fe1c412d64) | Categories: Vulnerability
- Summary: The Apache Software Foundation has fixed 39 security flaws in Apache Traffic Server, an open-source caching proxy that sits in front of websites and content delivery networks. Two of the most serious let an attacker slip hidden requests past the proxy, and a third makes it skip IP-based access rules in some 10.2.x configurations. The fixes are in versions 9.2.17 and 10.2.2, released on…
- Earlier related coverage (30d): [Apache Patches Critical HTTP/2 Flaw That Could Allow RCE on Servers Using Reverse DNS Lookups](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-162952dfcef9) (8d earlier, 2026-12-10, related: Apache, Foundation); [PHP patches five critical flaws, including Apache RCE](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-50a546ac800d) (1d earlier, 2026-12-17, related: Apache); [PHP fixes two critical RCE flaws in Apache mod_php](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-53ccede5130c) (1d earlier, 2026-12-17, related: Apache)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 36. [Deloitte data breach exposed info of nearly 390,000 employees](https://www.bleepingcomputer.com/news/security/deloitte-breach-exposed-payroll-data-of-nearly-390-000-employees/)

- Source: Bleeping Computer | Published: 2026-12-18T10:20:40.000Z | Severity: Critical | Anchor: [#reporting-9081b49b64df](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-9081b49b64df) | Categories: Data Breach
- Summary: Deloitte, one of the world's largest accounting firms, revealed earlier this week that attackers stole the payroll data of nearly 390,000 employees in a September hack…
- Earlier related coverage (30d): [Deloitte discloses data breach affecting employee payroll info](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-1c675b23fd6d) (4d earlier, 2026-12-14, related: Deloitte)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 37. [SonicWall warns of critical SMA1000 flaw targeted in attacks](https://www.bleepingcomputer.com/news/security/sonicwall-warns-of-critical-sma1000-flaw-targeted-in-attacks/)

- Source: Bleeping Computer | Published: 2026-12-18T09:16:32.000Z | Severity: Elevated | Anchor: [#reporting-397dab330672](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-397dab330672) | Categories: Vulnerability
- Summary: SonicWall warned customers that attackers are targeting a critical SMA1000 authentication bypass vulnerability patched on Thursday…
- Earlier related coverage (30d): [SonicWall Warns Gen 6 Firewalls Won't Get Security Patches, Even for Critical Flaws](https://sentrydigest.ricomanifesto.com/archive/2026-11-21/#reporting-823ccfebdf7a) (28d earlier, 2026-11-21, related: SonicWall)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 38. [CISA Flags 21 Flaws Under Active Attack, Including PingAM, Barracuda ESG, and Drupal](https://thehackernews.com/2026/12/cisa-flags-21-flaws-under-active-attack.html)

- Source: The Hacker News | Published: 2026-12-18T08:56:08.000Z | Severity: Critical | Anchor: [#reporting-a7f4d78e53b2](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-a7f4d78e53b2) | Categories: Exploitation, Identity, Vulnerability | CVEs: CVE-2026-133146
- Summary: The U.S. Cybersecurity and Infrastructure Security Agency (CISA) has added three security flaws impacting Ping Identity PingAM, Barracuda Email Security Gateway (ESG), and Drupal Core to its Known Exploited Vulnerabilities (KEV) catalog, citing evidence of active exploitation. The first vulnerability is CVE-2026-133146 (CVSS score: 9.5), an incomplete list of disallowed inputs vulnerability in…
- Earlier related coverage (30d): [CISA Adds Three Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-00298a31d02f) (1d earlier, 2026-12-18, same CVE: CVE-2026-133146); [Drupal Fail2Install Exploit Details Emerge as Critical RCE Flaw Faces Active Exploitation](https://sentrydigest.ricomanifesto.com/archive/2026-11-25/#reporting-f8d0d1935ac4) (23d earlier, 2026-11-25, related: Core, Drupal); [Hackers Exploit Critical Barracuda Flaw to Hijack Email Security Gateways and Erase Logs](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-ed76fc4433e8) (1d earlier, 2026-12-17, related: Barracuda, ESG)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-133146)](https://sentryinsight.ricomanifesto.com/reports/2026-12-21T033101Z.html#cve-2026-133146), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 39. [1Password links November security breach to fake job interview](https://www.bleepingcomputer.com/news/security/1password-links-november-security-breach-to-fake-job-interview/)

- Source: Bleeping Computer | Published: 2026-12-18T08:13:51.000Z | Severity: Critical | Anchor: [#reporting-e164c92de510](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-e164c92de510) | Categories: Data Breach, Malware
- Summary: 1Password says that attackers who stole customer data in a November breach first infected a 1Password developer's personal computer with malware in a fake job interview…
- Earlier related coverage (30d): [⚡ Weekly Recap: 1Password Breach, iPhone Attacks, Drupal Exploits, and the Encryption Backdoor Battle](https://sentrydigest.ricomanifesto.com/archive/2026-11-30/#reporting-6a1c25851569) (18d earlier, 2026-11-30, related: 1Password); [1Password Hacked, Customer Data and Source Code Stolen in GitHub Account Breach](https://sentrydigest.ricomanifesto.com/archive/2026-11-26/#reporting-5e5b0d3bb248) (22d earlier, 2026-11-26, related: 1Password); [1Password customer data stolen after employee GitHub account breach](https://sentrydigest.ricomanifesto.com/archive/2026-11-26/#reporting-29838573f890) (23d earlier, 2026-11-26, related: 1Password)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 40. [Concurrency in the Linux IP stack using RSS and IP fragmentation](https://projectzero.google/2026/12/linux-ip-concurrency.html)

- Source: Google Project Zero | Published: 2026-12-18T08:00:00.000Z | Severity: Elevated | Anchor: [#reporting-a60d341161c6](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-a60d341161c6) | Categories: AI Security, Exploitation, Vulnerability | CVEs: CVE-2026-98432, CVE-2019-8717
- Summary: The recent Linux kernel TCP race condition CVE-2026-98432 can be triggered through concurrent processing of incoming packets associated with a single TCP connection. The main publicly-discussed approach to trigger such concurrent processing is Multipath TCP. This post describes an alternate way to cause such concurrent processing through the interaction of Receive-Side Scaling and IP fragmentation. My goal here is not to explore how feasible it is to exploit this bug in practice, since that likely depends on environmental factors and the process model used by the targeted userspace TCP server. Instead, I want to show the mechanism of how this type of concurrency can occur to encourage comprehensive remediation of the issue. Thanks to Willem de Bruijn for discussing the idea and pointing me to relevant documentation. Background: Receive-Side Scaling (RSS) If you’re not familiar with Receive-Side Scaling (RSS), you may want to read the Linux kernel documentation or Microsoft documentation. Here is a summary: For performance reasons, modern network interface controllers (NIC) distribute incoming packets across multiple hardware queues, each of which has its own interrupt number that the operating system can route to a specific CPU core. This allows the operating system to distribute incoming network traffic across multiple CPU cores, which each read packets from their assigned hardware queue. For efficiency, packets associated with a single logical connection should be routed to the same queue, so that they stay ordered and don’t cause lock contention or cache contention between CPU cores. This is normally done by having the network card hash source/destination information from the packet, and selecting a hardware queue based on the hash. Typically, the hashed information is the 4-tuple (meaning the source/destination IP addresses and TCP/UDP port numbers), though it can also just be the source/destination IP addresses. There are other related software mechanisms such as RPS/RFS; in this post, I assume that those are disabled. You can see this in action by running the following command on a machine with a network card that supports RSS: bpftrace -e 'fentry:tcp_v4_rcv {$skb=args.skb; $ip=(struct iphdr*)($skb->head+$skb->network_header); $tcp=(struct tcphdr*)$skb->data; printf("[cpu %d] %s:%u -> %s:%u\n", cpu, ntop($ip->saddr), bswap($tcp->source), ntop($ip->daddr), bswap($tcp->dest));}' Attached 1 probe Then, establish some TCP connections to the machine from another machine via IPv4, for example with nc, and send data over them. You should see output like this, showing that packets with the same 4-tuple arrive on the same hardware queue, while different 4-tuples are distributed across different hardware queues: [cpu 1] 172.16.243.1:52672 -> 172.16.243.81:22 [cpu 1] 172.16.243.1:52672 -> 172.16.243.81:22 [cpu 1] 172.16.243.1:52672 -> 172.16.243.81:22 [cpu 0] 172.16.243.1:52688 -> 172.16.243.81:22 [cpu 0] 172.16.243.1:52688 -> 172.16.243.81:22 [cpu 0] 172.16.243.1:52688 -> 172.16.243.81:22 [cpu 1] 172.16.243.1:52672 -> 172.16.243.81:22 [cpu 1] 172.16.243.1:52672 -> 172.16.243.81:22 [cpu 1] 172.16.243.1:52672 -> 172.16.243.81:22 [cpu 1] 172.16.243.1:52672 -> 172.16.243.81:22 [cpu 0] 172.16.243.1:52688 -> 172.16.243.81:22 [cpu 0] 172.16.243.1:52688 -> 172.16.243.81:22 [cpu 0] 172.16.243.1:52688 -> 172.16.243.81:22 [cpu 0] 172.16.243.1:52688 -> 172.16.243.81:22 [cpu 0] 172.16.243.1:52688 -> 172.16.243.81:22 [cpu 1] 172.16.243.1:52672 -> 172.16.243.81:22 RSS by itself can already make some types of race conditions (involving mutable global state in kernel networking code) triggerable. For example, CVE-2019-8717 was a remotely reachable kernel race leading to double-free in macOS, which I only managed to trigger back then by attaching two network interfaces to the tested system. I think back then, I didn’t realize that RSS exists, so I didn’t test whether it could instead be triggered by sending packets to the target machine over the network from multiple source IP addresses. Sidenote: irqbalance If you see traffic with one 4-tup…
- Earlier related coverage (30d): [Siemens SENTRON 7KT PAC1261 Data Manager](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-88270f0824c6) (3d earlier, 2026-12-16, same CVE: CVE-2026-98432); [NIC Inventory Model: Vulnerability Data that Keeps Pace with Changing Networks](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-aff40d44b7df) (4d earlier, 2026-12-14, related: IPv4, NIC)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-98432)](https://sentryinsight.ricomanifesto.com/reports/2026-12-21T033101Z.html#cve-2026-98432), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 41. [1Password Hack Began With a Fake Job Interview and Led to Customer Account Data Theft](https://thehackernews.com/2026/12/1password-hack-began-with-fake-job.html)

- Source: The Hacker News | Published: 2026-12-18T06:04:58.000Z | Severity: Critical | Anchor: [#reporting-2bd2e75cb227](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-2bd2e75cb227) | Categories: Data Breach, Identity
- Summary: An attacker used a stolen developer token to push unreviewed code to one of 1Password's production services and download customer account records before responders rolled the service back, the password manager said in two reports published yesterday. The company found no evidence that encrypted vaults or the keys that protect them were accessed or downloaded. The company disclosed the theft on…
- Earlier related coverage (30d): [1Password Hacked, Customer Data and Source Code Stolen in GitHub Account Breach](https://sentrydigest.ricomanifesto.com/archive/2026-11-26/#reporting-5e5b0d3bb248) (22d earlier, 2026-11-26, related: 1Password); [⚡ Weekly Recap: 1Password Breach, iPhone Attacks, Drupal Exploits, and the Encryption Backdoor Battle](https://sentrydigest.ricomanifesto.com/archive/2026-11-30/#reporting-6a1c25851569) (18d earlier, 2026-11-30, related: 1Password); [1Password customer data stolen after employee GitHub account breach](https://sentrydigest.ricomanifesto.com/archive/2026-11-26/#reporting-29838573f890) (23d earlier, 2026-11-26, related: 1Password)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 42. [Hackers Exploit Two More Acronis Backup Flaws in cPanel Privilege Escalation Attacks](https://thehackernews.com/2026/12/hackers-exploit-two-more-acronis-backup.html)

- Source: The Hacker News | Published: 2026-12-18T06:00:54.000Z | Severity: Elevated | Anchor: [#reporting-5a1980c1988f](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-5a1980c1988f) | Categories: Exploitation
- Summary: Attackers have used two more flaws in the Acronis Backup plugin for cPanel & WHM in "limited, targeted attacks," Acronis, the backup and data protection company, said this week. Both are high-severity privilege escalation flaws, meaning an attacker who already holds a low-privileged account on an affected Linux hosting server could use them to gain more access. A fixed build, 1.9.3.1039, is…
- Earlier related coverage (30d): [Hackers Target Acronis Backup Plugin for cPanel and WHM in Active Exploitation Campaign](https://sentrydigest.ricomanifesto.com/archive/2026-12-04/#reporting-7dc9a163ecc1) (14d earlier, 2026-12-04, related: Acronis, Backup, WHM, cPanel); [Hackers exploit new Acronis Backup vulnerability in the wild](https://sentrydigest.ricomanifesto.com/archive/2026-12-04/#reporting-213cace9a09f) (14d earlier, 2026-12-04, related: Acronis, Backup, WHM, cPanel)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 43. [Critical ServiceNow AI Platform Bug Exploited in Attacks Allows Unauthenticated Code Execution](https://thehackernews.com/2026/12/critical-servicenow-ai-platform-bug.html)

- Source: The Hacker News | Published: 2026-12-18T05:21:43.000Z | Severity: Elevated | Anchor: [#reporting-c2b894121577](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-c2b894121577) | Categories: AI Security, Exploitation, Vulnerability | CVEs: CVE-2026-138442
- Summary: ServiceNow has shipped updates to fix three security flaws in the ServiceNow AI Platform, including one critical-rated flaw that could allow arbitrary code execution on an affected instance. Tracked as CVE-2026-138442 (CVSS score: 9.3), the vulnerability is a sandbox escape flaw that could enable an unauthenticated user to bypass script sandbox restrictions and execute arbitrary code. "…
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-138442)](https://sentryinsight.ricomanifesto.com/reports/2026-12-21T033101Z.html#cve-2026-138442), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 44. [SonicWall Warns of Suspected Exploitation Attempts Targeting Critical SMA 1000 Vulnerability](https://thehackernews.com/2026/12/sonicwall-warns-of-suspected.html)

- Source: The Hacker News | Published: 2026-12-18T05:21:26.000Z | Severity: Critical | Anchor: [#reporting-725df4eb37f7](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-725df4eb37f7) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-152654
- Summary: SonicWall has released security fixes to address a critical vulnerability impacting SMA 1000 Series appliances that's believed to have witnessed exploitation attempts in the wild. The vulnerability, tracked as CVE-2026-152654 (CVSS score: 9.8), has been described as a case of authentication bypass in the management API. "The management console REST API of SonicWall SMA 1000 Series appliances…
- Earlier related coverage (30d): [SonicWall Warns Gen 6 Firewalls Won't Get Security Patches, Even for Critical Flaws](https://sentrydigest.ricomanifesto.com/archive/2026-11-21/#reporting-823ccfebdf7a) (28d earlier, 2026-11-21, related: SonicWall)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-152654)](https://sentryinsight.ricomanifesto.com/reports/2026-12-21T033101Z.html#cve-2026-152654), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 45. [Critical VMware Flaws Could Enable VM Escape and Arbitrary Code Execution on Hosts](https://thehackernews.com/2026/12/four-critical-vmware-flaws-could-enable.html)

- Source: The Hacker News | Published: 2026-12-18T05:18:19.000Z | Severity: Elevated | Anchor: [#reporting-892bd56fb553](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-892bd56fb553) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-149556
- Summary: Broadcom on Thursday released updates to address 13 security vulnerabilities impacting VMware ESX, vCenter, Workstation, Fusion, and Remote Console, including three critical-severity issues that could be exploited to execute arbitrary code on the system. Four of the 13 vulnerabilities can lead to code execution on the system running the affected VMware software CVE-2026-149556 (CVSS score…
- Earlier related coverage (30d): [VMware vCenter Hit by Another Critical 9.8-Rated Auth Bypass Flaw After Zero-Day Exploitation](https://sentrydigest.ricomanifesto.com/archive/2026-11-24/#reporting-aa014f4b55f4) (24d earlier, 2026-11-24, related: ESX, Fusion, Workstation, vCenter)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-149556)](https://sentryinsight.ricomanifesto.com/reports/2026-12-21T033101Z.html#cve-2026-149556), [SentrySearch](https://sentrysearch.ricomanifesto.com/)
