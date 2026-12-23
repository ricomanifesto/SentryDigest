# SentryDigest

Clean Markdown twin of the current SentryDigest cybersecurity briefing.

- Canonical URL: https://sentrydigest.ricomanifesto.com/
- Issue Date: 2026-12-23
- Issue URL: https://sentrydigest.ricomanifesto.com/archive/2026-12-23/
- Last Updated: 2026-12-23T19:08:33.186Z
- Items: 45
- Machine Snapshot: https://sentrydigest.ricomanifesto.com/digest-bundle.json
- Prior Coverage (30d): https://sentrydigest.ricomanifesto.com/connections-30d.json
- Exploitation Signals (14d): https://sentrydigest.ricomanifesto.com/cve-signals.json
- CVE Discovery Leads: https://sentrydigest.ricomanifesto.com/cve-discovery-leads.json
- RSS Feed: https://sentrydigest.ricomanifesto.com/feed.xml
- LLM Context Index: https://sentrydigest.ricomanifesto.com/llms.txt

## Situation & Signal Velocity

- Exploitation signal tiers (14d): going_wild: 1 (CVE-2026-125615); confirmed_exploited: 4 (CVE-2026-156441, CVE-2026-144980, CVE-2026-145459, CVE-2026-156442); weaponization_watch: 4 (CVE-2026-143945, CVE-2026-128050, CVE-2026-113805, CVE-2026-155101)
- Developing threads (30d): 19 items linked across 43 prior-coverage connections
- Stale feeds (>=30d quiet): 3 (Embrace The Red: quiet for 70d; Google Security Blog: quiet for 243d; watchTowr Labs: quiet for 47d) | Quiet feeds (<30d): 8 | Unobserved feeds: 2 (Google DeepMind; OpenAI News)

## Active Exploitation Signals

Signals fuse deterministic public catalogs (CISA KEV, ENISA EUVD, FIRST EPSS) with multi-source reporting velocity across the 14-day digest window. Tiers prioritize defender review and do not assert unverified compromise.

- **CVE-2026-125615** (Going Wild (Mass Exploitation)): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 98.1% | CVSS 9.3 Pre-Auth | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds Four Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-c231f62fa340)
  - Discovery leads (unverified): [cisasurvey.gov1.qualtrics.com: KEV Nomination Form](https://cisasurvey.gov1.qualtrics.com/jfe/form/SV_1Zwu52kgK2OYf3w) (primary_research_lead)
- **CVE-2026-156441** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 59.1% | CVSS 9.1 Pre-Auth | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds Four Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-c231f62fa340)
  - Discovery leads (unverified): [cisasurvey.gov1.qualtrics.com: KEV Nomination Form](https://cisasurvey.gov1.qualtrics.com/jfe/form/SV_1Zwu52kgK2OYf3w) (primary_research_lead)
- **CVE-2026-144980** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 57.2% | CVSS 8.7 Pre-Auth | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds Four Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-c231f62fa340)
  - Discovery leads (unverified): [cisasurvey.gov1.qualtrics.com: KEV Nomination Form](https://cisasurvey.gov1.qualtrics.com/jfe/form/SV_1Zwu52kgK2OYf3w) (primary_research_lead)
- **CVE-2026-145459** (Confirmed Active Exploitation): 3 publishers (7d) | MDR: CISA Cybersecurity Advisories, SOCRadar | CISA KEV | ENISA EUVD Exploited | EPSS 49.0% | CVSS 7.0 | Active exploitation reported | Supporting items: [SOCRadar: CVE-2026-145459: Apple MobileBackup Zero-Day Exploited](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-416e796516aa); [CISA Cybersecurity Advisories: CISA Adds Two Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-a05aa314a345); [The Hacker News: Apple Patches iPhone Zero-Day Vulnerability Suspected of Exploitation in Targeted Attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-1275d9a358d9)
  - Discovery leads (unverified): [9to5mac.com: reporting](https://9to5mac.com/2026/12/15/icloud-private-relay-privacy-failure-is-back-in-ios-27-3/) (primary_research_lead); [cyberscoop.com: reporting](https://cyberscoop.com/apple-patches-ios-27-3-1-zero-day-cve-2026-145459-mobilebackup/) (primary_research_lead); [support.apple.com: security notes](https://support.apple.com/en-us/150281) (primary_research_lead)
- **CVE-2026-156442** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 41.3% | CVSS 7.7 | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds Four Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-c231f62fa340)
  - Discovery leads (unverified): [cisasurvey.gov1.qualtrics.com: KEV Nomination Form](https://cisasurvey.gov1.qualtrics.com/jfe/form/SV_1Zwu52kgK2OYf3w) (primary_research_lead)

## Source Health Summary

- Configured sources: 26
- Enabled sources: 26
- Contributing sources: 13

- Krebs on Security: quiet (quiet for 1d, last contributed 2026-12-21T23:05:56.000Z)
- The Hacker News: active (14 items)
- Bleeping Computer: active (11 items)
- Dark Reading: active (4 items)
- CISA Cybersecurity Advisories: active (1 items)
- Google Project Zero: quiet (quiet for 5d, last contributed 2026-12-18T08:00:00.000Z)
- Microsoft Security: active (2 items)
- Cloudflare Security: active (2 items)
- Trail of Bits: active (1 items)
- SANS Internet Storm Center: active (2 items)
- SentinelOne Labs: quiet (quiet for 7d, last contributed 2026-12-16T14:00:00.000Z)
- Huntress: quiet (quiet for 1d, last contributed 2026-12-22T08:00:00.000Z)
- watchTowr Labs: stale (quiet for 47d, last contributed 2026-11-05T21:19:58.000Z)
- VulnCheck: quiet (quiet for 1d, last contributed 2026-12-22T00:00:00.000Z)
- SOCRadar: active (3 items)
- Rapid7: active (1 items)
- GreyNoise: quiet (quiet for 2d, last contributed 2026-12-21T00:00:00.000Z)
- Unit 42: active (1 items)
- Wiz Research: quiet (quiet for 6d, last contributed 2026-12-17T18:31:22.000Z)
- Field Effect: active (2 items)
- Google Security Blog: stale (quiet for 243d, last contributed 2026-04-23T21:38:00.001Z)
- Google Safety & Security: active (1 items)
- Google DeepMind: unobserved (no contribution recorded)
- Embrace The Red: stale (quiet for 70d, last contributed 2026-10-13T22:00:40.000Z)
- OpenAI News: unobserved (no contribution recorded)
- Railway Blog: quiet (quiet for 5d, last contributed 2026-12-17T20:29:00.000Z)

## Cross-Report Context

- SentryInsight: mode `current`, report date `2026-12-23`, generated `2026-12-23T15:26:52Z`, checked `2026-12-23T19:08:20.226Z` ([https://sentryinsight.ricomanifesto.com/](https://sentryinsight.ricomanifesto.com/))
- GRCInsight: mode `current`, report date `2026-12-23`, generated `2026-12-23T17:09:42.912825Z`, checked `2026-12-23T19:08:20.988Z` ([https://grcinsight.ricomanifesto.com/](https://grcinsight.ricomanifesto.com/))
- SentrySearch: search and verification workspace ([https://sentrysearch.ricomanifesto.com/](https://sentrysearch.ricomanifesto.com/))
- Security & GRC Notes: email briefings combining active exploitation, governance shifts, and security radar ([https://newsletter.ricomanifesto.com/](https://newsletter.ricomanifesto.com/))

## Briefing Items

### 1. [W3C resets all account passwords after hackers breach its systems](https://www.bleepingcomputer.com/news/security/w3c-resets-all-account-passwords-after-hackers-breach-its-systems/)

- Source: Bleeping Computer | Published: 2026-12-23T18:33:14.000Z | Severity: Critical | Anchor: [#reporting-fd56b5cbea44](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-fd56b5cbea44) | Categories: Data Breach, Identity
- Summary: The World Wide Web Consortium (W3C) disclosed a security breach that exposed account credentials, internal databases, emails, confidential documents, and source code…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 2. [DigiCert, Barnes & Noble sites compromised to steal credit cards](https://www.bleepingcomputer.com/news/security/digicert-barnes-and-noble-sites-compromised-to-steal-credit-cards/)

- Source: Bleeping Computer | Published: 2026-12-23T17:40:49.000Z | Severity: Monitor | Anchor: [#reporting-789d5377403f](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-789d5377403f)
- Summary: Hackers compromised third-party scripts used by companies including DigiCert and Barnes & Noble, planting malicious code that stole payment card data from DigiCert's checkout page…
- Earlier related coverage (30d): [Barnes & Noble discloses data breach exposing customer info](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-c21cd2555f32) (8d earlier, 2026-12-15, related: Barnes, Noble)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 3. ['SyncPress' Campaign Kicks Off WordPress Attackapalooza](https://www.darkreading.com/application-security/syncpress-campaign-wordpress-attackapalooza)

- Source: Dark Reading | Published: 2026-12-23T17:05:31.000Z | Severity: Elevated | Anchor: [#reporting-f23dc8a2ef45](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-f23dc8a2ef45) | Categories: Identity, Malware
- Summary: A single campaign combines credential-stealing malware, ClickFix attacks, and payment skimming to profit off compromised WordPress admins, visitors, and shoppers.
- Earlier related coverage (30d): [New Rust-Based SUOMIRAT Backdoor With Worming Capabilities Deployed via ClickFix Attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-0841f86686a7) (5d earlier, 2026-12-18, related: ClickFix, WordPress); [Hackers Poison WordPress Plugin Notification Feeds to Plant Hidden Admin Accounts](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-73e283f9ebc9) (14d earlier, 2026-12-09, related: WordPress); [ExtendThemes supply chain attack creates rogue WordPress admins](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-67eacec2ed8a) (15d earlier, 2026-12-09, related: WordPress)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 4. [New WA Sync Malware Steals WhatsApp Web Sessions, Browser Cookies, and Saved Passwords](https://thehackernews.com/2026/12/new-wa-sync-malware-steals-whatsapp-web.html)

- Source: The Hacker News | Published: 2026-12-23T16:50:51.000Z | Severity: Elevated | Anchor: [#reporting-b3c8df720cee](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-b3c8df720cee) | Categories: Cloud, Identity, Malware
- Summary: Cybersecurity researchers have disclosed details of a large WhatsApp account-theft operation targeting small and medium businesses in the Asia-Pacific region, particularly in Southeast Asia. "Via a single corrupted agent, a single or small group of threat actors are taking over corporate WhatsApp accounts, sending fake invoices to customers and stealing further email, cloud and bank account…
- Earlier related coverage (30d): [India Orders WhatsApp, Telegram, and Signal to Bind Accounts to SIMs From January 2027](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-7adcdbc751aa) (9d earlier, 2026-12-14, related: WhatsApp); [WhatsApp blocks logins on iPhones running older iOS versions](https://sentrydigest.ricomanifesto.com/archive/2026-12-02/#reporting-7818bac7e14a) (21d earlier, 2026-12-02, related: WhatsApp); [WhatsApp to Force iPhone Users to Update iOS as Website-Based Malware Attacks Spread](https://sentrydigest.ricomanifesto.com/archive/2026-12-01/#reporting-c703e7c4e607) (22d earlier, 2026-12-01, related: WhatsApp)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 5. [Critical MongoDB Ops Manager Flaw Lets Unauthenticated Attackers Reset Admin Passwords](https://thehackernews.com/2026/12/critical-mongodb-ops-manager-flaw-lets.html)

- Source: The Hacker News | Published: 2026-12-23T16:09:00.000Z | Severity: Elevated | Anchor: [#reporting-a4d4fba3af4d](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-a4d4fba3af4d) | Categories: Identity, Vulnerability | CVEs: CVE-2026-155101
- Summary: A critical flaw in MongoDB Ops Manager lets an attacker without a login set the password of another local user account, including the Global Owner, the management console's most privileged account. MongoDB disclosed the flaw, tracked as CVE-2026-155101, yesterday and says it affects installations that let new users register themselves, a setting the company calls the default. Ops Manager is…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 6. [Trellix HX zero-day exploitation](https://fieldeffect.com/blog/trellix-hx-zero-day-exploitation)

- Source: Field Effect | Published: 2026-12-23T16:07:09.000Z | Severity: Critical | Anchor: [#reporting-97e96ab0f76b](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-97e96ab0f76b) | Categories: Exploitation, Vulnerability
- Summary: At a glance: On December 22, 2026, the Canadian Centre for Cyber Security issued an advisory on vulnerabilities in Trellix HX appliances, citing exploitation in the wild. Trellix disclosed the three critical vulnerabilities on December 14, following confirmed zero-day exploitation on December 5. The vulnerabilities allow unauthenticated remote threat actors to execute commands, upload arbitrary files, or access protected information. Internet-facing HX appliances face the greatest exposure. Trellix began releasing patches on December 7 and automated updates on December 12. Organizations using HX Primary and HX-DMZ appliances need to verify patch installation and investigate potential compromise before updates were applied.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 7. [Grafana Patches Critical SQL Expressions Flaw That Could Let Viewers Execute Arbitrary Code](https://thehackernews.com/2026/12/grafana-patches-critical-sql.html)

- Source: The Hacker News | Published: 2026-12-23T15:43:25.000Z | Severity: Critical | Anchor: [#reporting-4664bbacdfcd](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-4664bbacdfcd) | Categories: Vulnerability
- Summary: Grafana Labs has patched a critical vulnerability in Grafana, its monitoring and dashboard software, that could crash a server and "could be used to execute arbitrary code as the Grafana process," the company said in an advisory yesterday. The flaw is reachable by any user with the Viewer role, which lets someone view dashboards but not edit them, and by visitors without accounts on…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 8. [Attacker Uses AI to Hijack Five Gaming and Software Download Sites to Spread Windows Malware](https://thehackernews.com/2026/12/attacker-uses-ai-to-hijack-five-gaming.html)

- Source: The Hacker News | Published: 2026-12-23T15:29:06.000Z | Severity: Elevated | Anchor: [#reporting-793a4f6dfdb4](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-793a4f6dfdb4) | Categories: AI Security, Malware
- Summary: Cybersecurity researchers have disclosed details of a campaign in which a Russian-language operator used an artificial intelligence (AI)-powered penetration testing tool to compromise five gaming and software download websites and replace legitimate downloads with malware that grants the attacker remote access to infected computers. The five affected sites are Vimm's Lair, MyRealGames, Ziperto…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 9. [InfraTrust warns of exploited network device flaws, AI-powered attacks](https://www.bleepingcomputer.com/news/security/infratrust-warns-of-exploited-network-device-flaws-ai-powered-attacks/)

- Source: Bleeping Computer | Published: 2026-12-23T15:00:10.000Z | Severity: Elevated | Anchor: [#reporting-4458228db716](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-4458228db716) | Categories: AI Security, Exploitation, Vulnerability
- Summary: Eclypsium's December InfraTrust report warns of attacks targeting network appliances from Fortinet, F5, Cisco, and Palo Alto Networks, as threat actors increasingly use AI agents to exploit vulnerabilities…
- Earlier related coverage (30d): [Palo Alto Networks warns of Fragnesia flaw exploited in PAN-OS attacks](https://sentrydigest.ricomanifesto.com/archive/2026-11-26/#reporting-85d71203b57c) (28d earlier, 2026-11-26, related: Alto, Palo); [New Palo Alto Networks PAN-OS flaw actively targeted in attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-d9c92f87278d) (13d earlier, 2026-12-11, related: Alto, Palo); [Palo Alto Networks Warns of Exploited PAN-OS SAML Flaw That Can Disrupt Firewalls](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-7439ef6d511e) (13d earlier, 2026-12-10, related: Alto, Palo)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 10. [Game marketplace itch.io discloses data breach affecting early users](https://www.bleepingcomputer.com/news/security/game-marketplace-itchio-discloses-data-breach-affecting-early-users/)

- Source: Bleeping Computer | Published: 2026-12-23T13:54:39.000Z | Severity: Critical | Anchor: [#reporting-a47d002bb0a2](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-a47d002bb0a2) | Categories: Data Breach
- Summary: Indie game marketplace itch.io disclosed a data breach after hackers stole information on accounts registered before April 2015 and website source code from an older server…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 11. [DigiCert Breach: QuickFetch Card Skimmer Found on Shopping Cart via OneLink](https://socradar.io/blog/digicert-breach-quickfetch-card-skimmer/)

- Source: SOCRadar | Published: 2026-12-23T13:10:35.000Z | Severity: Critical | Anchor: [#reporting-4c5b0d61e6a9](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-4c5b0d61e6a9) | Categories: Data Breach
- Summary: On December 22, 2026, security researchers found a card skimmer on the shopping cart of DigiCert, which sells the certificates websites use for secure connections. The code reached the checkout through OneLink, a translation service from TransPerfect, and the researchers attribute it to a group they track as QuickFetch. The same group altered scripts that…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 12. [DNSSEC Flaw Let Attackers Trick Major DNS Resolvers Into Authenticating Forged Answers](https://thehackernews.com/2026/12/dnssec-flaw-let-attackers-trick-major.html)

- Source: The Hacker News | Published: 2026-12-23T12:56:04.000Z | Severity: Elevated | Anchor: [#reporting-c15c7b001566](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-c15c7b001566) | Categories: Vulnerability
- Summary: A flaw in DNSSEC validation allowed three widely used DNS resolvers, BIND, Knot Resolver, and PowerDNS Recursor, to return forged addresses for nonexistent names and mark the answers as authenticated. An attacker needed only a DNSSEC-signed domain of their own to make a vulnerable resolver serve forged answers for nonexistent names in the parent zone above it, without intercepted traffic or…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 13. [CVE-2026-145459: Apple MobileBackup Zero-Day Exploited](https://socradar.io/blog/cve-2026-145459-apple-mobilebackup-zero-day/)

- Source: SOCRadar | Published: 2026-12-23T12:23:01.000Z | Severity: Critical | Anchor: [#reporting-416e796516aa](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-416e796516aa) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-145459
- Summary: Apple has patched a MobileBackup zero-day that it says may have been exploited in an “extremely sophisticated attack against specific targeted individuals.” Tracked as CVE-2026-145459, the flaw may let a maliciously crafted SQLite database lead to arbitrary code execution on iPhones and iPads. The fix shipped in iOS 27.3.1 and iPadOS 27.3.1 on December 21…
- Earlier related coverage (30d): [Apple Patches iPhone Zero-Day Vulnerability Suspected of Exploitation in Targeted Attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-1275d9a358d9) (1d earlier, 2026-12-22, same CVE: CVE-2026-145459); [CISA Adds Two Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-a05aa314a345) (1d earlier, 2026-12-22, same CVE: CVE-2026-145459); [Apple patches MobileBackup zero-day flaw exploited in attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-274032c4af2c) (1d earlier, 2026-12-22, related: MobileBackup)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-145459)](https://sentryinsight.ricomanifesto.com/reports/2026-12-23T152652Z.html#cve-2026-145459), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 14. [LeaderboardCoup Floods skills.sh With 10,000 Malicious AI Skills](https://socradar.io/blog/leaderboardcoup-skills-sh-malicious-ai-agent-skills/)

- Source: SOCRadar | Published: 2026-12-23T12:22:37.000Z | Severity: Elevated | Anchor: [#reporting-f053b55ca4ff](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-f053b55ca4ff) | Categories: AI Security
- Summary: A campaign tracked as LeaderboardCoup has filled skills.sh, Vercel’s public directory of AI agent skills, with about 10,000 malicious skills. The fakes copied the names of popular skills and climbed into the Hot and Trending lists. Each one told the user’s coding agent to run a “diagnostics” script that quietly downloaded a Windows infostealer. The…
- Earlier related coverage (30d): [Nearly 5,000 Fake AI Agent Skills Flood skills.sh Rankings to Spread a Windows Infostealer](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-2d8286c6ac5c) (2d earlier, 2026-12-21, related: Vercel, skills.sh)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 15. [548 Linux Kernel CVEs Land in One Day, Led by 14-Year-Old Local Kernel Memory Read Vulnerability](https://thehackernews.com/2026/12/548-linux-kernel-cves-land-in-one-day.html)

- Source: The Hacker News | Published: 2026-12-23T12:16:48.000Z | Severity: Elevated | Anchor: [#reporting-48b1fa654dd5](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-48b1fa654dd5) | Categories: Vulnerability
- Summary: The Linux kernel project announced 548 CVEs in a single day yesterday, 71% more than in the previous two weeks combined. Among them is a 14-year-old flaw in the TUN network driver that allows an unprivileged local user to read kernel memory on systems that allow that user to create the namespaces and virtual network devices the attack requires. The fix is already in the stable kernels released…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 16. [Redis Confirms Stolen Credentials Were Used to Gain Unauthorized Access After Breach](https://thehackernews.com/2026/12/redis-confirms-stolen-credentials-were.html)

- Source: The Hacker News | Published: 2026-12-23T12:09:21.000Z | Severity: Critical | Anchor: [#reporting-d8c3119d64c6](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-d8c3119d64c6) | Categories: Data Breach, Identity
- Summary: Credentials exposed in last week's breach of Redis's development systems have been used to gain unauthorized access, the company said yesterday. It has restricted the access it found, is still seeing attempts to use the exposed credentials, and has identified no additional affected customers. Which systems the credentials unlocked, when the access began, and who was behind it remain…
- Earlier related coverage (30d): [Redis suffers security breach exposing customer database backups](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-e4ecb6da9d95) (6d earlier, 2026-12-17, related: Redis); [Redis GitHub Breach: Hijacked Accounts Dump CI Secrets](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-b6273f0d618b) (6d earlier, 2026-12-17, related: Redis)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 17. [CISA Adds Four Known Exploited Vulnerabilities to Catalog](https://www.cisa.gov/news-events/alerts/2026/12/23/cisa-adds-four-known-exploited-vulnerabilities-catalog)

- Source: CISA Cybersecurity Advisories | Published: 2026-12-23T12:00:00.000Z | Severity: Critical | Anchor: [#reporting-c231f62fa340](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-c231f62fa340) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-125615, CVE-2026-144980, CVE-2026-156441, CVE-2026-156442
- Summary: CISA has added four new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog, based on evidence of active exploitation. CVE-2026-125615 Six Apart Movable Type OS Command Injection Vulnerability CVE-2026-144980 Six Apart Movable Type Observable Discrepancy Vulnerability CVE-2026-156441 Quantum CatDV Server Missing Authentication for Critical Function Vulnerability CVE-2026-156442 Quantum CatDV Server Improper Neutralization of Special Elements used in an SQL Command Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) listed in CISA’s KEV Catalog on publicly exposed assets that grant total control of the asset post-exploitation, while deferring action for lower-risk vulnerabilities. BOD 26-04 further establishes basic expectations for when agencies must check whether threat actors compromised the system before the patch was applied. While BOD 26-04 applies only to FCEB agencies, CISA encourages all organizations to adopt risk-based vulnerability management and prioritize remediation of KEV Catalog vulnerabilities. CISA will continue to add vulnerabilities to the catalog that meet the specified criteria. Aware of an exploited vulnerability not currently listed in the KEV Catalog? Submit it for potential addition through CISA’s KEV Nomination Form. Potential KEV additions must have a CVE ID, evidence of exploitation, and clear mitigation guidance.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 18. [It’s 10 p.m. Do you know what your crypto is doing?](https://blog.trailofbits.com/2026/12/23/its-10-p.m.-do-you-know-what-your-crypto-is-doing/)

- Source: Trail of Bits | Published: 2026-12-23T12:00:00.000Z | Severity: Monitor | Anchor: [#reporting-f362ecab27a7](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-f362ecab27a7) | Categories: Cryptography
- Summary: Before you can migrate to post-quantum cryptography, you need to know which cryptographic algorithms your code uses. Today we’re releasing Cryptogrep, a static analysis tool that finds and inventories cryptographic use across an entire codebase. It lets you identify use of 256-bit elliptic curve cryptography or non-post-quantum cryptography and builds a CycloneDX inventory for your codebase. Cryptogrep supports 26 libraries across nine languages, including Go, Java, Kotlin, JavaScript, TypeScript, Python, Swift, C, and C++. Answering the call to accelerate post-quantum migration On December 2, the NSA released new guidance urging US companies to accelerate their transition to post-quantum cryptography. On December 5, OpenAI and Anthropic released a joint statement confirming that both labs had independently identified previously unknown weaknesses in cryptographic algorithms used to secure the internet. Together, they urged developers to migrate to post-quantum primitives that do not share these weaknesses. However, migrating to quantum-safe alternatives is a multi-step process and requires an up-to-date inventory of the cryptographic code running in your systems. Reviewing internal codebases for cryptographic use is time-consuming and error-prone, and determining which algorithms are vulnerable to quantum attackers requires domain-specific expertise. Why we made Cryptogrep We built Cryptogrep to expedite this work. Cryptogrep searches an entire codebase for calls to known cryptographic libraries and accesses to cryptographic variables like keys and domain parameters. It records these and outputs the results to stdout as a report. You can also produce the inventory as JSON (which can be passed to downstream tools and agents), SARIF (for use with GitHub code scanning), or a CycloneDX cryptographic bill of materials (CBOM), which represents a point-in-time inventory of all cryptography used in the codebase. Here is an example of running Cryptogrep to find instances of ChaCha20 and XChaCha20 in the Go implementation of the WireGuard VPN. Cryptogrep attempts to classify each cryptographic use by its algorithm (e.g., AES-256, SHA-256, or ChaCha20-Poly1305) and operation (e.g., encrypt, decrypt, sign, or verify), and also displays the corresponding key size when this is known. Figure 1: Cryptogrep finding uses of ChaCha20 and XChaCha20 in the Go implementation of the WireGuard VPN We can also use Cryptogrep to identify uses of non-post-quantum secure algorithms. WireGuard relies on the X25519 key exchange, which is not post-quantum secure. This is correctly flagged by the quantum-vulnerable policy, which ships with Cryptogrep. Figure 2: quantum-vulnerable flags use of a non-post-quantum-secure algorithm Cryptographic uses where the underlying algorithm is unknown are flagged separately to ensure nothing is missed. 26 libraries, nine languages, and counting Since Cryptogrep recognizes calls, types, and constants defined by commonly used cryptographic libraries, it only works with libraries that have already been cataloged. Today, the tool supports 26 libraries across nine different languages, including the following: Go: crypto, x/crypto, and Tink Java and Kotlin: JDK (java.security, javax.crypto, javax.net.ssl), Bouncy Castle (including Spongy Castle), Android (Keystore, biometrics, TLS), AndroidX Security, and AndroidX Biometric JavaScript and TypeScript: Node.js (crypto, tls), Web Crypto (crypto.subtle), jsonwebtoken, and jose Python: the standard library (hashlib, hmac, secrets, ssl), cryptography, and bcrypt Swift: CryptoKit (also swift-crypto’s Crypto), Security, CommonCrypto, and CryptoExtras C and C++: OpenSSL, macOS/iOS CommonCrypto, Security, libsodium, Mbed TLS (including PSA Crypto), Windows CNG, and Windows CryptoAPI We’re planning to extend support for additional languages and libraries over the coming weeks and months. Build your cryptographic inventory Please download Cryptogrep, run it on your code, and tell us if it’s useful! If there is a library or language you use that is missing from the list of supported…
- Earlier related coverage (30d): [Schneider Electric Oracle Java SE and OpenJDK](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-5ea1c4d2f6bb) (15d earlier, 2026-12-08, related: JDK, Java); [CVE-2026-143945: Node.js 26 JSON.parse() Flaw Can Lead to RCE](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-d752d78b4b13) (5d earlier, 2026-12-18, related: JavaScript, Node.js)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 19. [Why Helpdesk Verification Has to Work Both Ways](https://thehackernews.com/2026/12/why-helpdesk-verification-has-to-work.html)

- Source: The Hacker News | Published: 2026-12-23T11:43:04.000Z | Severity: Monitor | Anchor: [#reporting-0d3d09ed0caa](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-0d3d09ed0caa)
- Summary: A Teams message arrives from "IT Service Desk." Teams marks the sender as external, but the request sounds routine. There's a problem with the employee's mailbox, and IT needs a quick remote session to fix it. Could they open Quick Assist and enter the code IT is about to send? Add the time pressure most social engineering relies on, and it's the kind of request that can catch even a careful…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 20. [Hackers Deploy DarkSword on News Sites to Steal iPhone Passwords, Messages and Crypto Wallets](https://thehackernews.com/2026/12/hackers-deploy-darksword-on-news-sites.html)

- Source: The Hacker News | Published: 2026-12-23T11:41:17.000Z | Severity: Elevated | Anchor: [#reporting-54049e9b12ca](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-54049e9b12ca) | Categories: Exploitation, Identity
- Summary: A cluster of nine news sites in the U.A.E., Turkey, Argentina, Venezuela, Nigeria, and Georgia has been observed serving the Coruna and DarkSword exploit chains. This includes the website of Khaleej Times ("khaleejtimes[.]com"), one of the Gulf's largest English-language newspapers and digital news outlets. "Add the ten media brands reached by November's Optimizely supply-chain attack…
- Earlier related coverage (30d): [UAE, Saudi Institutions Targeted by Hackers for Hire](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-2004ff012871) (6d earlier, 2026-12-17, related: Gulf, U.A.E)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 21. [Financial services giant Voya discloses data breach affecting advisors](https://www.bleepingcomputer.com/news/security/voya-financial-discloses-data-breach-exposing-financial-advisors-info/)

- Source: Bleeping Computer | Published: 2026-12-23T10:40:05.000Z | Severity: Critical | Anchor: [#reporting-0abda17ccc7f](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-0abda17ccc7f) | Categories: Data Breach
- Summary: American financial services company Voya Financial disclosed a data breach after attackers breached its online portals and stole the personal information of thousands of financial advisors…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 22. [Scylla Attacker Got Back In Using Stolen Credentials ScyllaDB Had Already Deleted From Jenkins](https://thehackernews.com/2026/12/scylla-attacker-got-back-in-using.html)

- Source: The Hacker News | Published: 2026-12-23T10:00:46.000Z | Severity: Critical | Anchor: [#reporting-06bbdc7dd299](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-06bbdc7dd299) | Categories: Cloud, Data Breach, Identity
- Summary: The attacker who broke into Scylla Cloud last week got back in on Saturday, using stolen credentials that ScyllaDB had already deleted from its Jenkins build server, according to NebuSec, the incident response firm the database company hired to investigate. The services that had issued those credentials still accepted them. The attacker got into the cloud database service last week through a…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 23. [ServiceNow warns of AI Platform zero-day exploited in attacks](https://www.bleepingcomputer.com/news/security/servicenow-warns-of-ai-platform-zero-day-exploited-in-attacks/)

- Source: Bleeping Computer | Published: 2026-12-23T09:34:17.000Z | Severity: Critical | Anchor: [#reporting-3380de9b3fc1](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-3380de9b3fc1) | Categories: AI Security, Exploitation, Vulnerability
- Summary: ServiceNow warned customers to patch a critical-severity zero-day vulnerability in its AI Platform that threat actors have been exploiting in the wild…
- Earlier related coverage (30d): [Critical ServiceNow AI Platform Bug Exploited in Attacks Allows Unauthenticated Code Execution](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-c2b894121577) (5d earlier, 2026-12-18, related: ServiceNow); [ServiceNow AI Platform Sandbox Escape Exploited for Code Execution](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-ce2f32877f64) (5d earlier, 2026-12-18, related: ServiceNow)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 24. [Man pleads guilty to laundering crypto stolen in $190 million heist](https://www.bleepingcomputer.com/news/security/man-pleads-guilty-to-laundering-crypto-stolen-in-190-million-heist/)

- Source: Bleeping Computer | Published: 2026-12-23T08:30:49.000Z | Severity: Monitor | Anchor: [#reporting-4dd3bd62ddb0](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-4dd3bd62ddb0)
- Summary: A dual Israeli-Russian citizen has pleaded guilty to laundering nearly $3 million he stole in August 2022 in the Nomad Bridge cryptocurrency heist, one of the largest hacks in DeFi (decentralized finance) history…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 25. [Wireshark's Process Metadata Capture, (Wed, Dec 23rd)](https://isc.sans.edu/diary/rss/33650)

- Source: SANS Internet Storm Center | Published: 2026-12-23T08:24:03.000Z | Severity: Monitor | Anchor: [#reporting-cdfe5234e680](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-cdfe5234e680)
- Summary: Wireshark has a new feature: process metadata capture.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 26. [WhatsApp Begins Rolling Out Hybrid Post-Quantum Encryption for One-on-One Chats](https://thehackernews.com/2026/12/whatsapp-begins-rolling-out-hybrid-post.html)

- Source: The Hacker News | Published: 2026-12-23T08:21:46.000Z | Severity: Monitor | Anchor: [#reporting-c64642f5acc6](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-c64642f5acc6) | Categories: Cryptography
- Summary: WhatsApp has begun rolling out hybrid post-quantum protection for the end-to-end encryption of one-on-one chats on mobile and the web, parent company Meta said on Monday. The upgrade pairs the existing encryption with newer methods designed to withstand future quantum computers. The risk it addresses is that chats recorded today could be decrypted years from now. Those chats are encrypted…
- Earlier related coverage (30d): [WhatsApp Rolls Out On-Device Scam Detection With End-to-End Encryption Preserved](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-63908ac8f9c0) (15d earlier, 2026-12-08, related: WhatsApp); [WhatsApp to Force iPhone Users to Update iOS as Website-Based Malware Attacks Spread](https://sentrydigest.ricomanifesto.com/archive/2026-12-01/#reporting-c703e7c4e607) (22d earlier, 2026-12-01, related: WhatsApp); [India Orders WhatsApp, Telegram, and Signal to Bind Accounts to SIMs From January 2027](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-7adcdbc751aa) (9d earlier, 2026-12-14, related: WhatsApp)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 27. [Hackers Behind Ivanti Breach Signed In to Microsoft Tenants Using App Secrets They Created](https://thehackernews.com/2026/12/hackers-behind-ivanti-breach-signed-in.html)

- Source: The Hacker News | Published: 2026-12-23T08:06:55.000Z | Severity: Critical | Anchor: [#reporting-6ecc14606646](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-6ecc14606646) | Categories: Cloud, Data Breach, Identity
- Summary: Attackers who gained access to customers' Microsoft environments using credentials stolen from Ivanti's cloud service desk created their own secrets for other applications there and signed in with them, Microsoft said. That means replacing the stolen credentials alone can leave the attackers a way back in. The company matched key IDs recorded in later successful sign-ins to client secrets that…
- Earlier related coverage (30d): [Ivanti ITSM Breach: Storm-3429 Hits Microsoft 365 Tenants](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-604c22e2cbe7) (1d earlier, 2026-12-22, related: Ivanti); [Microsoft Links Ivanti Credential Abuse to Suspected AI-Assisted Storm-3429 Campaign](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-03e08597eded) (1d earlier, 2026-12-22, related: Ivanti); [Ivanti Takes Cloud ITSM Offline After Attackers Use Stolen Credentials to Access Microsoft 365](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-7bc89b367315) (2d earlier, 2026-12-22, related: Ivanti)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 28. [Storm-3429 uses AOFs and targets Ivanti integration credentials for Microsoft Graph reconnaissance and mailbox access](https://www.microsoft.com/en-us/security/blog/2026/12/22/storm-3429-aofs-targets-ivanti-integration-credentials-microsoft-graph-reconnaissance-mailbox-access/)

- Source: Microsoft Security | Published: 2026-12-23T03:35:12.000Z | Severity: Elevated | Anchor: [#reporting-929ffc98f1f0](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-929ffc98f1f0) | Categories: Identity
- Summary: Storm-3429 used valid Ivanti-linked app secrets to sign in to Microsoft Entra tenants and search mailboxes. Learn how to investigate, contain, and recover. The post Storm-3429 uses AOFs and targets Ivanti integration credentials for Microsoft Graph reconnaissance and mailbox access appeared first on Microsoft Security Blog.
- Earlier related coverage (30d): [Microsoft Links Ivanti Credential Abuse to Suspected AI-Assisted Storm-3429 Campaign](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-03e08597eded) (1d earlier, 2026-12-22, related: Entra, Ivanti, Storm-3429); [Ivanti ITSM Breach: Storm-3429 Hits Microsoft 365 Tenants](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-604c22e2cbe7) (1d earlier, 2026-12-22, related: Ivanti, Storm-3429); [Ivanti Takes Cloud ITSM Offline After Attackers Use Stolen Credentials to Access Microsoft 365](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-7bc89b367315) (2d earlier, 2026-12-22, related: Ivanti)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 29. [Defending against a critical JSON.parse vulnerability in Node.js](https://www.microsoft.com/en-us/security/blog/2026/12/22/defending-against-critical-json-parse-vulnerability-node-js/)

- Source: Microsoft Security | Published: 2026-12-23T02:43:08.000Z | Severity: Elevated | Anchor: [#reporting-91b1498e9375](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-91b1498e9375) | Categories: Vulnerability | CVEs: CVE-2026-143945
- Summary: CVE-2026-143945 lets unauthenticated attackers crash Node.js apps and, under specific conditions, run code. Learn how to find, patch, and protect affected apps. The post Defending against a critical JSON.parse vulnerability in Node.js appeared first on Microsoft Security Blog.
- Earlier related coverage (30d): [CVE-2026-143945: Node.js 26 JSON.parse() Flaw Can Lead to RCE](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-d752d78b4b13) (5d earlier, 2026-12-18, same CVE: CVE-2026-143945); [Critical Node.js 26 JSON.parse Flaw Could Allow Unauthenticated Remote Code Execution](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-af1fcb95c075) (6d earlier, 2026-12-17, related: JSON.parse, Node.js)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 30. [ISC Stormcast For Wednesday, December 23rd, 2026 https://isc.sans.edu/podcastdetail/10230, (Wed, Dec 23rd)](https://isc.sans.edu/diary/rss/33652)

- Source: SANS Internet Storm Center | Published: 2026-12-23T02:00:02.000Z | Severity: Monitor | Anchor: [#reporting-8e485a1889e4](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-8e485a1889e4)
- Summary: (c) SANS Internet Storm Center. https://isc.sans.edu Creative Commons Attribution-Noncommercial 3.0 United States License.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 31. [A Valid Signature in the Wrong Zone: DNSSEC Insights From ACM CCS 2026, DNS-OARC 47 and IETF 127](https://unit42.paloaltonetworks.com/dnssec-insights-acm-ccs-2026/)

- Source: Unit 42 | Published: 2026-12-22T23:00:48.000Z | Severity: Monitor | Anchor: [#reporting-a4f27b69839e](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-a4f27b69839e)
- Summary: Analyzing DNSSEC RFCs together reveals hidden cache flaws that let attackers forge validated DNS answers, prompting fixes across major resolvers. The post A Valid Signature in the Wrong Zone: DNSSEC Insights From ACM CCS 2026, DNS-OARC 47 and IETF 127 appeared first on Unit 42.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 32. [Insurance giant Sompo warns of breach exposing 27.6 million records](https://www.bleepingcomputer.com/news/security/insurance-giant-sompo-warns-of-breach-exposing-276-million-records/)

- Source: Bleeping Computer | Published: 2026-12-22T22:32:06.000Z | Severity: Critical | Anchor: [#reporting-f3449fcf073e](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-f3449fcf073e) | Categories: Data Breach
- Summary: Sompo Japan Insurance said a cybersecurity incident disclosed earlier this month may have exposed up to 27.57 million customer data records…
- Earlier related coverage (30d): [Insurance giant MetLife discloses breach of groups benefits portals](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-2b42c6c24332) (6d earlier, 2026-12-16, related: Insurance)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 33. [Alleged ShinyHunters Members, BreachForums Founders Indicted](https://www.darkreading.com/cyberattacks-data-breaches/alleged-shinyhunters-hackers-breachforums-founders-indicted)

- Source: Dark Reading | Published: 2026-12-22T22:27:55.000Z | Severity: Critical | Anchor: [#reporting-a9e7537bd023](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-a9e7537bd023) | Categories: Ransomware
- Summary: Two French nationals will face trial for allegedly playing key roles in ShinyHunters' extortion schemes and running the BreachForums cybercrime marketplace.
- Earlier related coverage (30d): [Alleged ShinyHunters Members Indicted as Murder-for-Hire Details Emerge](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-b5adacb2321c) (1d earlier, 2026-12-22, related: ShinyHunters); [ShinyHunters claims to return after FBI arrests, uses old PGP keys as proof](https://sentrydigest.ricomanifesto.com/archive/2026-11-24/#reporting-9078000bd51b) (28d earlier, 2026-11-24, related: ShinyHunters); [ShinyHunters Suspect Accused of Plotting to Kill Former Google Researcher and Ex-Group Member](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-337447373090) (1d earlier, 2026-12-22, related: ShinyHunters)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 34. [Critical Mirth Connect vulnerability exploited](https://fieldeffect.com/blog/critical-mirth-connect-vulnerability-exploited)

- Source: Field Effect | Published: 2026-12-22T22:11:01.000Z | Severity: Critical | Anchor: [#reporting-e1c6a0a38ef9](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-e1c6a0a38ef9) | Categories: Exploitation, Identity, Vulnerability | CVEs: CVE-2026-128050
- Summary: At a glance: On December 22, 2026, reported exploitation of CVE-2026-128050, a critical vulnerability affecting Mirth Connect, BridgeLink, and Open Integration Engine. The first observed exploitation occurred less than 13 hours after public disclosure. Threat actors are exploiting default administrator credentials to execute commands on vulnerable healthcare integration servers. Observed activity includes system reconnaissance, credential discovery, and attempted connections to cryptocurrency mining infrastructure. Mirth Connect versions earlier than 4.7.0, BridgeLink versions earlier than 26.3.1, and Open Integration Engine versions 4.6.0 and earlier are affected. Exploitation depends on unchanged default credentials and network access to the management interface.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 35. [Identity Security 2027: Four Predictions and Recommendations](https://www.darkreading.com/identity-access-management-security/identity-security-2027-four-predictions-and-recommendations)

- Source: Dark Reading | Published: 2026-12-22T21:30:16.000Z | Severity: Elevated | Anchor: [#reporting-674cefa5fe43](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-674cefa5fe43) | Categories: AI Security, Identity
- Summary: Agentic AI adoption, IGA mid-market expansion, SOC-identity team collaboration, and identity platform consolidation - my identity security predictions for the New Year.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 36. [Hackers breach Microsoft Cloud Partner environments at Dicker Data](https://www.bleepingcomputer.com/news/security/hackers-breach-microsoft-cloud-partner-environments-at-dicker-data/)

- Source: Bleeping Computer | Published: 2026-12-22T21:25:12.000Z | Severity: Critical | Anchor: [#reporting-f3f81b378d71](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-f3f81b378d71) | Categories: Cloud, Data Breach
- Summary: Dicker Data, one of the largest technology distributors in Australia, confirmed that hackers breached its Microsoft Cloud Solution Provider (CSP) management environments and accessed several tenancies…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 37. [Introducing Autonomous WAF: The attack is in the pattern](https://blog.cloudflare.com/autonomous-waf/)

- Source: Cloudflare Security | Published: 2026-12-22T20:50:57.000Z | Severity: Monitor | Anchor: [#reporting-e12c09c1f45a](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-e12c09c1f45a) | Categories: AI Security
- Summary: AI agents probe applications with requests that look harmless one at a time. Autonomous WAF watches how a zone's traffic behaves over minutes, spots attack campaigns and anomalies, and recommends a rule to stop them. It’s available in closed beta and will be an optional feature of Cloudflare WAF.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 38. [Zero-Click RCE Chain Opens Devices to Takeover via Google Messages](https://www.darkreading.com/mobile-security/zero-click-rce-chain-devices-takeover-google-messages)

- Source: Dark Reading | Published: 2026-12-22T19:22:06.000Z | Severity: Elevated | Anchor: [#reporting-320c4a6b64f2](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-320c4a6b64f2) | Categories: Vulnerability
- Summary: A researcher chained a path traversal flaw with a number of issues in Google Messages to achieve remote code execution without any user interaction.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 39. [How we got Gemini back to the frontier](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-post-training-qa-melvin-johnson/)

- Source: Google Safety & Security | Published: 2026-12-22T19:20:00.000Z | Severity: Monitor | Anchor: [#reporting-3dfee51dbd73](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-3dfee51dbd73)
- Summary: Melvin Johnson shares how his team rebuilt Gemini post-training, builds safe agents, and tests daily with 100,000 Google engineers.
- Earlier related coverage (30d): [Attackers Run Malicious Code in Gemini CLI and Other Builds via Unmerged Pull Requests](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-bf4cbc5b8cc4) (1d earlier, 2026-12-21, related: Gemini); [Collaborating with Google DeepMind on Gemini Titanium, a frontier cybersecurity model](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-06e7a94b1632) (6d earlier, 2026-12-16, related: Gemini); [FTC seeks $1 billion Google settlement over children’s Gemini privacy](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-fa2520f70da1) (5d earlier, 2026-12-17, related: Gemini)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 40. [German police investigate teen behind AI-built Prime Market drug platform](https://www.bleepingcomputer.com/news/legal/german-police-investigate-teen-behind-ai-built-prime-market-drug-platform/)

- Source: Bleeping Computer | Published: 2026-12-22T18:50:58.000Z | Severity: Monitor | Anchor: [#reporting-93602a7abf7a](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-93602a7abf7a) | Categories: AI Security
- Summary: German authorities have identified a teenager suspected of operating the Prime Market darkweb platform for selling drugs that was developed using AI agents…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 41. [Hacker Breaches W3C via Critical HTML Validator Flaw, Steals Account Password Hashes](https://thehackernews.com/2026/12/hacker-breaches-w3c-via-critical-html.html)

- Source: The Hacker News | Published: 2026-12-22T17:42:41.000Z | Severity: Elevated | Anchor: [#reporting-103d800d193f](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-103d800d193f) | Categories: Identity, Vulnerability
- Summary: The World Wide Web Consortium (W3C), the web standards organization, has reset every account password after an attacker broke into its network through its public HTML validator and copied its store of hashed account passwords, the organization said yesterday. The attacker got in late last week and moved through internal systems for 32 hours before being cut off. The attacker also read or…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 42. [New Demon Cookies Phishing Kit Enables Microsoft 365 Account Takeover Despite MFA](https://thehackernews.com/2026/12/new-demon-cookies-phishing-kit-enables.html)

- Source: The Hacker News | Published: 2026-12-22T17:31:20.000Z | Severity: Elevated | Anchor: [#reporting-4ec7d1bac5d1](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-4ec7d1bac5d1) | Categories: Identity
- Summary: Cybersecurity researchers have disclosed details of a previously unreported adversary-in-the-middle (AitM) phishing kit called Demon Cookies that's used to steal access to Microsoft 365 accounts even with multi-factor authentication (MFA) enabled. The discovery, reported by ZeroBEC, comes after it identified a phishing campaign on December 11, 2026, disguised as an Adobe Sign request lure…
- Earlier related coverage (30d): [Hostile Harbor Phishing Kit: Scripted Account Takeover | Huntress](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-e5dc5938f3f6) (8d earlier, 2026-12-14, related: AitM, MFA); [How Hackers Exploit MFA: Webinar Reveals Lessons From 6,000 Real-World Attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-03/#reporting-3f77abe57151) (19d earlier, 2026-12-03, related: MFA); [Microsoft rolls out Entra ID MFA checks to block automated fraud](https://sentrydigest.ricomanifesto.com/archive/2026-12-01/#reporting-7e47f8e33ee4) (21d earlier, 2026-12-01, related: MFA)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 43. [CVE-2026-113805, CVE-2026-113806, CVE-2026-113807: Cloud Inventory / ScanWorkX / Multiple CVEs](https://www.rapid7.com/blog/post/ve-cve-2026-113805-cve-2026-113806-cve-2026-113807-cloud-inventory-scanworkx)

- Source: Rapid7 | Published: 2026-12-22T17:17:56.000Z | Severity: Elevated | Anchor: [#reporting-e075e7e39ca8](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-e075e7e39ca8) | Categories: Cloud, Malware, Vulnerability | CVEs: CVE-2026-113805, CVE-2026-113806, CVE-2026-113807
- Summary: Overview While performing continuous red-teaming exercises through Vector Command, Rapid7 Intelligence discovered three vulnerabilities in the ScanWorkX software: an unauthenticated deserialization leading to RCE, an unauthenticated arbitrary file write, and an unauthenticated directory read. Product description ScanWorkX is a barcode-driven warehouse solution to help facilitate production picking operations. Impact The main deserialization vulnerability allows for an unauthenticated attacker to submit a crafted packet to the ScanWorkX service running on port 20001 to trigger code execution in the context of the service account running the ScanWorkX service on the host. Additionally, the file write vulnerability allows an unauthenticated attacker to write any arbitrary file type to the server. The directory read also allows unauthenticated attackers to list directory contents on the server. Credit This vulnerability was discovered by Jared Carpenter, Security Consultant at Rapid7, and is being disclosed in accordance with Rapid7's vulnerability disclosure policy. Technical analysis CVE-2026-113805: Deserialization via ‘GetLabelArchive’ function leading to potential RCE Root cause: The handler deserializes attacker-controlled bytes with BinaryFormatter, an inherently unsafe serializer, with no type restriction and no authentication. The dispatcher routes to it by element name alone, so the sink is pre-authentication. Relevant decompiled code A crafted XML document structure can be submitted to the ScanWorkX service running on port 20001. A user can include a serialized payload in the XML document’s body targeting the label archive loading functionality. The submitted XML document containing the serialized payload flows through three functions across two assemblies: the network dispatcher in Listener.dll, and the archive loader plus its deserialization helper in AXInterface.dll. Each is shown separately below. 1. Listener.dll - NetworkListener.Listener.GetLabelArchive(XmlDocument) private XmlDocument GetLabelArchive(XmlDocument requestDoc) { XmlElement xmlElement = requestDoc.GetElementsByTagName("LabelArchive")[0] as XmlElement; // [1] SerializeLabelData serializeLabelData = LabelArchive.Load(xmlElement.InnerText); // [2] return requestDoc; } At [1], the handler pulls the attacker-supplied inner text of the element straight out of the request. At [2], it passes that text into LabelArchive.Load. 2. AXInterface.dll - AXInterface.LabelArchive.Load(string) public static SerializeLabelData Load(string serializedData) // [3] { return (SerializeLabelData)StringToObject(serializedData); } At [3], Load is a thin pass-through. It forwards the attacker string directly to StringToObject and casts the result, adding no validation of its own. 3. AXInterface.dll - AXInterface.LabelArchive.StringToObject(string) public static object StringToObject(string base64EncodedValue) { byte[] array = Convert.FromBase64String(base64EncodedValue); // [4] using MemoryStream memoryStream = new MemoryStream(array, 0, array.Length); memoryStream.Write(array, 0, array.Length); memoryStream.Position = 0L; return new BinaryFormatter().Deserialize(memoryStream); // [5] <-- SINK } At [4], StringToObject base64-decodes the attacker string into a byte array and wraps it in a MemoryStream. At [5], those attacker-controlled bytes are handed to BinaryFormatter().Deserialize with no SerializationBinder or type restriction. The object graph is instantiated from attacker data, triggering a gadget chain and remote code execution as the service account. Vulnerability flow below: CVE-2026-113806: Arbitrary file write via ‘DropLabelFile’ function Root cause: The handler writes a file to a fully attacker-controlled path with fully attacker-controlled contents, with no authentication and no validation or canonicalization of the destination path (no base-directory restriction, no traversal check, no extension enforcement). Relevant decompiled code // NetworkListener.Listener.DropLabelFile(XmlDocument) string innerText = (requestDoc.GetElementsByTagName("DropLabel")[0] as…
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-113805)](https://sentryinsight.ricomanifesto.com/reports/2026-12-23T152652Z.html#cve-2026-113805), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 44. [Lessons from the front lines: Defending against AI-powered cyber attacks](https://blog.cloudflare.com/defending-against-ai-powered-cyber-attacks/)

- Source: Cloudflare Security | Published: 2026-12-22T17:10:18.000Z | Severity: Elevated | Anchor: [#reporting-4d01301b1d80](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-4d01301b1d80) | Categories: AI Security
- Summary: Incident response calls have jumped 3,000% since December 1 as attackers deploy agentic frameworks against non-production sites, APIs, and stolen tokens. Here is how those attacks unfold and how to block them.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 45. [Vercel removes 9,100 malicious AI skills stealing Windows credentials](https://www.bleepingcomputer.com/news/security/vercel-removes-9-100-malicious-ai-skills-stealing-windows-credentials/)

- Source: Bleeping Computer | Published: 2026-12-22T16:32:08.000Z | Severity: Elevated | Anchor: [#reporting-bf5cae539fd5](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-bf5cae539fd5) | Categories: AI Security, Identity, Malware
- Summary: Threat actors flooded the top of Vercel's skills.sh rankings with thousands of malicious AI agent skills designed to deliver Windows malware that steals browser data, cryptocurrency wallets, and Steam and Roblox sessions…
- Earlier related coverage (30d): [Nearly 5,000 Fake AI Agent Skills Flood skills.sh Rankings to Spread a Windows Infostealer](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-2d8286c6ac5c) (1d earlier, 2026-12-21, related: Vercel, skills.sh)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)
