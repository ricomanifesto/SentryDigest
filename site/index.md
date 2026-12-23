# SentryDigest

Clean Markdown twin of the current SentryDigest cybersecurity briefing.

- Canonical URL: https://sentrydigest.ricomanifesto.com/
- Issue Date: 2026-12-23
- Issue URL: https://sentrydigest.ricomanifesto.com/archive/2026-12-23/
- Last Updated: 2026-12-23T15:07:58.388Z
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

- Krebs on Security: quiet (quiet for 1d, last contributed 2026-12-21T23:05:56.000Z)
- The Hacker News: active (13 items)
- Bleeping Computer: active (13 items)
- Dark Reading: active (3 items)
- CISA Cybersecurity Advisories: active (1 items)
- Google Project Zero: quiet (quiet for 5d, last contributed 2026-12-18T08:00:00.000Z)
- Microsoft Security: active (2 items)
- Cloudflare Security: active (2 items)
- Trail of Bits: active (2 items)
- SANS Internet Storm Center: active (2 items)
- SentinelOne Labs: quiet (quiet for 7d, last contributed 2026-12-16T14:00:00.000Z)
- Huntress: quiet (quiet for 1d, last contributed 2026-12-22T08:00:00.000Z)
- watchTowr Labs: stale (quiet for 47d, last contributed 2026-11-05T21:19:58.000Z)
- VulnCheck: quiet (quiet for 1d, last contributed 2026-12-22T00:00:00.000Z)
- SOCRadar: active (4 items)
- Rapid7: active (1 items)
- GreyNoise: quiet (quiet for 2d, last contributed 2026-12-21T00:00:00.000Z)
- Unit 42: active (1 items)
- Wiz Research: quiet (quiet for 5d, last contributed 2026-12-17T18:31:22.000Z)
- Field Effect: active (1 items)

## Cross-Report Context

- SentryInsight: mode `current`, report date `2026-12-23`, generated `2026-12-23T12:27:04Z`, checked `2026-12-23T15:07:47.631Z` ([https://sentryinsight.ricomanifesto.com/](https://sentryinsight.ricomanifesto.com/))
- GRCInsight: mode `current`, report date `2026-12-23`, generated `2026-12-23T09:30:27.643057Z`, checked `2026-12-23T15:07:48.234Z` ([https://grcinsight.ricomanifesto.com/](https://grcinsight.ricomanifesto.com/))
- SentrySearch: search and verification workspace ([https://sentrysearch.ricomanifesto.com/](https://sentrysearch.ricomanifesto.com/))
- Security & GRC Notes: email briefings combining active exploitation, governance shifts, and security radar ([https://newsletter.ricomanifesto.com/](https://newsletter.ricomanifesto.com/))

## Active Exploitation Signals

Signals fuse deterministic public catalogs (CISA KEV, ENISA EUVD, FIRST EPSS) with multi-source reporting velocity across the 14-day digest window. Tiers prioritize defender review and do not assert unverified compromise.

- **CVE-2026-138442** (Going Wild (Mass Exploitation)): 3 publishers (7d) | MDR: CISA Cybersecurity Advisories, SOCRadar | CISA KEV | ENISA EUVD Exploited | EPSS 76.9% | CVSS 9.3 Pre-Auth | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds Two Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-a05aa314a345); [SOCRadar: ServiceNow AI Platform Sandbox Escape Exploited for Code Execution](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-ce2f32877f64); [The Hacker News: Critical ServiceNow AI Platform Bug Exploited in Attacks Allows Unauthenticated Code Execution](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-c2b894121577)
  - Discovery leads (unverified): [cisasurvey.gov1.qualtrics.com: KEV Nomination Form](https://cisasurvey.gov1.qualtrics.com/jfe/form/SV_1Zwu52kgK2OYf3w) (primary_research_lead)
- **CVE-2026-145459** (Confirmed Active Exploitation): 3 publishers (7d) | MDR: CISA Cybersecurity Advisories, SOCRadar | CISA KEV | ENISA EUVD Exploited | EPSS 30.9% | CVSS 7.0 | Active exploitation reported | Supporting items: [SOCRadar: CVE-2026-145459: Apple MobileBackup Zero-Day Exploited](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-416e796516aa); [CISA Cybersecurity Advisories: CISA Adds Two Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-a05aa314a345); [The Hacker News: Apple Patches iPhone Zero-Day Vulnerability Suspected of Exploitation in Targeted Attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-1275d9a358d9)
  - Discovery leads (unverified): [9to5mac.com: reporting](https://9to5mac.com/2026/12/15/icloud-private-relay-privacy-failure-is-back-in-ios-27-3/) (primary_research_lead); [cisasurvey.gov1.qualtrics.com: KEV Nomination Form](https://cisasurvey.gov1.qualtrics.com/jfe/form/SV_1Zwu52kgK2OYf3w) (primary_research_lead); [cyberscoop.com: reporting](https://cyberscoop.com/apple-patches-ios-27-3-1-zero-day-cve-2026-145459-mobilebackup/) (primary_research_lead); [support.apple.com: security notes](https://support.apple.com/en-us/150281) (primary_research_lead)

## Briefing Items

### 1. [InfraTrust warns of exploited network device flaws, AI-powered attacks](https://www.bleepingcomputer.com/news/security/infratrust-warns-of-exploited-network-device-flaws-ai-powered-attacks/)

- Source: Bleeping Computer | Published: 2026-12-23T15:00:10.000Z | Severity: Elevated | Anchor: [#reporting-4458228db716](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-4458228db716) | Categories: AI Security, Exploitation, Vulnerability
- Summary: Eclypsium's December InfraTrust report warns of attacks targeting network appliances from Fortinet, F5, Cisco, and Palo Alto Networks, as threat actors increasingly use AI agents to exploit vulnerabilities…
- Earlier related coverage (30d): [Palo Alto Networks warns of Fragnesia flaw exploited in PAN-OS attacks](https://sentrydigest.ricomanifesto.com/archive/2026-11-26/#reporting-85d71203b57c) (28d earlier, 2026-11-26, related: Alto, Palo); [New Palo Alto Networks PAN-OS flaw actively targeted in attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-d9c92f87278d) (13d earlier, 2026-12-11, related: Alto, Palo); [Palo Alto Networks Warns of Exploited PAN-OS SAML Flaw That Can Disrupt Firewalls](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-7439ef6d511e) (13d earlier, 2026-12-10, related: Alto, Palo)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 2. [Game marketplace itch.io discloses data breach affecting early users](https://www.bleepingcomputer.com/news/security/game-marketplace-itchio-discloses-data-breach-affecting-early-users/)

- Source: Bleeping Computer | Published: 2026-12-23T13:54:39.000Z | Severity: Critical | Anchor: [#reporting-a47d002bb0a2](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-a47d002bb0a2) | Categories: Data Breach
- Summary: Indie game marketplace itch.io disclosed a data breach after hackers stole information on accounts registered before April 2015 and website source code from an older server…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 3. [DigiCert Breach: QuickFetch Card Skimmer Found on Shopping Cart via OneLink](https://socradar.io/blog/digicert-breach-quickfetch-card-skimmer/)

- Source: SOCRadar | Published: 2026-12-23T13:10:35.000Z | Severity: Critical | Anchor: [#reporting-4c5b0d61e6a9](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-4c5b0d61e6a9) | Categories: Data Breach
- Summary: On December 22, 2026, security researchers found a card skimmer on the shopping cart of DigiCert, which sells the certificates websites use for secure connections. The code reached the checkout through OneLink, a translation service from TransPerfect, and the researchers attribute it to a group they track as QuickFetch. The same group altered scripts that…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 4. [DNSSEC Flaw Let Attackers Trick Major DNS Resolvers Into Authenticating Forged Answers](https://thehackernews.com/2026/12/dnssec-flaw-let-attackers-trick-major.html)

- Source: The Hacker News | Published: 2026-12-23T12:56:04.000Z | Severity: Elevated | Anchor: [#reporting-c15c7b001566](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-c15c7b001566) | Categories: Vulnerability
- Summary: A flaw in DNSSEC validation allowed three widely used DNS resolvers, BIND, Knot Resolver, and PowerDNS Recursor, to return forged addresses for nonexistent names and mark the answers as authenticated. An attacker needed only a DNSSEC-signed domain of their own to make a vulnerable resolver serve forged answers for nonexistent names in the parent zone above it, without intercepted traffic or…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 5. [CVE-2026-145459: Apple MobileBackup Zero-Day Exploited](https://socradar.io/blog/cve-2026-145459-apple-mobilebackup-zero-day/)

- Source: SOCRadar | Published: 2026-12-23T12:23:01.000Z | Severity: Critical | Anchor: [#reporting-416e796516aa](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-416e796516aa) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-145459
- Summary: Apple has patched a MobileBackup zero-day that it says may have been exploited in an “extremely sophisticated attack against specific targeted individuals.” Tracked as CVE-2026-145459, the flaw may let a maliciously crafted SQLite database lead to arbitrary code execution on iPhones and iPads. The fix shipped in iOS 27.3.1 and iPadOS 27.3.1 on December 21…
- Earlier related coverage (30d): [Apple Patches iPhone Zero-Day Vulnerability Suspected of Exploitation in Targeted Attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-1275d9a358d9) (1d earlier, 2026-12-22, same CVE: CVE-2026-145459)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-145459)](https://sentryinsight.ricomanifesto.com/reports/2026-12-23T122704Z.html#cve-2026-145459), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 6. [LeaderboardCoup Floods skills.sh With 10,000 Malicious AI Skills](https://socradar.io/blog/leaderboardcoup-skills-sh-malicious-ai-agent-skills/)

- Source: SOCRadar | Published: 2026-12-23T12:22:37.000Z | Severity: Monitor | Anchor: [#reporting-f053b55ca4ff](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-f053b55ca4ff) | Categories: AI Security
- Summary: A campaign tracked as LeaderboardCoup has filled skills.sh, Vercel’s public directory of AI agent skills, with about 10,000 malicious skills. The fakes copied the names of popular skills and climbed into the Hot and Trending lists. Each one told the user’s coding agent to run a “diagnostics” script that quietly downloaded a Windows infostealer. The…
- Earlier related coverage (30d): [Nearly 5,000 Fake AI Agent Skills Flood skills.sh Rankings to Spread a Windows Infostealer](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-2d8286c6ac5c) (2d earlier, 2026-12-21, related: Vercel, skills.sh)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 7. [548 Linux Kernel CVEs Land in One Day, Led by 14-Year-Old Local Kernel Memory Read Vulnerability](https://thehackernews.com/2026/12/548-linux-kernel-cves-land-in-one-day.html)

- Source: The Hacker News | Published: 2026-12-23T12:16:48.000Z | Severity: Elevated | Anchor: [#reporting-48b1fa654dd5](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-48b1fa654dd5) | Categories: Vulnerability
- Summary: The Linux kernel project announced 548 CVEs in a single day yesterday, 71% more than in the previous two weeks combined. Among them is a 14-year-old flaw in the TUN network driver that allows an unprivileged local user to read kernel memory on systems that allow that user to create the namespaces and virtual network devices the attack requires. The fix is already in the stable kernels released…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 8. [Redis Confirms Stolen Credentials Were Used to Gain Unauthorized Access After Breach](https://thehackernews.com/2026/12/redis-confirms-stolen-credentials-were.html)

- Source: The Hacker News | Published: 2026-12-23T12:09:21.000Z | Severity: Critical | Anchor: [#reporting-d8c3119d64c6](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-d8c3119d64c6) | Categories: Data Breach, Identity
- Summary: Credentials exposed in last week's breach of Redis's development systems have been used to gain unauthorized access, the company said yesterday. It has restricted the access it found, is still seeing attempts to use the exposed credentials, and has identified no additional affected customers. Which systems the credentials unlocked, when the access began, and who was behind it remain…
- Earlier related coverage (30d): [Redis suffers security breach exposing customer database backups](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-e4ecb6da9d95) (6d earlier, 2026-12-17, related: Redis); [Redis GitHub Breach: Hijacked Accounts Dump CI Secrets](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-b6273f0d618b) (6d earlier, 2026-12-17, related: Redis)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 9. [It’s 10 p.m. Do you know what your crypto is doing?](https://blog.trailofbits.com/2026/12/23/its-10-p.m.-do-you-know-what-your-crypto-is-doing/)

- Source: Trail of Bits | Published: 2026-12-23T12:00:00.000Z | Severity: Monitor | Anchor: [#reporting-f362ecab27a7](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-f362ecab27a7) | Categories: Cryptography
- Summary: Before you can migrate to post-quantum cryptography, you need to know which cryptographic algorithms your code uses. Today we’re releasing Cryptogrep, a static analysis tool that finds and inventories cryptographic use across an entire codebase. It lets you identify use of 256-bit elliptic curve cryptography or non-post-quantum cryptography and builds a CycloneDX inventory for your codebase. Cryptogrep supports 26 libraries across nine languages, including Go, Java, Kotlin, JavaScript, TypeScript, Python, Swift, C, and C++. Answering the call to accelerate post-quantum migration On December 2, the NSA released new guidance urging US companies to accelerate their transition to post-quantum cryptography. On December 5, OpenAI and Anthropic released a joint statement confirming that both labs had independently identified previously unknown weaknesses in cryptographic algorithms used to secure the internet. Together, they urged developers to migrate to post-quantum primitives that do not share these weaknesses. However, migrating to quantum-safe alternatives is a multi-step process and requires an up-to-date inventory of the cryptographic code running in your systems. Reviewing internal codebases for cryptographic use is time-consuming and error-prone, and determining which algorithms are vulnerable to quantum attackers requires domain-specific expertise. Why we made Cryptogrep We built Cryptogrep to expedite this work. Cryptogrep searches an entire codebase for calls to known cryptographic libraries and accesses to cryptographic variables like keys and domain parameters. It records these and outputs the results to stdout as a report. You can also produce the inventory as JSON (which can be passed to downstream tools and agents), SARIF (for use with GitHub code scanning), or a CycloneDX cryptographic bill of materials (CBOM), which represents a point-in-time inventory of all cryptography used in the codebase. Here is an example of running Cryptogrep to find instances of ChaCha20 and XChaCha20 in the Go implementation of the WireGuard VPN. Cryptogrep attempts to classify each cryptographic use by its algorithm (e.g., AES-256, SHA-256, or ChaCha20-Poly1305) and operation (e.g., encrypt, decrypt, sign, or verify), and also displays the corresponding key size when this is known. Figure 1: Cryptogrep finding uses of ChaCha20 and XChaCha20 in the Go implementation of the WireGuard VPN We can also use Cryptogrep to identify uses of non-post-quantum secure algorithms. WireGuard relies on the X25519 key exchange, which is not post-quantum secure. This is correctly flagged by the quantum-vulnerable policy, which ships with Cryptogrep. Figure 2: quantum-vulnerable flags use of a non-post-quantum-secure algorithm Cryptographic uses where the underlying algorithm is unknown are flagged separately to ensure nothing is missed. 26 libraries, nine languages, and counting Since Cryptogrep recognizes calls, types, and constants defined by commonly used cryptographic libraries, it only works with libraries that have already been cataloged. Today, the tool supports 26 libraries across nine different languages, including the following: Go: crypto, x/crypto, and Tink Java and Kotlin: JDK (java.security, javax.crypto, javax.net.ssl), Bouncy Castle (including Spongy Castle), Android (Keystore, biometrics, TLS), AndroidX Security, and AndroidX Biometric JavaScript and TypeScript: Node.js (crypto, tls), Web Crypto (crypto.subtle), jsonwebtoken, and jose Python: the standard library (hashlib, hmac, secrets, ssl), cryptography, and bcrypt Swift: CryptoKit (also swift-crypto’s Crypto), Security, CommonCrypto, and CryptoExtras C and C++: OpenSSL, macOS/iOS CommonCrypto, Security, libsodium, Mbed TLS (including PSA Crypto), Windows CNG, and Windows CryptoAPI We’re planning to extend support for additional languages and libraries over the coming weeks and months. Build your cryptographic inventory Please download Cryptogrep, run it on your code, and tell us if it’s useful! If there is a library or language you use that is missing from the list of supported…
- Earlier related coverage (30d): [Schneider Electric Oracle Java SE and OpenJDK](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-5ea1c4d2f6bb) (15d earlier, 2026-12-08, related: JDK, Java); [CVE-2026-143945: Node.js 26 JSON.parse() Flaw Can Lead to RCE](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-d752d78b4b13) (5d earlier, 2026-12-18, related: JavaScript, Node.js)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 10. [Why Helpdesk Verification Has to Work Both Ways](https://thehackernews.com/2026/12/why-helpdesk-verification-has-to-work.html)

- Source: The Hacker News | Published: 2026-12-23T11:43:04.000Z | Severity: Monitor | Anchor: [#reporting-0d3d09ed0caa](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-0d3d09ed0caa)
- Summary: A Teams message arrives from "IT Service Desk." Teams marks the sender as external, but the request sounds routine. There's a problem with the employee's mailbox, and IT needs a quick remote session to fix it. Could they open Quick Assist and enter the code IT is about to send? Add the time pressure most social engineering relies on, and it's the kind of request that can catch even a careful…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 11. [Hackers Deploy DarkSword on News Sites to Steal iPhone Passwords, Messages and Crypto Wallets](https://thehackernews.com/2026/12/hackers-deploy-darksword-on-news-sites.html)

- Source: The Hacker News | Published: 2026-12-23T11:41:17.000Z | Severity: Elevated | Anchor: [#reporting-54049e9b12ca](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-54049e9b12ca) | Categories: Exploitation, Identity
- Summary: A cluster of nine news sites in the U.A.E., Turkey, Argentina, Venezuela, Nigeria, and Georgia has been observed serving the Coruna and DarkSword exploit chains. This includes the website of Khaleej Times ("khaleejtimes[.]com"), one of the Gulf's largest English-language newspapers and digital news outlets. "Add the ten media brands reached by November's Optimizely supply-chain attack…
- Earlier related coverage (30d): [UAE, Saudi Institutions Targeted by Hackers for Hire](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-2004ff012871) (6d earlier, 2026-12-17, related: Gulf, U.A.E)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 12. [Financial services giant Voya discloses data breach affecting advisors](https://www.bleepingcomputer.com/news/security/voya-financial-discloses-data-breach-exposing-financial-advisors-info/)

- Source: Bleeping Computer | Published: 2026-12-23T10:40:05.000Z | Severity: Critical | Anchor: [#reporting-0abda17ccc7f](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-0abda17ccc7f) | Categories: Data Breach
- Summary: American financial services company Voya Financial disclosed a data breach after attackers breached its online portals and stole the personal information of thousands of financial advisors…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 13. [Scylla Attacker Got Back In Using Stolen Credentials ScyllaDB Had Already Deleted From Jenkins](https://thehackernews.com/2026/12/scylla-attacker-got-back-in-using.html)

- Source: The Hacker News | Published: 2026-12-23T10:00:46.000Z | Severity: Critical | Anchor: [#reporting-06bbdc7dd299](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-06bbdc7dd299) | Categories: Cloud, Data Breach, Identity
- Summary: The attacker who broke into Scylla Cloud last week got back in on Saturday, using stolen credentials that ScyllaDB had already deleted from its Jenkins build server, according to NebuSec, the incident response firm the database company hired to investigate. The services that had issued those credentials still accepted them. The attacker got into the cloud database service last week through a…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 14. [ServiceNow warns of AI Platform zero-day exploited in attacks](https://www.bleepingcomputer.com/news/security/servicenow-warns-of-ai-platform-zero-day-exploited-in-attacks/)

- Source: Bleeping Computer | Published: 2026-12-23T09:34:17.000Z | Severity: Critical | Anchor: [#reporting-3380de9b3fc1](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-3380de9b3fc1) | Categories: AI Security, Exploitation, Vulnerability
- Summary: ServiceNow warned customers to patch a critical-severity zero-day vulnerability in its AI Platform that threat actors have been exploiting in the wild…
- Earlier related coverage (30d): [Critical ServiceNow AI Platform Bug Exploited in Attacks Allows Unauthenticated Code Execution](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-c2b894121577) (5d earlier, 2026-12-18, related: ServiceNow); [ServiceNow AI Platform Sandbox Escape Exploited for Code Execution](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-ce2f32877f64) (5d earlier, 2026-12-18, related: ServiceNow)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 15. [Man pleads guilty to laundering crypto stolen in $190 million heist](https://www.bleepingcomputer.com/news/security/man-pleads-guilty-to-laundering-crypto-stolen-in-190-million-heist/)

- Source: Bleeping Computer | Published: 2026-12-23T08:30:49.000Z | Severity: Monitor | Anchor: [#reporting-4dd3bd62ddb0](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-4dd3bd62ddb0)
- Summary: A dual Israeli-Russian citizen has pleaded guilty to laundering nearly $3 million he stole in August 2022 in the Nomad Bridge cryptocurrency heist, one of the largest hacks in DeFi (decentralized finance) history…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 16. [Wireshark's Process Metadata Capture, (Wed, Dec 23rd)](https://isc.sans.edu/diary/rss/33650)

- Source: SANS Internet Storm Center | Published: 2026-12-23T08:24:03.000Z | Severity: Monitor | Anchor: [#reporting-cdfe5234e680](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-cdfe5234e680)
- Summary: Wireshark has a new feature: process metadata capture.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 17. [WhatsApp Begins Rolling Out Hybrid Post-Quantum Encryption for One-on-One Chats](https://thehackernews.com/2026/12/whatsapp-begins-rolling-out-hybrid-post.html)

- Source: The Hacker News | Published: 2026-12-23T08:21:46.000Z | Severity: Monitor | Anchor: [#reporting-c64642f5acc6](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-c64642f5acc6) | Categories: Cryptography
- Summary: WhatsApp has begun rolling out hybrid post-quantum protection for the end-to-end encryption of one-on-one chats on mobile and the web, parent company Meta said on Monday. The upgrade pairs the existing encryption with newer methods designed to withstand future quantum computers. The risk it addresses is that chats recorded today could be decrypted years from now. Those chats are encrypted…
- Earlier related coverage (30d): [WhatsApp Rolls Out On-Device Scam Detection With End-to-End Encryption Preserved](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-63908ac8f9c0) (15d earlier, 2026-12-08, related: WhatsApp); [WhatsApp to Force iPhone Users to Update iOS as Website-Based Malware Attacks Spread](https://sentrydigest.ricomanifesto.com/archive/2026-12-01/#reporting-c703e7c4e607) (22d earlier, 2026-12-01, related: WhatsApp); [India Orders WhatsApp, Telegram, and Signal to Bind Accounts to SIMs From January 2027](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-7adcdbc751aa) (9d earlier, 2026-12-14, related: WhatsApp)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 18. [Hackers Behind Ivanti Breach Signed In to Microsoft Tenants Using App Secrets They Created](https://thehackernews.com/2026/12/hackers-behind-ivanti-breach-signed-in.html)

- Source: The Hacker News | Published: 2026-12-23T08:06:55.000Z | Severity: Critical | Anchor: [#reporting-6ecc14606646](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-6ecc14606646) | Categories: Cloud, Data Breach, Identity
- Summary: Attackers who gained access to customers' Microsoft environments using credentials stolen from Ivanti's cloud service desk created their own secrets for other applications there and signed in with them, Microsoft said. That means replacing the stolen credentials alone can leave the attackers a way back in. The company matched key IDs recorded in later successful sign-ins to client secrets that…
- Earlier related coverage (30d): [Microsoft Links Ivanti Credential Abuse to Suspected AI-Assisted Storm-3429 Campaign](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-03e08597eded) (1d earlier, 2026-12-22, related: Ivanti); [Ivanti Takes Cloud ITSM Offline After Attackers Use Stolen Credentials to Access Microsoft 365](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-7bc89b367315) (2d earlier, 2026-12-22, related: Ivanti); [Ivanti, SAP, and WatchGuard Patch Critical Flaws, Including Three CVSS 10.0 Bugs Requiring No Login](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-336e0ce7e8e4) (14d earlier, 2026-12-09, related: Ivanti)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 19. [Storm-3429 uses AOFs and targets Ivanti integration credentials for Microsoft Graph reconnaissance and mailbox access](https://www.microsoft.com/en-us/security/blog/2026/12/22/storm-3429-aofs-targets-ivanti-integration-credentials-microsoft-graph-reconnaissance-mailbox-access/)

- Source: Microsoft Security | Published: 2026-12-23T03:35:12.000Z | Severity: Elevated | Anchor: [#reporting-929ffc98f1f0](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-929ffc98f1f0) | Categories: Identity
- Summary: Storm-3429 used valid Ivanti-linked app secrets to sign in to Microsoft Entra tenants and search mailboxes. Learn how to investigate, contain, and recover. The post Storm-3429 uses AOFs and targets Ivanti integration credentials for Microsoft Graph reconnaissance and mailbox access appeared first on Microsoft Security Blog.
- Earlier related coverage (30d): [Microsoft Links Ivanti Credential Abuse to Suspected AI-Assisted Storm-3429 Campaign](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-03e08597eded) (1d earlier, 2026-12-22, related: Entra, Ivanti, Storm-3429); [Ivanti Takes Cloud ITSM Offline After Attackers Use Stolen Credentials to Access Microsoft 365](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-7bc89b367315) (2d earlier, 2026-12-22, related: Ivanti); [Attackers Target Ivanti ITSM Just One Day After Patch Released for CVSS 10.0 RCE Flaw](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-37d2927d0d82) (13d earlier, 2026-12-10, related: Ivanti)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 20. [Defending against a critical JSON.parse vulnerability in Node.js](https://www.microsoft.com/en-us/security/blog/2026/12/22/defending-against-critical-json-parse-vulnerability-node-js/)

- Source: Microsoft Security | Published: 2026-12-23T02:43:08.000Z | Severity: Elevated | Anchor: [#reporting-91b1498e9375](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-91b1498e9375) | Categories: Vulnerability | CVEs: CVE-2026-143945
- Summary: CVE-2026-143945 lets unauthenticated attackers crash Node.js apps and, under specific conditions, run code. Learn how to find, patch, and protect affected apps. The post Defending against a critical JSON.parse vulnerability in Node.js appeared first on Microsoft Security Blog.
- Earlier related coverage (30d): [CVE-2026-143945: Node.js 26 JSON.parse() Flaw Can Lead to RCE](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-d752d78b4b13) (5d earlier, 2026-12-18, same CVE: CVE-2026-143945); [Critical Node.js 26 JSON.parse Flaw Could Allow Unauthenticated Remote Code Execution](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-af1fcb95c075) (6d earlier, 2026-12-17, related: JSON.parse, Node.js)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 21. [ISC Stormcast For Wednesday, December 23rd, 2026 https://isc.sans.edu/podcastdetail/10230, (Wed, Dec 23rd)](https://isc.sans.edu/diary/rss/33652)

- Source: SANS Internet Storm Center | Published: 2026-12-23T02:00:02.000Z | Severity: Monitor | Anchor: [#reporting-8e485a1889e4](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-8e485a1889e4)
- Summary: (c) SANS Internet Storm Center. https://isc.sans.edu Creative Commons Attribution-Noncommercial 3.0 United States License.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 22. [A Valid Signature in the Wrong Zone: DNSSEC Insights From ACM CCS 2026, DNS-OARC 47 and IETF 127](https://unit42.paloaltonetworks.com/dnssec-insights-acm-ccs-2026/)

- Source: Unit 42 | Published: 2026-12-22T23:00:48.000Z | Severity: Monitor | Anchor: [#reporting-a4f27b69839e](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-a4f27b69839e)
- Summary: Analyzing DNSSEC RFCs together reveals hidden cache flaws that let attackers forge validated DNS answers, prompting fixes across major resolvers. The post A Valid Signature in the Wrong Zone: DNSSEC Insights From ACM CCS 2026, DNS-OARC 47 and IETF 127 appeared first on Unit 42.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 23. [Insurance giant Sompo warns of breach exposing 27.6 million records](https://www.bleepingcomputer.com/news/security/insurance-giant-sompo-warns-of-breach-exposing-276-million-records/)

- Source: Bleeping Computer | Published: 2026-12-22T22:32:06.000Z | Severity: Critical | Anchor: [#reporting-f3449fcf073e](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-f3449fcf073e) | Categories: Data Breach
- Summary: Sompo Japan Insurance said a cybersecurity incident disclosed earlier this month may have exposed up to 27.57 million customer data records…
- Earlier related coverage (30d): [Insurance giant MetLife discloses breach of groups benefits portals](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-2b42c6c24332) (6d earlier, 2026-12-16, related: Insurance)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 24. [Alleged ShinyHunters Members, BreachForums Founders Indicted](https://www.darkreading.com/cyberattacks-data-breaches/alleged-shinyhunters-hackers-breachforums-founders-indicted)

- Source: Dark Reading | Published: 2026-12-22T22:27:55.000Z | Severity: Critical | Anchor: [#reporting-a9e7537bd023](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-a9e7537bd023) | Categories: Ransomware
- Summary: Two French nationals will face trial for allegedly playing key roles in ShinyHunters' extortion schemes and running the BreachForums cybercrime marketplace.
- Earlier related coverage (30d): [Alleged ShinyHunters Members Indicted as Murder-for-Hire Details Emerge](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-b5adacb2321c) (1d earlier, 2026-12-22, related: ShinyHunters); [ShinyHunters claims to return after FBI arrests, uses old PGP keys as proof](https://sentrydigest.ricomanifesto.com/archive/2026-11-24/#reporting-9078000bd51b) (28d earlier, 2026-11-24, related: ShinyHunters); [ShinyHunters Suspect Accused of Plotting to Kill Former Google Researcher and Ex-Group Member](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-337447373090) (1d earlier, 2026-12-22, related: ShinyHunters)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 25. [Critical Mirth Connect vulnerability exploited](https://fieldeffect.com/blog/critical-mirth-connect-vulnerability-exploited)

- Source: Field Effect | Published: 2026-12-22T22:11:01.000Z | Severity: Critical | Anchor: [#reporting-e1c6a0a38ef9](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-e1c6a0a38ef9) | Categories: Exploitation, Identity, Vulnerability | CVEs: CVE-2026-128050
- Summary: At a glance: On December 22, 2026, reported exploitation of CVE-2026-128050, a critical vulnerability affecting Mirth Connect, BridgeLink, and Open Integration Engine. The first observed exploitation occurred less than 13 hours after public disclosure. Threat actors are exploiting default administrator credentials to execute commands on vulnerable healthcare integration servers. Observed activity includes system reconnaissance, credential discovery, and attempted connections to cryptocurrency mining infrastructure. Mirth Connect versions earlier than 4.7.0, BridgeLink versions earlier than 26.3.1, and Open Integration Engine versions 4.6.0 and earlier are affected. Exploitation depends on unchanged default credentials and network access to the management interface.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 26. [Identity Security 2027: Four Predictions and Recommendations](https://www.darkreading.com/identity-access-management-security/identity-security-2027-four-predictions-and-recommendations)

- Source: Dark Reading | Published: 2026-12-22T21:30:16.000Z | Severity: Elevated | Anchor: [#reporting-674cefa5fe43](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-674cefa5fe43) | Categories: AI Security, Identity
- Summary: Agentic AI adoption, IGA mid-market expansion, SOC-identity team collaboration, and identity platform consolidation - my identity security predictions for the New Year.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 27. [Hackers breach Microsoft Cloud Partner environments at Dicker Data](https://www.bleepingcomputer.com/news/security/hackers-breach-microsoft-cloud-partner-environments-at-dicker-data/)

- Source: Bleeping Computer | Published: 2026-12-22T21:25:12.000Z | Severity: Critical | Anchor: [#reporting-f3f81b378d71](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-f3f81b378d71) | Categories: Cloud, Data Breach
- Summary: Dicker Data, one of the largest technology distributors in Australia, confirmed that hackers breached its Microsoft Cloud Solution Provider (CSP) management environments and accessed several tenancies…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 28. [Introducing Autonomous WAF: The attack is in the pattern](https://blog.cloudflare.com/autonomous-waf/)

- Source: Cloudflare Security | Published: 2026-12-22T20:50:57.000Z | Severity: Monitor | Anchor: [#reporting-e12c09c1f45a](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-e12c09c1f45a) | Categories: AI Security
- Summary: AI agents probe applications with requests that look harmless one at a time. Autonomous WAF watches how a zone's traffic behaves over minutes, spots attack campaigns and anomalies, and recommends a rule to stop them. It’s available in closed beta and will be an optional feature of Cloudflare WAF.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 29. [Zero-Click RCE Chain Opens Devices to Takeover via Google Messages](https://www.darkreading.com/mobile-security/zero-click-rce-chain-devices-takeover-google-messages)

- Source: Dark Reading | Published: 2026-12-22T19:22:06.000Z | Severity: Elevated | Anchor: [#reporting-320c4a6b64f2](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-320c4a6b64f2) | Categories: Vulnerability
- Summary: A researcher chained a path traversal flaw with a number of issues in Google Messages to achieve remote code execution without any user interaction.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 30. [German police investigate teen behind AI-built Prime Market drug platform](https://www.bleepingcomputer.com/news/legal/german-police-investigate-teen-behind-ai-built-prime-market-drug-platform/)

- Source: Bleeping Computer | Published: 2026-12-22T18:50:58.000Z | Severity: Monitor | Anchor: [#reporting-93602a7abf7a](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-93602a7abf7a) | Categories: AI Security
- Summary: German authorities have identified a teenager suspected of operating the Prime Market darkweb platform for selling drugs that was developed using AI agents…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 31. [Hacker Breaches W3C via Critical HTML Validator Flaw, Steals Account Password Hashes](https://thehackernews.com/2026/12/hacker-breaches-w3c-via-critical-html.html)

- Source: The Hacker News | Published: 2026-12-22T17:42:41.000Z | Severity: Elevated | Anchor: [#reporting-103d800d193f](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-103d800d193f) | Categories: Identity, Vulnerability
- Summary: The World Wide Web Consortium (W3C), the web standards organization, has reset every account password after an attacker broke into its network through its public HTML validator and copied its store of hashed account passwords, the organization said yesterday. The attacker got in late last week and moved through internal systems for 32 hours before being cut off. The attacker also read or…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 32. [New Demon Cookies Phishing Kit Enables Microsoft 365 Account Takeover Despite MFA](https://thehackernews.com/2026/12/new-demon-cookies-phishing-kit-enables.html)

- Source: The Hacker News | Published: 2026-12-22T17:31:20.000Z | Severity: Elevated | Anchor: [#reporting-4ec7d1bac5d1](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-4ec7d1bac5d1) | Categories: Identity
- Summary: Cybersecurity researchers have disclosed details of a previously unreported adversary-in-the-middle (AitM) phishing kit called Demon Cookies that's used to steal access to Microsoft 365 accounts even with multi-factor authentication (MFA) enabled. The discovery, reported by ZeroBEC, comes after it identified a phishing campaign on December 11, 2026, disguised as an Adobe Sign request lure…
- Earlier related coverage (30d): [Hostile Harbor Phishing Kit: Scripted Account Takeover | Huntress](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-e5dc5938f3f6) (8d earlier, 2026-12-14, related: AitM, MFA); [How Hackers Exploit MFA: Webinar Reveals Lessons From 6,000 Real-World Attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-03/#reporting-3f77abe57151) (19d earlier, 2026-12-03, related: MFA); [Microsoft rolls out Entra ID MFA checks to block automated fraud](https://sentrydigest.ricomanifesto.com/archive/2026-12-01/#reporting-7e47f8e33ee4) (21d earlier, 2026-12-01, related: MFA)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 33. [CVE-2026-113805, CVE-2026-113806, CVE-2026-113807: Cloud Inventory / ScanWorkX / Multiple CVEs](https://www.rapid7.com/blog/post/ve-cve-2026-113805-cve-2026-113806-cve-2026-113807-cloud-inventory-scanworkx)

- Source: Rapid7 | Published: 2026-12-22T17:17:56.000Z | Severity: Elevated | Anchor: [#reporting-e075e7e39ca8](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-e075e7e39ca8) | Categories: Cloud, Malware, Vulnerability | CVEs: CVE-2026-113805, CVE-2026-113806, CVE-2026-113807
- Summary: Overview While performing continuous red-teaming exercises through Vector Command, Rapid7 Intelligence discovered three vulnerabilities in the ScanWorkX software: an unauthenticated deserialization leading to RCE, an unauthenticated arbitrary file write, and an unauthenticated directory read. Product description ScanWorkX is a barcode-driven warehouse solution to help facilitate production picking operations. Impact The main deserialization vulnerability allows for an unauthenticated attacker to submit a crafted packet to the ScanWorkX service running on port 20001 to trigger code execution in the context of the service account running the ScanWorkX service on the host. Additionally, the file write vulnerability allows an unauthenticated attacker to write any arbitrary file type to the server. The directory read also allows unauthenticated attackers to list directory contents on the server. Credit This vulnerability was discovered by Jared Carpenter, Security Consultant at Rapid7, and is being disclosed in accordance with Rapid7's vulnerability disclosure policy. Technical analysis CVE-2026-113805: Deserialization via ‘GetLabelArchive’ function leading to potential RCE Root cause: The handler deserializes attacker-controlled bytes with BinaryFormatter, an inherently unsafe serializer, with no type restriction and no authentication. The dispatcher routes to it by element name alone, so the sink is pre-authentication. Relevant decompiled code A crafted XML document structure can be submitted to the ScanWorkX service running on port 20001. A user can include a serialized payload in the XML document’s body targeting the label archive loading functionality. The submitted XML document containing the serialized payload flows through three functions across two assemblies: the network dispatcher in Listener.dll, and the archive loader plus its deserialization helper in AXInterface.dll. Each is shown separately below. 1. Listener.dll - NetworkListener.Listener.GetLabelArchive(XmlDocument) private XmlDocument GetLabelArchive(XmlDocument requestDoc) { XmlElement xmlElement = requestDoc.GetElementsByTagName("LabelArchive")[0] as XmlElement; // [1] SerializeLabelData serializeLabelData = LabelArchive.Load(xmlElement.InnerText); // [2] return requestDoc; } At [1], the handler pulls the attacker-supplied inner text of the element straight out of the request. At [2], it passes that text into LabelArchive.Load. 2. AXInterface.dll - AXInterface.LabelArchive.Load(string) public static SerializeLabelData Load(string serializedData) // [3] { return (SerializeLabelData)StringToObject(serializedData); } At [3], Load is a thin pass-through. It forwards the attacker string directly to StringToObject and casts the result, adding no validation of its own. 3. AXInterface.dll - AXInterface.LabelArchive.StringToObject(string) public static object StringToObject(string base64EncodedValue) { byte[] array = Convert.FromBase64String(base64EncodedValue); // [4] using MemoryStream memoryStream = new MemoryStream(array, 0, array.Length); memoryStream.Write(array, 0, array.Length); memoryStream.Position = 0L; return new BinaryFormatter().Deserialize(memoryStream); // [5] <-- SINK } At [4], StringToObject base64-decodes the attacker string into a byte array and wraps it in a MemoryStream. At [5], those attacker-controlled bytes are handed to BinaryFormatter().Deserialize with no SerializationBinder or type restriction. The object graph is instantiated from attacker data, triggering a gadget chain and remote code execution as the service account. Vulnerability flow below: CVE-2026-113806: Arbitrary file write via ‘DropLabelFile’ function Root cause: The handler writes a file to a fully attacker-controlled path with fully attacker-controlled contents, with no authentication and no validation or canonicalization of the destination path (no base-directory restriction, no traversal check, no extension enforcement). Relevant decompiled code // NetworkListener.Listener.DropLabelFile(XmlDocument) string innerText = (requestDoc.GetElementsByTagName("DropLabel")[0] as…
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-113805)](https://sentryinsight.ricomanifesto.com/reports/2026-12-23T122704Z.html#cve-2026-113805), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 34. [Lessons from the front lines: Defending against AI-powered cyber attacks](https://blog.cloudflare.com/defending-against-ai-powered-cyber-attacks/)

- Source: Cloudflare Security | Published: 2026-12-22T17:10:18.000Z | Severity: Monitor | Anchor: [#reporting-4d01301b1d80](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-4d01301b1d80) | Categories: AI Security
- Summary: Incident response calls have jumped 3,000% since December 1 as attackers deploy agentic frameworks against non-production sites, APIs, and stolen tokens. Here is how those attacks unfold and how to block them.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 35. [Vercel removes 9,100 malicious AI skills stealing Windows credentials](https://www.bleepingcomputer.com/news/security/vercel-removes-9-100-malicious-ai-skills-stealing-windows-credentials/)

- Source: Bleeping Computer | Published: 2026-12-22T16:32:08.000Z | Severity: Elevated | Anchor: [#reporting-bf5cae539fd5](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-bf5cae539fd5) | Categories: AI Security, Identity, Malware
- Summary: Threat actors flooded the top of Vercel's skills.sh rankings with thousands of malicious AI agent skills designed to deliver Windows malware that steals browser data, cryptocurrency wallets, and Steam and Roblox sessions…
- Earlier related coverage (30d): [Nearly 5,000 Fake AI Agent Skills Flood skills.sh Rankings to Spread a Windows Infostealer](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-2d8286c6ac5c) (1d earlier, 2026-12-21, related: Vercel, skills.sh)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 36. [USPS confirms cyberattack after 'The Cabal' claims data theft](https://www.bleepingcomputer.com/news/security/usps-confirms-cyberattack-after-the-cabal-claims-data-theft/)

- Source: Bleeping Computer | Published: 2026-12-22T15:36:47.000Z | Severity: Critical | Anchor: [#reporting-2b58a55869d5](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-2b58a55869d5) | Categories: Data Breach, Ransomware
- Summary: The United States Postal Service (USPS) has confirmed a cybersecurity incident after a data theft extortion group known as The Cabal claimed to have stolen customer, employee, and financial data from the agency…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 37. [Hackers Abuse PyMilvus Release Pipeline to Target Cloud and AI Developer Credentials](https://thehackernews.com/2026/12/hackers-abuse-pymilvus-release-pipeline.html)

- Source: The Hacker News | Published: 2026-12-22T14:53:38.000Z | Severity: Elevated | Anchor: [#reporting-cff8b466aade](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-cff8b466aade) | Categories: AI Security, Cloud, Identity, Supply Chain
- Summary: Cybersecurity researchers have disclosed a software supply chain attack targeting PyMilvus, the official Python SDK for Zilliz's open-source Milvus vector database. According to reports from Aikido, Endor Labs, JFrog, OX Security, SafeDep, Socket, and StepSecurity, version 3.0.6 of the PyPI package has been found to ship with a buggy credential stealer through the project's own release…
- Earlier related coverage (30d): [8 Malicious PyPI Packages Use Python Dependencies as Keys to Unlock Hidden Malware](https://sentrydigest.ricomanifesto.com/archive/2026-12-03/#reporting-1d02f67ec82d) (19d earlier, 2026-12-03, related: PyPI, Python)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 38. [Ivanti ITSM Breach: Storm-3429 Hits Microsoft 365 Tenants](https://socradar.io/blog/ivanti-itsm-breach-storm-3429-microsoft-365/)

- Source: SOCRadar | Published: 2026-12-22T12:55:12.000Z | Severity: Critical | Anchor: [#reporting-604c22e2cbe7](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-604c22e2cbe7) | Categories: Cloud, Data Breach
- Summary: Attackers broke into Ivanti’s cloud-hosted IT Service Management (ITSM) platform, obtained the integration secrets customers had stored there and used them to sign in to customers’ Microsoft 365 tenants. Microsoft tracks the activity as Storm-3429 and says the actor searched mailboxes and established persistent access. Ivanti has suspended every cloud ITSM environment worldwide while customers…
- Earlier related coverage (30d): [Ivanti Takes Cloud ITSM Offline After Attackers Use Stolen Credentials to Access Microsoft 365](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-7bc89b367315) (1d earlier, 2026-12-22, related: ITSM, Ivanti); [Attackers Target Ivanti ITSM Just One Day After Patch Released for CVSS 10.0 RCE Flaw](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-37d2927d0d82) (12d earlier, 2026-12-10, related: ITSM, Ivanti); [Ivanti, SAP, and WatchGuard Patch Critical Flaws, Including Three CVSS 10.0 Bugs Requiring No Login](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-336e0ce7e8e4) (13d earlier, 2026-12-09, related: ITSM, Ivanti)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 39. [Archetyp dark web marketplace admin gets nine years in prison](https://www.bleepingcomputer.com/news/security/archetyp-dark-web-marketplace-admin-gets-nine-years-in-prison/)

- Source: Bleeping Computer | Published: 2026-12-22T12:17:34.000Z | Severity: Monitor | Anchor: [#reporting-3e2165c83fe6](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-3e2165c83fe6)
- Summary: The founder of Archetyp Market, the world's largest dark web drug marketplace before its shutdown in June 2025, was sentenced to nine years in prison in Germany on Thursday…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 40. [Anthropic and OpenAI Launch New AI Models With Stronger Offensive Cyber Capabilities](https://thehackernews.com/2026/12/anthropic-and-openai-launch-new-ai.html)

- Source: The Hacker News | Published: 2026-12-22T12:01:04.000Z | Severity: Monitor | Anchor: [#reporting-333b82c64546](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-333b82c64546) | Categories: AI Security
- Summary: Anthropic and OpenAI unveiled new artificial intelligence (AI) models with strong cybersecurity capabilities, days after Google released Gemini Titanium, its new frontier cybersecurity model. Anthropic, which unveiled Claude Opus 5.6 and Sonnet 5.6, said both models are major improvements over their predecessors, Claude Opus 5.5 and Sonnet 5.5. "Like previous models, Opus 5.6 and Sonnet 5.6…
- Earlier related coverage (30d): [Attackers Exploit Critical Vite Bug to Plant Backdoor Targeting Claude Code and Codex](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-7bb9572f2d6a) (8d earlier, 2026-12-14, related: Claude, Gemini); [Collaborating with Google DeepMind on Gemini Titanium, a frontier cybersecurity model](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-06e7a94b1632) (6d earlier, 2026-12-16, related: Gemini, Titanium)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 41. [Tophant's MopMonk Security LLM Lifts DeepSeek Score by 58% on ExploitGym](https://thehackernews.com/2026/12/tophants-mopmonk-security-llm-lifts.html)

- Source: The Hacker News | Published: 2026-12-22T12:00:00.000Z | Severity: Elevated | Anchor: [#reporting-02c455e249e0](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-02c455e249e0) | Categories: AI Security, Vulnerability
- Summary: Shanghai-based cybersecurity and AI security firm Tophant Technology has detailed the technical architecture and dual-use safeguards behind MopMonk-DS-1.0-Preview - a domain-specific large language model developed by its MopMonk AI research unit for offensive security, specifically engineered for authorized red-teaming, penetration testing, and automated binary and web vulnerability validation.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 42. [CISA Adds Two Known Exploited Vulnerabilities to Catalog](https://www.cisa.gov/news-events/alerts/2026/12/22/cisa-adds-two-known-exploited-vulnerabilities-catalog)

- Source: CISA Cybersecurity Advisories | Published: 2026-12-22T12:00:00.000Z | Severity: Critical | Anchor: [#reporting-a05aa314a345](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-a05aa314a345) | Categories: AI Security, Exploitation, Vulnerability | CVEs: CVE-2026-138442, CVE-2026-145459
- Summary: CISA has added two new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog, based on evidence of active exploitation. CVE-2026-138442 ServiceNow AI Platform Unsafe Reflection Vulnerability CVE-2026-145459 Apple iOS and iPadOS SQL Injection Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) listed in CISA’s KEV Catalog on publicly exposed assets that grant total control of the asset post-exploitation, while deferring action for lower-risk vulnerabilities. BOD 26-04 further establishes basic expectations for when agencies must check whether threat actors compromised the system before the patch was applied. While BOD 26-04 applies only to FCEB agencies, CISA encourages all organizations to adopt risk-based vulnerability management and prioritize remediation of KEV Catalog vulnerabilities. CISA will continue to add vulnerabilities to the catalog that meet the specified criteria. Aware of an exploited vulnerability not currently listed in the KEV Catalog? Submit it for potential addition through CISA’s KEV Nomination Form. Potential KEV additions must have a CVE ID, evidence of exploitation, and clear mitigation guidance.
- Earlier related coverage (30d): [Critical ServiceNow AI Platform Bug Exploited in Attacks Allows Unauthenticated Code Execution](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-c2b894121577) (4d earlier, 2026-12-18, same CVE: CVE-2026-138442); [ServiceNow AI Platform Sandbox Escape Exploited for Code Execution](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-ce2f32877f64) (4d earlier, 2026-12-18, same CVE: CVE-2026-138442)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-138442)](https://sentryinsight.ricomanifesto.com/reports/2026-12-23T122704Z.html#cve-2026-138442), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 43. [Escaping the Lean web editor's sandbox](https://blog.trailofbits.com/2026/12/22/escaping-the-lean-web-editors-sandbox/)

- Source: Trail of Bits | Published: 2026-12-22T12:00:00.000Z | Severity: Critical | Anchor: [#reporting-d01216ade4a6](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-d01216ade4a6) | Categories: Data Breach, Vulnerability
- Summary: We found a sandbox escape bug in Lean’s web editor that allows one user’s session to read messages created in another user’s session, breaking the editor’s intended isolation. The issue was caused by a missing flag in the editor’s sandbox configuration, which affected the interprocess communication (IPC) message queue. Lean fixed the bug last month by adding --unshare-ipc to the web editor’s Bubblewrap configuration, giving each sandbox its own IPC namespace. If your team uses Lean or shares it with other systems that run untrusted code on shared infrastructure, define what sandboxed sessions are allowed to share and test whether they can access private resources. We discovered this bug during a one-week Patch the Planet campaign for the Lean Focused Research Organization (FRO), using OpenAI’s GPT-5.6 Sol (via Daybreak Blue) and GPT-5.6 Cyber (via Daybreak Red) to find bugs in Lean 4 and its associated infrastructure. The campaign yielded other bugs, too, including some affecting Lean’s runtime, infrastructure, and tooling, most of which are now fixed. Overall, the bugs show that checking a Lean proof and safely running Lean code are distinct tasks, and that a correct proof doesn’t guarantee the security of the environment running the code. A missing flag left sessions sharing IPC Lean is both a programming language and a proof assistant; its kernel checks proofs, while its runtime executes Lean programs. When a user opens the Lean browser editor on live.lean-lang.org, the server launches a Bubblewrap sandbox containing a Lean language server for the user’s session. The editor uses Bubblewrap to isolate sessions, but the protections it provides depend on how the editor configures it. We demonstrated a breach of isolation between sessions, but not access to the host or elevated privileges. During our investigation, we found that the Bubblewrap launch script omitted the --unshare-ipc flag. Without this flag, separate Lean sandbox sessions could inherit the same IPC namespace and modify each other’s IPC objects. Here’s how we investigated the shared IPC namespace: First, we opened a session on live.lean-lang.org. In the editor, we wrote an ELF binary file to /tmp/lw-send in the session’s sandbox. The ELF binary creates a System V message queue with owner-only read/write permissions and an identifying key, 0x4c574d32 (Figures 1 and 2). Although the queue’s read and write permissions were restricted to its owner, another session could still read messages from the queue. Figure 2 shows the decompiled ELF payload from figure 1, and its message is “INTERCEPT_OK.” As shown in figure 1, we executed /tmp/lw-send and confirmed that the message was sent, with exit 0. Figure 1: Creating the message queue and sending the message Figure 2: Binary Ninja decompilation of the ELF payload from figure 1 Next, we opened another session and read /proc/sysvipc/msg, which lists the System V message queues visible in the shared IPC namespace. The queue had the same key as the one created in the first session: 1280789810, the decimal form of 0x4c574d32 (Figures 2 and 3). We noted the queue’s msqid listed from reading /proc/sysvipc/msg. Figure 3: In another session, listing the message queues in the shared IPC namespace We opened another session and peeked at the message sent from the first session (figure 1) by specifying the msqid shown in figure 3. PEEK=0 confirms the read succeeded (figures 4 and 5). The printed message is the hexadecimal form of “INTERCEPT_OK”, the message we sent in figure 1. Figure 4: In a separate session, we use the msqid from figure 3 to read the message sent from figure 1. The printed message output is “INTERCEPT_OK” in hexadecimal form. Figure 5: Binary Ninja decompilation of the ELF payload from figure 4 Lean’s web editor was meant to keep sessions isolated. In our test, the shared IPC namespace let one session read a message from a queue created by another. This demonstrated that the sandbox had failed and that one session could read data meant for another. We found bugs beyond the web editor Our review also found bu…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 44. [Ivanti shuts down ITSM cloud services after AI-driven cyberattack](https://www.bleepingcomputer.com/news/security/ivanti-suspends-itsm-cloud-environments-after-ai-powered-cyberattack/)

- Source: Bleeping Computer | Published: 2026-12-22T11:11:31.000Z | Severity: Monitor | Anchor: [#reporting-a975261c6ae6](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-a975261c6ae6) | Categories: AI Security, Cloud
- Summary: Ivanti suspended all IT Service Management (ITSM) cloud environments on Monday to respond to an AI-powered cyberattack that first affected the Washington (WAZ) data center region…
- Earlier related coverage (30d): [Ivanti Takes Cloud ITSM Offline After Attackers Use Stolen Credentials to Access Microsoft 365](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-7bc89b367315) (1d earlier, 2026-12-22, related: ITSM, Ivanti); [Ivanti, SAP, and WatchGuard Patch Critical Flaws, Including Three CVSS 10.0 Bugs Requiring No Login](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-336e0ce7e8e4) (13d earlier, 2026-12-09, related: ITSM, Ivanti); [Attackers Target Ivanti ITSM Just One Day After Patch Released for CVSS 10.0 RCE Flaw](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-37d2927d0d82) (12d earlier, 2026-12-10, related: ITSM, Ivanti)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 45. [Apple patches MobileBackup zero-day flaw exploited in attacks](https://www.bleepingcomputer.com/news/security/apple-patches-mobilebackup-zero-day-flaw-exploited-in-attacks/)

- Source: Bleeping Computer | Published: 2026-12-22T10:05:05.000Z | Severity: Critical | Anchor: [#reporting-274032c4af2c](https://sentrydigest.ricomanifesto.com/archive/2026-12-23/#reporting-274032c4af2c) | Categories: Exploitation, Vulnerability
- Summary: Apple has released security updates to fix a high-severity zero-day flaw exploited in "extremely sophisticated" targeted attacks against iOS devices…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)
