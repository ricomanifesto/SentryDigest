# SentryDigest

Clean Markdown twin of the current SentryDigest cybersecurity briefing.

- Canonical URL: https://sentrydigest.ricomanifesto.com/
- Issue Date: 2026-12-10
- Issue URL: https://sentrydigest.ricomanifesto.com/archive/2026-12-10/
- Last Updated: 2026-12-10T15:10:30.303Z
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

- Krebs on Security: quiet (quiet for 1d, last contributed 2026-12-09T00:42:14.000Z)
- The Hacker News: active (8 items)
- Bleeping Computer: active (11 items)
- Dark Reading: active (5 items)
- CISA Cybersecurity Advisories: quiet (quiet for 1d, last contributed 2026-12-09T12:00:00.000Z)
- Google Project Zero: quiet (quiet for 17d, last contributed 2026-11-23T08:00:00.000Z)
- Microsoft Security: quiet (quiet for 1d, last contributed 2026-12-08T19:31:32.000Z)
- Cloudflare Security: active (2 items)
- Trail of Bits: active (1 items)
- SANS Internet Storm Center: active (3 items)
- SentinelOne Labs: quiet (quiet for 8d, last contributed 2026-12-02T14:00:03.000Z)
- Huntress: active (4 items)
- watchTowr Labs: stale (quiet for 34d, last contributed 2026-11-05T21:19:58.000Z)
- VulnCheck: active (1 items)
- SOCRadar: active (5 items)
- Rapid7: active (1 items)
- GreyNoise: quiet (quiet for 1d, last contributed 2026-12-09T00:00:00.000Z)
- Unit 42: active (2 items)
- Wiz Research: active (1 items)
- Field Effect: active (1 items)

## Cross-Report Context

- SentryInsight: mode `current`, report date `2026-12-09`, generated `2026-12-09T21:34:12Z`, checked `2026-12-10T15:10:19.063Z` ([https://sentryinsight.ricomanifesto.com/](https://sentryinsight.ricomanifesto.com/))
- GRCInsight: mode `current`, report date `2026-12-10`, generated `2026-12-10T12:29:58.455822Z`, checked `2026-12-10T15:10:19.638Z` ([https://grcinsight.ricomanifesto.com/](https://grcinsight.ricomanifesto.com/))
- SentrySearch: search and verification workspace ([https://sentrysearch.ricomanifesto.com/](https://sentrysearch.ricomanifesto.com/))
- Security & GRC Notes: email briefings combining active exploitation, governance shifts, and security radar ([https://newsletter.ricomanifesto.com/](https://newsletter.ricomanifesto.com/))

## Active Exploitation Signals

Signals fuse deterministic public catalogs (CISA KEV, ENISA EUVD, FIRST EPSS) with multi-source reporting velocity across the 14-day digest window. Tiers prioritize defender review and do not assert unverified compromise.

- **CVE-2026-142748** (Going Wild (Mass Exploitation)): 8 publishers (7d) | 4 in 24h | MDR: GreyNoise, Huntress, Rapid7, SOCRadar, Unit 42 | CISA KEV | ENISA EUVD Exploited | EPSS 99.9% | CVSS 9.8 Pre-Auth | Active exploitation reported | PoC / Weaponization | Supporting items: [The Hacker News: Critical ASP.NET NemesIIS Flaw Under Mass Exploitation, Impacting Over 2,200 Hosts](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-07d2bfde15b0); [Huntress: Exploitation of NemesIIS (CVE-2026-142748) Targets IIS Servers Running ASP.NET](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-43711e9b8a94); [Dark Reading: Critical Microsoft 'NemesIIS' Flaw Under Active Exploitation](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-a7de4049d7db); [Unit 42: NemesIIS: Critical Unauthenticated Vulnerability in Microsoft IIS ASP.NET Actively Exploited](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-2e140b33a217); [The Hacker News: Critical ASP.NET NemesIIS Flaw Draws Exploitation Attempts Just Hours After Disclosure](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-39733d752a9c)
- **CVE-2026-145717** (Going Wild (Mass Exploitation)): 1 publisher (7d) | MDR: SOCRadar | CISA KEV | ENISA EUVD Exploited | EPSS 91.6% | CVSS 9.3 Pre-Auth | Supporting items: [SOCRadar: F5 Confirms Exploitation of BIG-IP APM RCE and AI Guardrails Flaw](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-b8596e950e8e)
  - Discovery leads (unverified): [my.f5.com: F5 advisory](https://my.f5.com/manage/s/article/K000163962) (primary_research_lead)
- **CVE-2026-131530** (Confirmed Active Exploitation): 2 publishers (7d) | 2 in 24h | MDR: SOCRadar | CISA KEV | ENISA EUVD Exploited | EPSS 84.6% | CVSS 6.5 Pre-Auth | Active exploitation reported | Supporting items: [SOCRadar: Cisco Secure Email Gateway CVE-2026-131530 Exploited for Root](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-32c8bd3798ed); [The Hacker News: Hackers Exploit Cisco Secure Email Gateway Flaw That Can Grant Full Root Access](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-35c3cef3576b)
  - Discovery leads (unverified): [sec.cloudapps.cisco.com: security advisory](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-esa-code-inj-8zUTerfW) (vendor_advisory_or_waf)
- **CVE-2026-144435** (Confirmed Active Exploitation): 1 publisher (7d) | CISA KEV | ENISA EUVD Exploited | EPSS 85.3% | CVSS 8.5 | Active exploitation reported | Supporting items: [The Hacker News: F5 Warns of Two Actively Exploited Flaws, Including Critical BIG-IP RCE Vulnerability](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-dfc768aefd1c)

## Briefing Items

### 1. [Nestlé confirms cyberattack impacting customer, partner data](https://www.bleepingcomputer.com/news/security/nestl-confirms-cyberattack-impacting-customer-partner-data/)

- Source: Bleeping Computer | Published: 2026-12-10T14:04:41.000Z | Severity: Monitor | Anchor: [#reporting-d0c85415aaa7](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-d0c85415aaa7)
- Summary: Nestlé has confirmed that attackers breached its systems and accessed information belonging to employees, consumers, and business partners…
- Earlier related coverage (30d): [Nestlé investigates cyberattack claimed by two hacking groups](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-5ab3877327ab) (2d earlier, 2026-12-08, related: Nestl)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 2. [Critical ASP.NET NemesIIS Flaw Under Mass Exploitation, Impacting Over 2,200 Hosts](https://thehackernews.com/2026/12/critical-aspnet-nemesiis-flaw-under.html)

- Source: The Hacker News | Published: 2026-12-10T14:00:57.000Z | Severity: Elevated | Anchor: [#reporting-07d2bfde15b0](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-07d2bfde15b0) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-142748
- Summary: A newly patched critical ASP.NET vulnerability codenamed NemesIIS is proving to be quite the cyber nemesis as it comes under widespread exploitation following public disclosure. The vulnerability, tracked as CVE-2026-142748 (CVSS score: 9.8), was discovered by Searchlight Cyber researcher Adam Kues in the ASP.NET Framework and Microsoft's Internet Information Services (IIS) web server. It was…
- Earlier related coverage (30d): [NemesIIS RCE (CVE-2026-142748) Exploited in IIS and ASP.NET: Everything You Need to Know](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-0e9c7748e094) (1d earlier, 2026-12-09, same CVE: CVE-2026-142748); [Microsoft Patches Critical ASP.NET Flaw (9.8) Enabling Unauthenticated RCE via One HTTP Request](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-26a85b116311) (1d earlier, 2026-12-09, same CVE: CVE-2026-142748); [Critical ASP.NET NemesIIS Flaw Draws Exploitation Attempts Just Hours After Disclosure](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-39733d752a9c) (1d earlier, 2026-12-09, same CVE: CVE-2026-142748)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-142748)](https://sentryinsight.ricomanifesto.com/#cve-2026-142748), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 3. [Deepfake Awareness Training | Managed SAT Episode Generator for Employees](https://www.huntress.com/blog/deepfake-awareness-training-episode-generator)

- Source: Huntress | Published: 2026-12-10T14:00:00.000Z | Severity: Monitor | Anchor: [#reporting-73f531d940a3](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-73f531d940a3)
- Summary: Deepfake awareness training lets employees safely practice spotting impersonation. See how Managed SAT’s Deepfake Episode Generator works.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 4. [GTA VI Release Sparks a New Wave of Malware](https://www.huntress.com/blog/gta-vi-malware)

- Source: Huntress | Published: 2026-12-10T14:00:00.000Z | Severity: Elevated | Anchor: [#reporting-4b47a713dd43](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-4b47a713dd43) | Categories: Malware
- Summary: GTA VI is out on console with no PC release date. Threat actors are filling the gap with fake PC installers and emulators on GitHub that deliver malware.
- Earlier related coverage (30d): [Grand Theft Access: How GTA VI Became a Lure in a Cybercrime Ecosystem](https://sentrydigest.ricomanifesto.com/archive/2026-12-07/#reporting-26976d8653f2) (3d earlier, 2026-12-07, related: GTA)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 5. [Put Your Security Data to Work in the AI Tools You Choose](https://www.rapid7.com/blog/post/ai-make-your-security-data-work-for-ai-tools)

- Source: Rapid7 | Published: 2026-12-10T14:00:00.000Z | Severity: Monitor | Anchor: [#reporting-c6e4e9d35fa9](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-c6e4e9d35fa9) | Categories: AI Security
- Summary: Introducing Rapid7 MCP Gateway, bringing supported Rapid7 SIEM data into your team’s approved AI tools. Security teams face a steady stream of activity to investigate, often with limited time to determine what needs attention. A suspicious login could be harmless, or it could be the start of an account compromise. To tell the difference, an analyst needs to find the relevant records, check for related activity, and understand what the evidence shows before deciding what to do next. Model Context Protocol (MCP) gives AI tools a standard way to connect to security data. That means an analyst can ask a question, follow a lead, and review the records behind an answer within the AI workflow their team chooses. Rapid7 MCP Gateway brings that connection to supported Rapid7 SIEM capabilities. It’s a Rapid7-hosted connection that uses the analyst’s existing product access and permissions. Follow the question to the evidence Say an analyst is reviewing that suspicious login. They could ask their AI tool for the user’s recent sign-ins, then search Rapid7 logs for other activity from an unfamiliar IP address. If they find a related investigation, they can review its case details and alerts before deciding whether to escalate. The absence of results needs care, too. If the analyst expects activity but finds none, they can check whether the relevant sources were reporting. That helps them distinguish a quiet search from a possible gap in the evidence. For someone newer to investigations, a plain-language question can be a practical starting point. An experienced analyst can refine the search and pursue a specific lead. Both still need to examine what the records show. In a 2026 ISC2 survey, 63% of cybersecurity professionals using AI said they spent more time reviewing or validating its outputs than they had a year earlier. The goal here is to make the supporting evidence easier to reach, while keeping the judgment with the security team. What’s available now MCP Gateway is now available to eligible Rapid7 SIEM customers. It gives teams four ways to work with their data through a supported AI client: Search logs: Ask questions about activity and retrieve relevant log records without building every query from scratch. Review investigations: Bring case details and associated alerts into an AI workflow to understand what has already been found and prepare a handoff. Check collection health: See whether supported data sources are reporting before treating missing results as evidence that nothing happened. The Gateway uses the customer’s existing Rapid7 product access and permissions, with MCP gateway tools currently read-only. Teams choose and approve the AI tool they connect, and analysts remain responsible for reviewing its output before acting. Claude Code, Claude Desktop, ChatGPT, and Codex are all supported by the initial release. Start with a question your team already asks A good first use case is a recurring investigation question, such as “What happened around this unfamiliar login?” Identify the records an analyst normally gathers, connect an approved AI tool, and see whether the workflow helps them reach the evidence and an informed next step. The Gateway will launch with Rapid7 SIEM capabilities. Stay tuned for additional capabilities, including planned Exposure Management workflows in 2027. For current availability, supported tools, and setup guidance, see the MCP Gateway documentation.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 6. [Contracon Ransomware Exposed: Affiliate Server Reveals Ties to The Gentlemen and Krybit](https://socradar.io/blog/contracon-ransomware-the-gentlemen-krybit/)

- Source: SOCRadar | Published: 2026-12-10T13:46:38.000Z | Severity: Critical | Anchor: [#reporting-75b55ae2c8ca](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-75b55ae2c8ca) | Categories: Ransomware
- Summary: SOCRadar Threat Research Unit (STRU) identified a ransomware affiliate staging server whose exposed files reveal an end-to-end campaign offering broad access of compromised FortiGate, persistent firewall backdoors, domain takeover, targeting of backup and virtualization platforms, and a coordinated encryption run launched against 14 VMware ESXi hosts. The encryptors staged for that run are previously unreported…
- Earlier related coverage (30d): [Check Point gateways hacked via PHP2Shell to deploy VMware ESXi wiper](https://sentrydigest.ricomanifesto.com/archive/2026-11-13/#reporting-97c01e9fc463) (27d earlier, 2026-11-13, related: ESXi, VMware)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 7. [Meet Wiz Dev Companion, security that works inside your coding agent](https://www.wiz.io/blog/introducing-wiz-dev-companion)

- Source: Wiz Research | Published: 2026-12-10T13:29:24.000Z | Severity: Monitor | Anchor: [#reporting-58e01c34aee6](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-58e01c34aee6)
- Summary: Wiz Dev Companion is now in public preview for Claude Code, Cursor, Copilot, and Codex. It checks the code your agent writes while the agent is writing it, so the agent can fix issues in the session before they can reach the pull request.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 8. [ChatGPT web and Codex are experiencing outages, OpenAI is rolling out a fix](https://www.bleepingcomputer.com/news/artificial-intelligence/chatgpt-web-and-codex-are-experiencing-outages-openai-is-rolling-out-a-fix/)

- Source: Bleeping Computer | Published: 2026-12-10T12:15:11.000Z | Severity: Monitor | Anchor: [#reporting-37d33bf973e6](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-37d33bf973e6)
- Summary: ChatGPT is experiencing elevated errors on the web, with users reporting difficulties loading conversations, accessing Projects, GPTs, and other features. OpenAI has also confirmed problems affecting Codex Web…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 9. [Unpatched critical vulnerabilities in orjson](https://blog.trailofbits.com/2026/12/10/unpatched-critical-vulnerabilities-in-orjson/)

- Source: Trail of Bits | Published: 2026-12-10T12:00:00.000Z | Severity: Critical | Anchor: [#reporting-c9c8a96fca11](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-c9c8a96fca11) | Categories: AI Security, Exploitation, Vulnerability | CVEs: CVE-2026-111182, CVE-2026-111186, CVE-2026-111189, CVE-2026-120505, CVE-2026-120506
- Summary: Unpatched vulnerabilities in orjson, a Python library for working with JSON, can allow arbitrary code execution when serializing untrusted data and allow attackers to alter what an application reads when parsing untrusted JSON. Trail of Bits and OpenAI independently found vulnerabilities in the library, and both teams demonstrated code execution in their tests. We consider these vulnerabilities to be a severe risk, as about 3,000 packages depend on orjson directly and 17,000 depend on it indirectly; the library is downloaded around eight million times per day. There is no patched upstream release of orjson. Despite repeated outreach attempts, the maintainer did not acknowledge or fix these vulnerabilities. Starting on August 6, 2026, Trail of Bits reached out to the maintainer twice, and OpenAI and CERT also tried to make contact. Seth Larson from the Python Software Foundation received only a single reply from the maintainer, and followed up several times. Meanwhile, the maintainer shipped two new orjson releases without fixing the reported issues. If you use orjson, migrate to the Python standard library’s json module or to pydantic_core if they meet your performance and API needs. If you can’t switch right away, use meteorjson, our temporary fork, while you plan a longer-term migration. Affected versions include the latest orjson 3.13.0 version, the entire 3.12.x and 3.11.x series, and releases going back at least to orjson 3.10.6 (released in July 2024). Older versions may also be affected, so do not downgrade as a workaround. What we demonstrated The vulnerabilities we found are exploitable under real-world conditions. The video below shows one of these exploits in a demo app: Video: An orjson exploit in a demo app Meanwhile, a cache-poisoning deserialization vulnerability offers a pathway to privilege escalation. OpenAI researchers discovered that a weak hash function in an orjson key-value caching optimization can be misused to forge or rewrite JSON payloads, both within a single deserialization operation and in a persistent fashion between multiple separate deserializations. Consider this example of orjson being used to process JWT payloads. The attacker is able to exploit the deserialization vulnerability to effectively forge a valid admin JWT token: import json, jwt, secrets # jwt from PyJWT import orjson jwt_key = secrets.token_bytes(32) # say the attacker can control a key name in the JWT payload, # either partially (e.g. a suffix) or fully attacker_chosen = "tkim2bobgfja6gmln7n" claims = {"admin": False, f"group:{attacker_chosen}": True} # the attacker obtains a valid JWT for that payload token = jwt.encode(claims, jwt_key, algorithm="HS256") # the JWT is valid; deserializing with `json` produces the expected result. # but orjson's deserialization erroneously gives the user admin permissions! payload = jwt.api_jws.decode(token, jwt_key, algorithms=["HS256"]) print(json.loads(payload)) # {'admin': False, 'group:tkim2bobgfja6gmln7n': True} print(orjson.loads(payload)) # {'admin': True} The orjson deserialization cache persists data across deserialization operations. Attackers can abuse the vulnerability we identified to induce collisions, evictions, and overwrites of cached key-values at will. This results in an extraordinary ability to manipulate the data deserialized from both attackers’ own requests, as well as requests from innocent users: import orjson # an earlier request puts "admin" in the worker's key cache orjson.loads(b'{"admin":false}') # a later request sends an unrelated key # which is deserialized as "admin"! print(orjson.loads(b'{"group:tkim2bobgfja6gmln7n":true}')) # {'admin': True} Our teams discovered these vulnerabilities using GPT-5.6, GPT-6, and GPT-6 Cyber. What meteorjson changes While we recommend migrating to the Python standard library’s json module or to pydantic_core, these options also come with performance and API considerations: orjson is approximately ten times faster than the standard JSON library in Python, and has built-in support for NumPy types (which is not built into other libraries). Because our attempts to collaborate with the maintainer were unsuccessful, and because some workloads depend on orjson’s capabilities, we chose to create meteorjson, a temporary fork. We will continue to patch other bugs as they’re discovered. meteorjson preserves the same API as orjson 3.13, and we tested it against major downstream dependencies. Its changes are limited to fixes for the vulnerabilities we found in the original orjson project (as well as some CI improvements). We also added a threat model based on the explicit trust boundaries assumed by the project. From now until May 31, 2027, Trail of Bits will fix confirmed security vulnerabilities in meteorjson, regardless of whether we discover them or receive reports from other researchers. We will consider porting new changes from upstream during our maintenance period if their usefulness justifies the time investment. Contact us if you’d like to discuss contributions or longer-term maintenance. Migrating to meteorjson You can install our migrate-orjson-to-meteorjson skill from our skills repository to ask your agent to perform the migration automatically for you. If you’d prefer to do it manually, first update your imports: # Linux (GNU sed) find . -type f -name '*.py' -exec sed -E -i \ -e 's/^([[:space:]]*)import[[:space:]]+orjson([[:space:]]*(#.*)?)$/\1import meteorjson as orjson\2/' \ -e 's/^([[:space:]]*)from[[:space:]]+orjson[[:space:]]+import([[:space:]]+)/\1from meteorjson import\2/' \ {} + # macOS find . -type f -name '*.py' -exec sed -E -i '' \ -e 's/^([[:space:]]*)import[[:space:]]+orjson([[:space:]]*(#.*)?)$/\1import meteorjson as orjson\2/' \ -e 's/^([[:space:]]*)from[[:space:]]+orjson[[:space:]]+import([[:space:]]+)/\1from meteorjson import\2/' \ {} + The command searches for every Python file in the project, and then replaces the import using two rules: import orjson → import meteorjson as orjson from orjson import → from meteorjson import Update other import forms manually, including aliased imports and imports containing multiple modules on a single line. Also, review the changes because these commands can also modify matching text inside multiline strings. Update your project’s dependencies too. If you use uv, run the following commands: uv add meteorjson uv remove orjson Or for requirements.txt: # Linux (GNU sed) sed -E -i \ 's/^[[:space:]]*orjson([[:space:]]|\[|[<>=!~;@#]|$).*/meteorjson>=3.12,<4/' \ requirements.txt # macOS sed -E -i '' \ 's/^[[:space:]]*orjson([[:space:]]|\[|[<>=!~;@#]|$).*/meteorjson>=3.12,<4/' \ requirements.txt While the command above should work in general, we recommend reviewing the changes and running your project’s entire test suite before publishing. Checking for transitive dependencies that use orjson After installing your project, run the following commands to check whether any of its transitive dependencies still require orjson: # With uv uv tree --frozen --invert --package orjson # With pip (assume inside virtual environment) python3 -m pip show orjson | grep "Required-by: " In the uv output, look for packages that depend on orjson. In the pip output, check whether the Required-by field lists any packages. If it does, look for an updated release of those packages that no longer requires orjson. If no suitable update is available, you can try a temporary compatibility shim. It installs an import hook that redirects orjson imports to meteorjson, including imports from third-party packages. The shim can fail if, for example, orjson loads before the hook runs, another import hook interferes, or a dependency relies on an API incompatible with orjson 3.13.0, among other reasons. # With uv uv add 'meteorjson[orjson]' # With pip python3 -m pip install 'meteorjson[orjson]' However, redirecting imports does not remove the original orjson package. If you use uv and want to exclude it from dependency resolution, add the following setting under [tool.uv] in pyproject.toml: [tool.uv] exclude-dependencies = ["orjson"] Then, sync and verify that the original package is no longer installed. What happens after the maintenance window closes? Trail of Bits will maintain meteorjson through May 31, 2027. We will explore transferring maintenance to another organization or finding a more sustainable way to support the fork. Neither ongoing support nor a handoff is guaranteed, so plan to migrate off meteorjson before the maintenance window closes. If you would like to discuss taking over the maintenance of meteorjson, or if you want help working through security reports for your own project, you can contact Trail of Bits. Acknowledgements We would like to thank everyone who helped with the disclosure or offered feedback on this post - in particular, Seth Larson, Jacob Finkelman, Vijay Sarvepalli, Facundo Tuesca, William Woodruff, Zanie Blue, Konstantin Schütze, Ee Durbin, Pieter Hooimeijer, Jelle Zijlstra, Kevin Liu, Charlie Marsh, Jamie Brim, Mikhail Sosonkin, and Drew Hintz. We would also like to acknowledge the hard work and dedication of open-source maintainers. Appendix: Disclosure timeline The disclosure timeline was as follows: July 25, 2026: Trail of Bits discovers the issue in orjson. August 6, 2026: Trail of Bits sends the first disclosure email to the orjson maintainer. August 14, 2026: Release of orjson 3.12.0 with a refactor of the code, but without fixing the issue. August 19, 2026: OpenAI independently discovers issues in orjson and contacts security engineers Jacob Finkelman (Rust Foundation) and Seth Larson (Python Software Foundation) for coordination help. August 19, 2026: Seth Larson sends an initial message to the maintainer about discovered vulnerabilities and requests a threat model. August 24, 2026: Seth Larson sends a follow-up. August 26, 2026: Seth Larson receives a reply from the maintainer. However, the maintainer neither confirms the vulnerabilities nor shares a threat model. Seth follows up the same day, requesting a threat model and asking whether the vulnerability reports would be accepted. September 4, 2026: Seth Larson follows up again. September 8, 2026: Seth Larson follows up and sets a November 17, 2026 deadline for the advisory. September 24, 2026: Trail of Bits follows up. September 29, 2026: Seth Larson follows up again. October 7, 2026: Release of orjson 3.13.0, without acknowledgment or fixes of the identified issues. October 14, 2026: Seth Larson follows up after the 3.13.0 release. October 15, 2026: OpenAI CNA assigns CVE-2026-111182, CVE-2026-111186, and CVE-2026-111189. October 26, 2026: Beginning of the disclosure process with CERT.org. November 2, 2026: CERT.org acknowledges the issues and assigns two CVE identifiers: CVE-2026-120505 and CVE-2026-120506. They also state that they were unable to reach the maintainer. November 17, 2026: Deadline expires without a further reply from the maintainer, 103 days from Trail of Bits’ disclosure and 90 days from OpenAI’s. November 23, 2026: OpenAI and Trail of Bits connect the independent discoveries and begin collaborating. December 10, 2026: Release of the public disclosure.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 10. [IIS2Bleed (CVE-2026-145705) Leaks IIS machineKeys, Opens Path to RCE](https://socradar.io/blog/iis2bleed-cve-2026-145705-http-sys-iis-machinekey-leak/)

- Source: SOCRadar | Published: 2026-12-10T11:24:49.000Z | Severity: Critical | Anchor: [#reporting-43396aac61ac](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-43396aac61ac) | Categories: Data Breach, Vulnerability | CVEs: CVE-2026-145705
- Summary: IIS2Bleed, tracked as CVE-2026-145705, is an out-of-bounds read in the Windows HTTP.sys driver that lets an unauthenticated attacker pull memory from an IIS server over HTTP/2 or HTTP/3. Microsoft classifies it as information disclosure, but the researchers behind it showed that on some ASP.NET sites the leak exposes web.config and an explicit machineKey, which is…
- Earlier related coverage (30d): [IIS2Bleed: Researchers Turn 7.5-Rated Windows Flaw Into Unauthenticated RCE on IIS Servers](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-3afb3ea31079) (1d earlier, 2026-12-09, related: ASP.NET, HTTP.sys, IIS, IIS2Bleed); [NemesIIS (CVE-2026-142748): Critical Unauthenticated Remote Code Execution In Microsoft .NET Framework](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-5ce71165dfb0) (1d earlier, 2026-12-09, related: ASP.NET, IIS, machineKey); [Microsoft Patches Critical ASP.NET Flaw (9.8) Enabling Unauthenticated RCE via One HTTP Request](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-26a85b116311) (1d earlier, 2026-12-09, related: ASP.NET, IIS)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-145705)](https://sentryinsight.ricomanifesto.com/#cve-2026-145705), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 11. [Glucose Monitor Bugs Could Open Door to Fatal Overdoses](https://www.darkreading.com/vulnerabilities-threats/glucose-monitor-bugs-fatal-overdoses)

- Source: Dark Reading | Published: 2026-12-10T11:20:00.000Z | Severity: Monitor | Anchor: [#reporting-f0a3a819ef2f](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-f0a3a819ef2f)
- Summary: Diabetes monitors can be hacked, but certain Chinese IoT vendors aren't rushing to fix them. This poses a real, if not likely, risk to diabetes patients, especially those using automatic insulin pumps.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 12. [The Hacker's Toolkit Is Already on Your Endpoints - This Webinar Shows How to Spot It](https://thehackernews.com/2026/12/the-hackers-toolkit-is-already-on-your.html)

- Source: The Hacker News | Published: 2026-12-10T11:19:29.000Z | Severity: Monitor | Anchor: [#reporting-7e27685ee076](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-7e27685ee076)
- Summary: Your security team sees PowerShell running on an endpoint. It's a legitimate Windows utility, used every day by IT administrators. But this time, it could be an attacker. How would your team tell the difference? In Bitdefender's 2025 analysis of 700,000 incidents, living-off-the-land (LOTL) binaries appeared in 84% of attacks. Yet malicious activity represents only a tiny fraction of everyday…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 13. [Cisco Secure Email Gateway CVE-2026-131530 Exploited for Root](https://socradar.io/blog/cisco-secure-email-gateway-cve-2026-131530-exploited/)

- Source: SOCRadar | Published: 2026-12-10T11:19:07.000Z | Severity: Critical | Anchor: [#reporting-32c8bd3798ed](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-32c8bd3798ed) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-131530
- Summary: Attackers are exploiting CVE-2026-131530, a flaw in the Anti-Spam engine of Cisco Secure Email Gateway that lets an unauthenticated attacker run commands as root by sending a single crafted email. Cisco disclosed the bug on December 9, 2026, saying its Product Security Incident Response Team (PSIRT) became aware of active exploitation this month. CISA added…
- Earlier related coverage (30d): [Schneider Electric Oracle Java SE and OpenJDK](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-5ea1c4d2f6bb) (2d earlier, 2026-12-08, related: Gateway, Product); [SAP patches max severity flaws in Commerce Cloud, API Gateway](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-2cac1da9bf1d) (1d earlier, 2026-12-09, related: Gateway)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 14. [F5 Confirms Exploitation of BIG-IP APM RCE and AI Guardrails Flaw](https://socradar.io/blog/f5-big-ip-apm-cve-2026-145717-ai-guardrails-exploited/)

- Source: SOCRadar | Published: 2026-12-10T11:07:31.000Z | Severity: Elevated | Anchor: [#reporting-b8596e950e8e](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-b8596e950e8e) | Categories: AI Security, Exploitation, Vulnerability | CVEs: CVE-2026-145717
- Summary: F5 has confirmed attacks on two vulnerabilities: a critical unauthenticated code execution flaw in BIG-IP Access Policy Manager (APM) and a server-side request forgery (SSRF) bug in its AI Guardrails and AI Red Team products. F5 says it has learned that both have been exploited, but it has not described the attacks, named an actor…
- Earlier related coverage (30d): [F5 Warns 6 Critical BIG-IP Flaws Can Crash Traffic in Specific Setups, May Allow RCE](https://sentrydigest.ricomanifesto.com/archive/2026-11-18/#reporting-4ab4f5e03685) (22d earlier, 2026-11-18, related: APM, BIG-IP, F5); [F5 releases emergency patches for critical BIG-IP RCE flaws](https://sentrydigest.ricomanifesto.com/archive/2026-11-20/#reporting-6008bba5a127) (20d earlier, 2026-11-20, related: BIG-IP, F5)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 15. [Microsoft fixes printing issues triggered by security updates](https://www.bleepingcomputer.com/news/microsoft/microsoft-fixes-printing-issues-caused-by-november-windows-security-updates/)

- Source: Bleeping Computer | Published: 2026-12-10T10:52:26.000Z | Severity: Monitor | Anchor: [#reporting-e5778afaf4b2](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-e5778afaf4b2)
- Summary: Microsoft has fixed a known issue that breaks printing for documents with complex formatting after installing the November 2026 Windows security updates…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 16. [Hackers Turn OpenCode AI Coding Agent Into an Attack Tool Using Fake CAPTCHAs](https://thehackernews.com/2026/12/hackers-turn-opencode-ai-coding-agent.html)

- Source: The Hacker News | Published: 2026-12-10T10:45:54.000Z | Severity: Monitor | Anchor: [#reporting-1019b80de5e9](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-1019b80de5e9) | Categories: AI Security
- Summary: Microsoft haș disclosed details of a ClickFix campaign targeting cryptocurrency users to install a malicious browser extension and abuse a legitimate artificial intelligence (AI) coding agent. "The campaign uses a fake CAPTCHA to instruct targets to paste a PowerShell command into the Windows Run dialog box," the tech giant said. "The command downloads an installer that adds a malicious PDF…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 17. [ISC Stormcast For Thursday, December 10th, 2026 https://isc.sans.edu/podcastdetail/10212, (Thu, Dec 10th)](https://isc.sans.edu/diary/rss/33598)

- Source: SANS Internet Storm Center | Published: 2026-12-10T10:35:11.000Z | Severity: Monitor | Anchor: [#reporting-c55f4b46f57a](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-c55f4b46f57a)
- Summary: (c) SANS Internet Storm Center. https://isc.sans.edu Creative Commons Attribution-Noncommercial 3.0 United States License.
- Earlier related coverage (30d): [ISC Stormcast For Wednesday, December 9th, 2026 https://isc.sans.edu/podcastdetail/10210, (Wed, Dec 9th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-98c6614ec3e9) (1d earlier, 2026-12-09, related: Attribution-Noncommercial, Storm, isc.sans.edu); [ISC Stormcast For Tuesday, December 8th, 2026 https://isc.sans.edu/podcastdetail/10208, (Tue, Dec 8th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-061d2c5ee873) (2d earlier, 2026-12-08, related: Attribution-Noncommercial, Storm, isc.sans.edu); [ISC Stormcast For Monday, December 7th, 2026 https://isc.sans.edu/podcastdetail/10206, (Mon, Dec 7th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-07/#reporting-6923da59a88a) (3d earlier, 2026-12-07, related: Attribution-Noncommercial, Storm, isc.sans.edu)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 18. [Cloudflare’s forced withdrawal of 1.1.1.1 from Belgium](https://blog.cloudflare.com/1111-withdrawal-from-belgium/)

- Source: Cloudflare Security | Published: 2026-12-10T10:00:00.000Z | Severity: Monitor | Anchor: [#reporting-372ed3155ea7](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-372ed3155ea7)
- Summary: On January 2, 2027, as a result of a recent court order, Cloudflare will stop offering its public DNS resolver 1.1.1.1 to users in Belgium. We have serious concerns about the impact this will have on Internet users in Belgium, and about the broader implications for the open Internet. We are making this announcement now to try to raise awareness of the issue and minimize disruption.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 19. [Operation Kleptoparasite: 1.35M Cards Stolen From a Checker](https://socradar.io/blog/operation-kleptoparasite-card-checker-breach/)

- Source: SOCRadar | Published: 2026-12-10T09:45:45.000Z | Severity: Monitor | Anchor: [#reporting-fe0826486504](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-fe0826486504)
- Summary: SOCRadar Threat Research Unit (STRU) identified a payment card theft campaign in which a financially motivated threat actor compromised a commercial card validation service, one of the underground platforms fraudsters pay to test stolen cards, and exfiltrated the cards its customers had submitted, together with the validation result for each. STRU tracks the campaign as…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 20. [Cisco warns of new Secure Email Gateway zero-day exploited in attacks](https://www.bleepingcomputer.com/news/security/cisco-warns-of-new-secure-email-gateway-zero-day-exploited-in-attacks/)

- Source: Bleeping Computer | Published: 2026-12-10T09:44:22.000Z | Severity: Critical | Anchor: [#reporting-94a96fdcf5d6](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-94a96fdcf5d6) | Categories: Exploitation, Vulnerability
- Summary: Cisco warned customers to patch an actively exploited AsyncOS zero-day flaw that lets attackers gain root-level command execution on Secure Email Gateways…
- Earlier related coverage (30d): [SAP patches max severity flaws in Commerce Cloud, API Gateway](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-2cac1da9bf1d) (1d earlier, 2026-12-09, related: Gateway)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 21. [Microsoft confirms Bluetooth issues after December Windows updates](https://www.bleepingcomputer.com/news/microsoft/microsoft-confirms-bluetooth-calling-issues-after-december-updates/)

- Source: Bleeping Computer | Published: 2026-12-10T08:40:20.000Z | Severity: Monitor | Anchor: [#reporting-60e890dcc80c](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-60e890dcc80c)
- Summary: Microsoft has confirmed that this month's Windows 11 KB5135566 security update is causing Bluetooth issues that prevent users from making calls using hands-free devices…
- Earlier related coverage (30d): [Microsoft testing fix for Windows 11 Bluetooth audio quality drops](https://sentrydigest.ricomanifesto.com/archive/2026-11-23/#reporting-fb4c07fac3ca) (17d earlier, 2026-11-23, related: Bluetooth)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 22. [Texas, Maryland confirm cyber incidents as unemployment sites go dark](https://www.bleepingcomputer.com/news/security/texas-maryland-confirm-cyber-incidents-as-unemployment-sites-go-dark/)

- Source: Bleeping Computer | Published: 2026-12-10T08:01:11.000Z | Severity: Monitor | Anchor: [#reporting-f956fb7669a3](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-f956fb7669a3)
- Summary: The Texas Workforce Commission (TWC) has confirmed a cyber incident behind its days-long unemployment portal outage, following reports of hijacked claimant accounts. The U.S. Labor Department has opened a criminal probe as attacks hit unemployment systems in at least 17 states…
- Earlier related coverage (30d): [Texas Workforce Commission down for days amid account hijack reports](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-7c15fd53a01f) (2d earlier, 2026-12-09, related: TWC, Texas, Workforce)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 23. [Critical NemesIIS Microsoft flaw now widely exploited in attacks](https://www.bleepingcomputer.com/news/security/critical-nemesiis-microsoft-flaw-now-widely-exploited-in-attacks/)

- Source: Bleeping Computer | Published: 2026-12-10T07:35:31.000Z | Severity: Elevated | Anchor: [#reporting-8e409a758871](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-8e409a758871) | Categories: Exploitation, Vulnerability
- Summary: Threat actors have begun exploiting a critical ASP.NET vulnerability (dubbed NemesIIS) in widespread attacks hours after Microsoft released security patches on Tuesday…
- Earlier related coverage (30d): [NemesIIS flaw exposes Microsoft IIS servers to zero-click attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-ad9199cb8584) (1d earlier, 2026-12-09, related: ASP.NET, NemesIIS); [NemesIIS (CVE-2026-142748): Critical Unauthenticated Remote Code Execution In Microsoft .NET Framework](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-5ce71165dfb0) (1d earlier, 2026-12-09, related: ASP.NET, NemesIIS); [Microsoft Patches Critical ASP.NET Flaw (9.8) Enabling Unauthenticated RCE via One HTTP Request](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-26a85b116311) (1d earlier, 2026-12-09, related: ASP.NET, NemesIIS)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 24. [Apache Patches Critical HTTP/2 Flaw That Could Allow RCE on Servers Using Reverse DNS Lookups](https://thehackernews.com/2026/12/apache-patches-critical-http2-flaw-that.html)

- Source: The Hacker News | Published: 2026-12-10T07:27:01.000Z | Severity: Elevated | Anchor: [#reporting-162952dfcef9](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-162952dfcef9) | Categories: Vulnerability
- Summary: A critical flaw in Apache HTTP Server's HTTP/2 module allows a remote attacker to corrupt the server's memory, crash one of its child processes, and potentially lead to remote code execution. Only servers that have HTTP/2 turned on and that perform reverse DNS lookups of a client's address are affected. Version 2.4.72, released yesterday, fixes the flaw. The Apache Software Foundation…
- Earlier related coverage (30d): [Critical Apache Roller RCE Flaw Under Active Exploitation, No Authentication Required](https://sentrydigest.ricomanifesto.com/archive/2026-11-18/#reporting-6ec0dce548ff) (22d earlier, 2026-11-18, related: Apache, Foundation); [Critical Apache HTTP/2 Flaw Could Let Unauthenticated Attackers Execute Code Remotely](https://sentrydigest.ricomanifesto.com/archive/2026-11-12/#reporting-b92486adb822) (28d earlier, 2026-11-12, related: Apache); [Apache HTTP Server patches critical HTTP/2 remote code execution flaw](https://sentrydigest.ricomanifesto.com/archive/2026-11-12/#reporting-e1501a330e51) (28d earlier, 2026-11-12, related: Apache)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 25. [Attackers Target Ivanti ITSM Just One Day After Patch Released for CVSS 10.0 RCE Flaw](https://thehackernews.com/2026/12/attackers-target-ivanti-itsm-just-one.html)

- Source: The Hacker News | Published: 2026-12-10T06:41:22.000Z | Severity: Elevated | Anchor: [#reporting-37d2927d0d82](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-37d2927d0d82) | Categories: Exploitation, Vulnerability
- Summary: Threat actors have been observed attempting to break into Ivanti IT Service Management (ITSM) and execute arbitrary code, according to telemetry data from Previdian. The threat intelligence firm said it observed an exploitation attempt targeting Ivanti ITSM through its global honeypot network. The activity took the form of a crafted HTTP POST request containing a JSON-based .NET…
- Earlier related coverage (30d): [NemesIIS (CVE-2026-142748): Critical Unauthenticated Remote Code Execution In Microsoft .NET Framework](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-5ce71165dfb0) (1d earlier, 2026-12-09, related: NET, POST, Previdian); [Ivanti, SAP, and WatchGuard Patch Critical Flaws, Including Three CVSS 10.0 Bugs Requiring No Login](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-336e0ce7e8e4) (1d earlier, 2026-12-09, related: ITSM, Ivanti); [Ivanti warns of max-severity ITSM remote code execution flaw](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-ce10220cd058) (1d earlier, 2026-12-09, related: ITSM, Ivanti)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 26. [F5 Warns of Two Actively Exploited Flaws, Including Critical BIG-IP RCE Vulnerability](https://thehackernews.com/2026/12/f5-warns-of-two-actively-exploited.html)

- Source: The Hacker News | Published: 2026-12-10T06:25:53.000Z | Severity: Critical | Anchor: [#reporting-dfc768aefd1c](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-dfc768aefd1c) | Categories: AI Security, Exploitation, Vulnerability | CVEs: CVE-2026-144435
- Summary: Two security vulnerabilities impacting F5 BIG-IP Access Policy Manager (APM), AI Guardrails, and AI Red Team have come under active exploitation, F5 said Wednesday. The first of the two flaws is CVE-2026-144435 (CVSS v3 score: 6.5/CVSS v4 score: 8.5), which affects the Web Interface of F5 AI Guardrails and F5 AI Red Team. "When the CAI_MODERATOR_ALLOW_WORKFLOW_PRIVATE_URL configuration is set…
- Earlier related coverage (30d): [F5 Warns 6 Critical BIG-IP Flaws Can Crash Traffic in Specific Setups, May Allow RCE](https://sentrydigest.ricomanifesto.com/archive/2026-11-18/#reporting-4ab4f5e03685) (22d earlier, 2026-11-18, related: APM, BIG-IP, F5); [F5 releases emergency patches for critical BIG-IP RCE flaws](https://sentrydigest.ricomanifesto.com/archive/2026-11-20/#reporting-6008bba5a127) (20d earlier, 2026-11-20, related: BIG-IP, F5)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 27. [Hackers Exploit Cisco Secure Email Gateway Flaw That Can Grant Full Root Access](https://thehackernews.com/2026/12/hackers-exploit-cisco-secure-email.html)

- Source: The Hacker News | Published: 2026-12-10T06:20:08.000Z | Severity: Critical | Anchor: [#reporting-35c3cef3576b](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-35c3cef3576b) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-131530
- Summary: Cisco has released security updates for a Critical-severity security flaw impacting Secure Email Gateway that has come under active exploitation in the wild. The vulnerability, tracked as CVE-2026-131530 (CVSS score: 6.5), is a case of code injection impacting the Anti-Spam engine of Cisco AsyncOS Software for Cisco Secure Email Gateway that could allow an unauthenticated, remote attacker to…
- Earlier related coverage (30d): [SAP patches max severity flaws in Commerce Cloud, API Gateway](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-2cac1da9bf1d) (1d earlier, 2026-12-09, related: Gateway)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 28. [Exploitation of NemesIIS (CVE-2026-142748) Targets IIS Servers Running ASP.NET](https://www.huntress.com/blog/nemesiis-exploitation-iis-aspnet)

- Source: Huntress | Published: 2026-12-10T04:00:00.000Z | Severity: Elevated | Anchor: [#reporting-43711e9b8a94](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-43711e9b8a94) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-142748
- Summary: Huntress is seeing exploitation of NemesIIS (CVE-2026-142748) on IIS servers. Here is what we observed, how to hunt for it, and what to patch.
- Earlier related coverage (30d): [NemesIIS RCE (CVE-2026-142748) Exploited in IIS and ASP.NET: Everything You Need to Know](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-0e9c7748e094) (1d earlier, 2026-12-09, same CVE: CVE-2026-142748); [Microsoft Patches Critical ASP.NET Flaw (9.8) Enabling Unauthenticated RCE via One HTTP Request](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-26a85b116311) (1d earlier, 2026-12-09, same CVE: CVE-2026-142748); [Critical ASP.NET NemesIIS Flaw Draws Exploitation Attempts Just Hours After Disclosure](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-39733d752a9c) (1d earlier, 2026-12-09, same CVE: CVE-2026-142748)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-142748)](https://sentryinsight.ricomanifesto.com/#cve-2026-142748), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 29. [The 2026 Rise in Known Exploited Vulnerabilities](https://www.vulncheck.com/blog/exploitation-on-the-rise)

- Source: VulnCheck | Published: 2026-12-10T00:00:00.000Z | Severity: Elevated | Anchor: [#reporting-b6da537a9775](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-b6da537a9775) | Categories: Exploitation, Vulnerability
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 30. [HashiCorp confirms Terraform cloud breach, suspends services](https://www.bleepingcomputer.com/news/security/hashicorp-confirms-terraform-cloud-breach-suspends-services/)

- Source: Bleeping Computer | Published: 2026-12-09T23:05:10.000Z | Severity: Critical | Anchor: [#reporting-3fc67faed671](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-3fc67faed671) | Categories: Cloud, Data Breach
- Summary: IBM subsidiary HashiCorp has suspended its HCP Terraform cloud services after discovering that attackers gained unauthorized access to the environment, as the company continues to investigate a security breach disclosed earlier this week…
- Earlier related coverage (30d): [HashiCorp GitHub breach exposes keys used to publish software](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-25b12c711f53) (2d earlier, 2026-12-08, related: HashiCorp, Terraform); [HashiCorp Urges Users to Pause Automated Terraform and Vault Upgrades After CI Attack](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-70d03caf778b) (1d earlier, 2026-12-08, related: HashiCorp, Terraform)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 31. [Critical Microsoft 'NemesIIS' Flaw Under Active Exploitation](https://www.darkreading.com/vulnerabilities-threats/critical-microsoft-nemesiis-flaw-active-exploitation)

- Source: Dark Reading | Published: 2026-12-09T22:52:05.000Z | Severity: Critical | Anchor: [#reporting-a7de4049d7db](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-a7de4049d7db) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-142748
- Summary: CVE-2026-142748, a remote code execution flaw affecting Microsoft's Internet Information Services (IIS), could have a broad reach across the tech ecosystem.
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-142748)](https://sentryinsight.ricomanifesto.com/#cve-2026-142748), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 32. [NemesIIS: Critical Unauthenticated Vulnerability in Microsoft IIS ASP.NET Actively Exploited](https://unit42.paloaltonetworks.com/nemesiis-cve-2026-142748/)

- Source: Unit 42 | Published: 2026-12-09T22:30:29.000Z | Severity: Critical | Anchor: [#reporting-2e140b33a217](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-2e140b33a217) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-142748
- Summary: Analysis of CVE-2026-142748 (NemesIIS), a critical unauthenticated RCE flaw in Microsoft IIS .NET Framework. Read the analysis and patching guidance. The post NemesIIS: Critical Unauthenticated Vulnerability in Microsoft IIS ASP.NET Actively Exploited appeared first on Unit 42.
- Earlier related coverage (30d): [Microsoft Closes 2026 With 1,300+ Patch Tuesday Fixes](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-466f8486f418) (1d earlier, 2026-12-09, related: NET, NemesIIS); [Hackers Exploit Critical ASP.NET Anti-CSRF Library Flaw Allowing Unauthenticated RCE](https://sentrydigest.ricomanifesto.com/archive/2026-11-23/#reporting-659149ed49d8) (16d earlier, 2026-11-23, related: ASP.NET)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-142748)](https://sentryinsight.ricomanifesto.com/#cve-2026-142748), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 33. [Fortra Confirms Cobalt Strike Disruption Was a Cyberattack](https://www.darkreading.com/cyberattacks-data-breaches/fortra-confirms-cobalt-strike-disruption-cyberattack)

- Source: Dark Reading | Published: 2026-12-09T21:14:07.000Z | Severity: Monitor | Anchor: [#reporting-ea8321b9a202](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-ea8321b9a202) | Categories: AI Security
- Summary: The company said an unspecified incident where it revoked all Cobalt Strike licenses and took its download server offline was a cyberattack, with an AI-assisted component.
- Earlier related coverage (30d): [Fortra revokes all Cobalt Strike license keys after cyberattack](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-b53db712d0de) (1d earlier, 2026-12-08, related: Cobalt, Strike); [Fortra Revokes All Current Cobalt Strike License Keys After Reported AI-Driven Cyberattack](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-d49cc446e1bf) (1d earlier, 2026-12-09, related: Cobalt, Strike)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 34. [TeamViewer patches critical remote code execution vulnerability chain](https://fieldeffect.com/blog/teamviewer-critical-rce-vulnerability-chain)

- Source: Field Effect | Published: 2026-12-09T21:09:29.000Z | Severity: Critical | Anchor: [#reporting-2b84208d23f5](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-2b84208d23f5) | Categories: Cloud, Exploitation, Vulnerability | CVEs: CVE-2026-125690
- Summary: At a glance: TeamViewer disclosed and patched CVE-2026-125690 on December 7, 2026, a critical vulnerability chain that lets an unauthenticated threat actor execute code on devices running vulnerable TeamViewer Remote, Tensor, or ONE clients, with no user interaction. Successful exploitation can allow unauthenticated remote code execution over a network without user interaction. TeamViewer devices are reached through TeamViewer's cloud by ID, not through an inbound firewall port, so blocking inbound traffic does not reduce exposure. Upgrading the client removes the vulnerability. Removing the client, stopping its service, or blocking its outbound connections to TeamViewer's servers removes the device from reach.
- Earlier related coverage (30d): [TeamViewer Warns of Critical CVSS 10.0 Flaw That Could Allow Remote Code Execution](https://sentrydigest.ricomanifesto.com/archive/2026-12-07/#reporting-38986ea40c4c) (2d earlier, 2026-12-07, same CVE: CVE-2026-125690); [TeamViewer urges customers to patch max severity RCE chain](https://sentrydigest.ricomanifesto.com/archive/2026-12-07/#reporting-7902961a7a9a) (2d earlier, 2026-12-07, related: TeamViewer)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 35. [Bare metal host Latitude.sh breach led to customer server hacks](https://www.bleepingcomputer.com/news/security/bare-metal-host-latitudesh-breach-led-to-customer-server-hacks/)

- Source: Bleeping Computer | Published: 2026-12-09T20:57:15.000Z | Severity: Critical | Anchor: [#reporting-e796232c43d6](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-e796232c43d6) | Categories: Cloud, Data Breach
- Summary: Cloud infrastructure provider Latitude.sh was hit by a cyberattack that caused service disruption to the management platform and virtual machines…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 36. [Open-sourcing the new security-audit skill: Built from the bugs we found and the ones we missed](https://blog.cloudflare.com/new-security-audit-skill/)

- Source: Cloudflare Security | Published: 2026-12-09T20:27:24.000Z | Severity: Monitor | Anchor: [#reporting-a09bb12f9ff0](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-a09bb12f9ff0) | Categories: AI Security, Compliance
- Summary: Our open source security-audit skill has a new version. It finds bugs that other open source tools miss, runs on any modern frontier model, and is built from everything we’ve learned finding bugs at scale.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (general report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 37. [ClickFix attacks install OpenCode AI agent to steal victim’s data](https://www.bleepingcomputer.com/news/security/clickfix-attacks-install-opencode-ai-agent-to-steal-victims-data/)

- Source: Bleeping Computer | Published: 2026-12-09T20:11:08.000Z | Severity: Monitor | Anchor: [#reporting-671702f3fca8](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-671702f3fca8) | Categories: AI Security
- Summary: A ClickFix campaign targeting cryptocurrency users abuses the legitimate OpenCode app to deliver malicious instructions to AI agents through scripts installed on compromised Windows systems…
- Earlier related coverage (30d): [ClickFix campaign targets crypto users with AI coding agent](https://sentrydigest.ricomanifesto.com/archive/2026-12-09/#reporting-cc4ac10108b5) (1d earlier, 2026-12-09, related: ClickFix); [How Attackers Are Adapting ClickFix Into Longer Attack Chains](https://sentrydigest.ricomanifesto.com/archive/2026-12-03/#reporting-456662bd5057) (6d earlier, 2026-12-03, related: ClickFix); [ROMULUS ClickFix Attacks Deliver RAT That Can Spy on Users and Control PCs](https://sentrydigest.ricomanifesto.com/archive/2026-11-20/#reporting-e40617893cab) (19d earlier, 2026-11-20, related: ClickFix)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 38. [CMMC Change Control: Block Attacks Without Delay | Huntress](https://www.huntress.com/blog/cmmc-change-control)

- Source: Huntress | Published: 2026-12-09T19:30:00.000Z | Severity: Monitor | Anchor: [#reporting-4efbbdf1d434](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-4efbbdf1d434)
- Summary: CMMC change control requires approval for system changes. Learn how pre-approving security-improving changes lets you block attackers faster.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 39. [NemesIIS - patch your Microsoft IIS servers immediately, (Wed, Dec 9th)](https://isc.sans.edu/diary/rss/33592)

- Source: SANS Internet Storm Center | Published: 2026-12-09T18:20:17.000Z | Severity: Elevated | Anchor: [#reporting-73fb1886a0be](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-73fb1886a0be) | Categories: Exploitation, Vulnerability
- Summary: EDIT: since the full RCE exploit is out, and this can be easily made wormable, we are raising Infocon to YELLOW.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 40. [Threat Hunting With Cloudflare's GraphQL Analytics API, (Wed, Dec 9th)](https://isc.sans.edu/diary/rss/33594)

- Source: SANS Internet Storm Center | Published: 2026-12-09T18:12:08.000Z | Severity: Monitor | Anchor: [#reporting-f012440ab613](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-f012440ab613)
- Summary: How can you know if you are being targeted with attacks like NemesIIS if you have a CloudFlare Web Application Firewall (WAF)? Everything in this diary assumes one thing about your setup. Your site sits behind a WAF, and the origin server only accepts requests that come through it. By origin, I mean the server that actually hosts the site. Anything that tries to reach the origin on its own IP address, on another port or by any other route around the WAF gets no answer. If that is not the case yet, the GraphQL datasets will be missing whatever an attacker chooses to send directly. The techniques below lose most of their value in that situation, so it is worth closing that gap first. The What to Do section near the end explains how to close it and how to check it from the outside.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 41. [How Agentic AI Is Changing the Healthcare Cyberthreat Landscape](https://unit42.paloaltonetworks.com/agentic-ai-healthcare-landscape/)

- Source: Unit 42 | Published: 2026-12-09T17:40:58.000Z | Severity: Monitor | Anchor: [#reporting-bf5e23c06e1b](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-bf5e23c06e1b) | Categories: AI Security
- Summary: Adversaries use agentic AI to target healthcare at machine speed. Learn how to defend clinical AI, protect patient data and close the defensive window. The post How Agentic AI Is Changing the Healthcare Cyberthreat Landscape appeared first on Unit 42.
- Earlier related coverage (30d): [One Does Not Simply Panic About Agentic AI, (Mon, Dec 7th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-5f020e52b9db) (2d earlier, 2026-12-08, related: Agentic)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 42. [Russia-Linked Caspian Raven Hackers Target 36 Entities in Cyber Espionage Campaign](https://thehackernews.com/2026/12/russia-linked-caspian-raven-hackers.html)

- Source: The Hacker News | Published: 2026-12-09T17:28:54.000Z | Severity: Monitor | Anchor: [#reporting-be42a82a217a](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-be42a82a217a)
- Summary: Cybersecurity researchers have disclosed details of a cyber espionage campaign targeting energy, defense, government, and aviation organizations across Central Asia and the Caucasus. The activity, tracked by Check Point Research (CPR) under the moniker Caspian Raven, is assessed to be a Russian state-aligned operation targeting Kazakhstan, Uzbekistan, Armenia, Azerbaijan, Georgia, and Türkiye.
- Earlier related coverage (30d): [Hackers Compromise 24 Check Point Management Servers in Suspected AI-Driven Attack Campaign](https://sentrydigest.ricomanifesto.com/archive/2026-11-25/#reporting-d5f3ce6a4d9a) (14d earlier, 2026-11-25, related: Check, Point); [Hackers compromise Check Point Servers in 22 organizations](https://sentrydigest.ricomanifesto.com/archive/2026-11-24/#reporting-53f2a1acf596) (15d earlier, 2026-11-24, related: Check, Point); [Hackers Exploit PHP2Shell Flaws in Check Point Gateways to Deploy TSGA Backdoor and Wipe ESXi Files](https://sentrydigest.ricomanifesto.com/archive/2026-11-13/#reporting-69d1a63879fd) (26d earlier, 2026-11-13, related: Check, Point)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 43. ['Dolos' AI Attack Hides Malicious Instructions Inside Images](https://www.darkreading.com/cyberattacks-data-breaches/dolos-ai-attack-malicious-instructions-images)

- Source: Dark Reading | Published: 2026-12-09T16:58:35.000Z | Severity: Monitor | Anchor: [#reporting-d061c1910498](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-d061c1910498) | Categories: AI Security
- Summary: The steganographic threat vector represents the next, obfuscated phase of prompt-injection-style attacks that can derail AI agents.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 44. [Windows IIS2Bleed flaw lets hackers steal ASP.NET keys, gain RCE](https://www.bleepingcomputer.com/news/security/windows-iis2bleed-flaw-lets-hackers-steal-aspnet-keys-gain-rce/)

- Source: Bleeping Computer | Published: 2026-12-09T15:52:58.000Z | Severity: Elevated | Anchor: [#reporting-c9e11de9164c](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-c9e11de9164c) | Categories: Vulnerability | CVEs: CVE-2026-145705
- Summary: A new vulnerability dubbed IIS2Bleed (CVE-2026-145705) in Microsoft Windows allows unauthenticated remote attackers to read server memory and steal sensitive data, potentially leading to remote code execution (RCE) under certain IIS/ASP.NET configurations…
- Earlier related coverage (30d): [Hackers Exploit Critical ASP.NET Anti-CSRF Library Flaw Allowing Unauthenticated RCE](https://sentrydigest.ricomanifesto.com/archive/2026-11-23/#reporting-659149ed49d8) (16d earlier, 2026-11-23, related: ASP.NET)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-145705)](https://sentryinsight.ricomanifesto.com/#cve-2026-145705), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 45. [Linux Bug Enables Sandbox Escape in Claude Cowork](https://www.darkreading.com/vulnerabilities-threats/linux-bug-sandbox-escape-claude-cowork)

- Source: Dark Reading | Published: 2026-12-09T15:41:45.000Z | Severity: Monitor | Anchor: [#reporting-fe2405863c50](https://sentrydigest.ricomanifesto.com/archive/2026-12-10/#reporting-fe2405863c50) | Categories: AI Security
- Summary: Your AI agent can be just as useful to attackers as it is to you, allowing them to quietly run code on your machine while you're not looking.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)
