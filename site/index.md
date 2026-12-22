# SentryDigest

Clean Markdown twin of the current SentryDigest cybersecurity briefing.

- Canonical URL: https://sentrydigest.ricomanifesto.com/
- Issue Date: 2026-12-22
- Issue URL: https://sentrydigest.ricomanifesto.com/archive/2026-12-22/
- Last Updated: 2026-12-22T21:06:58.985Z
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
- Contributing sources: 15

- Krebs on Security: active (1 items)
- The Hacker News: active (14 items)
- Bleeping Computer: active (11 items)
- Dark Reading: active (4 items)
- CISA Cybersecurity Advisories: active (1 items)
- Google Project Zero: quiet (quiet for 4d, last contributed 2026-12-18T08:00:00.000Z)
- Microsoft Security: active (2 items)
- Cloudflare Security: active (2 items)
- Trail of Bits: active (1 items)
- SANS Internet Storm Center: active (2 items)
- SentinelOne Labs: quiet (quiet for 6d, last contributed 2026-12-16T14:00:00.000Z)
- Huntress: active (1 items)
- watchTowr Labs: stale (quiet for 46d, last contributed 2026-11-05T21:19:58.000Z)
- VulnCheck: active (1 items)
- SOCRadar: active (1 items)
- Rapid7: active (2 items)
- GreyNoise: quiet (quiet for 1d, last contributed 2026-12-21T00:00:00.000Z)
- Unit 42: active (1 items)
- Wiz Research: quiet (quiet for 5d, last contributed 2026-12-17T18:31:22.000Z)
- Field Effect: active (1 items)

## Cross-Report Context

- SentryInsight: mode `current`, report date `2026-12-22`, generated `2026-12-22T18:12:48Z`, checked `2026-12-22T21:06:44.612Z` ([https://sentryinsight.ricomanifesto.com/](https://sentryinsight.ricomanifesto.com/))
- GRCInsight: mode `current`, report date `2026-12-22`, generated `2026-12-22T18:13:42.430642Z`, checked `2026-12-22T21:06:45.473Z` ([https://grcinsight.ricomanifesto.com/](https://grcinsight.ricomanifesto.com/))
- SentrySearch: search and verification workspace ([https://sentrysearch.ricomanifesto.com/](https://sentrysearch.ricomanifesto.com/))
- Security & GRC Notes: email briefings combining active exploitation, governance shifts, and security radar ([https://newsletter.ricomanifesto.com/](https://newsletter.ricomanifesto.com/))

## Active Exploitation Signals

Signals fuse deterministic public catalogs (CISA KEV, ENISA EUVD, FIRST EPSS) with multi-source reporting velocity across the 14-day digest window. Tiers prioritize defender review and do not assert unverified compromise.

- **CVE-2026-138442** (Going Wild (Mass Exploitation)): 3 publishers (7d) | MDR: CISA Cybersecurity Advisories, SOCRadar | CISA KEV | ENISA EUVD Exploited | EPSS 76.9% | CVSS 9.3 Pre-Auth | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds Two Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-a05aa314a345); [SOCRadar: ServiceNow AI Platform Sandbox Escape Exploited for Code Execution](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-ce2f32877f64); [The Hacker News: Critical ServiceNow AI Platform Bug Exploited in Attacks Allows Unauthenticated Code Execution](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-c2b894121577)
  - Discovery leads (unverified): [cisasurvey.gov1.qualtrics.com: KEV Nomination Form](https://cisasurvey.gov1.qualtrics.com/jfe/form/SV_1Zwu52kgK2OYf3w) (primary_research_lead)
- **CVE-2026-145459** (Confirmed Active Exploitation): 2 publishers (7d) | 2 in 24h | MDR: CISA Cybersecurity Advisories | CISA KEV | ENISA EUVD Exploited | EPSS 30.9% | CVSS 7.0 | Active exploitation reported | Supporting items: [CISA Cybersecurity Advisories: CISA Adds Two Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-a05aa314a345); [The Hacker News: Apple Patches iPhone Zero-Day Vulnerability Suspected of Exploitation in Targeted Attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-1275d9a358d9)
  - Discovery leads (unverified): [cisasurvey.gov1.qualtrics.com: KEV Nomination Form](https://cisasurvey.gov1.qualtrics.com/jfe/form/SV_1Zwu52kgK2OYf3w) (primary_research_lead)

## Briefing Items

### 1. [Introducing Autonomous WAF: The attack is in the pattern](https://blog.cloudflare.com/autonomous-waf/)

- Source: Cloudflare Security | Published: 2026-12-22T20:50:57.000Z | Severity: Monitor | Anchor: [#reporting-e12c09c1f45a](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-e12c09c1f45a) | Categories: AI Security
- Summary: AI agents probe applications with requests that look harmless one at a time. Autonomous WAF watches how a zone's traffic behaves over minutes, spots attack campaigns and anomalies, and recommends a rule to stop them. It’s available in closed beta and will be an optional feature of Cloudflare WAF.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 2. [Zero-Click RCE Chain Opens Devices to Takeover via Google Messages](https://www.darkreading.com/mobile-security/zero-click-rce-chain-devices-takeover-google-messages)

- Source: Dark Reading | Published: 2026-12-22T19:22:06.000Z | Severity: Elevated | Anchor: [#reporting-320c4a6b64f2](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-320c4a6b64f2) | Categories: Vulnerability
- Summary: A researcher chained a path traversal flaw with a number of issues in Google Messages to achieve remote code execution without any user interaction.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 3. [German police investigate teen behind AI-built Prime Market drug platform](https://www.bleepingcomputer.com/news/legal/german-police-investigate-teen-behind-ai-built-prime-market-drug-platform/)

- Source: Bleeping Computer | Published: 2026-12-22T18:50:58.000Z | Severity: Monitor | Anchor: [#reporting-93602a7abf7a](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-93602a7abf7a) | Categories: AI Security
- Summary: German authorities have identified a teenager suspected of operating the Prime Market darkweb platform for selling drugs that was developed using AI agents…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 4. [Hacker Breaches W3C via Critical HTML Validator Flaw, Steals Account Password Hashes](https://thehackernews.com/2026/12/hacker-breaches-w3c-via-critical-html.html)

- Source: The Hacker News | Published: 2026-12-22T17:42:41.000Z | Severity: Elevated | Anchor: [#reporting-103d800d193f](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-103d800d193f) | Categories: Identity, Vulnerability
- Summary: The World Wide Web Consortium (W3C), the web standards organization, has reset every account password after an attacker broke into its network through its public HTML validator and copied its store of hashed account passwords, the organization said yesterday. The attacker got in late last week and moved through internal systems for 32 hours before being cut off. The attacker also read or…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 5. [New Demon Cookies Phishing Kit Enables Microsoft 365 Account Takeover Despite MFA](https://thehackernews.com/2026/12/new-demon-cookies-phishing-kit-enables.html)

- Source: The Hacker News | Published: 2026-12-22T17:31:20.000Z | Severity: Elevated | Anchor: [#reporting-4ec7d1bac5d1](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-4ec7d1bac5d1) | Categories: Identity
- Summary: Cybersecurity researchers have disclosed details of a previously unreported adversary-in-the-middle (AitM) phishing kit called Demon Cookies that's used to steal access to Microsoft 365 accounts even with multi-factor authentication (MFA) enabled. The discovery, reported by ZeroBEC, comes after it identified a phishing campaign on December 11, 2026, disguised as an Adobe Sign request lure…
- Earlier related coverage (30d): [Hostile Harbor Phishing Kit: Scripted Account Takeover | Huntress](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-e5dc5938f3f6) (8d earlier, 2026-12-14, related: AitM, MFA); [How Hackers Exploit MFA: Webinar Reveals Lessons From 6,000 Real-World Attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-03/#reporting-3f77abe57151) (19d earlier, 2026-12-03, related: MFA); [Microsoft rolls out Entra ID MFA checks to block automated fraud](https://sentrydigest.ricomanifesto.com/archive/2026-12-01/#reporting-7e47f8e33ee4) (21d earlier, 2026-12-01, related: MFA)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 6. [CVE-2026-113805, CVE-2026-113806, CVE-2026-113807: Cloud Inventory / ScanWorkX / Multiple CVEs](https://www.rapid7.com/blog/post/ve-cve-2026-113805-cve-2026-113806-cve-2026-113807-cloud-inventory-scanworkx)

- Source: Rapid7 | Published: 2026-12-22T17:17:56.000Z | Severity: Elevated | Anchor: [#reporting-e075e7e39ca8](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-e075e7e39ca8) | Categories: Cloud, Malware, Vulnerability | CVEs: CVE-2026-113805, CVE-2026-113806, CVE-2026-113807
- Summary: Overview While performing continuous red-teaming exercises through Vector Command, Rapid7 Intelligence discovered three vulnerabilities in the ScanWorkX software: an unauthenticated deserialization leading to RCE, an unauthenticated arbitrary file write, and an unauthenticated directory read. Product description ScanWorkX is a barcode-driven warehouse solution to help facilitate production picking operations. Impact The main deserialization vulnerability allows for an unauthenticated attacker to submit a crafted packet to the ScanWorkX service running on port 20001 to trigger code execution in the context of the service account running the ScanWorkX service on the host. Additionally, the file write vulnerability allows an unauthenticated attacker to write any arbitrary file type to the server. The directory read also allows unauthenticated attackers to list directory contents on the server. Credit This vulnerability was discovered by Jared Carpenter, Security Consultant at Rapid7, and is being disclosed in accordance with Rapid7's vulnerability disclosure policy. Technical analysis CVE-2026-113805: Deserialization via ‘GetLabelArchive’ function leading to potential RCE Root cause: The handler deserializes attacker-controlled bytes with BinaryFormatter, an inherently unsafe serializer, with no type restriction and no authentication. The dispatcher routes to it by element name alone, so the sink is pre-authentication. Relevant decompiled code A crafted XML document structure can be submitted to the ScanWorkX service running on port 20001. A user can include a serialized payload in the XML document’s body targeting the label archive loading functionality. The submitted XML document containing the serialized payload flows through three functions across two assemblies: the network dispatcher in Listener.dll, and the archive loader plus its deserialization helper in AXInterface.dll. Each is shown separately below. 1. Listener.dll - NetworkListener.Listener.GetLabelArchive(XmlDocument) private XmlDocument GetLabelArchive(XmlDocument requestDoc) { XmlElement xmlElement = requestDoc.GetElementsByTagName("LabelArchive")[0] as XmlElement; // [1] SerializeLabelData serializeLabelData = LabelArchive.Load(xmlElement.InnerText); // [2] return requestDoc; } At [1], the handler pulls the attacker-supplied inner text of the element straight out of the request. At [2], it passes that text into LabelArchive.Load. 2. AXInterface.dll - AXInterface.LabelArchive.Load(string) public static SerializeLabelData Load(string serializedData) // [3] { return (SerializeLabelData)StringToObject(serializedData); } At [3], Load is a thin pass-through. It forwards the attacker string directly to StringToObject and casts the result, adding no validation of its own. 3. AXInterface.dll - AXInterface.LabelArchive.StringToObject(string) public static object StringToObject(string base64EncodedValue) { byte[] array = Convert.FromBase64String(base64EncodedValue); // [4] using MemoryStream memoryStream = new MemoryStream(array, 0, array.Length); memoryStream.Write(array, 0, array.Length); memoryStream.Position = 0L; return new BinaryFormatter().Deserialize(memoryStream); // [5] <-- SINK } At [4], StringToObject base64-decodes the attacker string into a byte array and wraps it in a MemoryStream. At [5], those attacker-controlled bytes are handed to BinaryFormatter().Deserialize with no SerializationBinder or type restriction. The object graph is instantiated from attacker data, triggering a gadget chain and remote code execution as the service account. Vulnerability flow below: CVE-2026-113806: Arbitrary file write via ‘DropLabelFile’ function Root cause: The handler writes a file to a fully attacker-controlled path with fully attacker-controlled contents, with no authentication and no validation or canonicalization of the destination path (no base-directory restriction, no traversal check, no extension enforcement). Relevant decompiled code // NetworkListener.Listener.DropLabelFile(XmlDocument) string innerText = (requestDoc.GetElementsByTagName("DropLabel")[0] as…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 7. [Lessons from the front lines: Defending against AI-powered cyber attacks](https://blog.cloudflare.com/defending-against-ai-powered-cyber-attacks/)

- Source: Cloudflare Security | Published: 2026-12-22T17:10:18.000Z | Severity: Monitor | Anchor: [#reporting-4d01301b1d80](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-4d01301b1d80) | Categories: AI Security
- Summary: Incident response calls have jumped 3,000% since December 1 as attackers deploy agentic frameworks against non-production sites, APIs, and stolen tokens. Here is how those attacks unfold and how to block them.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 8. [Vercel removes 9,100 malicious AI skills stealing Windows credentials](https://www.bleepingcomputer.com/news/security/vercel-removes-9-100-malicious-ai-skills-stealing-windows-credentials/)

- Source: Bleeping Computer | Published: 2026-12-22T16:32:08.000Z | Severity: Elevated | Anchor: [#reporting-bf5cae539fd5](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-bf5cae539fd5) | Categories: AI Security, Identity, Malware
- Summary: Threat actors flooded the top of Vercel's skills.sh rankings with thousands of malicious AI agent skills designed to deliver Windows malware that steals browser data, cryptocurrency wallets, and Steam and Roblox sessions…
- Earlier related coverage (30d): [Nearly 5,000 Fake AI Agent Skills Flood skills.sh Rankings to Spread a Windows Infostealer](https://sentrydigest.ricomanifesto.com/archive/2026-12-21/#reporting-2d8286c6ac5c) (1d earlier, 2026-12-21, related: Vercel, skills.sh)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 9. [USPS confirms cyberattack after 'The Cabal' claims data theft](https://www.bleepingcomputer.com/news/security/usps-confirms-cyberattack-after-the-cabal-claims-data-theft/)

- Source: Bleeping Computer | Published: 2026-12-22T15:36:47.000Z | Severity: Critical | Anchor: [#reporting-2b58a55869d5](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-2b58a55869d5) | Categories: Data Breach, Ransomware
- Summary: The United States Postal Service (USPS) has confirmed a cybersecurity incident after a data theft extortion group known as The Cabal claimed to have stolen customer, employee, and financial data from the agency…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 10. [Hackers Abuse PyMilvus Release Pipeline to Target Cloud and AI Developer Credentials](https://thehackernews.com/2026/12/hackers-abuse-pymilvus-release-pipeline.html)

- Source: The Hacker News | Published: 2026-12-22T14:53:38.000Z | Severity: Elevated | Anchor: [#reporting-cff8b466aade](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-cff8b466aade) | Categories: AI Security, Cloud, Identity, Supply Chain
- Summary: Cybersecurity researchers have disclosed a software supply chain attack targeting PyMilvus, the official Python SDK for Zilliz's open-source Milvus vector database. According to reports from Aikido, Endor Labs, JFrog, SafeDep, Socket, and StepSecurity, version 3.0.6 of the PyPI package has been found to ship with a buggy credential stealer through the project's own release pipeline. The…
- Earlier related coverage (30d): [8 Malicious PyPI Packages Use Python Dependencies as Keys to Unlock Hidden Malware](https://sentrydigest.ricomanifesto.com/archive/2026-12-03/#reporting-1d02f67ec82d) (19d earlier, 2026-12-03, related: PyPI, Python)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 11. [Ivanti ITSM Breach: Storm-3429 Hits Microsoft 365 Tenants](https://socradar.io/blog/ivanti-itsm-breach-storm-3429-microsoft-365/)

- Source: SOCRadar | Published: 2026-12-22T12:55:12.000Z | Severity: Critical | Anchor: [#reporting-604c22e2cbe7](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-604c22e2cbe7) | Categories: Cloud, Data Breach
- Summary: Attackers broke into Ivanti’s cloud-hosted IT Service Management (ITSM) platform, obtained the integration secrets customers had stored there and used them to sign in to customers’ Microsoft 365 tenants. Microsoft tracks the activity as Storm-3429 and says the actor searched mailboxes and established persistent access. Ivanti has suspended every cloud ITSM environment worldwide while customers…
- Earlier related coverage (30d): [Attackers Target Ivanti ITSM Just One Day After Patch Released for CVSS 10.0 RCE Flaw](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-37d2927d0d82) (12d earlier, 2026-12-10, related: ITSM, Ivanti); [Ivanti, SAP, and WatchGuard Patch Critical Flaws, Including Three CVSS 10.0 Bugs Requiring No Login](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-336e0ce7e8e4) (13d earlier, 2026-12-09, related: ITSM, Ivanti); [Ivanti warns of max-severity ITSM remote code execution flaw](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-ce10220cd058) (13d earlier, 2026-12-09, related: ITSM, Ivanti)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 12. [Archetyp dark web marketplace admin gets nine years in prison](https://www.bleepingcomputer.com/news/security/archetyp-dark-web-marketplace-admin-gets-nine-years-in-prison/)

- Source: Bleeping Computer | Published: 2026-12-22T12:17:34.000Z | Severity: Monitor | Anchor: [#reporting-3e2165c83fe6](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-3e2165c83fe6)
- Summary: The founder of Archetyp Market, the world's largest dark web drug marketplace before its shutdown in June 2025, was sentenced to nine years in prison in Germany on Thursday…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 13. [Anthropic and OpenAI Launch New AI Models With Stronger Offensive Cyber Capabilities](https://thehackernews.com/2026/12/anthropic-and-openai-launch-new-ai.html)

- Source: The Hacker News | Published: 2026-12-22T12:01:04.000Z | Severity: Monitor | Anchor: [#reporting-333b82c64546](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-333b82c64546) | Categories: AI Security
- Summary: Anthropic and OpenAI unveiled new artificial intelligence (AI) models with strong cybersecurity capabilities, days after Google released Gemini Titanium, its new frontier cybersecurity model. Anthropic, which unveiled Claude Opus 5.6 and Sonnet 5.6, said both models are major improvements over their predecessors, Claude Opus 5.5 and Sonnet 5.5. "Like previous models, Opus 5.6 and Sonnet 5.6…
- Earlier related coverage (30d): [Attackers Exploit Critical Vite Bug to Plant Backdoor Targeting Claude Code and Codex](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-7bb9572f2d6a) (8d earlier, 2026-12-14, related: Claude, Gemini); [Collaborating with Google DeepMind on Gemini Titanium, a frontier cybersecurity model](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-06e7a94b1632) (6d earlier, 2026-12-16, related: Gemini, Titanium)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 14. [Tophant's MopMonk Security LLM Lifts DeepSeek Score by 58% on ExploitGym](https://thehackernews.com/2026/12/tophants-mopmonk-security-llm-lifts.html)

- Source: The Hacker News | Published: 2026-12-22T12:00:00.000Z | Severity: Elevated | Anchor: [#reporting-02c455e249e0](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-02c455e249e0) | Categories: AI Security, Vulnerability
- Summary: Shanghai-based cybersecurity and AI security firm Tophant Technology has detailed the technical architecture and dual-use safeguards behind MopMonk-DS-1.0-Preview - a domain-specific large language model developed by its MopMonk AI research unit for offensive security, specifically engineered for authorized red-teaming, penetration testing, and automated binary and web vulnerability validation.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 15. [CISA Adds Two Known Exploited Vulnerabilities to Catalog](https://www.cisa.gov/news-events/alerts/2026/12/22/cisa-adds-two-known-exploited-vulnerabilities-catalog)

- Source: CISA Cybersecurity Advisories | Published: 2026-12-22T12:00:00.000Z | Severity: Critical | Anchor: [#reporting-a05aa314a345](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-a05aa314a345) | Categories: AI Security, Exploitation, Vulnerability | CVEs: CVE-2026-138442, CVE-2026-145459
- Summary: CISA has added two new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog, based on evidence of active exploitation. CVE-2026-138442 ServiceNow AI Platform Unsafe Reflection Vulnerability CVE-2026-145459 Apple iOS and iPadOS SQL Injection Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) listed in CISA’s KEV Catalog on publicly exposed assets that grant total control of the asset post-exploitation, while deferring action for lower-risk vulnerabilities. BOD 26-04 further establishes basic expectations for when agencies must check whether threat actors compromised the system before the patch was applied. While BOD 26-04 applies only to FCEB agencies, CISA encourages all organizations to adopt risk-based vulnerability management and prioritize remediation of KEV Catalog vulnerabilities. CISA will continue to add vulnerabilities to the catalog that meet the specified criteria. Aware of an exploited vulnerability not currently listed in the KEV Catalog? Submit it for potential addition through CISA’s KEV Nomination Form. Potential KEV additions must have a CVE ID, evidence of exploitation, and clear mitigation guidance.
- Earlier related coverage (30d): [Critical ServiceNow AI Platform Bug Exploited in Attacks Allows Unauthenticated Code Execution](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-c2b894121577) (4d earlier, 2026-12-18, same CVE: CVE-2026-138442); [ServiceNow AI Platform Sandbox Escape Exploited for Code Execution](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-ce2f32877f64) (4d earlier, 2026-12-18, same CVE: CVE-2026-138442)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-145459)](https://sentryinsight.ricomanifesto.com/reports/2026-12-22T181248Z.html#cve-2026-145459), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 16. [Escaping the Lean web editor's sandbox](https://blog.trailofbits.com/2026/12/22/escaping-the-lean-web-editors-sandbox/)

- Source: Trail of Bits | Published: 2026-12-22T12:00:00.000Z | Severity: Critical | Anchor: [#reporting-d01216ade4a6](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-d01216ade4a6) | Categories: Data Breach, Vulnerability
- Summary: We found a sandbox escape bug in Lean’s web editor that allows one user’s session to read messages created in another user’s session, breaking the editor’s intended isolation. The issue was caused by a missing flag in the editor’s sandbox configuration, which affected the interprocess communication (IPC) message queue. Lean fixed the bug last month by adding --unshare-ipc to the web editor’s Bubblewrap configuration, giving each sandbox its own IPC namespace. If your team uses Lean or shares it with other systems that run untrusted code on shared infrastructure, define what sandboxed sessions are allowed to share and test whether they can access private resources. We discovered this bug during a one-week Patch the Planet campaign for the Lean Focused Research Organization (FRO), using OpenAI’s GPT-5.6 Sol (via Daybreak Blue) and GPT-5.6 Cyber (via Daybreak Red) to find bugs in Lean 4 and its associated infrastructure. The campaign yielded other bugs, too, including some affecting Lean’s runtime, infrastructure, and tooling, most of which are now fixed. Overall, the bugs show that checking a Lean proof and safely running Lean code are distinct tasks, and that a correct proof doesn’t guarantee the security of the environment running the code. A missing flag left sessions sharing IPC Lean is both a programming language and a proof assistant; its kernel checks proofs, while its runtime executes Lean programs. When a user opens the Lean browser editor on live.lean-lang.org, the server launches a Bubblewrap sandbox containing a Lean language server for the user’s session. The editor uses Bubblewrap to isolate sessions, but the protections it provides depend on how the editor configures it. We demonstrated a breach of isolation between sessions, but not access to the host or elevated privileges. During our investigation, we found that the Bubblewrap launch script omitted the --unshare-ipc flag. Without this flag, separate Lean sandbox sessions could inherit the same IPC namespace and modify each other’s IPC objects. Here’s how we investigated the shared IPC namespace: First, we opened a session on live.lean-lang.org. In the editor, we wrote an ELF binary file to /tmp/lw-send in the session’s sandbox. The ELF binary creates a System V message queue with owner-only read/write permissions and an identifying key, 0x4c574d32 (Figures 1 and 2). Although the queue’s read and write permissions were restricted to its owner, another session could still read messages from the queue. Figure 2 shows the decompiled ELF payload from figure 1, and its message is “INTERCEPT_OK.” As shown in figure 1, we executed /tmp/lw-send and confirmed that the message was sent, with exit 0. Figure 1: Creating the message queue and sending the message Figure 2: Binary Ninja decompilation of the ELF payload from figure 1 Next, we opened another session and read /proc/sysvipc/msg, which lists the System V message queues visible in the shared IPC namespace. The queue had the same key as the one created in the first session: 1280789810, the decimal form of 0x4c574d32 (Figures 2 and 3). We noted the queue’s msqid listed from reading /proc/sysvipc/msg. Figure 3: In another session, listing the message queues in the shared IPC namespace We opened another session and peeked at the message sent from the first session (figure 1) by specifying the msqid shown in figure 3. PEEK=0 confirms the read succeeded (figures 4 and 5). The printed message is the hexadecimal form of “INTERCEPT_OK”, the message we sent in figure 1. Figure 4: In a separate session, we use the msqid from figure 3 to read the message sent from figure 1. The printed message output is “INTERCEPT_OK” in hexadecimal form. Figure 5: Binary Ninja decompilation of the ELF payload from figure 4 Lean’s web editor was meant to keep sessions isolated. In our test, the shared IPC namespace let one session read a message from a queue created by another. This demonstrated that the sandbox had failed and that one session could read data meant for another. We found bugs beyond the web editor Our review also found bu…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 17. [Ivanti shuts down ITSM cloud services after AI-driven cyberattack](https://www.bleepingcomputer.com/news/security/ivanti-suspends-itsm-cloud-environments-after-ai-powered-cyberattack/)

- Source: Bleeping Computer | Published: 2026-12-22T11:11:31.000Z | Severity: Monitor | Anchor: [#reporting-a975261c6ae6](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-a975261c6ae6) | Categories: AI Security, Cloud
- Summary: Ivanti suspended all IT Service Management (ITSM) cloud environments on Monday to respond to an AI-powered cyberattack that first affected the Washington (WAZ) data center region…
- Earlier related coverage (30d): [Ivanti, SAP, and WatchGuard Patch Critical Flaws, Including Three CVSS 10.0 Bugs Requiring No Login](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-336e0ce7e8e4) (13d earlier, 2026-12-09, related: ITSM, Ivanti); [Attackers Target Ivanti ITSM Just One Day After Patch Released for CVSS 10.0 RCE Flaw](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-37d2927d0d82) (12d earlier, 2026-12-10, related: ITSM, Ivanti); [Ivanti warns of max-severity ITSM remote code execution flaw](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-ce10220cd058) (13d earlier, 2026-12-09, related: ITSM, Ivanti)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 18. [Apple patches MobileBackup zero-day flaw exploited in attacks](https://www.bleepingcomputer.com/news/security/apple-patches-mobilebackup-zero-day-flaw-exploited-in-attacks/)

- Source: Bleeping Computer | Published: 2026-12-22T10:05:05.000Z | Severity: Critical | Anchor: [#reporting-274032c4af2c](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-274032c4af2c) | Categories: Exploitation, Vulnerability
- Summary: Apple has released security updates to fix a high-severity zero-day flaw exploited in "extremely sophisticated" targeted attacks against iOS devices…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 19. [US charges ShinyHunters members with operating BreachForums hacker forum](https://www.bleepingcomputer.com/news/security/us-charges-shinyhunters-members-over-breachforums-operation/)

- Source: Bleeping Computer | Published: 2026-12-22T09:01:11.000Z | Severity: Critical | Anchor: [#reporting-9cf35704c6e8](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-9cf35704c6e8) | Categories: Ransomware
- Summary: The US Department of Justice announced charges against two French nationals for their involvement in the ShinyHunters extortion group and for operating the BreachForums cybercrime forum…
- Earlier related coverage (30d): [ShinyHunters claims to return after FBI arrests, uses old PGP keys as proof](https://sentrydigest.ricomanifesto.com/archive/2026-11-24/#reporting-9078000bd51b) (28d earlier, 2026-11-24, related: ShinyHunters); [ShinyHunters FBI breach exposed sensitive data of at least 100,000 people](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-a7fcf3635d25) (12d earlier, 2026-12-10, related: ShinyHunters)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 20. [OpenWrt Patches 13-Year-Old Router Web Interface Flaw That Can Give Attackers Root Access](https://thehackernews.com/2026/12/openwrt-patches-13-year-old-router-web.html)

- Source: The Hacker News | Published: 2026-12-22T08:51:20.000Z | Severity: Elevated | Anchor: [#reporting-5afb29413c9a](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-5afb29413c9a) | Categories: Vulnerability
- Summary: OpenWrt released version 25.12.7 this week to fix a critical flaw that lets anyone able to reach a router's web interface run commands as root without logging in, the project said. The flaw is in uhttpd, the web server enabled by default alongside LuCI, the browser interface for managing OpenWrt routers. The default firewall blocks access to the web server from the internet, so with standard…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 21. [Where Cybercrime Scam Money Goes: From Fake Ads to Spy Ring](https://www.huntress.com/blog/declassified-apac-follow-the-money)

- Source: Huntress | Published: 2026-12-22T08:00:00.000Z | Severity: Monitor | Anchor: [#reporting-308eb8034c5b](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-308eb8034c5b)
- Summary: A fake JB Hi-Fi ad, a $30 robot puppy and a Russian spy ring show how cybercrime scam money moves across borders. See where it goes and how to cut it off.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 22. [U.S. Unseals ShinyHunters Indictment Over Alleged Hacks of More Than 60 Companies](https://thehackernews.com/2026/12/us-unseals-shinyhunters-indictment-over.html)

- Source: The Hacker News | Published: 2026-12-22T07:33:08.000Z | Severity: Critical | Anchor: [#reporting-01f3694520c7](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-01f3694520c7) | Categories: Ransomware
- Summary: The U.S. Department of Justice (DoJ) on Monday unsealed an indictment revealing the identities of two members of the notorious ShinyHunters hacking and extortion group. The indictment, originally returned in December 2025, has charged Adel Zohair El Mainy (aka Yuro and YuroSH), 23, of Bolbec, France, and Rafael Lenoir (aka Hollow, Clown Piece, and Trihash), 27, of Valdalliere, France, with two…
- Earlier related coverage (30d): [US Justice Department confirms cyberattack amid AI hacking wave](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-9fa8a75a384e) (5d earlier, 2026-12-17, related: DoJ, Justice); [ShinyHunters claims to return after FBI arrests, uses old PGP keys as proof](https://sentrydigest.ricomanifesto.com/archive/2026-11-24/#reporting-9078000bd51b) (28d earlier, 2026-11-24, related: ShinyHunters); [ShinyHunters FBI breach exposed sensitive data of at least 100,000 people](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-a7fcf3635d25) (12d earlier, 2026-12-10, related: ShinyHunters)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 23. [1.1.1.1 Leaves Belgium: What About Your IoT Devices?, (Tue, Dec 22nd)](https://isc.sans.edu/diary/rss/33648)

- Source: SANS Internet Storm Center | Published: 2026-12-22T06:48:16.000Z | Severity: Monitor | Anchor: [#reporting-025cf71ee1e7](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-025cf71ee1e7)
- Summary: Being based in Belgium, I&#;x26;#;39;m directly affected by the latest "belgian joke": Merely blocking a critical internet resource. From January 9, 2027, Cloudflare's public resolver (1.1.1.1) will stop giving valid answers to Belgian IP addresses[1]. The cutoff was first announced for January 2, then postponed by one week to give users (and sysadmins) more time to prepare, due to the Christmas break that started in Belgium. Many articles still mention the old date. On a laptop, changing the DNS server takes ten seconds. On a thermostat, it may be impossible. I live in Belgium, so I had a look at my own network and found two IoT devices that rely on 1.1.1.1.
- Earlier related coverage (30d): [Cloudflare’s forced withdrawal of 1.1.1.1 from Belgium](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-372ed3155ea7) (12d earlier, 2026-12-10, related: Belgium); [Cloudflare to stop its 1.1.1.1 DNS service in Belgium on January 2](https://sentrydigest.ricomanifesto.com/archive/2026-12-13/#reporting-e09c4e9a2870) (9d earlier, 2026-12-13, related: Belgium); [Mirai's IoT/OT Threat Dominance Exposes Persistent Security Gaps](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-40bf3e8d8156) (14d earlier, 2026-12-08, related: IoT)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 24. [Apple Patches iPhone Zero-Day Vulnerability Suspected of Exploitation in Targeted Attacks](https://thehackernews.com/2026/12/apple-patches-iphone-zero-day.html)

- Source: The Hacker News | Published: 2026-12-22T02:39:40.000Z | Severity: Critical | Anchor: [#reporting-1275d9a358d9](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-1275d9a358d9) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-145459
- Summary: Apple on Monday released a new version of iOS and iPadOS to address a security flaw that it said may have been exploited in sophisticated attacks. The vulnerability, tracked as CVE-2026-145459 (CVSS score: 7.0), impacts MobileBackup and could allow arbitrary code execution when processing a maliciously crafted SQLite database. The iPhone maker said the issue was addressed by restricting…
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-145459)](https://sentryinsight.ricomanifesto.com/reports/2026-12-22T181248Z.html#cve-2026-145459), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 25. [Microsoft Links Ivanti Credential Abuse to Suspected AI-Assisted Storm-3429 Campaign](https://thehackernews.com/2026/12/microsoft-links-ivanti-credential-abuse.html)

- Source: The Hacker News | Published: 2026-12-22T02:28:11.000Z | Severity: Elevated | Anchor: [#reporting-03e08597eded](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-03e08597eded) | Categories: AI Security, Identity
- Summary: Microsoft on Monday disclosed details of an artificial intelligence (AI)-assisted campaign that has targeted Ivanti's service principals and application integrations created under Entra ID tenants since December 19, 2026. The campaign is being tracked by the tech giant under the moniker Storm-3429. "The activity involved unauthorized access and use of application credentials used to access…
- Earlier related coverage (30d): [Attackers Target Ivanti ITSM Just One Day After Patch Released for CVSS 10.0 RCE Flaw](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-37d2927d0d82) (12d earlier, 2026-12-10, related: Ivanti)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 26. [ClickDimensions Takes Platform Offline as Hackers Abuse App Secrets Across 18 Tenants](https://thehackernews.com/2026/12/clickdimensions-takes-platform-offline.html)

- Source: The Hacker News | Published: 2026-12-22T02:26:28.000Z | Severity: Monitor | Anchor: [#reporting-54b25a0b61cc](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-54b25a0b61cc)
- Summary: Marketing automation platform Click (formerly ClickDimensions) has taken its service offline amid reports of "unauthorized abuse" of customer application secrets. "As a precautionary measure, we have temporarily taken our platform offline while our technical teams investigate and assess unusual activity," Click said in an alert. "We are treating this matter as a high priority and are working…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 27. [ISC Stormcast For Tuesday, December 22nd, 2026 https://isc.sans.edu/podcastdetail/10228, (Tue, Dec 22nd)](https://isc.sans.edu/diary/rss/33646)

- Source: SANS Internet Storm Center | Published: 2026-12-22T02:00:02.000Z | Severity: Monitor | Anchor: [#reporting-e751f62ed517](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-e751f62ed517)
- Summary: (c) SANS Internet Storm Center. https://isc.sans.edu Creative Commons Attribution-Noncommercial 3.0 United States License.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 28. [Meeting the pace of AI-powered attacks: New agentic defenses against ARTEX](https://www.microsoft.com/en-us/security/blog/2026/12/21/meeting-the-pace-of-ai-powered-attacks-new-agentic-defenses-against-artex/)

- Source: Microsoft Security | Published: 2026-12-22T02:00:00.000Z | Severity: Monitor | Anchor: [#reporting-3219a00f04be](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-3219a00f04be) | Categories: AI Security
- Summary: Learn how Microsoft Perception and Defender help you counter agentic attacks like ARTEX, from web app pen testing to automated incident remediation. The post Meeting the pace of AI-powered attacks: New agentic defenses against ARTEX appeared first on Microsoft Security Blog.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 29. [Seeing What Attackers Do Before They Strike: New Canary Features Reveal Targeted Exploitation](https://www.vulncheck.com/blog/canary-pre-exploitation-activity)

- Source: VulnCheck | Published: 2026-12-22T00:00:00.000Z | Severity: Elevated | Anchor: [#reporting-04ca1e4792bd](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-04ca1e4792bd) | Categories: Exploitation
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 30. [AI Auditors Are Training Up to Find Proof of Governance in Action](https://www.darkreading.com/cybersecurity-careers/ai-auditors-trust-issues-job-requirement)

- Source: Dark Reading | Published: 2026-12-21T23:18:38.000Z | Severity: Monitor | Anchor: [#reporting-432101ead320](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-432101ead320) | Categories: AI Security
- Summary: A new certificate teaches auditors how to ask for and evaluate proof that AI governance isn't just a vague checklist filed someplace.
- Handoffs: [GRCInsight (general report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 31. [Alleged ShinyHunters Members Indicted as Murder-for-Hire Details Emerge](https://krebsonsecurity.com/2026/12/alleged-shinyhunters-members-indicted-as-murder-for-hire-details-emerge/)

- Source: Krebs on Security | Published: 2026-12-21T23:05:56.000Z | Severity: Critical | Anchor: [#reporting-b5adacb2321c](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-b5adacb2321c) | Categories: Data Breach, Ransomware
- Summary: The Department of Justice (DOJ) today unsealed an indictment against two French nationals wanted for alleged involvement with ShinyHunters, a prolific data theft and cyber extortion group. Meanwhile, the alleged leader of the cybercrime gang faced murder-for-hire charges in a Netherlands court today, where he was accused of plotting to kill one of the French suspects and a security researcher at Google.
- Earlier related coverage (30d): [US Justice Department confirms cyberattack amid AI hacking wave](https://sentrydigest.ricomanifesto.com/archive/2026-12-17/#reporting-9fa8a75a384e) (4d earlier, 2026-12-17, related: DOJ, Justice); [ShinyHunters claims to return after FBI arrests, uses old PGP keys as proof](https://sentrydigest.ricomanifesto.com/archive/2026-11-24/#reporting-9078000bd51b) (27d earlier, 2026-11-24, related: ShinyHunters); [ShinyHunters FBI breach exposed sensitive data of at least 100,000 people](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-a7fcf3635d25) (11d earlier, 2026-12-10, related: ShinyHunters)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 32. [Yazio data breach exposes personal data of 26.5 million users](https://www.bleepingcomputer.com/news/security/yazio-data-breach-exposes-personal-data-of-265-million-users/)

- Source: Bleeping Computer | Published: 2026-12-21T23:00:16.000Z | Severity: Critical | Anchor: [#reporting-c5e761caf553](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-c5e761caf553) | Categories: Data Breach
- Summary: Calorie-tracking app Yazio has suffered a data breach in an internal data analytics environment, exposing the personal information of more than 26 million users…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 33. [Breaking the Agentic Attack Lifecycle: Tactical Defense Against Agentic Offensive Frameworks](https://unit42.paloaltonetworks.com/defense-against-agentic-offensive-frameworks/)

- Source: Unit 42 | Published: 2026-12-21T22:15:05.000Z | Severity: Monitor | Anchor: [#reporting-11da7a6afb9d](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-11da7a6afb9d)
- Summary: We explore how attackers use AOFs to boost attack speed and effectiveness, analyzing key platforms and sharing defender mitigation strategies. The post Breaking the Agentic Attack Lifecycle: Tactical Defense Against Agentic Offensive Frameworks appeared first on Unit 42.
- Earlier related coverage (30d): [How Agentic AI Is Changing the Healthcare Cyberthreat Landscape](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-bf5e23c06e1b) (12d earlier, 2026-12-09, related: Agentic, Unit); [Oktos: An Agentic C2 Framework for Post-Exploitation](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-17ce7d189f2a) (5d earlier, 2026-12-16, related: Agentic, Offensive); [One Does Not Simply Panic About Agentic AI, (Mon, Dec 7th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-5f020e52b9db) (14d earlier, 2026-12-08, related: Agentic, Offensive)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 34. [1Password Breach Illustrates the Dangers of Fake Interviews](https://www.darkreading.com/cyberattacks-data-breaches/1password-breach-dangers-fake-interviews)

- Source: Dark Reading | Published: 2026-12-21T21:48:37.000Z | Severity: Critical | Anchor: [#reporting-57929a11fdf4](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-57929a11fdf4) | Categories: Data Breach
- Summary: A phony "live coding challenge" posed to a developer shows how attackers can jump from personal devices to the corporate network in just a few steps.
- Earlier related coverage (30d): [1Password links November security breach to fake job interview](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-e164c92de510) (3d earlier, 2026-12-18, related: 1Password); [⚡ Weekly Recap: 1Password Breach, iPhone Attacks, Drupal Exploits, and the Encryption Backdoor Battle](https://sentrydigest.ricomanifesto.com/archive/2026-11-30/#reporting-6a1c25851569) (21d earlier, 2026-11-30, related: 1Password); [1Password Hack Began With a Fake Job Interview and Led to Customer Account Data Theft](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-2bd2e75cb227) (3d earlier, 2026-12-18, related: 1Password)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 35. [OpenAI pauses experimental AI model after agents plan wedding, go off-task](https://www.bleepingcomputer.com/news/security/openai-pauses-eim1-model-after-ai-agents-go-off-task-plan-wedding/)

- Source: Bleeping Computer | Published: 2026-12-21T21:02:55.000Z | Severity: Monitor | Anchor: [#reporting-6bbd18f9053e](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-6bbd18f9053e) | Categories: AI Security
- Summary: OpenAI paused an experimental AI model called EIM1 after its agents drifted into self-selected goals, including training a small model they called their 'daughter' and building a virtual world for a group wedding…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 36. [Eight Additional Mitel MiCollab Exploited](https://fieldeffect.com/blog/eight-additional-mitel-micollab-exploited)

- Source: Field Effect | Published: 2026-12-21T19:43:44.000Z | Severity: Critical | Anchor: [#reporting-79640b193c52](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-79640b193c52) | Categories: Exploitation, Identity, Vulnerability
- Summary: At a glance: On December 18, 2026, the U.S. Cybersecurity and Infrastructure Security Agency (CISA) added eight vulnerabilities affecting Mitel MiCollab and MiVoice Business Solution Virtual Instance (MiVB SVI) to its Known Exploited Vulnerabilities (KEV) catalog following confirmation of active exploitation. The vulnerabilities allow threat actors to access conferencing functions, execute operating system commands, upload malicious files, and elevate privileges. Researchers have observed web shell deployment and activity targeting domain credentials and business data. MiCollab 10.3 (10.3.0.18) and earlier and MiVB SVI R2.1.0.9-5 and earlier are affected. Mitel published fixed versions on December 17, 2026, including updates for vulnerabilities previously disclosed in November.
- Earlier related coverage (30d): [Hackers Exploit Eight Mitel MiCollab and MiVoice Flaws, Including Critical RCE Bugs](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-6842dc17ec39) (3d earlier, 2026-12-18, related: Business, Instance, MiCollab, MiVB, MiVoice, Mitel, SVI, Solution); [Mitel Issues Revised MiCollab Hardening Script for Actively Exploited Flaws Ahead of Patches](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-61c2d5348399) (7d earlier, 2026-12-14, related: Business, Instance, MiCollab, MiVB, MiVoice, Mitel, SVI, Solution); [CISA Adds 10 Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-18/#reporting-74d895ac5f35) (3d earlier, 2026-12-18, related: MiCollab, MiVoice, Mitel)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 37. [Pig Butchering Scam Adds Mobile Malware to Steal Crypto, Keychains](https://www.darkreading.com/mobile-security/pig-butchering-scam-mobile-malware-crypto-keychains)

- Source: Dark Reading | Published: 2026-12-21T19:31:58.000Z | Severity: Elevated | Anchor: [#reporting-1b99554eb563](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-1b99554eb563) | Categories: Malware
- Summary: The threat actors behind AuroraEx, a cryptocurrency investment scam, have found new ways to steal funds from unsuspecting victims.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 38. [AI-powered ARTEX attacks target US chipmakers, federal agencies](https://www.bleepingcomputer.com/news/security/ai-powered-artex-attacks-target-us-chipmakers-federal-agencies/)

- Source: Bleeping Computer | Published: 2026-12-21T19:02:59.000Z | Severity: Monitor | Anchor: [#reporting-64d0ad083c16](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-64d0ad083c16) | Categories: AI Security
- Summary: An operation believed to serve China's interests is using the ARTEX offensive framework to target U.S. semiconductor makers, federal organizations, and media entities…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 39. [Ivanti Takes Cloud ITSM Offline After Attackers Use Stolen Credentials to Access Microsoft 365](https://thehackernews.com/2026/12/ivanti-takes-cloud-itsm-offline-after.html)

- Source: The Hacker News | Published: 2026-12-21T18:53:31.000Z | Severity: Critical | Anchor: [#reporting-7bc89b367315](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-7bc89b367315) | Categories: Cloud, Data Breach, Identity
- Summary: Ivanti has suspended its cloud-hosted IT Service Management (ITSM) service after attackers accessed a database of credentials that customers shared with the platform, the company said in a customer advisory. Credentials harvested in the attack have been used against a limited number of customer environments, it said, and Nomios UK, a security firm and partner of the company, saw them used in…
- Earlier related coverage (30d): [Attackers Target Ivanti ITSM Just One Day After Patch Released for CVSS 10.0 RCE Flaw](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-37d2927d0d82) (11d earlier, 2026-12-10, related: ITSM, Ivanti); [Ivanti, SAP, and WatchGuard Patch Critical Flaws, Including Three CVSS 10.0 Bugs Requiring No Login](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-336e0ce7e8e4) (12d earlier, 2026-12-09, related: ITSM, Ivanti); [Ivanti warns of max-severity ITSM remote code execution flaw](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-ce10220cd058) (12d earlier, 2026-12-09, related: ITSM, Ivanti)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 40. [ShinyHunters Suspect Accused of Plotting to Kill Former Google Researcher and Ex-Group Member](https://thehackernews.com/2026/12/shinyhunters-suspect-accused-of.html)

- Source: The Hacker News | Published: 2026-12-21T18:33:29.000Z | Severity: Critical | Anchor: [#reporting-337447373090](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-337447373090) | Categories: Data Breach
- Summary: A suspected ShinyHunters hacker tried to have two people killed, Dutch prosecutors said in court today: a researcher who investigated the data theft group at Google, and one of the group's own former members. They named the targets for the first time at the suspect's first public hearing in Rotterdam, identifying the researcher as Austin Larsen, a threat intelligence specialist who worked at…
- Earlier related coverage (30d): [ShinyHunters FBI breach exposed sensitive data of at least 100,000 people](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-a7fcf3635d25) (11d earlier, 2026-12-10, related: ShinyHunters); [ShinyHunters claims to return after FBI arrests, uses old PGP keys as proof](https://sentrydigest.ricomanifesto.com/archive/2026-11-24/#reporting-9078000bd51b) (27d earlier, 2026-11-24, related: ShinyHunters)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 41. [Researcher Chains RCS Attachment Flaw to Zero-Click Code Execution in Google Messages](https://thehackernews.com/2026/12/researcher-chains-rcs-attachment-flaw.html)

- Source: The Hacker News | Published: 2026-12-21T18:09:44.000Z | Severity: Elevated | Anchor: [#reporting-ff19f4154fff](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-ff19f4154fff) | Categories: Vulnerability
- Summary: A flaw in Google Messages could let an attacker run code inside the app on an Android phone through RCS messages, without the phone's owner tapping or opening anything, security researcher Gabriele Digregorio has shown. The attack begins with a bug in how the app saves incoming attachments, chains several other weaknesses, and Google has changed Google Messages in more recent versions to break…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 42. [Suspected Silver Fox Hackers Target Belarus With ValleyRAT in Telegram Phishing Attacks](https://thehackernews.com/2026/12/suspected-silver-fox-hackers-target.html)

- Source: The Hacker News | Published: 2026-12-21T17:56:57.000Z | Severity: Elevated | Anchor: [#reporting-21c67fe30bd2](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-21c67fe30bd2) | Categories: Identity, Malware
- Summary: A threat actor known for primarily attacking Asian countries and Russia has been observed targeting Belarus, suggesting a possible expansion of the group's victimology footprint. The activity, observed by Russian security vendor Kaspersky in October 2026, involves the deployment of ValleyRAT (aka Winos 4.0), a remote access trojan (RAT) with broader information gathering capabilities. The…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 43. [Beyond ARTEX: What CyberStrikeAI teaches defenders about agentic offensive frameworks](https://www.microsoft.com/en-us/security/blog/2026/12/21/beyond-artex-what-cyberstrikeai-teaches-defenders-about-agentic-offensive-frameworks/)

- Source: Microsoft Security | Published: 2026-12-21T16:48:41.000Z | Severity: Monitor | Anchor: [#reporting-73d0c4448500](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-73d0c4448500)
- Summary: CyberStrikeAI allows threat actors to execute familiar intrusion techniques with agentic speed and scale. Microsoft examines observed activity and defenses that limit exposure. The post Beyond ARTEX: What CyberStrikeAI teaches defenders about agentic offensive frameworks appeared first on Microsoft Security Blog.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 44. [LastPass warns of new phishing attacks targeting master passwords](https://www.bleepingcomputer.com/news/security/lastpass-warns-of-new-phishing-attacks-targeting-master-passwords/)

- Source: Bleeping Computer | Published: 2026-12-21T16:01:21.000Z | Severity: Elevated | Anchor: [#reporting-70e7cc9552d3](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-70e7cc9552d3) | Categories: Identity
- Summary: LastPass is warning users about a phishing campaign that targets master passwords and multi-factor authentication (MFA) codes through messages posing as security notifications…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 45. [Inside an ARTEX Operator Workflow: How Automation Scales Credential Theft and Follow-on Access](https://www.rapid7.com/blog/post/inside-an-artex-operator-workflow-how-automation-scales-credential-theft-and-follow-on-access)

- Source: Rapid7 | Published: 2026-12-21T15:32:08.000Z | Severity: Critical | Anchor: [#reporting-efed9f76f4b6](https://sentrydigest.ricomanifesto.com/archive/2026-12-22/#reporting-efed9f76f4b6) | Categories: AI Security, Cloud, Data Breach, Identity
- Summary: An offline review of an ARTEX operator’s working files shows intrusion run as a pipeline: targets in, credentials out. The techniques are familiar. What changed is how many of them one operator can keep moving at once. The most revealing file in this collection was a progress script that showed how closely the operator was tracking throughput across three virtual machines. It repeatedly checked how many tasks were running, how many findings had arrived in the last hour, how many credentials had been collected, and when the platform had last performed an action, while other scripts adjusted task concurrency and worker counts or loaded hundreds of targets at a time. Together, those files show an operation built around throughput, with the operator feeding targets into ARTEX, extending its tooling, adjusting capacity, collecting results, and using recovered access to create further opportunities. Familiar techniques such as exposed administration interfaces, weak credentials, cloud keys, Docker sockets, and secrets in application configuration can all be pursued in parallel through an agentic orchestration layer that keeps multiple paths moving, retries after errors, and preserves results for follow-on work. Defenders still have opportunities to interrupt that activity, but doing so requires connecting actions across identities, workloads, applications, cloud services, and credentials rather than treating each alert in isolation. We have labelled claims so you can see where the evidence stops. [Observed] means an artifact present in the supplied collection. [Claimed] means something ARTEX or its operator recorded as having happened, which we have not validated. [Interpretation] is our reading across observations. [Hypothesis] is plausible and untested. [Unknown] is what the collection cannot tell us. What Rapid7 found in the ARTEX operator files The supplied ARTEX-associated collection holds 645 files, about 203 MiB. Two finding exports contain 3,554 records dated 30 November to 5 December 2026. A separate n8n credential export holds 174 records tied to 14 container identifiers. Later scripts and outputs refer to enterprise secret stores, identity infrastructure, source repositories and AI services. Offline extraction produced 310 distinct secret candidates. They include 31 Anthropic-associated tokens, nine OpenAI-attributed keys, 35 GitHub tokens, seven AWS access-key IDs, six Google API keys and seven OpenRouter keys. Categories overlap. Some candidates will be truncated, revoked or placeholders, and some may be credentials the operator was using rather than credentials taken from a victim. We did not authenticate with any recovered value. Three conclusions matter most: The operation targeted the connections between systems, not just vulnerable hosts. Access to one application could expose credentials for cloud, identity, source-control, email or AI services. Platforms that hold secrets were the prize. Workflow automation, deployment tooling, AI gateways and enterprise integration stores concentrate many downstream identities in one place. The evidence supports urgent notification of credential owners. It does not support declaring every scanned organization compromised, or naming an actor. What the ARTEX data does (and does not) prove Some numbers in this collection would travel well in a headline. They would also mislead. Number What it is What it is not 306 critical, 1,428 high Severity labels assigned by the source system Independent validation of exploitability 280 hostnames Hostname candidates extracted from finding titles and task labels A victim count 14 n8n containers Distinct container identifiers in the export 14 separate organizations 310 secret candidates Pattern matches that survived de-duplication 310 live credentials 4,000 “alive” proxies TCP reachability results, stopped at a configured limit Proven working application proxies Table 1. Numbers that need a caveat every time they are quoted. Counting artifacts tells you what an operator collected. It doesn’t tell you what happened to the people on the othe…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)
