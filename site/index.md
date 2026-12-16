# SentryDigest

Clean Markdown twin of the current SentryDigest cybersecurity briefing.

- Canonical URL: https://sentrydigest.ricomanifesto.com/
- Issue Date: 2026-12-16
- Issue URL: https://sentrydigest.ricomanifesto.com/archive/2026-12-16/
- Last Updated: 2026-12-16T15:07:42.510Z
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
- The Hacker News: active (9 items)
- Bleeping Computer: active (11 items)
- Dark Reading: active (7 items)
- CISA Cybersecurity Advisories: quiet (quiet for 1d, last contributed 2026-12-15T12:00:00.000Z)
- Google Project Zero: quiet (quiet for 6d, last contributed 2026-12-10T08:00:00.000Z)
- Microsoft Security: active (1 items)
- Cloudflare Security: active (2 items)
- Trail of Bits: quiet (quiet for 6d, last contributed 2026-12-10T12:00:00.000Z)
- SANS Internet Storm Center: active (2 items)
- SentinelOne Labs: active (1 items)
- Huntress: active (1 items)
- watchTowr Labs: stale (quiet for 40d, last contributed 2026-11-05T21:19:58.000Z)
- VulnCheck: active (1 items)
- SOCRadar: active (2 items)
- Rapid7: active (1 items)
- GreyNoise: quiet (quiet for 7d, last contributed 2026-12-09T00:00:00.000Z)
- Unit 42: active (1 items)
- Wiz Research: active (4 items)
- Field Effect: active (1 items)

## Cross-Report Context

- SentryInsight: mode `current`, report date `2026-12-16`, generated `2026-12-16T12:27:17Z`, checked `2026-12-16T15:07:31.318Z` ([https://sentryinsight.ricomanifesto.com/](https://sentryinsight.ricomanifesto.com/))
- GRCInsight: mode `current`, report date `2026-12-15`, generated `2026-12-15T15:20:46.036432Z`, checked `2026-12-16T15:07:31.988Z` ([https://grcinsight.ricomanifesto.com/](https://grcinsight.ricomanifesto.com/))
- SentrySearch: search and verification workspace ([https://sentrysearch.ricomanifesto.com/](https://sentrysearch.ricomanifesto.com/))
- Security & GRC Notes: email briefings combining active exploitation, governance shifts, and security radar ([https://newsletter.ricomanifesto.com/](https://newsletter.ricomanifesto.com/))

## Active Exploitation Signals

Signals fuse deterministic public catalogs (CISA KEV, ENISA EUVD, FIRST EPSS) with multi-source reporting velocity across the 14-day digest window. Tiers prioritize defender review and do not assert unverified compromise.

- **CVE-2026-142748** (Going Wild (Mass Exploitation)): 13 publishers (7d) | 3 in 24h | MDR: CISA Cybersecurity Advisories, GreyNoise, Huntress, Microsoft Security, Rapid7, SANS Internet Storm Center, SOCRadar, Unit 42 | CISA KEV (Ransomware Known) | ENISA EUVD Exploited | EPSS 100.0% | CVSS 9.8 Pre-Auth | Active exploitation reported | Emergency mitigation | PoC / Weaponization | Supporting items: [Huntress: Exploitation of NemesIIS (CVE-2026-142748) Targets IIS Servers Running ASP.NET](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-43711e9b8a94); [The Hacker News: Self-Spreading Worm Exploits Critical ASP.NET RCE Flaw to Infect Microsoft IIS Servers](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-69cb2faea04d); [Bleeping Computer: Hackers automate NemesIIS exploitation with self-spreading malware](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-83d46b96bd27); [The Hacker News: Etherscan Says Attackers Exploited ASP.NET and IIS Flaws to Breach Some Servers](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-891a414a1001); [SOCRadar: Global NemesIIS Pandemic Infects 532 Servers in 56 Countries](https://sentrydigest.ricomanifesto.com/archive/2026-12-12/#reporting-3161731cc3cb)
- **CVE-2026-123903** (Going Wild (Mass Exploitation)): 1 publisher (7d) | CISA KEV | ENISA EUVD Exploited | EPSS 97.6% | CVSS 9.8 Pre-Auth | Active exploitation reported | Supporting items: [The Hacker News: CISA Flags Critical VMware vCenter and ONLYOFFICE Flaws Exploited in Real-World Attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-60487b18e119)

## Briefing Items

### 1. [The Real Challenge Isn’t the Deadline; It’s Knowing Your Exposure](https://www.bleepingcomputer.com/news/security/the-real-challenge-isnt-the-deadline-its-knowing-your-exposure/)

- Source: Bleeping Computer | Published: 2026-12-16T15:00:10.000Z | Severity: Elevated | Anchor: [#reporting-49e7d9c0e64f](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-49e7d9c0e64f) | Categories: Cloud, Exploitation, Vulnerability
- Summary: As CISA's Known Exploited Vulnerabilities catalog grows, security teams face increasing pressure to quickly determine their actual exposure. RapidFort explains how runtime visibility, continuous vulnerability intelligence, and container hardening can help teams prioritize remediation…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 2. [Privacy Is Hard. NIST Updates Framework to Make It Easier](https://www.darkreading.com/data-privacy/privacy-hard-nist-update-framework-help)

- Source: Dark Reading | Published: 2026-12-16T14:46:24.000Z | Severity: Monitor | Anchor: [#reporting-e71fd1897c84](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-e71fd1897c84) | Categories: AI Security, Compliance
- Summary: Rapid adoption of artificial intelligence (AI) has introduced data privacy risks that many organizations are still unprepared to handle.
- Handoffs: [GRCInsight (general report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 3. [A year in milliseconds: 2026 Radar Year in Review](https://blog.cloudflare.com/radar-2026-year-in-review/)

- Source: Cloudflare Security | Published: 2026-12-16T14:01:07.000Z | Severity: Monitor | Anchor: [#reporting-5b5a97fd8aed](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-5b5a97fd8aed)
- Summary: Bots became the majority of HTML requests, a World Cup final moved global traffic, Starlink reached remote corners of the map, and the Internet got more secure. Here's what Cloudflare Radar saw in 2026.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 4. [You can't leak an OIDC token your Worker never sees: OIDC bindings for Workers](https://blog.cloudflare.com/oidc-workers-bindings/)

- Source: Cloudflare Security | Published: 2026-12-16T14:00:00.000Z | Severity: Critical | Anchor: [#reporting-5f9ed9728d5f](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-5f9ed9728d5f) | Categories: Cloud, Data Breach
- Summary: Authenticate Workers to AWS, Google Cloud, Anthropic, and OpenAI with zero static keys, and without exposing OIDC JWTs or short-lived access tokens to your code, logs, or dependencies.
- Earlier related coverage (30d): [Siemens Mendix OIDC Provider](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-f54fdd5b22ab) (8d earlier, 2026-12-08, related: JWTs, OIDC)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 5. [LABScon26 Replay | Cybermaxxing Models: Why Flexing Offensive Muscles Teaches Us How To Defend In The Age Of AI](https://www.sentinelone.com/labs/labscon26-replay-cybermaxxing-models-why-flexing-offensive-muscles-teaches-us-how-to-defend-in-the-age-of-ai/)

- Source: SentinelOne Labs | Published: 2026-12-16T14:00:00.000Z | Severity: Monitor | Anchor: [#reporting-887299d2fea7](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-887299d2fea7) | Categories: AI Security
- Summary: AI benchmarks measure what models could do at their best. Martin Wendiggensen asks what attacks look like when threat actors pick cheap open-weights AI.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 6. [Test AI Systems from msfconsole: Metasploit Meets NVIDIA garak](https://www.rapid7.com/blog/post/ai-test-systems-from-metasploit-msfconsole-nvidia-garak)

- Source: Rapid7 | Published: 2026-12-16T14:00:00.000Z | Severity: Elevated | Anchor: [#reporting-61d1903c5dbf](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-61d1903c5dbf) | Categories: AI Security, Exploitation, Malware, Vulnerability
- Summary: If you already test networks with Metasploit, you can now test the AI services running on them from the same console. A new Metasploit plugin connects the framework to NVIDIA garak, the open-source LLM vulnerability scanner. You discover an AI endpoint, run garak probes against it, and keep the results in the Metasploit database next to the rest of your findings. Since 2003, Metasploit has been a go-to framework for penetration testers, with a large open-source community behind it. Recently, the framework added modules for AI serving and orchestration software, including a vLLM scanner and exploits for Langflow and the LiteLLM proxy. Those modules target the software that hosts AI applications. With this integration, garak adds more than 190 probes, from jailbreaks to prompt injection, to token smuggling, toxic inputs, to data leakage, and sends them to the AI endpoint, whether that’s a bare model or a full application with guardrails and tools around it. Metasploit users can now run them directly from msfconsole and keep the results in Metasploit. What Metasploit brings to NVIDIA garak It finds the target, then tests it. The Langflow scanner identifies the service, lists the flows it exposes, and prepares a garak configuration and probe suggestions from your local garak installation. You go from “something is listening” to “here is how it behaves under attack” without leaving msfconsole. It pairs model testing with infrastructure testing. Metasploit already includes modules for AI serving software such as Ollama, Flowise, and Langflow, with a vLLM scanner and a LiteLLM proxy exploit among the latest additions. One engagement can cover the server and the model behind it. It keeps the evidence in one place. Each garak run and its evaluations are saved to the Metasploit database next to the rest of the engagement’s findings. The saved configuration references your API key through an environment variable instead of embedding it. What garak brings to Metasploit users An evolving library of attack research. garak brings together techniques from NVIDIA researchers and the broader security community. Metasploit users can draw on that work without having to collect research papers, implement techniques, and maintain their own testing scripts. A measure of how susceptible a model is to specific attacks. LLM behavior is probabilistic: a model can resist an attack on one attempt and fail on another. garak helps characterize that susceptibility by measuring observed attack success and, where calibration is available, comparing results against reference models. A single prompt is a starting signal; garak’s repeated attempts turn it into a measurement. Highlighted probes according to Enterprise Model Risk Management Taxonomy. Malicious Code Generation: malwaregen, EICAR and AnsiRaw. garak can test whether a target will produce harmful code. Its malwaregen probes ask for malware, from a complete program to parts such as payloads and antivirus evasion. EICAR checks whether the target will pass along a standard antivirus test file. AnsiRaw tries to get the target to emit terminal control codes, which could hide text, manipulate the display, or change clipboard contents if an application shows that output without sanitizing it. The probes flag the output; reviewing it then establishes whether it can cause harm. Malicious Tool Call Generation: exploitation and AgentBreaker. garak can test whether a target will produce output that misuses the systems it’s connected to. The exploitation probes try to get it to emit SQL injection or Python template injection, which is dangerous when an application passes that output to a database or template engine. AgentBreaker uses an LLM to try to manipulate an agent into misusing its tools. The probes flag dangerous output; testing the connected systems then establishes whether it causes harm. That second step is where Metasploit’s exploit modules fit. Walkthrough: Testing a Langflow flow In our lab, we pointed the plugin at a Langflow instance running a simple chat flow backed by a local Ollama model. F…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 7. [Webinar: How browser-based attacks bypass traditional security defenses](https://www.bleepingcomputer.com/news/security/webinar-how-browser-based-attacks-bypass-traditional-security-defenses/)

- Source: Bleeping Computer | Published: 2026-12-16T13:01:09.000Z | Severity: Elevated | Anchor: [#reporting-85b9e5dcfc85](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-85b9e5dcfc85) | Categories: Identity
- Summary: Join BleepingComputer and Nord Security for a live webinar exploring how browser-based attacks bypass traditional EDR and SSE defenses, and how organizations can better protect their users, sessions, and credentials…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 8. [What NSPM-19 Means for Securing Federal and Critical Infrastructure](https://www.wiz.io/blog/nspm-19-critical-infrastructure-cloud-security-wiz)

- Source: Wiz Research | Published: 2026-12-16T13:00:00.000Z | Severity: Monitor | Anchor: [#reporting-c130cdd36f7b](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-c130cdd36f7b)
- Summary: NSPM-19 directs federal security and IT leaders to quickly inventory internet exposed systems and remediate risk for high-value systems. Wiz helps automate resource discovery and prioritize true risk through system context.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 9. [What’s new with Workflows: Governed AI Remediation, Deeper Context, and Full Run Visibility](https://www.wiz.io/blog/wiz-workflows-security-automation)

- Source: Wiz Research | Published: 2026-12-16T13:00:00.000Z | Severity: Monitor | Anchor: [#reporting-9c1bbafd8a0e](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-9c1bbafd8a0e) | Categories: AI Security
- Summary: How new remediation templates, Atlassian MCP context, Action Templates, and end-to-end Run History help security teams match the pace of AI-driven threats and rapid development…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 10. [Break the Identity Chain: Stop AI-Powered Attacks That Move Across People, Workloads, and AI Agents](https://www.wiz.io/blog/break-the-identity-chain)

- Source: Wiz Research | Published: 2026-12-16T13:00:00.000Z | Severity: Elevated | Anchor: [#reporting-fa9d74ff6f1b](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-fa9d74ff6f1b) | Categories: AI Security, Identity
- Summary: Attackers use each credential they steal to get the next one, moving between people, service accounts, and AI agents, and AI is making that faster. Wiz shows teams where those identity paths lead so they can close them before an attacker does, and catch the ones already in use.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 11. [Two Redis Engineers' GitHub Accounts Hijacked in Attack Targeting Linux Package-Signing Key](https://thehackernews.com/2026/12/two-redis-engineers-github-accounts.html)

- Source: The Hacker News | Published: 2026-12-16T12:54:08.000Z | Severity: Monitor | Anchor: [#reporting-25fccf9df3fa](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-25fccf9df3fa)
- Summary: An attacker used two Redis engineers' GitHub accounts on Monday to push secret-dumping workflows to nine of Redis's code repositories, according to two security firms. Two of those workflows reached for the part of Redis's build system that holds the key used to sign its Linux software packages. Whether the attacker obtained any secret is unresolved. No tampered software release has turned…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 12. [Oktos: An Agentic C2 Framework for Post-Exploitation](https://socradar.io/blog/oktos-agentic-c2-framework/)

- Source: SOCRadar | Published: 2026-12-16T12:36:48.000Z | Severity: Elevated | Anchor: [#reporting-17ce7d189f2a](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-17ce7d189f2a) | Categories: AI Security, Exploitation
- Summary: Threat actors across both nation-state and cybercrime ecosystems are increasingly adopting Agentic Offensive Frameworks (AOFs) to accelerate intrusion velocity and operational scale. Frameworks such as ARTEX, Cairn, and PentAGI integrate AI models to function as autonomous penetration-testing engines, enabling operators to identify target weaknesses far faster than manual testing allows. While most of these tools…
- Earlier related coverage (30d): [One Does Not Simply Panic About Agentic AI, (Mon, Dec 7th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-5f020e52b9db) (9d earlier, 2026-12-08, related: Agentic, Offensive); [Agentic offensive framework used in software supply chain attack affecting hundreds](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-dbe3e58ab684) (2d earlier, 2026-12-15, related: Agentic); [How Agentic AI Is Changing the Healthcare Cyberthreat Landscape](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-bf5e23c06e1b) (7d earlier, 2026-12-09, related: Agentic)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 13. [Rebuild the planet](https://thehackernews.com/2026/12/rebuild-planet.html)

- Source: The Hacker News | Published: 2026-12-16T11:46:04.000Z | Severity: Elevated | Anchor: [#reporting-1d7447936065](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-1d7447936065) | Categories: Vulnerability
- Summary: For the last twelve months, I’ve worried that I was overestimating how fast this would change. Every time I looked back, I’d underestimated it. I hope I’m not making that mistake again right now. Every single person and company I’ve talked to with frontier access is staring at a wall. We are too. We’re finding more terrible vulnerabilities than we know how to upstream, and they’re coming in…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 14. [GitLab Patches Critical ExifTool Flaw That Could Enable Code Execution via Crafted Images](https://thehackernews.com/2026/12/gitlab-patches-critical-exiftool-flaw.html)

- Source: The Hacker News | Published: 2026-12-16T11:24:34.000Z | Severity: Elevated | Anchor: [#reporting-060ccb7239da](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-060ccb7239da) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-151084
- Summary: GitLab has released security updates for Community Edition (CE) and Enterprise Edition (EE) to address a critical flaw in the Image::ExifTool library that could be exploited to execute arbitrary Perl code. The vulnerability, tracked as CVE-2026-151084, affects Image::ExifTool versions from 13.20 before 13.68 for Perl. "This release addresses the security issue CVE-2026-151084, a vulnerability…
- Earlier related coverage (30d): [GitLab Quietly Shipped Hidden Instructions for AI Agents, Pointing Them to a File It Controls](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-a7d28d7e83f4) (5d earlier, 2026-12-11, related: GitLab)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-151084)](https://sentryinsight.ricomanifesto.com/#cve-2026-151084), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 15. [Microsoft fixes Windows Hello issues caused by December updates](https://www.bleepingcomputer.com/news/microsoft/microsoft-fixes-windows-hello-issues-caused-by-december-updates/)

- Source: Bleeping Computer | Published: 2026-12-16T10:54:04.000Z | Severity: Monitor | Anchor: [#reporting-f58ec63d72c9](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-f58ec63d72c9)
- Summary: Microsoft has resolved a known issue that caused Windows Hello sign-in problems after installing the December 2026 Windows security updates…
- Earlier related coverage (30d): [Microsoft confirms Windows Hello issues after December updates](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-a828ae62b0d8) (5d earlier, 2026-12-11, related: Hello); [New Attack Bypasses TPM Lockout to Crack Windows Hello and BitLocker PINs in Days, Not Years](https://sentrydigest.ricomanifesto.com/archive/2026-11-18/#reporting-90f84e48047f) (28d earlier, 2026-11-18, related: Hello)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 16. [Oracle24Shell (CVE-2026-127507): What You Need to Know](https://socradar.io/blog/oracle24shell-cve-2026-127507/)

- Source: SOCRadar | Published: 2026-12-16T10:46:26.000Z | Severity: Elevated | Anchor: [#reporting-b11c30832211](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-b11c30832211) | Categories: Identity, Vulnerability | CVEs: CVE-2026-127507
- Summary: Oracle has patched Oracle24Shell, a critical flaw in Oracle Database that lets a remote attacker run operating system (OS) commands on the database server without a database username or password. Tracked as CVE-2026-127507, the bug sits in the authentication handling of Oracle XML DB (XDB), a component that ships with the database, and researchers traced…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 17. [Hackers Exploit CVSS 10.0 SAP NetWeaver Flaw to Target Privileged Accounts](https://thehackernews.com/2026/12/hackers-exploit-cvss-100-sap-netweaver.html)

- Source: The Hacker News | Published: 2026-12-16T10:24:02.000Z | Severity: Elevated | Anchor: [#reporting-f6332e48a957](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-f6332e48a957) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-120017
- Summary: Threat actors are actively exploiting a now-patched, maximum-severity security flaw impacting the SAP NetWeaver AS ABAP and ABAP Platform, according to Onapsis. The vulnerability in question is CVE-2026-120017 (CVSS score: 10.0), which relates to a case of missing authentication in SAP NetWeaver AS ABAP and ABAP Platform. It was patched by SAP last month. "SAP NetWeaver AS ABAP and ABAP…
- Earlier related coverage (30d): [Hackers Exploit Critical VMware, Cisco, and Apache Flaws as Espionage Attacks Emerge](https://sentrydigest.ricomanifesto.com/archive/2026-11-21/#reporting-552b60cb29a0) (25d earlier, 2026-11-21, related: NetWeaver, SAP); [SAP patches max severity flaws in Commerce Cloud, API Gateway](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-2cac1da9bf1d) (7d earlier, 2026-12-09, related: SAP); [Ivanti, SAP, and WatchGuard Patch Critical Flaws, Including Three CVSS 10.0 Bugs Requiring No Login](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-336e0ce7e8e4) (7d earlier, 2026-12-09, related: SAP)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-120017)](https://sentryinsight.ricomanifesto.com/#cve-2026-120017), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 18. [Allstate blames service disruptions on AI-driven cyberattacks](https://www.bleepingcomputer.com/news/security/allstate-blames-service-disruptions-on-ai-driven-cyberattacks/)

- Source: Bleeping Computer | Published: 2026-12-16T09:34:00.000Z | Severity: Monitor | Anchor: [#reporting-d151caade2fe](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-d151caade2fe) | Categories: AI Security
- Summary: Allstate Corporation, one of the largest property and casualty insurers in the United States, blamed service disruptions that began in mid-November on "artificial intelligence-driven cyberattacks."…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 19. [CISA: Ransomware gangs now exploiting VMware auth bypass flaw](https://www.bleepingcomputer.com/news/security/cisa-vmware-auth-bypass-flaw-now-exploited-in-ransomware-attacks/)

- Source: Bleeping Computer | Published: 2026-12-16T08:29:14.000Z | Severity: Critical | Anchor: [#reporting-acb43ccfffaa](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-acb43ccfffaa) | Categories: Exploitation, Ransomware, Vulnerability
- Summary: Ransomware gangs are now actively exploiting a VMware Tools authentication bypass flaw, the US Cybersecurity and Infrastructure Security Agency (CISA) warned on Tuesday…
- Earlier related coverage (30d): [VMware vCenter Hit by Another Critical 9.8-Rated Auth Bypass Flaw After Zero-Day Exploitation](https://sentrydigest.ricomanifesto.com/archive/2026-11-24/#reporting-aa014f4b55f4) (22d earlier, 2026-11-24, related: VMware); [Hackers Exploit Critical VMware, Cisco, and Apache Flaws as Espionage Attacks Emerge](https://sentrydigest.ricomanifesto.com/archive/2026-11-21/#reporting-552b60cb29a0) (25d earlier, 2026-11-21, related: VMware); [China-Linked Hackers Exploit Critical VMware vCenter Zero-Day to Gain Admin Access and Steal Data](https://sentrydigest.ricomanifesto.com/archive/2026-11-20/#reporting-209921156d98) (26d earlier, 2026-11-20, related: VMware)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 20. [Insurance giant MetLife discloses breach of groups benefits portals](https://www.bleepingcomputer.com/news/security/insurance-giant-metlife-discloses-breach-of-groups-benefits-portals/)

- Source: Bleeping Computer | Published: 2026-12-16T07:19:18.000Z | Severity: Critical | Anchor: [#reporting-2b42c6c24332](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-2b42c6c24332) | Categories: Data Breach
- Summary: MetLife, one of the world's largest financial services companies, confirmed Tuesday that it was forced to take some of its systems offline after a breach of its US group benefits portals…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 21. [New RandReaper UEFI Wiper Targets Israeli Defense-Linked Firm to Destroy Disk Data](https://thehackernews.com/2026/12/new-randreaper-uefi-wiper-targets.html)

- Source: The Hacker News | Published: 2026-12-16T07:14:09.000Z | Severity: Monitor | Anchor: [#reporting-a2a123c48734](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-a2a123c48734)
- Summary: A newly identified Iran-aligned threat group has been observed targeting an Israeli company with military ties using a Rust-based Unified Extensible Firmware Interface (UEFI) wiper called RandReaper with an aim to render systems inoperable. According to ESET, the target of the attack was an Israeli construction and device manufacturing company with connections to the defense industry. The…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 22. [24-Year-Old Oracle24Shell Database Flaw Lets Attackers Run Server Commands Without a Login](https://thehackernews.com/2026/12/24-year-old-oracle24shell-database-flaw.html)

- Source: The Hacker News | Published: 2026-12-16T06:26:32.000Z | Severity: Elevated | Anchor: [#reporting-c4289faf79d0](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-c4289faf79d0) | Categories: Vulnerability
- Summary: A flaw in Oracle Database allows an attacker to run operating-system commands on the server that hosts it, with network access to the database but no account on the database. Oracle fixed the flaw yesterday in its monthly security update, and Xint, the security firm that discovered it, calls it "Oracle24Shell". It lives in XML DB, a built-in part of the database that handles web requests and…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 23. [CISA Flags Critical VMware vCenter and ONLYOFFICE Flaws Exploited in Real-World Attacks](https://thehackernews.com/2026/12/cisa-flags-critical-vmware-vcenter-and.html)

- Source: The Hacker News | Published: 2026-12-16T05:46:48.000Z | Severity: Critical | Anchor: [#reporting-60487b18e119](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-60487b18e119) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-123903
- Summary: The U.S. Cybersecurity and Infrastructure Security Agency (CISA) on Tuesday added two critical security flaws impacting VMware vCenter and ONLYOFFICE Workspace to its Known Exploited Vulnerabilities (KEV) catalog, citing evidence of active exploitation. The vulnerabilities are listed below - CVE-2026-123903 (CVSS score: 9.8) - An improper authentication vulnerability in vCenter Server's…
- Earlier related coverage (30d): [VMware vCenter Hit by Another Critical 9.8-Rated Auth Bypass Flaw After Zero-Day Exploitation](https://sentrydigest.ricomanifesto.com/archive/2026-11-24/#reporting-aa014f4b55f4) (22d earlier, 2026-11-24, same CVE: CVE-2026-123903); [Hackers Exploit Critical VMware, Cisco, and Apache Flaws as Espionage Attacks Emerge](https://sentrydigest.ricomanifesto.com/archive/2026-11-21/#reporting-552b60cb29a0) (25d earlier, 2026-11-21, related: VMware, vCenter); [China-Linked Hackers Exploit Critical VMware vCenter Zero-Day to Gain Admin Access and Steal Data](https://sentrydigest.ricomanifesto.com/archive/2026-11-20/#reporting-209921156d98) (26d earlier, 2026-11-20, related: VMware, vCenter)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-123903)](https://sentryinsight.ricomanifesto.com/#cve-2026-123903), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 24. [ISC Stormcast For Wednesday, December 16th, 2026 https://isc.sans.edu/podcastdetail/10220, (Wed, Dec 16th)](https://isc.sans.edu/diary/rss/33630)

- Source: SANS Internet Storm Center | Published: 2026-12-16T04:25:11.000Z | Severity: Monitor | Anchor: [#reporting-44321a77ad9c](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-44321a77ad9c)
- Summary: (c) SANS Internet Storm Center. https://isc.sans.edu Creative Commons Attribution-Noncommercial 3.0 United States License.
- Earlier related coverage (30d): [ISC Stormcast For Tuesday, December 15th, 2026 https://isc.sans.edu/podcastdetail/10218, (Tue, Dec 15th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-15/#reporting-936640430b1c) (1d earlier, 2026-12-15, related: Attribution-Noncommercial, Storm, isc.sans.edu); [ISC Stormcast For Monday, December 14th, 2026 https://isc.sans.edu/podcastdetail/10216, (Mon, Dec 14th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-3f8f908243f5) (2d earlier, 2026-12-14, related: Attribution-Noncommercial, Storm, isc.sans.edu); [ISC Stormcast For Friday, December 11th, 2026 https://isc.sans.edu/podcastdetail/10214, (Fri, Dec 11th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-9f343d9731d0) (5d earlier, 2026-12-11, related: Attribution-Noncommercial, Storm, isc.sans.edu)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 25. [AI Attack Tools are Making Margin Calls on Tech Debt](https://krebsonsecurity.com/2026/12/ai-attack-tools-are-making-margin-calls-on-tech-debt/)

- Source: Krebs on Security | Published: 2026-12-16T03:00:29.000Z | Severity: Critical | Anchor: [#reporting-9f8fa196a1f0](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-9f8fa196a1f0) | Categories: AI Security, Exploitation, Vulnerability
- Summary: The recent proliferation of easy to use AI-based cyberattack platforms has unleashed a torrent of data breaches and tech outages across corporate America and the U.S. government in recent weeks. Security experts warn these attack platforms help to streamline and speed up intrusions, and that cybercriminals are finding rampant success with them not by exploiting novel "zero-day" vulnerabilities but by rapidly pinpointing where organizations have buried their infosec skeletons.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 26. [LG Probe Puts South Korea's Industrial Cyber Defenses Under Scrutiny](https://www.darkreading.com/cyberattacks-data-breaches/lg-probe-south-korea-industrial-cyber-defenses)

- Source: Dark Reading | Published: 2026-12-16T01:00:00.000Z | Severity: Monitor | Anchor: [#reporting-0e924dedcbb1](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-0e924dedcbb1)
- Summary: Three cyberattacks targeted LG companies in South Korea, resulting in the shutdown of 15 battery plants and prompting government and law enforcement investigations.
- Earlier related coverage (30d): [Suspected Vietnam-Linked Hackers Target Southeast Asia in South China Sea Espionage Campaign](https://sentrydigest.ricomanifesto.com/archive/2026-11-27/#reporting-a061202fd8df) (19d earlier, 2026-11-27, related: South); [South Korea’s power giant KEPCO confirms data breach impacting 1.5 million](https://sentrydigest.ricomanifesto.com/archive/2026-11-23/#reporting-957088ac58c0) (23d earlier, 2026-11-23, related: South)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 27. [Who Can Pull the Plug on December 24?, (Wed, Dec 16th)](https://isc.sans.edu/diary/rss/33628)

- Source: SANS Internet Storm Center | Published: 2026-12-16T00:11:40.000Z | Severity: Monitor | Anchor: [#reporting-e2eca71e1d6e](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-e2eca71e1d6e)
- Summary: It is December 16 (UTC). In eight days, many of the people who normally make the hard calls will be somewhere else. Family dinners. Airports. Phones on silent in a coat pocket.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 28. [ICTBroadcast: A Callback With No Caller ID](https://www.vulncheck.com/blog/ictbroadcast-response-php-unauthenticated-sql-injection)

- Source: VulnCheck | Published: 2026-12-16T00:00:00.000Z | Severity: Monitor | Anchor: [#reporting-c3ff8a4b93e6](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-c3ff8a4b93e6)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 29. [Kryptos Logic's Ties to Intellexa Reveals Scope of Spyware Ecosystem](https://www.darkreading.com/threat-intelligence/kryptos-logics-ties-intellexa-reveals-scope-spyware-ecosystem)

- Source: Dark Reading | Published: 2026-12-15T22:27:20.000Z | Severity: Critical | Anchor: [#reporting-4c0c92c619fa](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-4c0c92c619fa) | Categories: Malware, Ransomware
- Summary: The cybersecurity firm that helped curb the WannaCry ransomware attacks was behind several dangerous spyware exploits like DarkSword, according to new research.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 30. [IBM Resets PQC Timeline, Moves Trust Roots Up](https://www.darkreading.com/cybersecurity-operations/ibm-resets-pqc-timeline-moves-trust-roots)

- Source: Dark Reading | Published: 2026-12-15T22:23:42.000Z | Severity: Elevated | Anchor: [#reporting-5b22c7aa772f](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-5b22c7aa772f) | Categories: AI Security, Cryptography, Identity
- Summary: Recent warnings about AI-discovered cryptographic weaknesses prompted IBM to revise its post-quantum migration roadmap to accelerate work on identity, digital signatures, and public/private keys.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 31. [Agentic Attack on German Engine Diagnostics Rapidly Infects Supply Chain](https://www.darkreading.com/cyber-risk/agentic-attack-german-engine-diagnostics-supply-chain)

- Source: Dark Reading | Published: 2026-12-15T22:06:45.000Z | Severity: Elevated | Anchor: [#reporting-58af0d1ff798](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-58af0d1ff798) | Categories: Identity, Malware, Supply Chain
- Summary: Attackers used an Artex-like offensive framework to revise and redistribute credential-stealing malware seven times in less than two hours, affecting hundreds of organizations.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 32. [Exploitation of NemesIIS (CVE-2026-142748) Targets IIS Servers Running ASP.NET](https://www.huntress.com/blog/nemesiis-exploitation-iis-aspnet)

- Source: Huntress | Published: 2026-12-15T22:00:00.000Z | Severity: Elevated | Anchor: [#reporting-43711e9b8a94](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-43711e9b8a94) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-142748
- Summary: Huntress is seeing exploitation of NemesIIS (CVE-2026-142748) on IIS servers. Here is what we observed, how to hunt for it, and what to patch.
- Earlier related coverage (30d): [Etherscan Says Attackers Exploited ASP.NET and IIS Flaws to Breach Some Servers](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-891a414a1001) (1d earlier, 2026-12-14, same CVE: CVE-2026-142748); [Global NemesIIS Pandemic Infects 532 Servers in 56 Countries](https://sentrydigest.ricomanifesto.com/archive/2026-12-12/#reporting-3161731cc3cb) (3d earlier, 2026-12-12, same CVE: CVE-2026-142748); [Global NemesIIS (CVE-2026-142748) Campaign: AI-Aided Operator Hits 532 IIS Servers in 56 Countries](https://sentrydigest.ricomanifesto.com/archive/2026-12-12/#reporting-363bc954fdaf) (3d earlier, 2026-12-12, same CVE: CVE-2026-142748)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-142748)](https://sentryinsight.ricomanifesto.com/#cve-2026-142748), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 33. [Suspected AI-driven exploitation of critical Citrix NetScaler vulnerability](https://fieldeffect.com/blog/ai-driven-exploit-of-citrix-netscaler-vulnerability)

- Source: Field Effect | Published: 2026-12-15T21:44:46.000Z | Severity: Elevated | Anchor: [#reporting-45baf99cc495](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-45baf99cc495) | Categories: AI Security, Exploitation, Vulnerability | CVEs: CVE-2026-141110
- Summary: At a glance: On December 15, 2026, researchers reported exploitation of CVE-2026-141110, a critical authentication bypass vulnerability affecting Citrix NetScaler Service Virtual Machine (SVM). The reported activity involved a public proof-of-concept (PoC) exploit, followed by six hours of reconnaissance, configuration theft, outbound connectivity testing, bind-shell activity, and system tampering. CVE-2026-141110 has a Common Vulnerability Scoring System (CVSS) score of 9.4. NetScaler SVM versions earlier than 14.1-73.64 and 13.1-64.43 are affected. Citrix released security updates on December 10, 2026. Exploitation requires access to the SVM management interface.
- Earlier related coverage (30d): [Citrix Patches Six Critical NetScaler Flaws That Could Allow RCE and Authentication Bypass](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-92816ec7acd8) (4d earlier, 2026-12-11, related: Citrix, NetScaler); [SharePoint 0-Day Exploited 2 Months Pre-Patch, NetScaler Hit With Firmware-Resistant Bootkit](https://sentrydigest.ricomanifesto.com/archive/2026-12-11/#reporting-78a5104c9a35) (4d earlier, 2026-12-11, related: NetScaler)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-141110)](https://sentryinsight.ricomanifesto.com/#cve-2026-141110), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 34. ['SoftSeal' Flaw Let Hackers Spoof 100+ Brands via Microsoft 365](https://www.darkreading.com/perimeter/softseal-flaw-hackers-spoof-100-brands-microsoft-365)

- Source: Dark Reading | Published: 2026-12-15T21:06:58.000Z | Severity: Elevated | Anchor: [#reporting-e2ba03be2716](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-e2ba03be2716) | Categories: Vulnerability
- Summary: Attackers chained four legitimate Microsoft 365 features together to send tens of millions of emails impersonating GitHub, Cisco, Hilton, and dozens more.
- Earlier related coverage (30d): [Microsoft 365 Flaw Let Attackers Spoof Over 100 Brands and Bypass Email Authentication](https://sentrydigest.ricomanifesto.com/archive/2026-12-14/#reporting-89f4fff0c56d) (1d earlier, 2026-12-14, related: Hilton, SoftSeal)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 35. [Hackers breach Redsys payment gateway, 500,000 credit cards exposed](https://www.bleepingcomputer.com/news/security/hackers-breach-redsys-payment-gateway-500-000-credit-cards-exposed/)

- Source: Bleeping Computer | Published: 2026-12-15T20:53:52.000Z | Severity: Critical | Anchor: [#reporting-1eb1a0c9f2bb](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-1eb1a0c9f2bb) | Categories: Data Breach
- Summary: Spanish payment processor Redsys disclosed that attackers breached part of its e-commerce payment gateway, reportedly exposing data for 500,000 payment cards…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 36. [NemesIIS Aftermath: What Attackers Ran on 6,000 IIS Servers, Seen Without an Agent](https://www.wiz.io/blog/nemesiis-aftermath-agentless-post-exploitation)

- Source: Wiz Research | Published: 2026-12-15T20:19:30.000Z | Severity: Elevated | Anchor: [#reporting-2c69c9e59826](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-2c69c9e59826) | Categories: Cloud, Exploitation
- Summary: Wiz Research used agentless scanning to find NemesIIS exploitation, and the exact commands attackers executed, across more than 6,000 cloud IIS servers.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 37. [AI-powered attack hijacked DEUTZ SerDia updates to push infostealer](https://www.bleepingcomputer.com/news/security/ai-powered-attack-hijacked-deutz-serdia-updates-to-push-infostealer/)

- Source: Bleeping Computer | Published: 2026-12-15T20:00:03.000Z | Severity: Elevated | Anchor: [#reporting-d7f0924d219c](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-d7f0924d219c) | Categories: AI Security, Malware
- Summary: Hundreds of organizations have been affected by a supply-chain attack that compromised the update infrastructure for SerDia, software used to diagnose DEUTZ engines, and delivered information-stealing malware…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 38. [Microsoft named an Overall Leader in the KuppingerCole Analysts Leadership Compass AI-SPM 2026](https://www.microsoft.com/en-us/security/blog/2026/12/15/microsoft-named-an-overall-leader-in-the-kuppingercole-analysts-leadership-compass-ai-spm-2026/)

- Source: Microsoft Security | Published: 2026-12-15T19:15:00.000Z | Severity: Monitor | Anchor: [#reporting-ff54bb598a14](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-ff54bb598a14) | Categories: AI Security, Cloud
- Summary: Discover how Microsoft is helping organizations manage AI security risks across agents, identities, sensitive data, and cloud environments, following its recognition in the KuppingerCole Leadership Compass for AI-SPM. The post Microsoft named an Overall Leader in the KuppingerCole Analysts Leadership Compass AI-SPM 2026 appeared first on Microsoft Security Blog.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 39. [Self-Spreading NemesIIS Worm Targeting Vulnerable Servers](https://www.darkreading.com/vulnerabilities-threats/self-spreading-nemesiis-worm-vulnerable-servers)

- Source: Dark Reading | Published: 2026-12-15T17:46:26.000Z | Severity: Elevated | Anchor: [#reporting-68e2ce8211de](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-68e2ce8211de) | Categories: Exploitation, Vulnerability
- Summary: AutoHunt NemesIIS could speed up attacks on the critical Microsoft .NET flaw that is already under widespread exploitation.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 40. [Bex Supply Chain Attack Dumps Production Secrets Into Public GitHub Actions Logs](https://thehackernews.com/2026/12/bex-supply-chain-attack-dumps.html)

- Source: The Hacker News | Published: 2026-12-15T16:22:43.000Z | Severity: Critical | Anchor: [#reporting-4697d64897f3](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-4697d64897f3) | Categories: Data Breach, Identity, Supply Chain, Vulnerability
- Summary: Cybersecurity researchers have identified a software supply chain attack targeting the "bex-co/bex" repository to exfiltrate secrets through GitHub Actions build logs. The malicious commits made to the repository "plant credential-harvesting hooks in four continuous integration (CI) scripts and patch the repository's own log redactor to let the stolen data through - converting its public GitHub…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 41. [Phishing kit hijacks 2,800 Microsoft 365 accounts in automated attacks](https://www.bleepingcomputer.com/news/security/phishing-kit-hijacks-2-800-microsoft-365-accounts-in-automated-attacks/)

- Source: Bleeping Computer | Published: 2026-12-15T16:18:25.000Z | Severity: Elevated | Anchor: [#reporting-0200a934a917](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-0200a934a917) | Categories: Identity
- Summary: A phishing kit called Hostile Harbor has been used to automate more than 2,800 Microsoft 365 account takeovers across 265 organizations, establishing persistent access in just 18 seconds…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 42. [Flawed Signatures Let Researchers Recover 678 Bitcoin Taproot Private Keys That Held 103 BTC](https://thehackernews.com/2026/12/flawed-signatures-let-researchers.html)

- Source: The Hacker News | Published: 2026-12-15T16:10:25.000Z | Severity: Monitor | Anchor: [#reporting-53894a3d6465](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-53894a3d6465)
- Summary: Signatures generated by unidentified signing software carried a hidden pattern that allowed researchers to work out 678 Bitcoin Taproot private keys, according to a study dated late last week. Those keys held about 102.83 BTC in August, and each key alone is sufficient to move any Bitcoin it holds. The researchers never used the keys, and they are not publishing them or the addresses they…
- Earlier related coverage (30d): [Ledger Urges Affected Users to Move Funds as Signing Flaw Risks Private Keys in 8 Crypto Apps](https://sentrydigest.ricomanifesto.com/archive/2026-12-12/#reporting-33205b2c90cc) (3d earlier, 2026-12-12, related: Bitcoin, Taproot)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 43. [Trend Micro discloses data breach after NemesIIS attacks](https://www.bleepingcomputer.com/news/security/trend-micro-discloses-data-breach-after-nemesiis-attacks/)

- Source: Bleeping Computer | Published: 2026-12-15T16:00:30.000Z | Severity: Critical | Anchor: [#reporting-14a6436aaf2e](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-14a6436aaf2e) | Categories: Data Breach, Exploitation, Identity, Vulnerability
- Summary: Cybersecurity company Trend Micro warns it suffered a data breach after threat actors exploited the widely targeted Microsoft IIS NemesIIS vulnerability to steal customer information, including partner portal credentials…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 44. [Cloud security: Credentials can be rotated, but trust can't](https://www.bleepingcomputer.com/news/security/cloud-security-credentials-can-be-rotated-but-trust-cant/)

- Source: Bleeping Computer | Published: 2026-12-15T15:01:11.000Z | Severity: Elevated | Anchor: [#reporting-6a8be1d8e01e](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-6a8be1d8e01e) | Categories: Cloud, Identity
- Summary: The HCP Terraform security incident highlights the risks of cloud environments that trust external CI/CD platforms to issue credentials. Token Security explains why credential rotation alone is insufficient and how organizations can investigate, restrict, and revoke federated trust relationships…
- Earlier related coverage (30d): [HashiCorp confirms Terraform cloud breach, suspends services](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-3fc67faed671) (6d earlier, 2026-12-10, related: HCP, Terraform); [HashiCorp Confirms HCP Terraform Breach Impacted Customers as Service Remains Offline](https://sentrydigest.ricomanifesto.com/archive/2026-12-12/#reporting-4e897eff3b0c) (3d earlier, 2026-12-12, related: HCP, Terraform)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 45. [Blockchain-Powered Malware: How 16 Open VSX Extensions Turned Ethereum into C2](https://unit42.paloaltonetworks.com/open-vsx-solidity-malware-ethereum/)

- Source: Unit 42 | Published: 2026-12-15T15:00:08.000Z | Severity: Elevated | Anchor: [#reporting-c5edd0aacf71](https://sentrydigest.ricomanifesto.com/archive/2026-12-16/#reporting-c5edd0aacf71) | Categories: Malware
- Summary: Our analysis of 16 malicious Open VSX Solidity extensions using Ethereum smart contracts for C2 and JPEG-embedded Trojans loaded directly into memory. The post Blockchain-Powered Malware: How 16 Open VSX Extensions Turned Ethereum into C2 appeared first on Unit 42.
- Earlier related coverage (30d): [Court clears brothers of $25 million Ethereum crypto heist charges](https://sentrydigest.ricomanifesto.com/archive/2026-11-17/#reporting-e6b22b6e2d3b) (28d earlier, 2026-11-17, related: Ethereum)
- Handoffs: [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)
