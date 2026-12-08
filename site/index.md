# SentryDigest

Clean Markdown twin of the current SentryDigest cybersecurity briefing.

- Canonical URL: https://sentrydigest.ricomanifesto.com/
- Issue Date: 2026-12-08
- Issue URL: https://sentrydigest.ricomanifesto.com/archive/2026-12-08/
- Last Updated: 2026-12-08T12:08:41.382Z
- Items: 45
- Machine Snapshot: https://sentrydigest.ricomanifesto.com/digest-bundle.json
- Prior Coverage (30d): https://sentrydigest.ricomanifesto.com/connections-30d.json
- RSS Feed: https://sentrydigest.ricomanifesto.com/feed.xml
- LLM Context Index: https://sentrydigest.ricomanifesto.com/llms.txt

## Source Health Summary

- Configured sources: 10
- Enabled sources: 10
- Contributing sources: 6

- Krebs on Security: quiet (quiet for 5d, last contributed 2026-12-02T15:17:48.000Z)
- The Hacker News: active (18 items)
- Bleeping Computer: active (15 items)
- Dark Reading: active (5 items)
- CISA Cybersecurity Advisories: active (1 items)
- Google Project Zero: quiet (quiet for 15d, last contributed 2026-11-23T08:00:00.000Z)
- Microsoft Security Response Center: unobserved (no contribution recorded)
- Cloudflare Security: quiet (quiet for 4d, last contributed 2026-12-03T12:13:29.000Z)
- Trail of Bits: active (1 items)
- SANS Internet Storm Center: active (5 items)

## Cross-Report Context

- SentryInsight: mode `current`, report date `2026-12-08`, generated `2026-12-08T06:47:38Z`, checked `2026-12-08T12:08:37.492Z` ([https://sentryinsight.ricomanifesto.com/](https://sentryinsight.ricomanifesto.com/))
- GRCInsight: mode `current`, report date `2026-12-08`, generated `2026-12-08T06:18:20.814949Z`, checked `2026-12-08T12:08:38.059Z` ([https://grcinsight.ricomanifesto.com/](https://grcinsight.ricomanifesto.com/))
- SentrySearch: search and verification workspace ([https://sentrysearch.ricomanifesto.com/](https://sentrysearch.ricomanifesto.com/))
- Security & GRC Notes: email briefings combining active exploitation, governance shifts, and security radar ([https://newsletter.ricomanifesto.com/](https://newsletter.ricomanifesto.com/))

## Briefing Items

### 1. [A patching playbook built from 500+ merged fixes](https://blog.trailofbits.com/2026/12/08/a-patching-playbook-built-from-500-merged-fixes/)

- Source: Trail of Bits | Published: 2026-12-08T12:00:00.000Z | Severity: Elevated | Anchor: [#reporting-36c77eddb00c](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-36c77eddb00c) | Categories: Exploitation, Identity, Supply Chain, Vulnerability
- Summary: Agents can rapidly exploit unpatched vulnerabilities to compromise the systems you depend on. Today we’re sharing a patching playbook that helps you build, test, and review fixes more quickly, leading to faster merges that narrow the window for exploitation. We created the playbook using lessons we’ve learned from our work on Patch the Planet, which has produced over 500 merged fixes for critical open-source software like PHP, Node.js, SQLite, and OpenSSL. At its core are plugins that streamline the essential workflows involved in patching: reproducing bugs, proving repairs, checking for regressions, and packaging evidence for reviewers. Before you start, do the following: Apply for Daybreak access. Choose one confirmed or suspected bug from your backlog to use with this workflow as a starting point. Install the skills. Add patching-bugs, regression-hunt, and review-walkthrough from the Trail of Bits skills marketplace as well as $threat-model from OpenAI. Prepare the repository. Start from a clean checkout with a working build. Put build, test, and contribution instructions in AGENTS.md. Put project-specific reproduction requirements, information on how to verify fixes, and behavior that patches must preserve in PATCHING_GUIDELINES.md. For an example of what to write, see the patching skill we wrote for GPAC, which documents how to reproduce and test fixes within GPAC’s own architecture, following its coding conventions and maintainers’ evidence requirements. The playbook for shipping fixes faster We created this playbook by analyzing our engineers’ experiences with maintainers who reviewed their patches. It’s the result of about 33,500 upstream commits we checked for breakage, thousands of our engineers’ Codex sessions, and the threat models, guides, and skills that maintainers improved or adopted from our work. 1. Give your agent a threat model With a threat model, agents can check a bug report’s assumptions about how the software is used and what an attacker can control. It allows agents to rank findings accurately by risk, so an engineer can close weak findings and prioritize the most urgent patches. For liboqs, Scott Arciszewski built a threat model and used it to remove seven of 22 candidate findings and downgrade five more. It maps the library’s security goals, attacker-controlled inputs, and trust boundaries to concrete vulnerability classes, and then sets scope and evidence requirements: supported platforms and APIs, a reproducible path to impact, and checks that distinguish security findings from known limitations or caller misuse. The maintainers found it useful enough to adapt it for oqs-provider. For validator.js, Sam Moelius recommended closing 25 of 32 advisory proposals because they had no security effect, and the project’s threat model now treats a wrong validation result as a security bug only when it has a security effect. See GPAC’s and Envoy’s threat models for more examples, as well as our threat model guide. Here’s how to write and use threat models for patching: Draft the threat model (if you don’t have one). Run $threat-model in Codex from the repository root. Review its assumptions. Confirm the supported deployments, attacker-controlled inputs, trust boundaries, evidence requirements, severity rules, and exclusions with a maintainer or codebase owner. Commit and use it. Save the reviewed model as THREAT_MODEL.md at the repository root. Triage findings against it and update it when the project’s entry points, trust boundaries, or supported deployments change. Make sure to update your threat model as your project evolves. As part of Patch the Planet, we reviewed Keycloak, an open-source identity and access management platform, and worked with its maintainers to validate our findings. Since that review, the maintainers have written a threat model for each new feature. One Keycloak maintainer, Bruno Oliveira da Silva, reported that this approach helped his team catch security weaknesses in experimental features before they became officially supported. 2. Reproduce your bugs and verify your fixes Use agents to reproduce the bug before writing a patch, and to verify that the patch actually fixes the issue and doesn’t break anything. Your agents will need information about what your project accepts as evidence that the bug exists and that the patch fixes it. Our patching-bugs plugin applies the same standard: to ensure that agents do not check their own work, it uses separate agents to reproduce the bug, confirm it, write the fix, and verify the repair against the baseline, patched, and reverted code. Here’s how to use patching-bugs: Give patching-bugs a falsifiable report. Supply the report, expected security property, and any project-specific reproduction requirements. (One example: “Uploads must remain inside the upload directory.”) Reproduce before patching. The workflow runs the proof of concept on unmodified code and asks a separate agent to confirm the result. If the bug does not reproduce, it stops without writing a patch. Require proof of the repair. Accept the patch only when the test fails on the baseline, passes on the patched tree, and fails again after the patch is reverted. We wrote the GPAC patching skill because its maintainers found that earlier AI output fell below their expectations. The skill captures GPAC-specific knowledge about reproducing bugs against the current code, tracing fixes through its architecture, and following its coding and test conventions. It also encodes the project’s reporting requirements and maintainer feedback on what evidence makes a patch ready for review. One maintainer reported that most of their incoming contributions now follow it. Similarly, Clinton Thomas added a rule to Scapy’s security policy that every reported bug must reproduce on unmodified source, alongside the same packet exchange with the malicious trigger removed. 3. Check every fix for regressions A fix can pass its test and still break something else. When we analyzed more than 130 Trail of Bits patches merged upstream, we found that 21 broke something that used to work. So we built the regression-hunt plugin to check each fix for regressions. It flags a problem only when a real build of the project shows the behavior worked before the fix and breaks after it, and a second agent can make it happen again. In our tests, it raised 25% fewer false positives than Codex on its own. Your agents will also need project-specific information to help them check for regressions, just as it helps them triage findings against a threat model. A file that defines what shouldn’t break after a patch, such as core user functionality, tells the agent which behaviors to test before and after the fix. For example, PyPI’s README renderer was letting working form fields and buttons onto project pages. When Facundo Tuesca blocked them, he had to keep the disabled checkboxes that many READMEs use to display to-do lists. A requirement like this is worth documenting so that an agent knows to check that those boxes still appear after a fix. Here’s how to use regression-hunt: Define what must keep working. Record the supported behavior users rely on in AGENTS.md, PATCHING_GUIDELINES.md, or the project’s existing documentation. Run regression-hunt. patching-bugs runs it automatically. You can also run it directly against an existing pull request or commit. Resolve the report. Fix confirmed regressions and add tests for the preserved behavior. Investigate unresolved cases before treating the patch as ready. 4. Make patches easy to review Even a correct fix can take longer to review if it ignores the project’s rules, comes without proof, or arrives as one of dozens of unrelated PRs. When building patches, follow the project’s contribution rules, include evidence that the fix works, and agree with maintainers on how to prioritize changes. We applied this approach across Patch the Planet: for Scapy’s core code, Clinton Thomas kept the changes small and benchmarked their performance, giving maintainers evidence they could review alongside their existing CI checks. This allowed Scapy’s maintainers to merge 80 of our patches in three weeks, including 13 in the first four days. Similarly, when LiteLLM’s maintainers raised concerns about review volume and regressions, Asritha Bodepudi grouped 79 PRs into nine sets by security theme so the team could review the highest-priority work first. The maintainers agreed on a plan to prioritize the most urgent fixes. Here’s how to make patches easy to review: Shape the patch for the project. Follow the repository’s contribution rules and group fixes according to the maintainer’s preferred components, bug classes, or review batches. Run review-walkthrough. It turns the final diff into a guided review with explanations and findings beside the relevant code. If there is no pull request or configured default branch, give it the base commit or branch explicitly. Submit the evidence. Resolve the walkthrough’s findings, then send the patch with its tests, maintainer report, and regression result. Turn your findings into fixes By following this workflow, using just Codex and a few skills, you can carry a vulnerability from report to merged fix. Start by supplying a threat model to qualify and prioritize reports, then run patching-bugs with regression-hunt to reproduce bugs on unmodified code, write fixes, prove them against a baseline, and confirm nothing else broke. Next, use review-walkthrough to turn the diff into a guided review that includes evidence to help maintainers assess and merge the patch. Through Patch the Planet, we’ve helped get more than 500 fixes merged upstream. In the spirit of open source, we’re sharing those best practices alongside tools anyone can use. And if you’d like hands-on support with your project’s security backlog, apply to Patch the Planet.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 2. [CISA orders feds to mitigate exploited Exchange flaw by Thursday](https://www.bleepingcomputer.com/news/security/cisa-orders-feds-to-mitigate-exploited-exchange-flaw-by-thursday/)

- Source: Bleeping Computer | Published: 2026-12-08T11:35:20.000Z | Severity: Critical | Anchor: [#reporting-c37e32ce8003](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-c37e32ce8003) | Categories: Exploitation, Vulnerability
- Summary: The US Cybersecurity and Infrastructure Security Agency (CISA) ordered government agencies on Monday to mitigate an actively exploited Exchange Server flaw…
- Earlier related coverage (30d): [Turla hackers use new Cereal malware to spy on govt Exchange servers](https://sentrydigest.ricomanifesto.com/archive/2026-11-10/#reporting-a2b42747a721) (28d earlier, 2026-11-10, related: Exchange); [Russian Turla Hackers Use New Cereal Malware to Steal Emails From Government Exchange Servers](https://sentrydigest.ricomanifesto.com/archive/2026-11-10/#reporting-f91af9aa9454) (28d earlier, 2026-11-10, related: Exchange); [Microsoft fixes Exchange sign-ins broken by Windows Server updates](https://sentrydigest.ricomanifesto.com/archive/2026-11-11/#reporting-84fe717a7ff1) (27d earlier, 2026-11-11, related: Exchange)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 3. [Australia Post discloses data breach affecting 5 million customers](https://www.bleepingcomputer.com/news/security/australia-post-discloses-data-breach-affecting-5-million-customers/)

- Source: Bleeping Computer | Published: 2026-12-08T09:57:06.000Z | Severity: Critical | Anchor: [#reporting-21a118af5a7f](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-21a118af5a7f) | Categories: Data Breach
- Summary: Australia Post has disclosed a data breach after attackers stole the data of 5 million customers and 335,000 current and former employees…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 4. [HashiCorp Urges Users to Pause Automated Terraform and Vault Upgrades After CI Attack](https://thehackernews.com/2026/12/hashicorp-urges-users-to-pause.html)

- Source: The Hacker News | Published: 2026-12-08T08:48:17.000Z | Severity: Elevated | Anchor: [#reporting-70d03caf778b](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-70d03caf778b) | Categories: Identity
- Summary: HashiCorp has restricted new software releases and advised users to temporarily avoid automated upgrades of Terraform, Vault, and its other products. The move follows an attack late last week in which the infrastructure software maker's own automation accounts were used to run credential-stealing code in its repositories, researchers found. So far, "we have not identified evidence that…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 5. [Woolworths shuts down website, online shopping after new breach](https://www.bleepingcomputer.com/news/security/woolworths-shuts-down-website-online-shopping-after-new-breach/)

- Source: Bleeping Computer | Published: 2026-12-08T08:38:40.000Z | Severity: Critical | Anchor: [#reporting-e8500bfc9d11](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-e8500bfc9d11) | Categories: Data Breach
- Summary: Retail giant Woolworths, which operates Australia's largest supermarket chain, has shut down its website and online shopping after a new security breach…
- Earlier related coverage (30d): [Woolworths discloses data breach affecting up to 14 million Australians](https://sentrydigest.ricomanifesto.com/archive/2026-12-04/#reporting-0b41cbeabbbb) (4d earlier, 2026-12-04, related: Australia, Woolworths)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 6. [WhatsApp Rolls Out On-Device Scam Detection With End-to-End Encryption Preserved](https://thehackernews.com/2026/12/whatsapp-rolls-out-on-device-scam.html)

- Source: The Hacker News | Published: 2026-12-08T07:44:42.000Z | Severity: Monitor | Anchor: [#reporting-63908ac8f9c0](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-63908ac8f9c0)
- Summary: Meta-owned WhatsApp has begun to roll out Scam Alert, an optional feature that warns users when they receive a message from someone that's likely a scam. Scam Alert "warns you when a message from someone you don't know might be a scam," WhatsApp said in a blog post. "Scam Alert will pause the chat and give you more information, like where they're messaging you from, and any groups you have in…
- Earlier related coverage (30d): [WhatsApp Patches 3 Security Flaws, Including Android Bug Suspected of Use in Scams](https://sentrydigest.ricomanifesto.com/archive/2026-11-20/#reporting-b44c0a854e15) (18d earlier, 2026-11-20, related: WhatsApp); [WhatsApp to Force iPhone Users to Update iOS as Website-Based Malware Attacks Spread](https://sentrydigest.ricomanifesto.com/archive/2026-12-01/#reporting-c703e7c4e607) (7d earlier, 2026-12-01, related: WhatsApp); [WhatsApp blocks logins on iPhones running older iOS versions](https://sentrydigest.ricomanifesto.com/archive/2026-12-02/#reporting-7818bac7e14a) (6d earlier, 2026-12-02, related: WhatsApp)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 7. [Fortra revokes all Cobalt Strike license keys after cyberattack](https://www.bleepingcomputer.com/news/security/fortra-revokes-all-cobalt-strike-license-keys-after-cyberattack/)

- Source: Bleeping Computer | Published: 2026-12-08T07:36:09.000Z | Severity: Monitor | Anchor: [#reporting-b53db712d0de](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-b53db712d0de) | Categories: AI Security
- Summary: Fortra has taken the Cobalt Strike download server offline and revoked all license keys after what it described as an "AI-driven cybersecurity event."…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 8. [CISA Warns of Critical Microsoft Exchange Flaw Hackers Are Exploiting to Target Email Accounts](https://thehackernews.com/2026/12/cisa-warns-of-critical-microsoft.html)

- Source: The Hacker News | Published: 2026-12-08T06:10:57.000Z | Severity: Critical | Anchor: [#reporting-cfb9986f3870](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-cfb9986f3870) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-145693
- Summary: The U.S. Cybersecurity and Infrastructure Security Agency (CISA) on Monday added a critical security flaw impacting Microsoft Exchange to its Known Exploited Vulnerabilities (KEV) catalog, citing evidence of active exploitation. The vulnerability, tracked as CVE-2026-145693 (CVSS score: 9.3), has been described as a spoofing vulnerability impacting Exchange Server. "Microsoft Exchange Server…
- Earlier related coverage (30d): [Russian Turla Hackers Use New Cereal Malware to Steal Emails From Government Exchange Servers](https://sentrydigest.ricomanifesto.com/archive/2026-11-10/#reporting-f91af9aa9454) (28d earlier, 2026-11-10, related: Exchange); [Turla hackers use new Cereal malware to spy on govt Exchange servers](https://sentrydigest.ricomanifesto.com/archive/2026-11-10/#reporting-a2b42747a721) (28d earlier, 2026-11-10, related: Exchange); [Microsoft fixes Exchange sign-ins broken by Windows Server updates](https://sentrydigest.ricomanifesto.com/archive/2026-11-11/#reporting-84fe717a7ff1) (27d earlier, 2026-11-11, related: Exchange)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 9. [ISC Stormcast For Tuesday, December 8th, 2026 https://isc.sans.edu/podcastdetail/10208, (Tue, Dec 8th)](https://isc.sans.edu/diary/rss/33586)

- Source: SANS Internet Storm Center | Published: 2026-12-08T02:00:03.000Z | Severity: Monitor | Anchor: [#reporting-061d2c5ee873](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-061d2c5ee873)
- Summary: (c) SANS Internet Storm Center. https://isc.sans.edu Creative Commons Attribution-Noncommercial 3.0 United States License.
- Earlier related coverage (30d): [ISC Stormcast For Friday, December 4th, 2026 https://isc.sans.edu/podcastdetail/10204, (Fri, Dec 4th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-06/#reporting-68095c411932) (4d earlier, 2026-12-06, related: Attribution-Noncommercial, Storm, isc.sans.edu)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 10. [AARP takes systems offline over AI-related security concerns](https://www.bleepingcomputer.com/news/security/aarp-takes-systems-offline-over-ai-related-security-concerns/)

- Source: Bleeping Computer | Published: 2026-12-08T01:25:53.000Z | Severity: Monitor | Anchor: [#reporting-372747007977](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-372747007977) | Categories: AI Security
- Summary: AARP has taken some of its online systems offline to strengthen security safeguards amid what it describes as rapid changes in artificial intelligence, disrupting access to member accounts and services…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 11. [CISA Adds Critical Azure API Flaw to KEV Catalog](https://www.darkreading.com/vulnerabilities-threats/cisa-adds-critical-azure-api-flaw-kev-catalog)

- Source: Dark Reading | Published: 2026-12-07T22:53:21.000Z | Severity: Elevated | Anchor: [#reporting-844d5a02c4c4](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-844d5a02c4c4) | Categories: Cloud, Vulnerability
- Summary: Microsoft already had issued a platform-side fix for the vulnerability in November, but key details remain unavailable.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 12. [Hackers flood GitHub with fake Windows apps to spread infostealers](https://www.bleepingcomputer.com/news/security/hackers-flood-github-with-fake-windows-apps-in-clickfix-attacks/)

- Source: Bleeping Computer | Published: 2026-12-07T22:32:02.000Z | Severity: Elevated | Anchor: [#reporting-4ce45e8eb6bd](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-4ce45e8eb6bd) | Categories: Malware
- Summary: Threat actors are flooding GitHub with hundreds of fake repositories impersonating popular Windows applications to distribute information-stealing malware in ClickFix attacks…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 13. [Hackers exploit NVIDIA driver flaws in NHN Cloud hypervisor breach](https://www.bleepingcomputer.com/news/security/hackers-exploit-nvidia-driver-flaws-in-nhn-cloud-hypervisor-breach/)

- Source: Bleeping Computer | Published: 2026-12-07T22:15:18.000Z | Severity: Critical | Anchor: [#reporting-20d60771357a](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-20d60771357a) | Categories: Cloud, Data Breach, Exploitation, Vulnerability
- Summary: Cloud computing company NHN Cloud has confirmed that hackers compromised its infrastructure by exploiting vulnerabilities in NVIDIA GPU drivers…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 14. [Shoulders I Have Stood Upon, (Mon, Dec 7th)](https://isc.sans.edu/diary/rss/33584)

- Source: SANS Internet Storm Center | Published: 2026-12-07T21:49:52.000Z | Severity: Monitor | Anchor: [#reporting-b822830290cd](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-b822830290cd)
- Summary: All of us have an origin story and some of those are interesting to others. But all of them are important, because they help shape who we are now. We build upon what we experience and those who work with us. I often talk about standing on the shoulders of giants and needing to be the shoulders other stand on. And every time I say it, one of the sets of shoulders I think about is Johannes.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 15. [FBI: Artex Won't Wait for Human-Speed Containment Measures](https://www.darkreading.com/identity-access-management-security/fbi-artex-human-speed-containment-measures)

- Source: Dark Reading | Published: 2026-12-07T21:35:47.000Z | Severity: Elevated | Anchor: [#reporting-e925b63703b4](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-e925b63703b4) | Categories: Identity
- Summary: A new FBI advisory on Artex abuse argues automated credential revocation and system isolation may be the only way to keep pace with machine-speed attacks.
- Earlier related coverage (30d): [Artex: The AI Pen-Test Tool Hackers Turned Into a Weapon](https://sentrydigest.ricomanifesto.com/archive/2026-11-11/#reporting-425e8562320e) (27d earlier, 2026-11-11, related: Artex); [ARTEX AI Hacking Tool Used by Cybercriminals Can Be Hacked by Its Own Targets](https://sentrydigest.ricomanifesto.com/archive/2026-12-01/#reporting-956b0d2e2aec) (6d earlier, 2026-12-01, related: Artex); [FBI warns ARTEX AI hacking tool is powering global cyberattacks](https://sentrydigest.ricomanifesto.com/archive/2026-11-15/#reporting-ddd80cd3bed8) (22d earlier, 2026-11-15, related: Artex)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 16. [LG Energy Solution cyberattack disrupts global production](https://www.bleepingcomputer.com/news/security/lg-energy-solution-cyberattack-disrupts-global-production/)

- Source: Bleeping Computer | Published: 2026-12-07T20:30:40.000Z | Severity: Monitor | Anchor: [#reporting-cb0155aefa4a](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-cb0155aefa4a)
- Summary: LG Energy Solution Co. suspended production at all its global facilities as a precaution after detecting a cyberattack over the weekend…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 17. [One Does Not Simply Panic About Agentic AI, (Mon, Dec 7th)](https://isc.sans.edu/diary/rss/33582)

- Source: SANS Internet Storm Center | Published: 2026-12-07T20:05:35.000Z | Severity: Monitor | Anchor: [#reporting-5f020e52b9db](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-5f020e52b9db) | Categories: AI Security
- Summary: If you&#;x26;#;39;ve been reading any cybersecurity marketing lately, you will have been told that Agentic Offensive Frameworks (AOFs) are about to rewrite the threat landscape. Every vendor has a story about autonomous AI attackers and the dangers they pose, and every story ends with a product.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 18. [HashiCorp GitHub breach exposes keys used to publish software](https://www.bleepingcomputer.com/news/security/hashicorp-github-breach-exposes-keys-used-to-publish-software/)

- Source: Bleeping Computer | Published: 2026-12-07T18:25:28.000Z | Severity: Critical | Anchor: [#reporting-25b12c711f53](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-25b12c711f53) | Categories: Data Breach, Identity
- Summary: Hackers compromised two HashiCorp bot accounts to run credential-stealing workflows across 12 repositories, including Vault and major Terraform providers, likely stealing release-signing credentials…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 19. [Access Reviews Are Compliance Theater; Here's What Actually Reduces Risk](https://www.darkreading.com/cybersecurity-operations/access-reviews-are-compliance-theater-what-reduces-risk)

- Source: Dark Reading | Published: 2026-12-07T18:20:28.000Z | Severity: Monitor | Anchor: [#reporting-27603cde70b2](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-27603cde70b2) | Categories: Compliance
- Summary: Most of today's access reviews focus on compliance rather than effectiveness. This is what you should do instead.
- Handoffs: [GRCInsight (general report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 20. [AI-Assisted Hacker Breaches Apereo CAS Servers, Steals About 9,000 MFA Secrets](https://thehackernews.com/2026/12/ai-assisted-hacker-breaches-apereo-cas.html)

- Source: The Hacker News | Published: 2026-12-07T17:50:04.000Z | Severity: Elevated | Anchor: [#reporting-c70e756845d9](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-c70e756845d9) | Categories: AI Security, Identity
- Summary: An unknown threat actor has been observed leveraging a large language model (LLM)-assisted workflow to target three different entities, with each attack "faster and more technically complex than the last." According to CrowdStrike Counter Adversary Operations (CAO), the "human guided agentic attack" took place between October 4 and 9, 2026, and involved the attacker compromising the Apereo…
- Earlier related coverage (30d): [How Hackers Exploit MFA: Webinar Reveals Lessons From 6,000 Real-World Attacks](https://sentrydigest.ricomanifesto.com/archive/2026-12-03/#reporting-3f77abe57151) (4d earlier, 2026-12-03, related: MFA); [CISA Flags SonicWall SonicOS MFA Bypass Flaw Amid Reports of Possible Exploitation](https://sentrydigest.ricomanifesto.com/archive/2026-11-09/#reporting-4d02c260bfd3) (28d earlier, 2026-11-09, related: MFA); [SonicWall warns of new SSL-VPN MFA bypass flaw exploited in attacks](https://sentrydigest.ricomanifesto.com/archive/2026-11-08/#reporting-3851f16593ec) (30d earlier, 2026-11-08, related: MFA)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 21. [⚡ Recap: Exchange 0-Day, iPhone Exploit Kits, AI-Powered Attacks, Fake MCP Servers and More](https://thehackernews.com/2026/12/weekly-recap-exchange-0-day-iphone.html)

- Source: The Hacker News | Published: 2026-12-07T16:12:42.000Z | Severity: Critical | Anchor: [#reporting-940dbabdc7e3](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-940dbabdc7e3) | Categories: AI Security, Exploitation, Vulnerability
- Summary: How much can go wrong while you're doing everything you're supposed to? Reading your work email, installing a tool with good reviews, visiting a familiar website, or paying for a newspaper subscription. All fairly boring activities. All feature in this week's security news. What's worth paying attention to is how little some of these attacks need from the victim. Even the software we use to get…
- Earlier related coverage (30d): [Fake MCP Servers on GitHub Target Claude and Cursor Users with Crypto-Stealing Malware](https://sentrydigest.ricomanifesto.com/archive/2026-12-03/#reporting-1ebd568fd76e) (4d earlier, 2026-12-03, related: MCP)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 22. [Attackers Exploit Critical Microsoft Exchange Zero-Day Flaw](https://www.darkreading.com/vulnerabilities-threats/attackers-critical-microsoft-exchange-zero-day)

- Source: Dark Reading | Published: 2026-12-07T15:55:18.000Z | Severity: Critical | Anchor: [#reporting-7d1d0f431817](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-7d1d0f431817) | Categories: Exploitation, Vulnerability
- Summary: An unpatched vulnerability in on-premises versions of Exchange Server SE allows unauthenticated attackers to hijack users' Outlook Web Access sessions.
- Earlier related coverage (30d): [November Patch Tuesday: An Overflowing Cornucopia of CVEs](https://sentrydigest.ricomanifesto.com/archive/2026-11-11/#reporting-626108da40f3) (27d earlier, 2026-11-11, related: Exchange, Outlook); [Microsoft fixes Exchange sign-ins broken by Windows Server updates](https://sentrydigest.ricomanifesto.com/archive/2026-11-11/#reporting-84fe717a7ff1) (26d earlier, 2026-11-11, related: Exchange, Outlook); [Turla hackers use new Cereal malware to spy on govt Exchange servers](https://sentrydigest.ricomanifesto.com/archive/2026-11-10/#reporting-a2b42747a721) (27d earlier, 2026-11-10, related: Exchange)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 23. [Grand Theft Access: How GTA VI Became a Lure in a Cybercrime Ecosystem](https://www.bleepingcomputer.com/news/security/grand-theft-access-how-gta-vi-became-a-lure-in-a-cybercrime-ecosystem/)

- Source: Bleeping Computer | Published: 2026-12-07T15:00:10.000Z | Severity: Elevated | Anchor: [#reporting-26976d8653f2](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-26976d8653f2) | Categories: Exploitation, Identity, Malware
- Summary: Cybercriminals are exploiting interest in GTA VI to distribute infostealers, steal payment information, and deploy remote access malware. Flare examines the cybercrime ecosystem surrounding the game's launch and how compromised gaming PCs can expose corporate credentials and sessions…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 24. [DoorDash hack allegedly exposed 274 million email addresses](https://www.bleepingcomputer.com/news/security/doordash-hack-allegedly-exposed-274-million-email-addresses/)

- Source: Bleeping Computer | Published: 2026-12-07T14:51:42.000Z | Severity: Critical | Anchor: [#reporting-ba472f60314b](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-ba472f60314b) | Categories: Data Breach
- Summary: Breach notification service Have I Been Pwned (HIBP) received 274 million unique email addresses allegedly obtained from the DoorDash hack disclosed last week…
- Earlier related coverage (30d): [DoorDash discloses data breach caused by AI-powered cyberattack](https://sentrydigest.ricomanifesto.com/archive/2026-12-04/#reporting-2c2996ac7b32) (3d earlier, 2026-12-04, related: DoorDash)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 25. [The Detection Gap AI-driven Attackers Are Exploiting - And How to Close It](https://thehackernews.com/2026/12/the-detection-gap-ai-driven-attackers.html)

- Source: The Hacker News | Published: 2026-12-07T13:44:30.000Z | Severity: Elevated | Anchor: [#reporting-5f3a79a9483b](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-5f3a79a9483b) | Categories: AI Security, Exploitation
- Summary: Attackers using AI only have to change one thing to beat a single-stage detection. An AI SOC is only as effective as the detections that feed it. When those detections focus on isolated indicators, attackers can change tactics mid-intrusion, move low and slow, or distribute activity across alerts that nobody has time to review. Detection needs to account for how these behaviors relate, across…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 26. [TeamViewer Warns of Critical CVSS 10.0 Flaw That Could Allow Remote Code Execution](https://thehackernews.com/2026/12/teamviewer-warns-of-critical-cvss-100.html)

- Source: The Hacker News | Published: 2026-12-07T12:56:26.000Z | Severity: Critical | Anchor: [#reporting-38986ea40c4c](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-38986ea40c4c) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-125690
- Summary: TeamViewer on Monday released security updates for all supported platforms, including a fix for a critical vulnerability chain that could allow an attacker to execute code over a network. The vulnerability, tracked as CVE-2026-125690, carries a CVSS score of 10.0, indicating maximum severity. "Successful exploitation could allow an attacker to execute code on affected devices over a network.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 27. [TeamViewer urges customers to patch max severity RCE chain](https://www.bleepingcomputer.com/news/security/teamviewer-urges-customers-to-patch-max-severity-rce-chain/)

- Source: Bleeping Computer | Published: 2026-12-07T12:21:42.000Z | Severity: Elevated | Anchor: [#reporting-7902961a7a9a](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-7902961a7a9a) | Categories: Vulnerability
- Summary: Remote access software company TeamViewer warned customers on Monday to immediately patch a chain of vulnerabilities that can let attackers execute code remotely on unpatched systems…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 28. [CISA Adds One Known Exploited Vulnerability to Catalog](https://www.cisa.gov/news-events/alerts/2026/12/07/cisa-adds-one-known-exploited-vulnerability-catalog)

- Source: CISA Cybersecurity Advisories | Published: 2026-12-07T12:00:00.000Z | Severity: Critical | Anchor: [#reporting-0e3642a4ec95](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-0e3642a4ec95) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-145693
- Summary: CISA has added one new vulnerability to its Known Exploited Vulnerabilities (KEV) Catalog, based on evidence of active exploitation. CVE-2026-145693 Microsoft Exchange Server Improper Neutralization of Input During Web Page Generation (Cross-site Scripting) Vulnerability This type of vulnerability is a frequent attack vector for malicious cyber actors and poses significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) listed in CISA’s KEV Catalog on publicly exposed assets that grant total control of the asset post-exploitation, while deferring action for lower-risk vulnerabilities. BOD 26-04 further establishes basic expectations for when agencies must check whether threat actors compromised the system before the patch was applied. While BOD 26-04 applies only to FCEB agencies, CISA encourages all organizations to adopt risk-based vulnerability management and prioritize remediation of KEV Catalog vulnerabilities. CISA will continue to add vulnerabilities to the catalog that meet the specified criteria. Aware of an exploited vulnerability not currently listed in the KEV Catalog? Submit it for potential addition through CISA’s KEV Nomination Form. Potential KEV additions must have a CVE ID, evidence of exploitation, and clear mitigation guidance.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [GRCInsight (cited in current report)](https://grcinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 29. [Poland’s PM Says NSO Group Had Full Access to Data Gathered Through Pegasus Spyware](https://thehackernews.com/2026/12/polands-pm-says-nso-group-had-full.html)

- Source: The Hacker News | Published: 2026-12-07T11:39:40.000Z | Severity: Elevated | Anchor: [#reporting-422d5eee7de2](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-422d5eee7de2) | Categories: Malware
- Summary: Polish Prime Minister Donald Tusk last week disclosed that NSO Group, the Israeli company behind the Pegasus spyware, had complete access to private data the former governing party of the country gathered from spying on political opponents, including himself and his family. "Poland was ruled for years by an organized criminal group," Tusk wrote in an X post, referring to the Law and Justice (…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 30. [NRG Energy discloses data breach exposing customer information](https://www.bleepingcomputer.com/news/security/nrg-energy-discloses-data-breach-exposing-customer-information/)

- Source: Bleeping Computer | Published: 2026-12-07T11:18:27.000Z | Severity: Critical | Anchor: [#reporting-b8d919b7dd64](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-b8d919b7dd64) | Categories: Data Breach
- Summary: Fortune 500 company NRG Energy has disclosed a data breach after attackers stole the personal information of an unknown number of customers…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 31. [CISA warns of Microsoft Azure vulnerability exploited in attacks](https://www.bleepingcomputer.com/news/security/cisa-warns-of-microsoft-azure-vulnerability-exploited-in-attacks/)

- Source: Bleeping Computer | Published: 2026-12-07T09:34:17.000Z | Severity: Elevated | Anchor: [#reporting-ec032da732ad](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-ec032da732ad) | Categories: Cloud, Exploitation, Identity, Vulnerability | CVEs: CVE-2026-139934
- Summary: The US Cybersecurity and Infrastructure Security Agency (CISA) ordered government agencies to mitigate a Microsoft Azure API Management (APIM) flaw (tracked as CVE-2026-139934) that has been exploited to steal API credentials…
- Earlier related coverage (30d): [CISA Adds Three Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-06/#reporting-b9e90edbbeed) (3d earlier, 2026-12-06, same CVE: CVE-2026-139934); [Microsoft Azure flaw exploited to steal customers' API credentials](https://sentrydigest.ricomanifesto.com/archive/2026-11-23/#reporting-351ef75337d4) (14d earlier, 2026-11-23, related: APIM, Azure); [Microsoft Fixes Azure API Management Classic Flaw as Actor Targets Customer Secrets](https://sentrydigest.ricomanifesto.com/archive/2026-11-24/#reporting-47c6e40ac66c) (13d earlier, 2026-11-24, related: APIM, Azure)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 32. [Microsoft warns of Exchange Server zero-day exploited in attacks](https://www.bleepingcomputer.com/news/security/microsoft-warns-of-exchange-server-zero-day-exploited-in-attacks/)

- Source: Bleeping Computer | Published: 2026-12-07T08:30:41.000Z | Severity: Critical | Anchor: [#reporting-948a6179fce4](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-948a6179fce4) | Categories: Exploitation, Vulnerability
- Summary: On Sunday, Microsoft shared mitigations for a critical-severity Exchange Server zero-day flaw exploited in cross-site scripting (XSS) attacks targeting Outlook Web Access (OWA) users…
- Earlier related coverage (30d): [November Patch Tuesday: An Overflowing Cornucopia of CVEs](https://sentrydigest.ricomanifesto.com/archive/2026-11-11/#reporting-626108da40f3) (27d earlier, 2026-11-11, related: Exchange, Outlook); [Microsoft fixes Exchange sign-ins broken by Windows Server updates](https://sentrydigest.ricomanifesto.com/archive/2026-11-11/#reporting-84fe717a7ff1) (26d earlier, 2026-11-11, related: Exchange, Outlook); [Russian Turla Hackers Use New Cereal Malware to Steal Emails From Government Exchange Servers](https://sentrydigest.ricomanifesto.com/archive/2026-11-10/#reporting-f91af9aa9454) (27d earlier, 2026-11-10, related: Exchange)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 33. [Patchwork Hackers Target 123 Organizations in Espionage Campaigns Using BADNEWS Backdoor](https://thehackernews.com/2026/12/patchwork-hackers-target-123.html)

- Source: The Hacker News | Published: 2026-12-07T08:28:10.000Z | Severity: Elevated | Anchor: [#reporting-3b2f09876948](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-3b2f09876948) | Categories: Identity, Malware
- Summary: Cybersecurity researchers have disclosed multiple cyber espionage campaigns orchestrated by an India-nexus threat actor dubbed Patchwork (aka Chinastrats, Dropping Elephant, Louse, Operation Hangover, Quilted Tiger, and Zinc Emerson) targeting various organizations in Pakistan, China, and Sri Lanka. Targets of the spear-phishing attacks primarily include government entities, telecommunications…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 34. [New Microsoft Exchange Zero-Day CVE-2026-145693 Under Active Attack with No Patch Available](https://thehackernews.com/2026/12/new-microsoft-exchange-zero-day-cve.html)

- Source: The Hacker News | Published: 2026-12-07T06:16:21.000Z | Severity: Critical | Anchor: [#reporting-7ba5cdccf5e3](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-7ba5cdccf5e3) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-145693
- Summary: Attackers are exploiting a previously unknown vulnerability in Outlook Web Access, the webmail interface of on-premises Microsoft Exchange Server, Microsoft said on Sunday. A specially crafted email can run malicious JavaScript in the reader's webmail session when it is opened and certain other interaction conditions are met. The flaw, tracked as CVE-2026-145693 (CVSS score: 9.3), affects…
- Earlier related coverage (30d): [November Patch Tuesday: An Overflowing Cornucopia of CVEs](https://sentrydigest.ricomanifesto.com/archive/2026-11-11/#reporting-626108da40f3) (27d earlier, 2026-11-11, related: Exchange, Outlook); [Microsoft fixes Exchange sign-ins broken by Windows Server updates](https://sentrydigest.ricomanifesto.com/archive/2026-11-11/#reporting-84fe717a7ff1) (26d earlier, 2026-11-11, related: Exchange, Outlook); [Turla hackers use new Cereal malware to spy on govt Exchange servers](https://sentrydigest.ricomanifesto.com/archive/2026-11-10/#reporting-a2b42747a721) (27d earlier, 2026-11-10, related: Exchange)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 35. [Apache Warns of Critical 9.8-Rated Submarine Vulnerability With No Patch Planned](https://thehackernews.com/2026/12/apache-warns-of-critical-98-rated.html)

- Source: The Hacker News | Published: 2026-12-07T05:42:14.000Z | Severity: Elevated | Anchor: [#reporting-a41179952f24](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-a41179952f24) | Categories: AI Security, Exploitation, Vulnerability | CVEs: CVE-2026-129817
- Summary: Apache has disclosed details of a critical unpatched flaw in Submarine, an end-to-end machine learning platform, that could be exploited to sidestep API access restrictions. The vulnerability, tracked as CVE-2026-129817, carries a CVSS score of 9.8. It has been described as a case of improper authentication. At a high level, the issue allows authorization rules on the API to be bypassed…
- Earlier related coverage (30d): [Critical Apache Roller RCE Flaw Under Active Exploitation, No Authentication Required](https://sentrydigest.ricomanifesto.com/archive/2026-11-18/#reporting-6ec0dce548ff) (19d earlier, 2026-11-18, related: Apache); [VMware vCenter Hit by Another Critical 9.8-Rated Auth Bypass Flaw After Zero-Day Exploitation](https://sentrydigest.ricomanifesto.com/archive/2026-11-24/#reporting-aa014f4b55f4) (13d earlier, 2026-11-24, related: 9.8-Rated); [Hackers Exploit Critical VMware, Cisco, and Apache Flaws as Espionage Attacks Emerge](https://sentrydigest.ricomanifesto.com/archive/2026-11-21/#reporting-552b60cb29a0) (16d earlier, 2026-11-21, related: Apache)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-129817)](https://sentryinsight.ricomanifesto.com/#cve-2026-129817), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 36. [ISC Stormcast For Monday, December 7th, 2026 https://isc.sans.edu/podcastdetail/10206, (Mon, Dec 7th)](https://isc.sans.edu/diary/rss/33580)

- Source: SANS Internet Storm Center | Published: 2026-12-07T02:15:11.000Z | Severity: Monitor | Anchor: [#reporting-6923da59a88a](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-6923da59a88a)
- Summary: (c) SANS Internet Storm Center. https://isc.sans.edu Creative Commons Attribution-Noncommercial 3.0 United States License.
- Earlier related coverage (30d): [ISC Stormcast For Friday, December 4th, 2026 https://isc.sans.edu/podcastdetail/10204, (Fri, Dec 4th)](https://sentrydigest.ricomanifesto.com/archive/2026-12-06/#reporting-68095c411932) (3d earlier, 2026-12-06, related: Attribution-Noncommercial, Storm, isc.sans.edu)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 37. [Wireshark 5.0.0 Released, (Sun, Dec 6th)](https://isc.sans.edu/diary/rss/33578)

- Source: SANS Internet Storm Center | Published: 2026-12-06T21:21:01.000Z | Severity: Monitor | Anchor: [#reporting-dbaedacd105c](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-dbaedacd105c)
- Summary: A new major Wireshark version was released: version 5.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 38. [OpenAI and Anthropic Confirm Internet Cryptography Weaknesses Found During AI Model Testing](https://thehackernews.com/2026/12/openai-and-anthropic-confirm.html)

- Source: The Hacker News | Published: 2026-12-05T18:12:30.000Z | Severity: Monitor | Anchor: [#reporting-5c77d82f12d5](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-5c77d82f12d5) | Categories: AI Security
- Summary: Researchers at OpenAI and Anthropic separately found the cryptography weaknesses behind this week's U.S. government warning, the two companies said today. The flaws, uncovered in recent months during tests of unreleased AI models, sit in some of the cryptography the internet relies on. "The weaknesses are in the underlying mathematics and have always existed," the companies said. According to…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 39. [FBI Warns Hackers Are Using Autonomous AI to Attack Government and Critical Infrastructure](https://thehackernews.com/2026/12/fbi-warns-hackers-are-using-autonomous.html)

- Source: The Hacker News | Published: 2026-12-05T17:28:53.000Z | Severity: Critical | Anchor: [#reporting-3ccc371bffd4](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-3ccc371bffd4) | Categories: AI Security, Data Breach
- Summary: Hackers are using autonomous artificial intelligence (AI) frameworks to attack government, law enforcement, and critical infrastructure organizations around the world, the U.S. Federal Bureau of Investigation (FBI) warned today. The campaigns have been running since at least October. The tools automate intrusion steps from reconnaissance to data theft, but human attackers still direct them.
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 40. [Google Chrome to Distrust P-256 CA Keys in March 2027 Amid Growing Cryptography Concerns](https://thehackernews.com/2026/12/google-chrome-to-distrust-p-256-ca-keys.html)

- Source: The Hacker News | Published: 2026-12-05T11:17:01.000Z | Severity: Monitor | Anchor: [#reporting-400e7dc88988](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-400e7dc88988) | Categories: Cryptography
- Summary: Google Chrome plans to stop trusting websites whose certificate chains rely on a certificate authority (CA) key that uses ECDSA P-256, one of the most common key types on the web, starting March 15, 2027. From that date, under the plan Google announced yesterday, visitors to an affected site will see a full-page warning instead of the page. The trigger is the CA's key in the chain, not a…
- Earlier related coverage (30d): [Google Chrome to block ECDSA P-256 CA certs amid cryptography warnings](https://sentrydigest.ricomanifesto.com/archive/2026-12-04/#reporting-d683d40c566b) (1d earlier, 2026-12-04, related: ECDSA, P-256)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 41. [The State of Cybersecurity in the Age of AI](https://thehackernews.com/2026/12/the-state-of-cybersecurity-in-age-of-ai.html)

- Source: The Hacker News | Published: 2026-12-05T11:16:48.000Z | Severity: Elevated | Anchor: [#reporting-c35a2012f81e](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-c35a2012f81e) | Categories: AI Security, Cloud, Exploitation, Vulnerability
- Summary: Insights and innovations from the companies shaping what comes next Featuring: Cybersecurity is entering a period of rapid change. Cloud environments, interconnected applications, digital assets, and AI systems are expanding the attack surface, while attackers are using more sophisticated methods to exploit identities, vulnerabilities, and gaps in visibility. At the same time, organizations…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 42. [Hackers Exploit 10 Veeam and OpenEMR Vulnerabilities in Active Cyberattacks](https://thehackernews.com/2026/12/hackers-exploit-10-veeam-and-openemr.html)

- Source: The Hacker News | Published: 2026-12-05T11:04:59.000Z | Severity: Critical | Anchor: [#reporting-c73bbbf48813](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-c73bbbf48813) | Categories: Exploitation, Vulnerability | CVEs: CVE-2026-58072
- Summary: The Canadian Centre for Cyber Security has warned that two now-patched security flaws impacting the Service Provider Console have come under active exploitation in the wild. The vulnerabilities, which were patched by Veeam in August 2026 in version 9.3.0.35057, are listed below - CVE-2026-58072 (CVSS score: 9.0) - A vulnerability allowing arbitrary file write on the management server, which…
- Earlier related coverage (30d): [Hackers now exploiting critical Veeam flaws patched in August](https://sentrydigest.ricomanifesto.com/archive/2026-12-04/#reporting-1157dacd31f1) (1d earlier, 2026-12-04, related: Veeam); [OpenEMR healthcare software bugs exploited for credential theft](https://sentrydigest.ricomanifesto.com/archive/2026-12-04/#reporting-7a0e181a647a) (1d earlier, 2026-12-04, related: OpenEMR)
- Handoffs: [SentryInsight (CVE analysis: CVE-2026-58072)](https://sentryinsight.ricomanifesto.com/#cve-2026-58072), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 43. [Commercial iPhone Spyware UltraMob Went Undetected on Apple's App Store for Six Months](https://thehackernews.com/2026/12/commercial-iphone-spyware-ultramob-went.html)

- Source: The Hacker News | Published: 2026-12-05T05:55:22.000Z | Severity: Elevated | Anchor: [#reporting-7f0a00258ceb](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-7f0a00258ceb) | Categories: Malware
- Summary: A previously unknown Italian spyware vendor named Robco SpA managed to sneak a spyware app into the Apple App Store, where it managed to stay undetected for six months, according to new findings from Italian digital rights group Osservatorio Nessuno. The spyware, dubbed UltraMob, was available on the app marketplace under the name MySupport and targeted iPhone users in Italy. Statistics…
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 44. [CISA Warns of 3 Critical PingIDM and Azure API Management Flaws Under Active Exploitation](https://thehackernews.com/2026/12/cisa-warns-of-3-critical-pingidm-and.html)

- Source: The Hacker News | Published: 2026-12-05T05:51:09.000Z | Severity: Critical | Anchor: [#reporting-161b9f91c0fe](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-161b9f91c0fe) | Categories: Cloud, Exploitation, Identity, Vulnerability | CVEs: CVE-2026-80325
- Summary: The U.S. Cybersecurity and Infrastructure Security Agency (CISA) on Friday added three flaws impacting Ping Identity PingIDM (formerly ForgeRock Identity Management) and Microsoft Azure API Management to its Known Exploited Vulnerabilities (KEV) catalog, giving federal agencies time till December 7, 2026, to patch them. The vulnerabilities are listed below - CVE-2026-80325 (CVSS score: 9.3)…
- Earlier related coverage (30d): [CISA Adds Three Known Exploited Vulnerabilities to Catalog](https://sentrydigest.ricomanifesto.com/archive/2026-12-06/#reporting-b9e90edbbeed) (1d earlier, 2026-12-06, same CVE: CVE-2026-80325); [Microsoft Azure flaw exploited to steal customers' API credentials](https://sentrydigest.ricomanifesto.com/archive/2026-11-23/#reporting-351ef75337d4) (12d earlier, 2026-11-23, related: Azure); [Microsoft Fixes Azure API Management Classic Flaw as Actor Targets Customer Secrets](https://sentrydigest.ricomanifesto.com/archive/2026-11-24/#reporting-47c6e40ac66c) (11d earlier, 2026-11-24, related: Azure)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)

### 45. [Millions of PLCs at Risk From 40 New CODESYS Bugs](https://www.darkreading.com/ics-ot-security/millions-plcs-risk-40-codesys-bugs)

- Source: Dark Reading | Published: 2026-12-04T20:39:25.000Z | Severity: Elevated | Anchor: [#reporting-5124b6785ac1](https://sentrydigest.ricomanifesto.com/archive/2026-12-08/#reporting-5124b6785ac1) | Categories: Vulnerability
- Summary: Vulnerabilities in programmable logic controllers (PLCs) could expose safety-critical machinery to attacks, and patching isn't a simple solution.
- Earlier related coverage (30d): [Critical CODESYS Flaw Lets Hackers Take Over Industrial Controllers Without a Password](https://sentrydigest.ricomanifesto.com/archive/2026-12-03/#reporting-5aaea9ffd022) (1d earlier, 2026-12-03, related: CODESYS)
- Handoffs: [SentryInsight (general report)](https://sentryinsight.ricomanifesto.com/), [SentrySearch](https://sentrysearch.ricomanifesto.com/)
