# SentryDigest

Clean Markdown twin of the current SentryDigest cybersecurity briefing.

- Canonical URL: https://sentrydigest.ricomanifesto.com/
- Issue Date: 2026-12-25
- Issue URL: https://sentrydigest.ricomanifesto.com/archive/2026-12-25/
- Last Updated: 2026-12-25T15:07:47.480Z
- Items: 45
- Machine Snapshot: https://sentrydigest.ricomanifesto.com/digest-bundle.json
- Prior Coverage (30d): https://sentrydigest.ricomanifesto.com/connections-30d.json
- Exploitation Signals (14d): https://sentrydigest.ricomanifesto.com/cve-signals.json
- CVE Discovery Leads: https://sentrydigest.ricomanifesto.com/cve-discovery-leads.json
- RSS Feed: https://sentrydigest.ricomanifesto.com/feed.xml
- LLM Context Index: https://sentrydigest.ricomanifesto.com/llms.txt

## Situation & Signal Velocity

- Exploitation signal tiers (14d): going_wild: 0; confirmed_exploited: 3 (CVE-2026-156441, CVE-2026-145459, CVE-2026-107101); weaponization_watch: 1 (CVE-2026-155101)
- Developing threads (30d): 15 items linked across 26 prior-coverage connections
- Stale feeds (>=30d quiet): 3 (Embrace The Red: quiet for 72d; Google Security Blog: quiet for 245d; watchTowr Labs: quiet for 49d) | Quiet feeds (<30d): 14 | Unobserved feeds: 1 (OpenAI News)

## Active Exploitation Signals

Signals fuse deterministic public catalogs (CISA KEV, ENISA EUVD, FIRST EPSS) with multi-source reporting velocity across the 14-day digest window. Tiers prioritize defender review and do not assert unverified compromise.

- **CVE-2026-156441** (Confirmed Active Exploitation): 2 publishers (7d) | 2 in 24h | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 77.6% | CVSS 9.1 Pre-Auth | Active exploitation reported | Supporting items: [The Hacker News: Hackers Exploit Two Quantum CatDV Zero-Days to Create Admin Accounts and Write Files](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-345cdcb168dd); [CISA Cybersecurity Advisories: CISA Adds Four Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-c231f62fa340)
- **CVE-2026-145459** (Confirmed Active Exploitation): 3 publishers (7d) | MDR: CISA Cybersecurity Advisories, SOCRadar | CISA KEV | ENISA EUVD Exploited | EPSS 80.2% | CVSS 7.0 | Active exploitation reported | Supporting items: [SOCRadar: CVE-2026-145459: Apple MobileBackup Zero-Day Exploited](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-416e796516aa); [CISA Cybersecurity Advisories: CISA Adds Two Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-a05aa314a345); [The Hacker News: Apple Patches iPhone Zero-Day Vulnerability Suspected of Exploitation in Targeted Attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-1275d9a358d9)
  - Discovery leads (unverified): [9to5mac.com: reporting](https://9to5mac.com/2026/12/15/icloud-private-relay-privacy-failure-is-back-in-ios-27-3/) (primary_research_lead); [cyberscoop.com: reporting](https://cyberscoop.com/apple-patches-ios-27-3-1-zero-day-cve-2026-145459-mobilebackup/) (primary_research_lead); [support.apple.com: security notes](https://support.apple.com/en-us/150281) (primary_research_lead)
- **CVE-2026-107101** (Confirmed Active Exploitation): 1 publisher (7d) | ENISA EUVD Exploited | EPSS 58.8% | CVSS 9.2 Pre-Auth | Active exploitation reported | Supporting items: [The Hacker News: Attackers Exploit 3 Critical Trellix HX Flaws, Including a CVSS 10.0 Command Execution Flaw](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-ce0a01345b9e)

## Source Health Summary

- Configured sources: 26
- Enabled sources: 26
- Contributing sources: 8

- Krebs on Security: quiet (quiet for 3d, last contributed 2026-12-21T23:05:56.000Z)
- The Hacker News: active (18 items)
- Bleeping Computer: active (11 items)
- Dark Reading: active (6 items)
- CISA Cybersecurity Advisories: quiet (quiet for 2d, last contributed 2026-12-23T12:00:00.000Z)
- Google Project Zero: quiet (quiet for 7d, last contributed 2026-12-18T08:00:00.000Z)
- Microsoft Security: active (1 items)
- Cloudflare Security: quiet (quiet for 2d, last contributed 2026-12-22T20:50:57.000Z)
- Trail of Bits: quiet (quiet for 2d, last contributed 2026-12-23T12:00:00.000Z)
- SANS Internet Storm Center: active (1 items)
- SentinelOne Labs: quiet (quiet for 9d, last contributed 2026-12-16T14:00:00.000Z)
- Huntress: quiet (quiet for 3d, last contributed 2026-12-22T08:00:00.000Z)
- watchTowr Labs: stale (quiet for 49d, last contributed 2026-11-05T21:19:58.000Z)
- VulnCheck: quiet (quiet for 3d, last contributed 2026-12-22T00:00:00.000Z)
- SOCRadar: active (5 items)
- Rapid7: quiet (quiet for 2d, last contributed 2026-12-22T17:17:56.000Z)
- GreyNoise: quiet (quiet for 4d, last contributed 2026-12-21T00:00:00.000Z)
- Unit 42: active (1 items)
- Wiz Research: quiet (quiet for 7d, last contributed 2026-12-17T18:31:22.000Z)
- Field Effect: active (2 items)
- Google Security Blog: stale (quiet for 245d, last contributed 2026-04-23T21:38:00.001Z)
- Google Safety & Security: quiet (quiet for 2d, last contributed 2026-12-22T19:20:00.000Z)
- Google DeepMind: quiet (quiet for 3d, last contributed 2026-12-22T14:02:46.000Z)
- Embrace The Red: stale (quiet for 72d, last contributed 2026-10-13T22:00:40.000Z)
- OpenAI News: unobserved (no contribution recorded)
- Railway Blog: quiet (quiet for 7d, last contributed 2026-12-17T20:29:00.000Z)

## Cross-Report Context

- SentryInsight: mode `current`, report date `2026-12-24`, generated `2026-12-24T18:29:00Z`, checked `2026-12-25T15:07:36.044Z` ([https://sentryinsight.ricomanifesto.com/](https://sentryinsight.ricomanifesto.com/))
- GRCInsight: mode `current`, report date `2026-12-25`, generated `2026-12-25T12:23:14.098893Z`, checked `2026-12-25T15:07:36.571Z` ([https://grcinsight.ricomanifesto.com/](https://grcinsight.ricomanifesto.com/))
- SentrySearch: search and verification workspace ([https://sentrysearch.ricomanifesto.com/](https://sentrysearch.ricomanifesto.com/))
- Security & GRC Notes: email briefings combining active exploitation, governance shifts, and security radar ([https://newsletter.ricomanifesto.com/](https://newsletter.ricomanifesto.com/))

## Briefing Items

### 1. [PaperCut NG/MF Zero-Days Hit by AI-Generated Attacks](https://socradar.io/blog/papercut-ng-mf-ai-generated-attacks-zero-day/)

- Source: SOCRadar | Published: 2026-12-25T11:41:35.000Z | Severity: Elevated | Anchor: [#reporting-197b9bbae26d](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-197b9bbae26d) | Categories: AI Security, Exploitation
- Summary: PaperCut is warning that attackers are exploiting internet-facing PaperCut NG/MF print management servers in targeted attacks, and the fix is still days away. In an advance notice published on December 24, 2026, the company said it had received confidential briefings that “complex AI generated multi-step attacks” are being developed and used against NG/MF. The fixed…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 2. [Wireshark's Distribution Feature, (Fri, Dec 25th)](https://isc.sans.edu/diary/rss/33654)

- Source: SANS Internet Storm Center | Published: 2026-12-25T10:15:10.000Z | Severity: Monitor | Anchor: [#reporting-4405d05f7496](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-4405d05f7496)
- Summary: Wireshark has a new, nifty feature: distribution statistics.
- Earlier related coverage (30d): [Wireshark's Process Metadata Capture, (Wed, Dec 23rd)](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-cdfe5234e680) (2d earlier, 2026-12-23, related: Wireshark)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 3. [Lazarus Deploys Rewritten BLINDINGCAN With Tools to Decrypt Chrome and Edge Passwords](https://thehackernews.com/2026/12/lazarus-deploys-rewritten-blindingcan.html)

- Source: The Hacker News | Published: 2026-12-25T10:01:01.000Z | Severity: Elevated | Anchor: [#reporting-1a034c3c76a4](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-1a034c3c76a4) | Categories: Identity, Malware
- Summary: Cybersecurity researchers have identified a new generation of a backdoor called BLINDINGCAN that has been put to use by the North Korea-linked Lazarus Group (aka Hidden Cobra), targeting a machine in Japan in November 2026. "It keeps the command set and response formats of earlier builds, but its code is rewritten from scratch and now uses X25519 key agreement, ChaCha20 encryption, LZMA…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 4. [Top 10 AI Agents for Cybersecurity Operations](https://socradar.io/blog/top-ai-agents-cybersecurity-operations/)

- Source: SOCRadar | Published: 2026-12-25T09:41:42.000Z | Severity: Monitor | Anchor: [#reporting-002d0363d548](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-002d0363d548) | Categories: AI Security
- Summary: Security teams have no shortage of tools that create alerts. AI agents are built to work through them. They read an alert, decide what to check next, query the right systems, and return a verdict with evidence, while analysts keep control of the actions that matter most. This guide covers ten AI agents that take…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 5. [Researcher Finds 3 wolfSSL Client Certificate Bypasses, All Patched With No CVEs to Track](https://thehackernews.com/2026/12/researcher-finds-3-wolfssl-client.html)

- Source: The Hacker News | Published: 2026-12-25T09:15:38.000Z | Severity: Elevated | Anchor: [#reporting-b53c2986a4bf](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-b53c2986a4bf) | Categories: Cryptography, Vulnerability
- Summary: An nginx server that rejected a client's certificate accepted the same client's next request, because the failed first attempt had changed which certificate authorities the server trusted. The result, disclosed this week by security researcher Abhinav Agarwal, is one of three ways he found to get past client certificate authentication in wolfSSL, a TLS library that servers and embedded devices…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 6. [iOS Certificate Flaw Could Let Nearby Attackers Force iPhones to Open AirDrop PDFs Without a Tap](https://thehackernews.com/2026/12/researchers-exploit-ios-certificate.html)

- Source: The Hacker News | Published: 2026-12-25T06:53:34.000Z | Severity: Elevated | Anchor: [#reporting-959925edd58a](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-959925edd58a) | Categories: Vulnerability | CVEs: CVE-2026-114015
- Summary: A certificate flaw in iOS let a nearby attacker pose as an iPhone's owner via AirDrop and push a file that opened without a tap, even on phones set to receive only from contacts, security firm Calif reported yesterday. Apple fixed the flaw, tracked as CVE-2026-114015, on Monday in iOS 27.3.1. The advisory that accompanied the fix described only a risk of traffic interception. Research by the…
- Earlier related coverage (30d): [WhatsApp blocks logins on iPhones running older iOS versions](https://sentrydigest.ricomanifesto.com/archive/2026-12-02/#reporting-7818bac7e14a) (23d earlier, 2026-12-02, related: iPhones)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 7. [Leaked Adoptium Key Used to Sign Temurin 17 Marketplace Listing with Altered Download URL](https://thehackernews.com/2026/12/leaked-adoptium-key-used-to-sign.html)

- Source: The Hacker News | Published: 2026-12-25T06:09:38.000Z | Severity: Monitor | Anchor: [#reporting-7817774d5d0a](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-7817774d5d0a)
- Summary: A bot account belonging to Eclipse Adoptium pointed the marketplace download link for a Linux build of Eclipse Temurin 17, the project's widely used free Java development kit, at an outside web host for just over four minutes yesterday.The altered listing carried fresh signatures that verify against the project's marketplace signing key, researchers found, hours after that key and other CI…
- Handoffs: [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 8. [Google Uncovers Linux Backdoor Hidden in Anacron Package Shipped with Ubuntu and Debian](https://thehackernews.com/2026/12/google-uncovers-linux-backdoor-hidden.html)

- Source: The Hacker News | Published: 2026-12-25T05:46:28.000Z | Severity: Elevated | Anchor: [#reporting-b9ca2ca4fb5a](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-b9ca2ca4fb5a) | Categories: Malware
- Summary: Cybersecurity researchers have disclosed details of a backdoor inserted into Debian's anacron that's capable of running a small, preselected payload with root privileges. The modification, which originally occurred in December 2025, affects versions 2.3-46 through 2.3-53, Google security researcher Charlie Schaezlein reported on the oss-security mailing list. Anacron is a Linux time-based job…
- Earlier related coverage (30d): [26-Year-Old glibc Flaw Could Let Local Attackers Escalate Privileges on Ubuntu and Debian](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-180c455b0154) (16d earlier, 2026-12-09, related: Debian)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 9. [Singapore healthcare data breach impacts 1.1 million people](https://www.bleepingcomputer.com/news/security/singapore-healthcare-data-breach-impacts-11-million-people/)

- Source: Bleeping Computer | Published: 2026-12-24T20:35:45.000Z | Severity: Critical | Anchor: [#reporting-58f4d3493225](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-58f4d3493225) | Categories: AI Security, Data Breach
- Summary: Singapore's NHG Health has disclosed a data breach affecting approximately 1.1 million people, with the country's health minister indicating that threat actors may have used AI tools in the attack…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 10. [Active exploitation of zero-day vulnerabilities in NG/MF servers](https://fieldeffect.com/blog/active-exploitation-of-zero-day-vulnerabilities-in-ngmf-servers)

- Source: Field Effect | Published: 2026-12-24T16:38:42.000Z | Severity: Critical | Anchor: [#reporting-f1e82fac8663](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-f1e82fac8663) | Categories: AI Security, Exploitation, Vulnerability
- Summary: At a glance: On December 24, 2026, PaperCut warned of active exploitation of vulnerabilities in internet-facing PaperCut NG and MF servers through artificial intelligence (AI)-assisted, multi-stage attacks. Threat actors are exploiting chains of vulnerabilities identified by external security researchers. Even the recently updated versions 26.0.7 and 25.0.14 remain vulnerable. PaperCut plans to release security updates 26.0.8 and 25.0.15 on December 28, 2026, at 23:00 Coordinated Universal Time (UTC). Until then, the vendor recommends blocking internet access to affected servers and checking for signs of compromise.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 11. [PaperCut Warns of Active Exploitation of Multiple Unpatched Flaws in Internet-Facing NG/MF Servers](https://thehackernews.com/2026/12/papercut-warns-of-ai-generated-attacks.html)

- Source: The Hacker News | Published: 2026-12-24T16:02:30.000Z | Severity: Critical | Anchor: [#reporting-d99f24c7d7d1](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-d99f24c7d7d1) | Categories: AI Security, Exploitation, Vulnerability
- Summary: PaperCut has warned that threat actors are actively exploiting multiple zero-day vulnerabilities in internet-facing instances of its NG/MF print management software through what it describes as artificial intelligence (AI)-generated, multi-step attacks. The software company said it has received confidential briefings from security intelligence groups and Anthropic's security research lab about…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 12. [The Case for Boring Cybersecurity: Why the Basics Still Do the Heavy Lifting](https://www.darkreading.com/cybersecurity-operations/boring-cybersecurity-basics-still-do-heavy-lifting)

- Source: Dark Reading | Published: 2026-12-24T14:30:00.000Z | Severity: Monitor | Anchor: [#reporting-df67dc72eeb4](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-df67dc72eeb4)
- Summary: Security culture works best when the dull, essential routines become the easiest thing for people to do.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 13. [Hackers Plant Card-Skimming Loaders on 300+ Payment Pages, Including Tax and Social Security Portals](https://thehackernews.com/2026/12/hackers-plant-card-skimming-loaders-on.html)

- Source: The Hacker News | Published: 2026-12-24T14:09:37.000Z | Severity: Monitor | Anchor: [#reporting-355e25057fd5](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-355e25057fd5)
- Summary: The card stealer that was discovered last month on dozens of U.S. newspaper checkout pages has been identified as a single deployment that's part of a much broader operation that spans more than 300 payment pages in eight countries. Guardio Labs, which shared its findings with The Hacker News ahead of publication, said the payment pages are associated with portals for parking fines, utility…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 14. [ThreatsDay: Signal Tip Line Hijack, Malicious AI Model Repo, 83-Country Botnet and 17 More Stories](https://thehackernews.com/2026/12/threatsday-signal-tip-line-hijack.html)

- Source: The Hacker News | Published: 2026-12-24T14:06:20.000Z | Severity: Elevated | Anchor: [#reporting-08ed2dd594a4](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-08ed2dd594a4) | Categories: AI Security, Malware
- Summary: A few government websites in Australia are getting Christmas off. Some even have a date and time to be back at work. The people suspected of hijacking a newsroom's confidential tip line seem to have kept regular office hours, too. For several weeks, researchers were able to get a pretty good idea of which time zone they worked in just by keeping track of when they replied. That leaves the…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 15. [KFC Japan warns of data breach affecting up to 17.45 million customers](https://www.bleepingcomputer.com/news/security/kfc-japan-warns-of-data-breach-affecting-up-to-1745-million-customers/)

- Source: Bleeping Computer | Published: 2026-12-24T14:00:43.000Z | Severity: Critical | Anchor: [#reporting-a71864a51890](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-a71864a51890) | Categories: Cloud, Data Breach
- Summary: KFC Japan disclosed that hackers breached a third-party cloud-based data analytics service used by the company, exposing personal information belonging to KFC app users…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 16. [As AI Finds More Flaws, Insurers Debate the Breach Risk](https://www.darkreading.com/cyber-risk/ai-finds-flaws-insurers-debate-breach-risk)

- Source: Dark Reading | Published: 2026-12-24T14:00:33.000Z | Severity: Critical | Anchor: [#reporting-a24d5f3584f0](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-a24d5f3584f0) | Categories: AI Security, Data Breach, Vulnerability
- Summary: The consensus is in: Artificial intelligence has driven up the number of reported vulnerabilities. But whether that will lead to more breaches is up for debate.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 17. [WhatsApp Post-Quantum Encryption Reaches One-to-One Chats](https://socradar.io/blog/whatsapp-post-quantum-encryption-one-to-one-chats/)

- Source: SOCRadar | Published: 2026-12-24T13:27:52.000Z | Severity: Monitor | Anchor: [#reporting-ef4111b3d41e](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-ef4111b3d41e) | Categories: Cryptography
- Summary: WhatsApp has started adding hybrid post-quantum protection to its end-to-end encryption, beginning with one-to-one messages on mobile and web. Meta disclosed the rollout on December 21, 2026, in an engineering update that also speeds up its company-wide post-quantum cryptography (PQC) migration, with planned mitigations due by the end of 2027. The rollout follows weeks of…
- Earlier related coverage (30d): [WhatsApp Begins Rolling Out Hybrid Post-Quantum Encryption for One-on-One Chats](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-c64642f5acc6) (1d earlier, 2026-12-23, related: WhatsApp); [WhatsApp Rolls Out On-Device Scam Detection With End-to-End Encryption Preserved](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-63908ac8f9c0) (16d earlier, 2026-12-08, related: WhatsApp); [WhatsApp to Force iPhone Users to Update iOS as Website-Based Malware Attacks Spread](https://sentrydigest.ricomanifesto.com/archive/2026-12-01/#reporting-c703e7c4e607) (23d earlier, 2026-12-01, related: WhatsApp)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 18. [PaperCut NG, MF servers targeted in AI-assisted zero-day attacks](https://www.bleepingcomputer.com/news/security/papercut-ng-mf-servers-targeted-in-ai-assisted-zero-day-attacks/)

- Source: Bleeping Computer | Published: 2026-12-24T13:02:50.000Z | Severity: Critical | Anchor: [#reporting-af18d1c017e4](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-af18d1c017e4) | Categories: AI Security, Exploitation, Vulnerability
- Summary: Printing software company PaperCut is warning that hackers are using AI tools to exploit complex chains of vulnerabilities in internet-facing NG and MF servers…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 19. [Microsoft shares mitigations for unpatched Windows SMB flaw](https://www.bleepingcomputer.com/news/security/microsoft-shares-mitigations-for-unpatched-windows-smb-flaw/)

- Source: Bleeping Computer | Published: 2026-12-24T10:50:25.000Z | Severity: Elevated | Anchor: [#reporting-149133e2d413](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-149133e2d413) | Categories: Identity, Vulnerability
- Summary: Microsoft warned customers of an unpatched flaw in the Server Message Block (SMB) network file-sharing protocol that can let attackers read, modify, or delete shared files without valid credentials…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 20. [MongoDB warns of critical flaw enabling admin password resets](https://www.bleepingcomputer.com/news/security/critical-mongodb-ops-manager-flaw-lets-hackers-reset-admin-passwords/)

- Source: Bleeping Computer | Published: 2026-12-24T09:49:51.000Z | Severity: Elevated | Anchor: [#reporting-1b7ae7f77963](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-1b7ae7f77963) | Categories: Identity, Vulnerability
- Summary: MongoDB warned of a critical Ops Manager vulnerability that could let attackers reset the Global Owner account password and gain full admin privileges…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 21. [Researchers Uncover 40+ Hugging Face Repositories Used to Test Attacks on AI Infrastructure](https://thehackernews.com/2026/12/researchers-uncover-40-hugging-face.html)

- Source: The Hacker News | Published: 2026-12-24T09:24:19.000Z | Severity: Monitor | Anchor: [#reporting-512773064f91](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-512773064f91) | Categories: AI Security
- Summary: Cybersecurity researchers have disclosed details of a coordinated campaign that's abusing Hugging Face repositories to devise various ways to target artificial intelligence (AI) model infrastructure. According to JFrog, the campaign involves more than 40 systematically named repositories featuring malicious pickle payloads, crafted model files, malformed SafeTensors objects, and probes for…
- Earlier related coverage (30d): [Hackers Flood Hugging Face and GitHub With 5,000+ Fake Game Cheat Malware Lures](https://sentrydigest.ricomanifesto.com/archive/2026-12-01/#reporting-b852217eb127) (23d earlier, 2026-12-01, related: Face, Hugging, JFrog)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 22. [Attackers Exploit 3 Critical Trellix HX Flaws, Including a CVSS 10.0 Command Execution Flaw](https://thehackernews.com/2026/12/attackers-exploit-3-critical-trellix-hx.html)

- Source: The Hacker News | Published: 2026-12-24T09:24:16.000Z | Severity: Critical | Anchor: [#reporting-ce0a01345b9e](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-ce0a01345b9e) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-107101
- Summary: Multiple security vulnerabilities impacting Trellix HX appliances have come under active exploitation, European cybersecurity agencies have warned. The three critical-severity security flaws are listed below - CVE-2026-107101 (CVSS score: 9.2) - An authentication bypass via host header injection vulnerability that could allow an attacker to gain access to protected information.
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-107101)](https://sentryinsight.ricomanifesto.com/reports/2026-12-24T182900Z.html#cve-2026-107101), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 23. [Microsoft Warns of Unpatched SMB Flaw That Defeats Signing in Windows 11 and Windows Server](https://thehackernews.com/2026/12/microsoft-warns-of-unpatched-smb-flaw.html)

- Source: The Hacker News | Published: 2026-12-24T06:32:03.000Z | Severity: Elevated | Anchor: [#reporting-1d81e82624ab](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-1d81e82624ab) | Categories: Vulnerability
- Summary: Windows 11 and Windows Server carry an unpatched flaw in SMB signing, the protection meant to stop file-sharing traffic from being tampered with in transit, Microsoft warned yesterday. An attacker who can intercept a session signed with the AES-GMAC algorithm could forge session traffic and read, change, or delete any files the signed-in user can access, without having an account on the server.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 24. [Hackers Exploit Two Quantum CatDV Zero-Days to Create Admin Accounts and Write Files](https://thehackernews.com/2026/12/hackers-exploit-two-quantum-catdv-zero.html)

- Source: The Hacker News | Published: 2026-12-24T05:48:28.000Z | Severity: Critical | Anchor: [#reporting-345cdcb168dd](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-345cdcb168dd) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-156441
- Summary: The U.S. Cybersecurity and Infrastructure Security Agency (CISA) on Wednesday added four vulnerabilities impacting Six Apart Movable Type and Quantum CatDV Server to its Known Exploited Vulnerabilities (KEV) catalog, citing evidence of active exploitation. The vulnerabilities are listed below - CVE-2026-156441 (CVSS v3 score: 9.1) - A missing authentication for critical function…
- Earlier related coverage (30d): [CISA Adds Four Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-c231f62fa340) (1d earlier, 2026-12-23, same CVE: CVE-2026-156441)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-156441)](https://sentryinsight.ricomanifesto.com/reports/2026-12-24T182900Z.html#cve-2026-156441), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 25. [2026 Wrapped: Unit 42 Insights Edition](https://unit42.paloaltonetworks.com/2026-insights-wrapped/)

- Source: Unit 42 | Published: 2026-12-23T23:00:36.000Z | Severity: Monitor | Anchor: [#reporting-244cc95ac6cd](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-244cc95ac6cd)
- Summary: Unit 42 recaps its five most popular Insights blogs and offers strategies for security teams planning for 2027. The post 2026 Wrapped: Unit 42 Insights Edition appeared first on Unit 42.
- Earlier related coverage (30d): [CyberPower Systems PowerPanel Business Edition (PPBE)](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-f2ea3937199b) (13d earlier, 2026-12-10, related: Edition)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 26. [F5 Bets Agent Intent Will Become a Critical Security Control](https://www.darkreading.com/identity-access-management-security/f5-ai-agent-intent-critical-cybersecurity-control)

- Source: Dark Reading | Published: 2026-12-23T22:51:14.000Z | Severity: Monitor | Anchor: [#reporting-6431b78fbea6](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-6431b78fbea6) | Categories: AI Security
- Summary: While rivals have been acquiring companies with tools that control AI agent permissions, F5 is paying a steep premium for startup Zenity to govern AI agent intent.
- Earlier related coverage (30d): [F5 Confirms Exploitation of BIG-IP APM RCE and AI Guardrails Flaw](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-b8596e950e8e) (13d earlier, 2026-12-10, related: F5); [F5 Warns of Two Actively Exploited Flaws, Including Critical BIG-IP RCE Vulnerability](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-dfc768aefd1c) (13d earlier, 2026-12-10, related: F5)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 27. [Behind the prompts: What agentic attackers’ own conversations reveal](https://www.microsoft.com/en-us/security/blog/2026/12/23/behind-the-prompts-what-agentic-attackers-own-conversations-reveal/)

- Source: Microsoft Security | Published: 2026-12-23T22:22:29.000Z | Severity: Elevated | Anchor: [#reporting-2ad783523726](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-2ad783523726) | Categories: AI Security
- Summary: AI-powered attacks are getting cheaper, but they're not always going according to plan. Recovered conversations between attackers and their AI agents reveal what happens behind the scenes. The post Behind the prompts: What agentic attackers’ own conversations reveal appeared first on Microsoft Security Blog.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 28. [Casio says Yotpo breach exposed 1.35 million customer records](https://www.bleepingcomputer.com/news/security/casio-says-yotpo-breach-exposed-135-million-customer-records/)

- Source: Bleeping Computer | Published: 2026-12-23T20:56:29.000Z | Severity: Critical | Anchor: [#reporting-8d6fb431b677](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-8d6fb431b677) | Categories: Data Breach
- Summary: Casio confirmed that a data breach at its third-party service provider Yotpo exposed information belonging to its customers…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 29. [Australian agencies pause online services over holidays to thwart hackers](https://www.bleepingcomputer.com/news/security/australian-agencies-pause-online-services-over-holidays-to-thwart-hackers/)

- Source: Bleeping Computer | Published: 2026-12-23T20:19:22.000Z | Severity: Monitor | Anchor: [#reporting-fbf40d3e5166](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-fbf40d3e5166)
- Summary: Several Australian federal agencies are taking some online services offline over the Christmas and New Year holidays as a cybersecurity precaution…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 30. [Carnegie Mellon, Duke Face AI-Assisted Cyberattacks](https://www.darkreading.com/cyberattacks-data-breaches/carnegie-mellon-duke-ai-assisted-cyberattacks)

- Source: Dark Reading | Published: 2026-12-23T20:00:16.000Z | Severity: Elevated | Anchor: [#reporting-9fad54396b72](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-9fad54396b72) | Categories: AI Security
- Summary: The campaigns prompted significant cyber defense overhauls for both institutions when it comes to their default security postures, signifying broader higher-ed changes to come.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 31. [Anthropic Says Open-Source Maintainers Patched 21,337 Flaws Found by Its AI Scanner](https://thehackernews.com/2026/12/anthropic-says-open-source-maintainers.html)

- Source: The Hacker News | Published: 2026-12-23T19:36:16.000Z | Severity: Elevated | Anchor: [#reporting-97dd3880847a](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-97dd3880847a) | Categories: AI Security, Vulnerability
- Summary: Anthropic on Tuesday released an updated version of its OSS Scanner tool, stating open-source maintainers fixed 21,337 vulnerabilities reported using the opt-in vulnerability scanner since it was launched in October 2026. In total, OSS Scanner is estimated to have sent 85,077 vulnerability reports as of December 15, 2026. Across all patches, the median time to fix was 6.6 days across all…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 32. [Healthcare Gets New AI-Focused Playbooks](https://www.darkreading.com/cybersecurity-operations/healthcare-new-ai-playbooks)

- Source: Dark Reading | Published: 2026-12-23T18:49:38.000Z | Severity: Monitor | Anchor: [#reporting-b1294d9a6133](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-b1294d9a6133) | Categories: AI Security
- Summary: Two new playbooks from the Coalition for Health AI aim to help healthcare organizations defend against AI attacks and strengthen security operations.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 33. [W3C resets all account passwords after hackers breach its systems](https://www.bleepingcomputer.com/news/security/w3c-resets-all-account-passwords-after-hackers-breach-its-systems/)

- Source: Bleeping Computer | Published: 2026-12-23T18:33:14.000Z | Severity: Critical | Anchor: [#reporting-fd56b5cbea44](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-fd56b5cbea44) | Categories: Data Breach, Identity
- Summary: The World Wide Web Consortium (W3C) disclosed a security breach that exposed account credentials, internal databases, emails, confidential documents, and source code…
- Earlier related coverage (30d): [Hacker Breaches W3C via Critical HTML Validator Flaw, Steals Account Password Hashes](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-103d800d193f) (1d earlier, 2026-12-22, related: Consortium, W3C, Wide)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 34. [DigiCert, Barnes & Noble sites compromised to steal credit cards](https://www.bleepingcomputer.com/news/security/digicert-barnes-and-noble-sites-compromised-to-steal-credit-cards/)

- Source: Bleeping Computer | Published: 2026-12-23T17:40:49.000Z | Severity: Monitor | Anchor: [#reporting-789d5377403f](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-789d5377403f)
- Summary: Hackers compromised third-party scripts used by companies including DigiCert and Barnes & Noble, planting malicious code that stole payment card data from DigiCert's checkout page…
- Earlier related coverage (30d): [Barnes & Noble discloses data breach exposing customer info](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-c21cd2555f32) (8d earlier, 2026-12-15, related: Barnes, Noble)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 35. ['SyncPress' Campaign Kicks Off WordPress Attackapalooza](https://www.darkreading.com/application-security/syncpress-campaign-wordpress-attackapalooza)

- Source: Dark Reading | Published: 2026-12-23T17:05:31.000Z | Severity: Elevated | Anchor: [#reporting-f23dc8a2ef45](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-f23dc8a2ef45) | Categories: Identity, Malware
- Summary: A single campaign combines credential-stealing malware, ClickFix attacks, and payment skimming to profit off compromised WordPress admins, visitors, and shoppers.
- Earlier related coverage (30d): [New Rust-Based SUOMIRAT Backdoor With Worming Capabilities Deployed via ClickFix Attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-0841f86686a7) (5d earlier, 2026-12-18, related: ClickFix, WordPress); [Hackers Poison WordPress Plugin Notification Feeds to Plant Hidden Admin Accounts](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-73e283f9ebc9) (14d earlier, 2026-12-09, related: WordPress); [ExtendThemes supply chain attack creates rogue WordPress admins](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-67eacec2ed8a) (15d earlier, 2026-12-09, related: WordPress)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 36. [New WA Sync Malware Steals WhatsApp Web Sessions, Browser Cookies, and Saved Passwords](https://thehackernews.com/2026/12/new-wa-sync-malware-steals-whatsapp-web.html)

- Source: The Hacker News | Published: 2026-12-23T16:50:51.000Z | Severity: Elevated | Anchor: [#reporting-b3c8df720cee](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-b3c8df720cee) | Categories: Cloud, Identity, Malware
- Summary: Cybersecurity researchers have disclosed details of a large WhatsApp account-theft operation targeting small and medium businesses in the Asia-Pacific region, particularly in Southeast Asia. "Via a single corrupted agent, a single or small group of threat actors are taking over corporate WhatsApp accounts, sending fake invoices to customers and stealing further email, cloud and bank account…
- Earlier related coverage (30d): [India Orders WhatsApp, Telegram, and Signal to Bind Accounts to SIMs From January 2027](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-7adcdbc751aa) (9d earlier, 2026-12-14, related: WhatsApp); [WhatsApp blocks logins on iPhones running older iOS versions](https://sentrydigest.ricomanifesto.com/archive/2026-12-02/#reporting-7818bac7e14a) (21d earlier, 2026-12-02, related: WhatsApp); [WhatsApp to Force iPhone Users to Update iOS as Website-Based Malware Attacks Spread](https://sentrydigest.ricomanifesto.com/archive/2026-12-01/#reporting-c703e7c4e607) (22d earlier, 2026-12-01, related: WhatsApp)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 37. [Critical MongoDB Ops Manager Flaw Lets Unauthenticated Attackers Reset Admin Passwords](https://thehackernews.com/2026/12/critical-mongodb-ops-manager-flaw-lets.html)

- Source: The Hacker News | Published: 2026-12-23T16:09:00.000Z | Severity: Elevated | Anchor: [#reporting-a4d4fba3af4d](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-a4d4fba3af4d) | Categories: Identity, Vulnerability | CVEs: CVE-2026-155101
- Summary: A critical flaw in MongoDB Ops Manager lets an attacker without a login set the password of another local user account, including the Global Owner, the management console's most privileged account. MongoDB disclosed the flaw, tracked as CVE-2026-155101, yesterday and says it affects installations that let new users register themselves, a setting the company calls the default. Ops Manager is…
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-155101)](https://sentryinsight.ricomanifesto.com/reports/2026-12-24T182900Z.html#cve-2026-155101), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 38. [Trellix HX zero-day exploitation](https://fieldeffect.com/blog/trellix-hx-zero-day-exploitation)

- Source: Field Effect | Published: 2026-12-23T16:07:09.000Z | Severity: Critical | Anchor: [#reporting-97e96ab0f76b](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-97e96ab0f76b) | Categories: Exploitation, Vulnerability
- Summary: At a glance: On December 22, 2026, the Canadian Centre for Cyber Security issued an advisory on vulnerabilities in Trellix HX appliances, citing exploitation in the wild. Trellix disclosed the three critical vulnerabilities on December 14, following confirmed zero-day exploitation on December 5. The vulnerabilities allow unauthenticated remote threat actors to execute commands, upload arbitrary files, or access protected information. Internet-facing HX appliances face the greatest exposure. Trellix began releasing patches on December 7 and automated updates on December 12. Organizations using HX Primary and HX-DMZ appliances need to verify patch installation and investigate potential compromise before updates were applied.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 39. [Grafana Patches Critical SQL Expressions Flaw That Could Let Viewers Execute Arbitrary Code](https://thehackernews.com/2026/12/grafana-patches-critical-sql.html)

- Source: The Hacker News | Published: 2026-12-23T15:43:25.000Z | Severity: Critical | Anchor: [#reporting-4664bbacdfcd](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-4664bbacdfcd) | Categories: Vulnerability
- Summary: Grafana Labs has patched a critical vulnerability in Grafana, its monitoring and dashboard software, that could crash a server and "could be used to execute arbitrary code as the Grafana process," the company said in an advisory yesterday. The flaw is reachable by any user with the Viewer role, which lets someone view dashboards but not edit them, and by visitors without accounts on…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 40. [Attacker Uses AI to Hijack Five Gaming and Software Download Sites to Spread Windows Malware](https://thehackernews.com/2026/12/attacker-uses-ai-to-hijack-five-gaming.html)

- Source: The Hacker News | Published: 2026-12-23T15:29:06.000Z | Severity: Elevated | Anchor: [#reporting-793a4f6dfdb4](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-793a4f6dfdb4) | Categories: AI Security, Malware
- Summary: Cybersecurity researchers have disclosed details of a campaign in which a Russian-language operator used an artificial intelligence (AI)-powered penetration testing tool to compromise five gaming and software download websites and replace legitimate downloads with malware that grants the attacker remote access to infected computers. The five affected sites are Vimm's Lair, MyRealGames, Ziperto…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 41. [InfraTrust warns of exploited network device flaws, AI-powered attacks](https://www.bleepingcomputer.com/news/security/infratrust-warns-of-exploited-network-device-flaws-ai-powered-attacks/)

- Source: Bleeping Computer | Published: 2026-12-23T15:00:10.000Z | Severity: Elevated | Anchor: [#reporting-4458228db716](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-4458228db716) | Categories: AI Security, Exploitation, Vulnerability
- Summary: Eclypsium's December InfraTrust report warns of attacks targeting network appliances from Fortinet, F5, Cisco, and Palo Alto Networks, as threat actors increasingly use AI agents to exploit vulnerabilities…
- Earlier related coverage (30d): [Palo Alto Networks warns of Fragnesia flaw exploited in PAN-OS attacks](https://sentrydigest.ricomanifesto.com/archive/2026-11-26/#reporting-85d71203b57c) (28d earlier, 2026-11-26, related: Alto, Palo); [New Palo Alto Networks PAN-OS flaw actively targeted in attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-d9c92f87278d) (13d earlier, 2026-12-11, related: Alto, Palo); [Palo Alto Networks Warns of Exploited PAN-OS SAML Flaw That Can Disrupt Firewalls](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-7439ef6d511e) (13d earlier, 2026-12-10, related: Alto, Palo)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 42. [Game marketplace itch.io discloses data breach affecting early users](https://www.bleepingcomputer.com/news/security/game-marketplace-itchio-discloses-data-breach-affecting-early-users/)

- Source: Bleeping Computer | Published: 2026-12-23T13:54:39.000Z | Severity: Critical | Anchor: [#reporting-a47d002bb0a2](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-a47d002bb0a2) | Categories: Data Breach
- Summary: Indie game marketplace itch.io disclosed a data breach after hackers stole information on accounts registered before April 2015 and website source code from an older server…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 43. [DigiCert Breach: QuickFetch Card Skimmer Found on Shopping Cart via OneLink](https://socradar.io/blog/digicert-breach-quickfetch-card-skimmer/)

- Source: SOCRadar | Published: 2026-12-23T13:10:35.000Z | Severity: Critical | Anchor: [#reporting-4c5b0d61e6a9](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-4c5b0d61e6a9) | Categories: Data Breach
- Summary: [Update] December 24, 2026: DigiCert Says Skimmer Was Limited to Its Shopping Cart On December 22, 2026, security researchers found a card skimmer on the shopping cart of DigiCert, which sells the certificates websites use for secure connections. The code reached the checkout through OneLink, a translation service from TransPerfect, and the researchers attribute it…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 44. [DNSSEC Flaw Let Attackers Trick Major DNS Resolvers Into Authenticating Forged Answers](https://thehackernews.com/2026/12/dnssec-flaw-let-attackers-trick-major.html)

- Source: The Hacker News | Published: 2026-12-23T12:56:04.000Z | Severity: Elevated | Anchor: [#reporting-c15c7b001566](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-c15c7b001566) | Categories: Vulnerability
- Summary: A flaw in DNSSEC validation allowed three widely used DNS resolvers, BIND, Knot Resolver, and PowerDNS Recursor, to return forged addresses for nonexistent names and mark the answers as authenticated. An attacker needed only a DNSSEC-signed domain of their own to make a vulnerable resolver serve forged answers for nonexistent names in the parent zone above it, without intercepted traffic or…
- Earlier related coverage (30d): [A Valid Signature in the Wrong Zone: DNSSEC Insights From ACM CCS 2026, DNS-OARC 47 and IETF 127](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-a4f27b69839e) (1d earlier, 2026-12-23, related: DNSSEC)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 45. [CVE-2026-145459: Apple MobileBackup Zero-Day Exploited](https://socradar.io/blog/cve-2026-145459-apple-mobilebackup-zero-day/)

- Source: SOCRadar | Published: 2026-12-23T12:23:01.000Z | Severity: Critical | Anchor: [#reporting-416e796516aa](https://sentrydigest.ricomanifesto.com/archive/2026-12-25/#reporting-416e796516aa) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-145459
- Summary: Apple has patched a MobileBackup zero-day that it says may have been exploited in an “extremely sophisticated attack against specific targeted individuals.” Tracked as CVE-2026-145459, the flaw may let a maliciously crafted SQLite database lead to arbitrary code execution on iPhones and iPads. The fix shipped in iOS 27.3.1 and iPadOS 27.3.1 on December 21…
- Earlier related coverage (30d): [Apple Patches iPhone Zero-Day Vulnerability Suspected of Exploitation in Targeted Attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-1275d9a358d9) (1d earlier, 2026-12-22, same CVE: CVE-2026-145459); [CISA Adds Two Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-a05aa314a345) (1d earlier, 2026-12-22, same CVE: CVE-2026-145459); [Apple patches MobileBackup zero-day flaw exploited in attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-274032c4af2c) (1d earlier, 2026-12-22, related: MobileBackup)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-145459)](https://sentryinsight.ricomanifesto.com/reports/2026-12-24T182900Z.html#cve-2026-145459), [SentrySearch](https://sentrysearch.ricomanifesto.com/)
