# SentryDigest

Clean Markdown twin of the current SentryDigest cybersecurity briefing.

- Canonical URL: https://sentrydigest.ricomanifesto.com/
- Issue Date: 2026-12-21
- Issue URL: https://sentrydigest.ricomanifesto.com/archive/2026-12-21/
- Last Updated: 2026-12-21T18:09:44.953Z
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
- The Hacker News: active (11 items)
- Bleeping Computer: active (13 items)
- Dark Reading: active (8 items)
- CISA Cybersecurity Advisories: quiet (quiet for 3d, last contributed 2026-12-18T12:00:00.000Z)
- Google Project Zero: quiet (quiet for 3d, last contributed 2026-12-18T08:00:00.000Z)
- Microsoft Security: active (3 items)
- Cloudflare Security: active (1 items)
- Trail of Bits: quiet (quiet for 11d, last contributed 2026-12-10T12:00:00.000Z)
- SANS Internet Storm Center: active (2 items)
- SentinelOne Labs: quiet (quiet for 5d, last contributed 2026-12-16T14:00:00.000Z)
- Huntress: active (1 items)
- watchTowr Labs: stale (quiet for 45d, last contributed 2026-11-05T21:19:58.000Z)
- VulnCheck: active (1 items)
- SOCRadar: active (2 items)
- Rapid7: active (1 items)
- GreyNoise: active (1 items)
- Unit 42: quiet (quiet for 3d, last contributed 2026-12-18T15:00:21.000Z)
- Wiz Research: quiet (quiet for 3d, last contributed 2026-12-17T18:31:22.000Z)
- Field Effect: active (1 items)

## Cross-Report Context

- SentryInsight: mode `current`, report date `2026-12-21`, generated `2026-12-21T15:25:04Z`, checked `2026-12-21T18:09:32.796Z` ([https://sentryinsight.ricomanifesto.com/](https://sentryinsight.ricomanifesto.com/))
- GRCInsight: mode `current`, report date `2026-12-21`, generated `2026-12-21T17:27:03.537451Z`, checked `2026-12-21T18:09:33.672Z` ([https://grcinsight.ricomanifesto.com/](https://grcinsight.ricomanifesto.com/))
- SentrySearch: search and verification workspace ([https://sentrysearch.ricomanifesto.com/](https://sentrysearch.ricomanifesto.com/))
- Security & GRC Notes: email briefings combining active exploitation, governance shifts, and security radar ([https://newsletter.ricomanifesto.com/](https://newsletter.ricomanifesto.com/))

## Active Exploitation Signals

Signals fuse deterministic public catalogs (CISA KEV, ENISA EUVD, FIRST EPSS) with multi-source reporting velocity across the 14-day digest window. Tiers prioritize defender review and do not assert unverified compromise.

- **CVE-2026-146888** (Going Wild (Mass Exploitation)): 2 publishers (7d) | 2 in 24h | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 91.2% | CVSS 9.0 Pre-Auth | Active exploitation reported | Supporting items: [The Hacker News: Hackers Exploit Eight Mitel MiCollab and MiVoice Flaws, Including Critical RCE Bugs](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-6842dc17ec39); [CISA Cybersecurity Advisories: CISA Adds 10 Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-74d895ac5f35)
- **CVE-2026-152654** (Confirmed Active Exploitation): 2 publishers (7d) | 2 in 24h | EPSS 81.8% | CVSS 9.8 Pre-Auth | Active exploitation reported | Supporting items: [Field Effect: SonicWall SMA 1000 flaw: Suspected exploitation](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-00ca36226648); [The Hacker News: SonicWall Warns of Suspected Exploitation Attempts Targeting Critical SMA 1000 Vulnerability](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-725df4eb37f7)

## Briefing Items

### 1. [Beyond ARTEX: What CyberStrikeAI teaches defenders about agentic offensive frameworks](https://www.microsoft.com/en-us/security/blog/2026/12/21/beyond-artex-what-cyberstrikeai-teaches-defenders-about-agentic-offensive-frameworks/)

- Source: Microsoft Security | Published: 2026-12-21T16:48:41.000Z | Severity: Monitor | Anchor: [#reporting-73d0c4448500](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-73d0c4448500)
- Summary: CyberStrikeAI allows threat actors to execute familiar intrusion techniques with agentic speed and scale. Microsoft examines observed activity and defenses that limit exposure. The post Beyond ARTEX: What CyberStrikeAI teaches defenders about agentic offensive frameworks appeared first on Microsoft Security Blog.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 2. [LastPass warns of new phishing attacks targeting master passwords](https://www.bleepingcomputer.com/news/security/lastpass-warns-of-new-phishing-attacks-targeting-master-passwords/)

- Source: Bleeping Computer | Published: 2026-12-21T16:01:21.000Z | Severity: Elevated | Anchor: [#reporting-70e7cc9552d3](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-70e7cc9552d3) | Categories: Identity
- Summary: LastPass is warning users about a phishing campaign that targets master passwords and multi-factor authentication (MFA) codes through messages posing as security notifications…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 3. [Inside an ARTEX Operator Workflow: How Automation Scales Credential Theft and Follow-on Access](https://www.rapid7.com/blog/post/inside-an-artex-operator-workflow-how-automation-scales-credential-theft-and-follow-on-access)

- Source: Rapid7 | Published: 2026-12-21T15:32:08.000Z | Severity: Critical | Anchor: [#reporting-efed9f76f4b6](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-efed9f76f4b6) | Categories: AI Security, Cloud, Data Breach, Identity
- Summary: An offline review of an ARTEX operator’s working files shows intrusion run as a pipeline: targets in, credentials out. The techniques are familiar. What changed is how many of them one operator can keep moving at once. The most revealing file in this collection was a progress script that showed how closely the operator was tracking throughput across three virtual machines. It repeatedly checked how many tasks were running, how many findings had arrived in the last hour, how many credentials had been collected, and when the platform had last performed an action, while other scripts adjusted task concurrency and worker counts or loaded hundreds of targets at a time. Together, those files show an operation built around throughput, with the operator feeding targets into ARTEX, extending its tooling, adjusting capacity, collecting results, and using recovered access to create further opportunities. Familiar techniques such as exposed administration interfaces, weak credentials, cloud keys, Docker sockets, and secrets in application configuration can all be pursued in parallel through an agentic orchestration layer that keeps multiple paths moving, retries after errors, and preserves results for follow-on work. Defenders still have opportunities to interrupt that activity, but doing so requires connecting actions across identities, workloads, applications, cloud services, and credentials rather than treating each alert in isolation. We have labelled claims so you can see where the evidence stops. [Observed] means an artifact present in the supplied collection. [Claimed] means something ARTEX or its operator recorded as having happened, which we have not validated. [Interpretation] is our reading across observations. [Hypothesis] is plausible and untested. [Unknown] is what the collection cannot tell us. What Rapid7 found in the ARTEX operator files The supplied ARTEX-associated collection holds 645 files, about 203 MiB. Two finding exports contain 3,554 records dated 30 November to 5 December 2026. A separate n8n credential export holds 174 records tied to 14 container identifiers. Later scripts and outputs refer to enterprise secret stores, identity infrastructure, source repositories and AI services. Offline extraction produced 310 distinct secret candidates. They include 31 Anthropic-associated tokens, nine OpenAI-attributed keys, 35 GitHub tokens, seven AWS access-key IDs, six Google API keys and seven OpenRouter keys. Categories overlap. Some candidates will be truncated, revoked or placeholders, and some may be credentials the operator was using rather than credentials taken from a victim. We did not authenticate with any recovered value. Three conclusions matter most: The operation targeted the connections between systems, not just vulnerable hosts. Access to one application could expose credentials for cloud, identity, source-control, email or AI services. Platforms that hold secrets were the prize. Workflow automation, deployment tooling, AI gateways and enterprise integration stores concentrate many downstream identities in one place. The evidence supports urgent notification of credential owners. It does not support declaring every scanned organization compromised, or naming an actor. What the ARTEX data does (and does not) prove Some numbers in this collection would travel well in a headline. They would also mislead. Number What it is What it is not 306 critical, 1,428 high Severity labels assigned by the source system Independent validation of exploitability 280 hostnames Hostname candidates extracted from finding titles and task labels A victim count 14 n8n containers Distinct container identifiers in the export 14 separate organizations 310 secret candidates Pattern matches that survived de-duplication 310 live credentials 4,000 “alive” proxies TCP reachability results, stopped at a configured limit Proven working application proxies Table 1. Numbers that need a caveat every time they are quoted. Counting artifacts tells you what an operator collected. It doesn’t tell you what happened to the people on the othe…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 4. [How SelectQuote Turned Compliance Into Better Access Control](https://www.darkreading.com/identity-access-management-security/how-selectquote-turned-compliance-better-access-control)

- Source: Dark Reading | Published: 2026-12-21T15:27:39.000Z | Severity: Monitor | Anchor: [#reporting-003116d3006a](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-003116d3006a) | Categories: Compliance
- Summary: Four years after setting out to improve SOX compliance, the $1.6 billion insurance marketplace has realized broader security and operational benefits.
- Handoffs: [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 5. [Coinbase data breach exposes customer KYC verification information](https://www.bleepingcomputer.com/news/security/coinbase-data-breach-exposes-customer-kyc-verification-information/)

- Source: Bleeping Computer | Published: 2026-12-21T15:26:55.000Z | Severity: Critical | Anchor: [#reporting-5a3717a4d30f](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-5a3717a4d30f) | Categories: Data Breach, Identity
- Summary: Coinbase, one of the world's largest cryptocurrency exchanges, says that attackers who hacked identity verification service provider AU10TIX stole some of its customers' KYC (Know Your Customer) verification information…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 6. [⚡ Recap: WeChat 0-Click, Microsoft 365 Spoofing, Redis Hack, AI Passcode Guessing and More](https://thehackernews.com/2026/12/recap-wechat-0-click-microsoft-365.html)

- Source: The Hacker News | Published: 2026-12-21T15:10:41.000Z | Severity: Critical | Anchor: [#reporting-d25667245801](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-d25667245801) | Categories: AI Security, Data Breach, Malware
- Summary: Somewhere in an old database, a security bug survived for 24 years. That's a long time for something nobody wants to find. And now that it's public, people are already poking at it. The newer stuff isn't much more reassuring. A job interview can end in a company breach. An official software download can come with malware. Even a simple friend request can put a phone at risk without the owner…
- Earlier related coverage (30d): [Candiru-Linked WeChat Exploit Enabled Zero-Click Code Execution on Android via Friend Requests](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-68173a704666) (4d earlier, 2026-12-17, related: WeChat)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 7. [Why Infostealer-Stolen Passwords Outlive the Infection](https://www.bleepingcomputer.com/news/security/why-infostealer-stolen-passwords-outlive-the-infection/)

- Source: Bleeping Computer | Published: 2026-12-21T15:01:11.000Z | Severity: Elevated | Anchor: [#reporting-656b04257dac](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-656b04257dac) | Categories: Identity
- Summary: Passwords stolen by infostealers can remain usable for months or even years after the original infection has been remediated. Specops Software examines why these credentials pose a lasting threat and how organizations can detect exposed passwords and prevent their continued use…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 8. [America's Cybersecurity Wake-Up Call](https://www.darkreading.com/cyber-risk/america-cybersecurity-wake-up-call)

- Source: Dark Reading | Published: 2026-12-21T14:00:24.000Z | Severity: Monitor | Anchor: [#reporting-6e0f0b359349](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-6e0f0b359349)
- Summary: How the US cybersecurity community can put its expertise and know-how behind solutions to today's mounting risk.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 9. [Introducing global rate limiting](https://blog.cloudflare.com/global-rate-limiting/)

- Source: Cloudflare Security | Published: 2026-12-21T14:00:00.000Z | Severity: Monitor | Anchor: [#reporting-e1ac2f73eb91](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-e1ac2f73eb91)
- Summary: Cloudflare's new global rate limiting protects origin servers from highly distributed attacks. Learn how we built a tiered, push-based replication system to synchronize counters across our edge network without sacrificing performance.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 10. [Nestlé data breach exposed information of 1 million accounts](https://www.bleepingcomputer.com/news/security/nestl-data-breach-exposed-information-of-1-million-accounts/)

- Source: Bleeping Computer | Published: 2026-12-21T12:56:24.000Z | Severity: Critical | Anchor: [#reporting-b2bcd6346d26](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-b2bcd6346d26) | Categories: Data Breach
- Summary: Breach notification service Have I Been Pwned (HIBP) says attackers who breached the systems of Swiss food and beverage giant Nestlé stole the email addresses and other personal information of more than 1 million accounts…
- Earlier related coverage (30d): [Nestlé investigates cyberattack claimed by two hacking groups](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-5ab3877327ab) (13d earlier, 2026-12-08, related: Nestl); [Nestlé confirms cyberattack impacting customer, partner data](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-d0c85415aaa7) (11d earlier, 2026-12-10, related: Nestl)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 11. [Nearly 5,000 Fake AI Agent Skills Flood skills.sh Rankings to Spread a Windows Infostealer](https://thehackernews.com/2026/12/nearly-5000-fake-ai-agent-skills-flood.html)

- Source: The Hacker News | Published: 2026-12-21T12:29:54.000Z | Severity: Elevated | Anchor: [#reporting-2d8286c6ac5c](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-2d8286c6ac5c) | Categories: AI Security, Supply Chain
- Summary: Thousands of fake skills for AI coding agents have flooded skills.sh, a skill directory credited to Vercel, software supply chain security company JFrog said today. The campaign is built to install an information stealer on Windows machines, and it pushed the site's rankings up based on install counts that the researchers say look artificial. A coding agent that installs one of the skills is…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 12. [Attackers Run Malicious Code in Gemini CLI and Other Builds via Unmerged Pull Requests](https://thehackernews.com/2026/12/attackers-run-malicious-code-in-gemini.html)

- Source: The Hacker News | Published: 2026-12-21T12:21:36.000Z | Severity: Monitor | Anchor: [#reporting-bf4cbc5b8cc4](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-bf4cbc5b8cc4)
- Summary: Pull requests that nobody merged ran attacker code in the builds of Gemini CLI, Genesis, tRPC, and other open-source projects late last week, researchers found, and a near-identical wave followed yesterday. The clearest exposure is the API key that the Gemini CLI's test jobs use, which one script captured in an encrypted file that anyone could download. No stolen secret has been confirmed from…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 13. [How One Script Turned Thousands of Honeypot Events Into Attack Observations \[Guest Diary\], (Mon, Dec 21st)](https://isc.sans.edu/diary/rss/33644)

- Source: SANS Internet Storm Center | Published: 2026-12-21T12:07:47.000Z | Severity: Monitor | Anchor: [#reporting-7d78099d88e3](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-7d78099d88e3)
- Summary: [This is a Guest Diary by Alain Jesulus (The Tech Dr.), an ISC intern as part of the SANS.edu BACS program]
- Earlier related coverage (30d): [Probing for AI Tooling: MCP Scans and AI-Named SSH Logins \[Guest Diary\], (Thu, Dec 17th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-7e57918fe9d9) (4d earlier, 2026-12-17, related: BACS, Diary, Guest, SANS.edu)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 14. [European railway operator Eurostar discloses data breach](https://www.bleepingcomputer.com/news/security/european-railway-operator-eurostar-discloses-data-breach/)

- Source: Bleeping Computer | Published: 2026-12-21T11:38:02.000Z | Severity: Critical | Anchor: [#reporting-bc5697cd3cf6](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-bc5697cd3cf6) | Categories: Data Breach
- Summary: Eurostar, the operator of the largest high-speed rail network in Western Europe, disclosed a data breach after hackers stole the information of an undisclosed number of customers…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 15. [Hollie Hennessy: OT has no air gap. Here's what leaders must fix](https://www.darkreading.com/ics-ot-security/hollie-hennessy-ot-has-no-air-gap-here-s-what-leaders-must-fix)

- Source: Dark Reading | Published: 2026-12-21T11:30:35.000Z | Severity: Elevated | Anchor: [#reporting-812b7035d787](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-812b7035d787) | Categories: AI Security, Identity
- Summary: Hollie Hennessy of Omdia explains why air gapping and legacy defenses no longer protect OT environments, and how AI, weak visibility and slow identity management adoption widen security gaps.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 16. [Investment Scam Spreads Android Rooting and iOS Malware Targeting 150+ Crypto Wallet Apps](https://thehackernews.com/2026/12/investment-scam-spreads-android-rooting.html)

- Source: The Hacker News | Published: 2026-12-21T11:30:25.000Z | Severity: Elevated | Anchor: [#reporting-295a25a62ac8](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-295a25a62ac8) | Categories: Malware
- Summary: Cybersecurity researchers have disclosed details of two different mobile malware families that are distributed through a fraudulent online investment platform named AuroraEx. The threat leads to the deployment of GhostBroker on Android devices and DarkSwordBroker on iPhones, according to ESET. The platform is said to have transitioned from a web-only version to offering an operating…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 17. [Your Post-Quantum Migration Needs Five Deadlines](https://thehackernews.com/2026/12/your-post-quantum-migration-needs-five.html)

- Source: The Hacker News | Published: 2026-12-21T11:30:00.000Z | Severity: Monitor | Anchor: [#reporting-e8f9bf2ae1bb](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-e8f9bf2ae1bb) | Categories: AI Security, Cryptography
- Summary: Your post-quantum deadline is not 2030. NIST says it will set an earlier date, and Chrome has already set one for March 15, 2027. Both moves followed a week of AI-driven cryptography news. On Nov. 30, Anthropic published a theoretical quantum attack on the math behind ML-KEM and ML-DSA. It does not break either standard, and NIST says it remains confident in both. Even so, the NSA on Dec. 2 and…
- Earlier related coverage (30d): [Claude AI Finds Quantum Attack on ML-KEM and ML-DSA Math, but It Is Far From Practical](https://sentrydigest.ricomanifesto.com/archive/2026-12-01/#reporting-5f77d822e913) (20d earlier, 2026-12-01, related: ML-DSA, ML-KEM)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 18. [Theresa Lanowitz on AI-driven offensive security and cyber resilience](https://www.darkreading.com/cybersecurity-operations/theresa-lanowitz-on-ai-driven-offensive-security-and-cyber-resilience)

- Source: Dark Reading | Published: 2026-12-21T11:14:11.000Z | Severity: Elevated | Anchor: [#reporting-e5ec95d34896](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-e5ec95d34896) | Categories: AI Security, Exploitation, Vulnerability
- Summary: Theresa Lanowitz of Omdia explains how AI accelerates vulnerability exploitation, why traditional pen testing falls short and how continuous, outcome-driven security builds true cyber resilience.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 19. [Rik Turner on AI's double-edged impact on cybersecurity and 2027 risks](https://www.darkreading.com/cybersecurity-operations/rik-turner-on-ai-s-double-edged-impact-on-cybersecurity-and-2027-risks)

- Source: Dark Reading | Published: 2026-12-21T11:05:15.000Z | Severity: Monitor | Anchor: [#reporting-f03cc2c0be5a](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-f03cc2c0be5a) | Categories: AI Security
- Summary: Rik Turner, Chief Analyst at Omdia, examines AI's dual role as both a cybersecurity force multiplier and threat, plus digital sovereignty and quantum risks CISOs must prepare for in 2027.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 20. [November 2026: DWP Cyber Incident, Nitori Breach, and More](https://socradar.io/blog/major-cyber-attacks-november-2026/)

- Source: SOCRadar | Published: 2026-12-21T09:25:26.000Z | Severity: Critical | Anchor: [#reporting-3906a7d083f9](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-3906a7d083f9) | Categories: Data Breach
- Summary: The major cyber attacks of November 2026 kept coming back to one theme: trust in third parties. One intrusion at Japanese marketing platform PLAID exposed data from 570 companies, an email delivery provider leaked about 82 million addresses, and attackers used a service provider’s platform to drain up to a reported €118 million from a…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 21. [Washington Post, Mayo Clinic, PepsiCo, Generali, WinRAR Zero-Day, Police Accounts, and CMS Energy](https://socradar.io/blog/washington-post-mayo-clinic-pepsico-winrar-zero-day/)

- Source: SOCRadar | Published: 2026-12-21T08:11:07.000Z | Severity: Critical | Anchor: [#reporting-72cfed7d8b5a](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-72cfed7d8b5a) | Categories: Data Breach, Identity, Vulnerability
- Summary: The SOCRadar Dark Web Team observed several notable underground posts this week, including reposted leaks naming The Washington Post, Logitech and Broadcom, a claimed Mayo Clinic blood-donor data leak, 420,000 alleged PepsiCo employee records, a 7.1-million-record Generali France sale, a $60,000 WinRAR zero-day, compromised law enforcement accounts for fraudulent data requests, and an Okta credential…
- Earlier related coverage (30d): [Australia Post discloses data breach affecting 5 million customers](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-21a118af5a7f) (13d earlier, 2026-12-08, related: Post)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 22. [AI Agent Governance Needs Human Oversight | Huntress](https://www.huntress.com/blog/ai-agent-governance-human-oversight)

- Source: Huntress | Published: 2026-12-21T08:00:00.000Z | Severity: Monitor | Anchor: [#reporting-ccb5ef5565e7](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-ccb5ef5565e7) | Categories: AI Security, Compliance
- Summary: AI agents need clear limits, audit trails, and a human who can intervene. Huntress proposes a practical governance test for small organizations.
- Handoffs: [GRCInsight (general report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 23. [FBI Exposes North Korea-Linked Fake Blockchain Firm Linked to $6.3 Billion Binance Heist](https://thehackernews.com/2026/12/fbi-exposes-north-korea-linked-fake.html)

- Source: The Hacker News | Published: 2026-12-21T07:27:23.000Z | Severity: Monitor | Anchor: [#reporting-7a9ba1d8f335](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-7a9ba1d8f335)
- Summary: The U.S. Federal Bureau of Investigation (FBI) is warning of a malicious social engineering campaign orchestrated by the North Korea-linked TraderTraitor (aka Jade Sleet, Slow Pisces, and UNC4899) actors targeting development operations (DevOps) employees of blockchain and cryptocurrency companies with an aim to steal virtual assets. "TraderTraitor actors operated a fictitious company, 'CITA…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 24. [Critical Keycloak flaw reportedly exploited to hijack accounts](https://www.bleepingcomputer.com/news/security/critical-keycloak-flaw-reportedly-exploited-to-hijack-accounts/)

- Source: Bleeping Computer | Published: 2026-12-21T03:53:54.000Z | Severity: Elevated | Anchor: [#reporting-3caf7667a010](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-3caf7667a010) | Categories: Exploitation, Identity, Vulnerability
- Summary: A critical Keycloak authentication bypass vulnerability is reportedly being exploited in attacks, allowing threat actors to take over user accounts, including administrators' accounts, without knowing their passwords or completing multi-factor authentication (MFA)…
- Earlier related coverage (30d): [Exposing a Vulnerable Keycloak Server to the Internet, (Fri, Dec 4th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-06/#reporting-d896f99dd4cb) (17d earlier, 2026-12-06, related: Keycloak)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 25. [ISC Stormcast For Monday, December 21st, 2026 https://isc.sans.edu/podcastdetail/10226, (Mon, Dec 21st)](https://isc.sans.edu/diary/rss/33642)

- Source: SANS Internet Storm Center | Published: 2026-12-21T02:05:17.000Z | Severity: Monitor | Anchor: [#reporting-43c3e0293698](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-43c3e0293698)
- Summary: (c) SANS Internet Storm Center. https://isc.sans.edu Creative Commons Attribution-Noncommercial 3.0 United States License.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 26. [Hunting for Agentic Offensive Frameworks in VulnCheck Canary Intelligence](https://www.vulncheck.com/blog/hunting-for-artex)

- Source: VulnCheck | Published: 2026-12-21T00:00:00.000Z | Severity: Monitor | Anchor: [#reporting-3a19894f83d0](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-3a19894f83d0)
- Earlier related coverage (30d): [From one SBOM line to a patch plan: tracing PHP2Shell through VulnCheck Package Intelligence](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-8789ec2562a1) (5d earlier, 2026-12-16, related: VulnCheck)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 27. [GreyNoise Expands Alerting Capabilities Across All Platform Tiers](https://www.greynoise.io/blog/scheduled-and-real-time-alerts)

- Source: GreyNoise | Published: 2026-12-21T00:00:00.000Z | Severity: Monitor | Anchor: [#reporting-e9b349fd7c79](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-e9b349fd7c79)
- Summary: Monitor every CVE, IP range, and tag you care about. GreyNoise now includes unlimited scheduled alerts on every plan, plus a redesigned Alerts experience.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 28. [Hacker sentenced for Russian-backed attacks on U.S. energy sector](https://www.bleepingcomputer.com/news/security/hacker-sentenced-for-russian-backed-attacks-on-us-energy-sector/)

- Source: Bleeping Computer | Published: 2026-12-20T15:26:44.000Z | Severity: Critical | Anchor: [#reporting-64c9a29ff2bc](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-64c9a29ff2bc) | Categories: Data Breach
- Summary: A hacker has been sentenced to 100 months in prison for working with a Russian state-sponsored attack group to breach and disrupt systems at oil and gas infrastructure facilities in the United States…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 29. [Fake fixes in OpenAI Codex, Claude Code GitHub Issues push malware](https://www.bleepingcomputer.com/news/security/fake-fixes-in-openai-codex-claude-code-github-issues-push-malware/)

- Source: Bleeping Computer | Published: 2026-12-19T15:26:32.000Z | Severity: Elevated | Anchor: [#reporting-69409391dcca](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-69409391dcca) | Categories: Malware
- Summary: Threat actors are replying to GitHub bug reports with tailored fake fixes that trick users into running a PowerShell command that installs malware. The comments have appeared on issues in OpenAI's Codex and Anthropic's Claude Code repositories, among dozens of other projects…
- Earlier related coverage (30d): [Attackers Exploit Critical Vite Bug to Plant Backdoor Targeting Claude Code and Codex](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-7bb9572f2d6a) (5d earlier, 2026-12-14, related: Claude, Codex); [Meet Wiz Dev Companion, security that works inside your coding agent](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-58e01c34aee6) (9d earlier, 2026-12-10, related: Claude, Codex); [Put Your Security Data to Work in the AI Tools You Choose](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-c6e4e9d35fa9) (9d earlier, 2026-12-10, related: Claude, Codex)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 30. [Konami breach impacts up to 2.24 million accounts dating back to 2003](https://www.bleepingcomputer.com/news/security/konami-breach-impacts-up-to-224-million-accounts-dating-back-to-2003/)

- Source: Bleeping Computer | Published: 2026-12-19T15:17:34.000Z | Severity: Critical | Anchor: [#reporting-6ef2aa8a4036](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-6ef2aa8a4036) | Categories: Data Breach
- Summary: Japanese gaming giant Konami disclosed that hackers accessed systems storing account data dating back to 2003 on its online store, Konami Style…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 31. [Google Finds New Way to Trigger Critical Linux Kernel Flaw Without Multipath TCP](https://thehackernews.com/2026/12/google-finds-new-way-to-trigger.html)

- Source: The Hacker News | Published: 2026-12-19T07:23:54.000Z | Severity: Elevated | Anchor: [#reporting-237f9ceaedca](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-237f9ceaedca) | Categories: Vulnerability
- Summary: A critical flaw in the Linux kernel's TCP code has been triggered over a single ordinary TCP connection, in a lab test that Google Project Zero researcher Jann Horn published yesterday. The result shows that a server is not out of the flaw's reach just because Multipath TCP is switched off. A kernel fix has been available since October. Horn ran the test on a modified kernel that widened the…
- Earlier related coverage (30d): [Concurrency in the Linux IP stack using RSS and IP fragmentation](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-a60d341161c6) (1d earlier, 2026-12-18, related: Multipath, TCP); [Two New Linux TCP/IP Bugs Give a Low-Privilege Account Root Without a User Namespace](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-6c191db69bb7) (9d earlier, 2026-12-10, related: TCP); [Linux Issues 2,300+ CVE Notices in 2 Weeks, Including 9-Year-Old TCP Port Hijacking Flaw](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-cb0be675e5d0) (11d earlier, 2026-12-08, related: TCP)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 32. [Five Fake Meta Muse Apps on Apple's App Store Hijack Facebook Accounts Despite 2FA](https://thehackernews.com/2026/12/five-fake-meta-muse-apps-on-apples-app.html)

- Source: The Hacker News | Published: 2026-12-19T06:57:04.000Z | Severity: Monitor | Anchor: [#reporting-492f9b46b46e](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-492f9b46b46e) | Categories: AI Security
- Summary: Meta is introducing a new optional feature called Interests to its Muse artificial intelligence (AI) agent that lets it share users' interests and shopping preferences with Facebook and Instagram. "This will help personalise your experience and show you better content, including more relevant ads and shopping recommendations," the social media giant said. The company has described Interests as…
- Earlier related coverage (30d): [Meta faces massive EU fine over Facebook, Instagram scam ads](https://sentrydigest.ricomanifesto.com/archive/2026-12-04/#reporting-edc2f3c402fc) (15d earlier, 2026-12-04, related: Facebook, Instagram); [Fake Meta Ads Manager apps in App Store stole Facebook accounts](https://sentrydigest.ricomanifesto.com/archive/2026-12-04/#reporting-c7b610eb86ea) (16d earlier, 2026-12-04, related: Facebook); [A Single Malicious Webpage Let Researchers Hijack Meta Muse and Access Private Chats](https://sentrydigest.ricomanifesto.com/archive/2026-11-21/#reporting-059e30cfca73) (28d earlier, 2026-11-21, related: Muse)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 33. [Hackers Exploit Two Acronis Backup Plugin Flaws Threatening Linux Hosting Servers](https://thehackernews.com/2026/12/hackers-exploit-two-acronis-backup.html)

- Source: The Hacker News | Published: 2026-12-19T06:49:06.000Z | Severity: Critical | Anchor: [#reporting-712f9ddd456c](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-712f9ddd456c) | Categories: Exploitation, Vulnerability
- Summary: The U.S. Cybersecurity and Infrastructure Security Agency (CISA), on Friday, added two high-severity security vulnerabilities impacting impacting Acronis Backup plugin for cPanel and WebHost Manager (WHM) to its Known Exploited Vulnerabilities (KEV) catalog, following reports of active exploitation. The pair of vulnerabilities affects the Acronis Backup plugin for cPanel and WHM for Linux…
- Earlier related coverage (30d): [Hackers Target Acronis Backup Plugin for cPanel and WHM in Active Exploitation Campaign](https://sentrydigest.ricomanifesto.com/archive/2026-12-04/#reporting-7dc9a163ecc1) (15d earlier, 2026-12-04, related: Acronis, Backup, WHM, WebHost, cPanel); [Hackers exploit new Acronis Backup vulnerability in the wild](https://sentrydigest.ricomanifesto.com/archive/2026-12-04/#reporting-213cace9a09f) (15d earlier, 2026-12-04, related: Acronis, Backup, WHM, WebHost, cPanel); [Hackers Exploit Two More Acronis Backup Flaws in cPanel Privilege Escalation Attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-5a1980c1988f) (1d earlier, 2026-12-18, related: Acronis, Backup, WHM, cPanel)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 34. [Quest Diagnostics breach exposes health data of 2.45 million patients](https://www.bleepingcomputer.com/news/security/quest-diagnostics-breach-exposes-health-data-of-245-million-patients/)

- Source: Bleeping Computer | Published: 2026-12-18T22:41:27.000Z | Severity: Critical | Anchor: [#reporting-d457d4f47937](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-d457d4f47937) | Categories: Data Breach
- Summary: Clinical laboratory giant Quest Diagnostics has confirmed that a data breach disclosed in October has exposed the personal and medical information of approximately 2.45 million individuals…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 35. [Hackers Hit 2 Polish Energy Companies, Cause Disruption](https://www.darkreading.com/cyberattacks-data-breaches/hackers-hit-2-polish-energy-companies-disruption)

- Source: Dark Reading | Published: 2026-12-18T21:36:22.000Z | Severity: Monitor | Anchor: [#reporting-442463ddeaca](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-442463ddeaca) | Categories: AI Security
- Summary: Governments are warning that major attacks on critical infrastructure targets like Poland's will grow more and more common in the AI era.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 36. [FreshBooks takes accounting platform offline after security threat](https://www.bleepingcomputer.com/news/security/freshbooks-takes-accounting-platform-offline-after-security-threat/)

- Source: Bleeping Computer | Published: 2026-12-18T21:11:31.000Z | Severity: Monitor | Anchor: [#reporting-a9d9c2845c9f](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-a9d9c2845c9f) | Categories: Cloud
- Summary: Cloud-based accounting and invoicing platform FreshBooks took its systems offline on Thursday after detecting a security threat, leaving customers unable to access their accounts for more than 24 hours…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 37. [Polish energy giants hit by cyberattacks disrupting gas station sales](https://www.bleepingcomputer.com/news/security/polish-energy-giants-hit-by-cyberattacks-disrupting-gas-station-sales/)

- Source: Bleeping Computer | Published: 2026-12-18T20:12:09.000Z | Severity: Monitor | Anchor: [#reporting-a0648b0097d0](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-a0648b0097d0)
- Summary: Two major Polish energy firms, Orlen and Tauron, have been hit by cyberattacks that disrupted operations and may have compromised data…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 38. [How CISOs Are Compressing Post-Quantum Migration Plans](https://www.darkreading.com/cybersecurity-operations/how-ciso-compressing-post-quantum-migration-plans)

- Source: Dark Reading | Published: 2026-12-18T20:11:56.000Z | Severity: Monitor | Anchor: [#reporting-a4c35f7c7a6c](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-a4c35f7c7a6c) | Categories: Cryptography
- Summary: Recent warnings about cryptographic weaknesses have security leaders accelerating their post-quantum cryptography migration plans, but moving faster without breaking things is hard.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 39. [Side-channel attack could leak 1Password vault data to any site](https://www.bleepingcomputer.com/news/security/side-channel-attack-could-leak-1password-vault-data-to-any-site/)

- Source: Bleeping Computer | Published: 2026-12-18T19:54:51.000Z | Severity: Critical | Anchor: [#reporting-534a0c47b295](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-534a0c47b295) | Categories: Data Breach, Identity, Vulnerability
- Summary: A vulnerability in the 1Password browser extension, in its default configuration, could leak email addresses, users' names, and credit card data to any website users visit with their password vault is unlocked…
- Earlier related coverage (30d): [⚡ Weekly Recap: 1Password Breach, iPhone Attacks, Drupal Exploits, and the Encryption Backdoor Battle](https://sentrydigest.ricomanifesto.com/archive/2026-11-30/#reporting-6a1c25851569) (18d earlier, 2026-11-30, related: 1Password); [1Password Hacked, Customer Data and Source Code Stolen in GitHub Account Breach](https://sentrydigest.ricomanifesto.com/archive/2026-11-26/#reporting-5e5b0d3bb248) (22d earlier, 2026-11-26, related: 1Password)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 40. [SonicWall SMA 1000 flaw: Suspected exploitation](https://fieldeffect.com/blog/sonicwall-sma-1000-flaw-suspected-exploitation)

- Source: Field Effect | Published: 2026-12-18T19:38:04.000Z | Severity: Elevated | Anchor: [#reporting-00ca36226648](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-00ca36226648) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-152654
- Summary: At a glance: On December 17, 2026, SonicWall released security updates for CVE-2026-152654 (CVSS 9.8), a critical authentication bypass vulnerability affecting Secure Mobile Access (SMA) 1000 Series appliances, and reported suspected exploitation attempts. The vulnerability allows unauthenticated threat actors to access appliance configurations, modify security settings, and potentially take control of the underlying operating system where Secure Shell (SSH) is reachable. SMA 1000 models 6210, 7210, and 8200v running firmware version 12.4.3-03670 and earlier 12.4.x builds are affected. Firmware version 12.4.3-04052 and later addresses the vulnerability.
- Earlier related coverage (30d): [SonicWall Warns Gen 6 Firewalls Won't Get Security Patches, Even for Critical Flaws](https://sentrydigest.ricomanifesto.com/archive/2026-11-21/#reporting-823ccfebdf7a) (28d earlier, 2026-11-21, related: SonicWall)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 41. [Max-Severity Cisco, Barracuda Edge Device Flaws Under Attack](https://www.darkreading.com/perimeter/max-severity-cisco-barracuda-edge-device-flaws-under-attack)

- Source: Dark Reading | Published: 2026-12-18T18:38:26.000Z | Severity: Elevated | Anchor: [#reporting-d7cddb018c40](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-d7cddb018c40) | Categories: Exploitation, Vulnerability
- Summary: Organizations need to patch or replace their edge devices quickly to protect against exploitation of the bugs, now listed in CISA's Known Exploited Vulnerabilities catalog.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 42. [New Rust-Based SUOMIRAT Backdoor With Worming Capabilities Deployed via ClickFix Attacks](https://thehackernews.com/2026/12/new-rust-based-suomirat-backdoor-with.html)

- Source: The Hacker News | Published: 2026-12-18T17:45:31.000Z | Severity: Elevated | Anchor: [#reporting-0841f86686a7](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-0841f86686a7) | Categories: Malware
- Summary: ClickFix social engineering lures served on compromised WordPress sites and delivered via the KongTuke traffic distribution system (TDS) are being used to deploy a new Rust-based backdoor called SUOMIRAT. "SUOMIRAT is delivered as a malicious loader DLL that decrypts, decompresses, and manually maps an embedded Rust agent into memory," Elastic Security Labs researchers Daniel Stepanic and Jia…
- Earlier related coverage (30d): [ClickFix attacks install OpenCode AI agent to steal victim’s data](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-671702f3fca8) (9d earlier, 2026-12-09, related: ClickFix); [ClickFix campaign targets crypto users with AI coding agent](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-cc4ac10108b5) (10d earlier, 2026-12-09, related: ClickFix); [How Attackers Are Adapting ClickFix Into Longer Attack Chains](https://sentrydigest.ricomanifesto.com/archive/2026-12-03/#reporting-456662bd5057) (15d earlier, 2026-12-03, related: ClickFix)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 43. [Hackers Exploit Eight Mitel MiCollab and MiVoice Flaws, Including Critical RCE Bugs](https://thehackernews.com/2026/12/hackers-exploit-eight-mitel-micollab.html)

- Source: The Hacker News | Published: 2026-12-18T17:44:35.000Z | Severity: Elevated | Anchor: [#reporting-6842dc17ec39](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-6842dc17ec39) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-146888
- Summary: Mitel on Thursday confirmed that threat actors are exploiting eight vulnerabilities in MiCollab and MiVoice Business Solution Virtual Instance (MiVB SVI), days after it released an updated hardening script to help customers mitigate their exposure. The list of exploited vulnerabilities is below - CVE-2026-146888 (CVSS score: 9.0) - A command injection vulnerability in the Audio, Web and…
- Earlier related coverage (30d): [Mitel Issues Revised MiCollab Hardening Script for Actively Exploited Flaws Ahead of Patches](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-61c2d5348399) (4d earlier, 2026-12-14, related: Business, Instance, MiCollab, MiVB, MiVoice, Mitel, SVI, Solution); [Hackers Exploit 10 Vulnerabilities Across Mitel, Juniper, Vates, and Danfoss Products](https://sentrydigest.ricomanifesto.com/archive/2026-11-26/#reporting-451f3a785e32) (22d earlier, 2026-11-26, related: Audio, MiCollab, Mitel)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-146888)](https://sentryinsight.ricomanifesto.com/reports/2026-12-21T152504Z.html#cve-2026-146888), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 44. [Accelerating the transition to stronger cryptography](https://www.microsoft.com/en-us/security/blog/2026/12/18/accelerating-the-transition-to-stronger-cryptography/)

- Source: Microsoft Security | Published: 2026-12-18T17:00:00.000Z | Severity: Monitor | Anchor: [#reporting-73bebdd06a33](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-73bebdd06a33) | Categories: Cryptography
- Summary: The move to post-quantum cryptography will be one of the most consequential security transitions our industry has faced. The post Accelerating the transition to stronger cryptography appeared first on Microsoft Security Blog.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 45. [MDASH helps teams strengthen cryptography in source code](https://www.microsoft.com/en-us/security/blog/2026/12/18/mdash-helps-teams-strengthen-cryptography-in-source-code/)

- Source: Microsoft Security | Published: 2026-12-18T17:00:00.000Z | Severity: Monitor | Anchor: [#reporting-94e033c1ef77](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-94e033c1ef77) | Categories: Cryptography
- Summary: New cryptographic detection in MDASH helps teams strengthen cryptography in source code, understand the security impact, and plan the transition to post-quantum cryptography. The post MDASH helps teams strengthen cryptography in source code appeared first on Microsoft Security Blog.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)
