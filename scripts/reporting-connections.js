"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/reporting-connections.ts
var reporting_connections_exports = {};
__export(reporting_connections_exports, {
  ALLOWED_CONNECTION_BASES: () => ALLOWED_CONNECTION_BASES,
  BASIS_PRIORITY: () => BASIS_PRIORITY,
  CONNECTIONS_TOP_LEVEL_KEYS: () => CONNECTIONS_TOP_LEVEL_KEYS,
  CONNECTION_ENTRY_KEYS: () => CONNECTION_ENTRY_KEYS,
  EPISTEMIC_DISCLOSURE: () => EPISTEMIC_DISCLOSURE,
  EPISTEMIC_LABELS: () => EPISTEMIC_LABELS,
  MAX_ANCHOR_DOC_COUNT: () => MAX_ANCHOR_DOC_COUNT,
  MAX_ANCHOR_DOC_RATIO: () => MAX_ANCHOR_DOC_RATIO,
  MIN_CORPUS_SIZE_FOR_RATIO: () => MIN_CORPUS_SIZE_FOR_RATIO,
  REPORTING_CONNECTIONS_CONTRACT_NAME: () => REPORTING_CONNECTIONS_CONTRACT_NAME,
  REPORTING_CONNECTIONS_CONTRACT_VERSION: () => REPORTING_CONNECTIONS_CONTRACT_VERSION,
  REPORTING_CONNECTIONS_MAX_PER_ITEM: () => REPORTING_CONNECTIONS_MAX_PER_ITEM,
  REPORTING_CONNECTIONS_MIN_DAYS_APART: () => REPORTING_CONNECTIONS_MIN_DAYS_APART,
  REPORTING_CONNECTIONS_SCHEMA_VERSION: () => REPORTING_CONNECTIONS_SCHEMA_VERSION,
  REPORTING_CONNECTIONS_WINDOW_DAYS: () => REPORTING_CONNECTIONS_WINDOW_DAYS,
  buildReportingConnections: () => buildReportingConnections,
  calendarDaysBetween: () => calendarDaysBetween,
  evaluateConnectionPair: () => evaluateConnectionPair,
  extractDistinctiveAnchors: () => extractDistinctiveAnchors,
  formatConnectionBasisSummary: () => formatConnectionBasisSummary,
  groupConnectionsBySourceFragment: () => groupConnectionsBySourceFragment,
  isValidUtcDateString: () => isValidUtcDateString,
  loadPriorArchiveItems: () => loadPriorArchiveItems,
  normalizeAnchorKey: () => normalizeAnchorKey,
  validateReportingConnections: () => validateReportingConnections,
  writeReportingConnectionsArtifact: () => writeReportingConnectionsArtifact
});
module.exports = __toCommonJS(reporting_connections_exports);
var import_node_fs = __toESM(require("node:fs"));
var import_node_path = __toESM(require("node:path"));

// contracts/reporting-connections-v1.json
var reporting_connections_v1_default = {
  schema_version: 1,
  contract: "reporting-connections",
  version: 1,
  canonical_owner: "ricomanifesto/SentryDigest",
  snapshot_path: "connections-30d.json",
  public_site_url: "https://sentrydigest.ricomanifesto.com/",
  reporting_identity_contract: "contracts/reporting-identity-v1.json",
  parameters: {
    window_days: 30,
    min_days_apart: 1,
    direction: "strictly_backward",
    exclude_same_source_url: true,
    max_connections_per_item: 3,
    max_anchor_doc_count: 10,
    max_anchor_doc_ratio: 0.025,
    min_corpus_size_for_ratio: 50,
    min_corroborating_terms_for_single_title_anchor: 1,
    min_distinctive_anchors_without_title_both: 2,
    allowed_bases: [
      "same_cve",
      "cites_prior_source",
      "inferred_30d_thread"
    ],
    basis_priority: [
      "same_cve",
      "cites_prior_source",
      "inferred_30d_thread"
    ],
    epistemic_labels: {
      same_cve: "Shared CVE coverage (30d)",
      cites_prior_source: "Cited prior coverage (30d)",
      inferred_30d_thread: "Earlier related coverage (30d)"
    },
    epistemic_disclosure: "Connections identify prior coverage within 30 days by shared CVE, direct source citation, or bounded entity correlation. Inferred threads indicate related prior reporting and do not assert verified single-incident equivalence."
  },
  normalization_and_tokenization: {
    url_normalization: "reporting-identity-v1",
    cve_pattern: "\\bCVE-\\d{4}-\\d{4,}\\b",
    token_pattern: "[A-Za-z0-9]+(?:[._-][A-Za-z0-9]+)*",
    possessive_strip_pattern: "['’]s\\b",
    version_number_pattern: "^\\d+(?:\\.\\d+)*$",
    dotted_brand_collapse_rule: "Preserve dotted brand tokens (for example GL.iNet -> gl.inet) and match dot-collapsed alphanumeric aliases (for example glinet) as one anchor equivalence class; exclude pure version numbers and standard domain/file suffixes.",
    distinctive_anchor_rules: [
      "Exclude stopwords, generic_security_terms, broad high-frequency platforms/agencies, and pure numeric or dotted version numbers.",
      "Accept a token as a distinctive anchor only if it has a structural entity signature (dotted brand/domain, CamelCase, alphanumeric identifier, ALL-CAPS >= 3 chars, or global IPv4) or appears as a capitalized proper noun (length >= 4) in non-sentence-initial prose, a sentence-case title, or confirmed capitalized in the summary.",
      "Require bounded 30-day corpus frequency: doc_count <= max_anchor_doc_count and, when corpus_size >= min_corpus_size_for_ratio, doc_count / corpus_size <= max_anchor_doc_ratio.",
      "Require corroboration for inferred_30d_thread: either >= 2 shared distinctive anchors (with at least one appearing in either title) or >= 1 shared distinctive anchor appearing in both titles plus >= 1 shared corroborating non-stopword term."
    ],
    stopwords: [
      "about",
      "according",
      "across",
      "add",
      "added",
      "adds",
      "admit",
      "admits",
      "admitted",
      "affect",
      "affected",
      "affecting",
      "affects",
      "after",
      "again",
      "against",
      "age",
      "all",
      "allow",
      "allowed",
      "allows",
      "along",
      "already",
      "also",
      "and",
      "announce",
      "announced",
      "announces",
      "another",
      "apr",
      "april",
      "are",
      "around",
      "aug",
      "august",
      "because",
      "been",
      "before",
      "behind",
      "being",
      "between",
      "beyond",
      "block",
      "blocked",
      "blocks",
      "but",
      "can",
      "caught",
      "confirm",
      "confirmed",
      "confirms",
      "could",
      "daily",
      "days",
      "dec",
      "december",
      "despite",
      "disclose",
      "disclosed",
      "discloses",
      "disclosure",
      "discovered",
      "drop",
      "dropped",
      "drops",
      "during",
      "eight",
      "expose",
      "exposed",
      "exposes",
      "exposing",
      "feb",
      "february",
      "find",
      "finds",
      "first",
      "five",
      "flag",
      "flagged",
      "flags",
      "for",
      "found",
      "four",
      "fri",
      "friday",
      "from",
      "gave",
      "get",
      "gets",
      "give",
      "gives",
      "got",
      "had",
      "has",
      "have",
      "help",
      "helping",
      "helps",
      "here",
      "hit",
      "hits",
      "how",
      "impact",
      "impacting",
      "impacts",
      "into",
      "investigated",
      "investigates",
      "investigating",
      "its",
      "jan",
      "january",
      "jul",
      "july",
      "jun",
      "june",
      "just",
      "keep",
      "keeps",
      "kept",
      "latest",
      "let",
      "lets",
      "major",
      "make",
      "many",
      "mar",
      "march",
      "may",
      "missed",
      "mon",
      "monday",
      "month",
      "months",
      "more",
      "most",
      "multiple",
      "new",
      "nine",
      "not",
      "nov",
      "november",
      "now",
      "oct",
      "october",
      "one",
      "only",
      "other",
      "our",
      "out",
      "over",
      "push",
      "pushes",
      "recap",
      "recent",
      "report",
      "reported",
      "reportedly",
      "reports",
      "reveal",
      "revealed",
      "reveals",
      "said",
      "sat",
      "saturday",
      "say",
      "says",
      "second",
      "sep",
      "september",
      "seven",
      "should",
      "show",
      "showed",
      "shows",
      "since",
      "six",
      "some",
      "state",
      "still",
      "stop",
      "stops",
      "such",
      "sun",
      "sunday",
      "take",
      "taken",
      "takes",
      "target",
      "targeted",
      "targeting",
      "targets",
      "ten",
      "than",
      "that",
      "the",
      "their",
      "them",
      "there",
      "they",
      "third",
      "this",
      "three",
      "through",
      "thu",
      "thursday",
      "today",
      "told",
      "took",
      "tue",
      "tuesday",
      "turn",
      "turns",
      "two",
      "uncovered",
      "under",
      "urge",
      "urged",
      "urges",
      "used",
      "using",
      "warn",
      "warned",
      "warning",
      "warnings",
      "warns",
      "was",
      "wed",
      "wednesday",
      "week",
      "weekly",
      "weeks",
      "were",
      "what",
      "when",
      "where",
      "which",
      "while",
      "who",
      "why",
      "will",
      "with",
      "within",
      "without",
      "would",
      "year",
      "years",
      "your"
    ],
    generic_security_terms: [
      "0-day",
      "access",
      "account",
      "accounts",
      "active",
      "actively",
      "actor",
      "actors",
      "address",
      "admin",
      "administrator",
      "admits",
      "advisories",
      "advisory",
      "africa",
      "agencies",
      "agency",
      "agent",
      "agents",
      "ai",
      "ai-assisted",
      "ai-driven",
      "ai-powered",
      "alert",
      "alerts",
      "amazon",
      "american",
      "americans",
      "android",
      "anthropic",
      "api",
      "apis",
      "app",
      "app-store",
      "apple",
      "application",
      "applications",
      "apps",
      "artificial",
      "asia",
      "attack",
      "attacker",
      "attackers",
      "attacks",
      "attribution",
      "audit",
      "australian",
      "authorities",
      "authority",
      "automated",
      "autonomous",
      "aws",
      "backdoor",
      "backdoors",
      "ban",
      "bank",
      "banks",
      "belarus",
      "belarusian",
      "billion",
      "bleeping",
      "bleepingcomputer",
      "bod",
      "botnet",
      "breach",
      "breached",
      "breaches",
      "british",
      "browser",
      "bug",
      "bugs",
      "bureau",
      "bypass",
      "c2",
      "ca",
      "campaign",
      "campaigns",
      "canadian",
      "capabilities",
      "cas",
      "catalog",
      "center",
      "centre",
      "cert",
      "cert-in",
      "certificate",
      "certificates",
      "chain",
      "china",
      "chinese",
      "chrome",
      "cisa",
      "cisco",
      "ciso",
      "cisos",
      "classic",
      "cli",
      "client",
      "cloud",
      "cloudflare",
      "cluster",
      "clusters",
      "cni",
      "code",
      "command",
      "commands",
      "commission",
      "commons",
      "companies",
      "company",
      "compliance",
      "compromise",
      "compromised",
      "computer",
      "confirm",
      "confirms",
      "console",
      "consoles",
      "container",
      "containers",
      "control",
      "controller",
      "controllers",
      "corruption",
      "creative",
      "credential",
      "credentials",
      "critical",
      "cryptographic",
      "cryptography",
      "customer",
      "customers",
      "cve",
      "cves",
      "cvss",
      "cyber",
      "cyberattack",
      "cyberattacks",
      "cybersecurity",
      "dark",
      "darkreading",
      "data",
      "defense",
      "defenses",
      "defender",
      "defenders",
      "department",
      "device",
      "devices",
      "digital",
      "director",
      "disruption",
      "disruptions",
      "dlp",
      "dns",
      "domain",
      "domains",
      "download",
      "downloads",
      "downtime",
      "during",
      "editors",
      "email",
      "emails",
      "encryption",
      "energy",
      "enforcement",
      "enterprise",
      "era",
      "escalation",
      "escape",
      "espionage",
      "europe",
      "european",
      "execution",
      "expert",
      "experts",
      "exploit",
      "exploitation",
      "exploited",
      "exploiting",
      "exploits",
      "extension",
      "extensions",
      "extortion",
      "faa",
      "fake",
      "fbi",
      "fceb",
      "features",
      "federal",
      "file",
      "files",
      "financial",
      "fix",
      "fixed",
      "fixes",
      "flaw",
      "flaws",
      "france",
      "framework",
      "frameworks",
      "fraud",
      "french",
      "ftp",
      "future",
      "gang",
      "gangs",
      "gdpr",
      "german",
      "germany",
      "github",
      "global",
      "google",
      "google-play",
      "governance",
      "government",
      "group",
      "groups",
      "guide",
      "hack",
      "hacked",
      "hacker",
      "hackers",
      "hacking",
      "hardware",
      "health",
      "healthcare",
      "high",
      "hijack",
      "hospital",
      "hospitals",
      "host",
      "hosts",
      "html",
      "http",
      "https",
      "hundreds",
      "ics",
      "ict",
      "identity",
      "incident",
      "incidents",
      "india",
      "indian",
      "infect",
      "infected",
      "info",
      "information",
      "infrastructure",
      "injection",
      "insights",
      "install",
      "installed",
      "intelligence",
      "internet",
      "investigation",
      "ios",
      "ip",
      "iphone",
      "iran",
      "iranian",
      "isc",
      "israel",
      "israeli",
      "issue",
      "issues",
      "italian",
      "italy",
      "japan",
      "japanese",
      "json",
      "kernel",
      "kev",
      "key",
      "keys",
      "known",
      "korea",
      "korean",
      "krebs",
      "krebsonsecurity",
      "kvm",
      "law",
      "leak",
      "leaked",
      "leaks",
      "library",
      "license",
      "link",
      "links",
      "linux",
      "llm",
      "low",
      "macos",
      "malware",
      "management",
      "manager",
      "medium",
      "memory",
      "message",
      "messages",
      "meta",
      "microsoft",
      "millions",
      "ministry",
      "model",
      "models",
      "modern",
      "msp",
      "msps",
      "nation",
      "national",
      "network",
      "networks",
      "new",
      "nist",
      "noncommercial",
      "north",
      "nsa",
      "nvidia",
      "offline",
      "official",
      "officials",
      "on-premises",
      "online",
      "open-source",
      "openai",
      "operation",
      "oracle",
      "organization",
      "organizations",
      "os",
      "ot",
      "outage",
      "outages",
      "overflow",
      "page",
      "pages",
      "password",
      "passwords",
      "patch",
      "patched",
      "patches",
      "patching",
      "payment",
      "payments",
      "pc",
      "pcs",
      "pdf",
      "percent",
      "personal",
      "phishing",
      "pki",
      "platform",
      "platforms",
      "play",
      "plc",
      "plcs",
      "plugin",
      "plugins",
      "police",
      "post-quantum",
      "power",
      "pqc",
      "pre-auth",
      "privacy",
      "private",
      "privilege",
      "provider",
      "providers",
      "public",
      "ransom",
      "ransomware",
      "rce",
      "reading",
      "regulator",
      "regulators",
      "regulatory",
      "release",
      "released",
      "remote",
      "researcher",
      "researchers",
      "response",
      "reverse",
      "reverse-shell",
      "risk",
      "root",
      "router",
      "routers",
      "russia",
      "russian",
      "sandbox",
      "sans",
      "scam",
      "scams",
      "school",
      "schools",
      "sdk",
      "sec",
      "secret",
      "secrets",
      "security",
      "self-hosted",
      "sensitive",
      "series",
      "server",
      "servers",
      "service",
      "services",
      "severity",
      "shell",
      "shells",
      "soc",
      "software",
      "spain",
      "spanish",
      "spotlight",
      "spyware",
      "sql",
      "ssh",
      "state-aligned",
      "state-sponsored",
      "states",
      "steal",
      "stole",
      "stolen",
      "store",
      "stormcast",
      "supply",
      "support",
      "system",
      "systems",
      "taiwan",
      "team",
      "teams",
      "thehackernews",
      "third-party",
      "thousands",
      "threat",
      "threats",
      "threatsday",
      "tls",
      "token",
      "tokens",
      "tool",
      "tools",
      "trojan",
      "tv",
      "u.k",
      "u.s",
      "ui",
      "uk",
      "united",
      "unpatched",
      "update",
      "updated",
      "updates",
      "url",
      "urls",
      "us",
      "usa",
      "user",
      "users",
      "using",
      "vendor",
      "vendors",
      "version",
      "versions",
      "video",
      "vm",
      "vms",
      "vpn",
      "vulnerabilities",
      "vulnerability",
      "vulnerable",
      "warns",
      "web",
      "website",
      "websites",
      "wild",
      "windows",
      "world",
      "xml",
      "xss",
      "zero-day",
      "zero-trust"
    ]
  },
  schema: {
    required_top_level_fields: [
      "schema_version",
      "contract",
      "contract_version",
      "issue_date",
      "generated_at",
      "window_days",
      "archive_dates_scanned",
      "prior_items_scanned",
      "epistemic_disclosure",
      "connections"
    ],
    required_connection_fields: [
      "source_url",
      "source_reporting_fragment",
      "source_issue_date",
      "source_published_at",
      "source_title",
      "target_url",
      "target_reporting_fragment",
      "target_issue_date",
      "target_digest_item_url",
      "target_published_at",
      "target_title",
      "target_source_name",
      "basis",
      "epistemic_label",
      "days_apart",
      "shared_terms",
      "corroborating_terms"
    ],
    issue_date_pattern: "^\\d{4}-\\d{2}-\\d{2}$",
    reporting_fragment_pattern: "^#reporting-[0-9a-f]{12}$",
    target_digest_item_url_template: "https://sentrydigest.ricomanifesto.com/archive/{target_issue_date}/#reporting-{hash12}",
    days_apart_range: [
      1,
      30
    ]
  },
  test_vectors: {
    connected: [
      {
        name: "cve-less-vendor-cloud-flaw-to-breach-response-reverse-shell",
        source: {
          url: "https://example.com/security/glinet-admits-using-reverse-shells-on-routers-during-breach-response/",
          issue_date: "2026-12-06",
          published_at: "2026-12-05T15:05:15.000Z",
          title: "GL.iNet admits using reverse shells on routers during breach response",
          summary: "GL.iNet has confirmed it initiated reverse-shell connections to customer routers while responding to a November security breach, using an IP address security researchers had previously flagged as suspicious.",
          source_name: "Example Security"
        },
        target: {
          url: "https://example.com/security/hackers-exploit-glinet-cloud-flaw-to-infect-routers-kvm-devices/",
          issue_date: "2026-11-22",
          published_at: "2026-11-22T18:45:37.000Z",
          title: "Hackers exploit GL.iNet cloud flaw to infect routers, KVM devices",
          summary: "GL.iNet has confirmed that hackers exploited a vulnerability in its cloud remote management services to install custom malware on customers' routers and KVM devices, with some affected users reporting backdoors and reverse shells giving remote access to infected devices.",
          source_name: "Example Security"
        },
        expected: {
          connected: true,
          basis: "inferred_30d_thread",
          days_apart: 13,
          shared_terms: [
            "GL.iNet"
          ],
          required_corroborating_terms: [
            "reverse",
            "router",
            "shell"
          ]
        }
      },
      {
        name: "dotted-brand-collapsed-alias-match",
        source: {
          url: "https://example.com/security/glinet-firmware-hardening-update",
          issue_date: "2026-11-28",
          published_at: "2026-11-28T10:00:00.000Z",
          title: "GLiNet publishes router firmware hardening guidance after cloud breach",
          summary: "Router maker GLiNet released firmware guidance for customer routers following last week's cloud remote management compromise.",
          source_name: "Example Security"
        },
        target: {
          url: "https://news.example.org/2026/11/hackers-exploited-glinet-cloud-flaw.html",
          issue_date: "2026-11-23",
          published_at: "2026-11-23T09:04:08.000Z",
          title: "Hackers Exploited GL.iNet Cloud Flaw to Install Malware on Routers and KVM Devices",
          summary: "Hackers exploited a vulnerability in GL.iNet's GoodCloud remote management service to install malware on some customer routers and KVM devices.",
          source_name: "Example News"
        },
        expected: {
          connected: true,
          basis: "inferred_30d_thread",
          days_apart: 5,
          shared_terms: [
            "GL.iNet"
          ],
          required_corroborating_terms: [
            "router"
          ]
        }
      },
      {
        name: "same-cve-distinct-urls-within-30d",
        source: {
          url: "https://example.com/security/teamcity-active-exploitation",
          issue_date: "2026-12-04",
          published_at: "2026-12-04T19:18:19.000Z",
          title: "Critical JetBrains TeamCity flaw exploited to hijack build agents",
          summary: "Threat actors exploit CVE-2026-136858 against JetBrains TeamCity On-Premises build agents.",
          source_name: "Example Security"
        },
        target: {
          url: "https://news.example.org/2026/12/teamcity-auth-bypass",
          issue_date: "2026-12-03",
          published_at: "2026-12-03T12:00:00.000Z",
          title: "Critical JetBrains TeamCity Flaw Lets Attackers Hijack Build Agents Without Authentication",
          summary: "Tracked as cve-2026-136858, the flaw affects on-premises servers.",
          source_name: "Example News"
        },
        expected: {
          connected: true,
          basis: "same_cve",
          days_apart: 1,
          shared_terms: [
            "CVE-2026-136858"
          ]
        }
      },
      {
        name: "cites-prior-source-normalized-url",
        source: {
          url: "https://example.com/security/incident-followup",
          issue_date: "2026-12-05",
          published_at: "2026-12-05T12:00:00.000Z",
          title: "Vendor publishes root-cause update for November disruption",
          summary: "Additional telemetry confirms the timeline reported earlier.",
          source_name: "Example Security",
          referenced_urls: [
            " HTTPS://NEWS.EXAMPLE.ORG:443/2026/12/initial-report#details "
          ]
        },
        target: {
          url: "https://news.example.org/2026/12/initial-report",
          issue_date: "2026-12-01",
          published_at: "2026-12-01T08:00:00.000Z",
          title: "Initial report of infrastructure disruption",
          summary: "Customers experienced intermittent connectivity.",
          source_name: "Example News"
        },
        expected: {
          connected: true,
          basis: "cites_prior_source",
          days_apart: 4,
          shared_terms: [
            "https://news.example.org/2026/12/initial-report"
          ]
        }
      },
      {
        name: "boundary-exact-30-days-connects",
        source: {
          url: "https://example.com/security/day-30-followup",
          issue_date: "2026-12-06",
          published_at: "2026-12-06T12:00:00.000Z",
          title: "Follow-up exploitation telemetry for CVE-2026-77001",
          summary: "Scanning activity persists 30 days after disclosure.",
          source_name: "Example Security"
        },
        target: {
          url: "https://news.example.org/2026/11/day-0-disclosure",
          issue_date: "2026-11-06",
          published_at: "2026-11-06T12:00:00.000Z",
          title: "Initial advisory for CVE-2026-77001",
          summary: "Vendor issued an advisory for the vulnerability.",
          source_name: "Example News"
        },
        expected: {
          connected: true,
          basis: "same_cve",
          days_apart: 30,
          shared_terms: [
            "CVE-2026-77001"
          ]
        }
      }
    ],
    abstained: [
      {
        name: "over-30-days-abstains",
        source: {
          url: "https://example.com/security/day-31-followup",
          issue_date: "2026-12-06",
          published_at: "2026-12-06T12:00:00.000Z",
          title: "GL.iNet update on CVE-2026-77001 router remediation",
          summary: "GL.iNet published an update 31 days later.",
          source_name: "Example Security"
        },
        target: {
          url: "https://news.example.org/2026/11/day-minus-31-disclosure",
          issue_date: "2026-11-05",
          published_at: "2026-11-05T12:00:00.000Z",
          title: "GL.iNet advisory for CVE-2026-77001 on routers",
          summary: "GL.iNet initially disclosed the router flaw.",
          source_name: "Example News"
        },
        expected: {
          connected: false,
          reason: "outside_30d_window"
        }
      },
      {
        name: "same-url-same-source-abstains",
        source: {
          url: " HTTPS://EXAMPLE.COM:443/security/advisory#reader ",
          issue_date: "2026-12-05",
          published_at: "2026-12-05T12:00:00.000Z",
          title: "GL.iNet router advisory CVE-2026-77001",
          summary: "GL.iNet advisory updated.",
          source_name: "Example Security"
        },
        target: {
          url: "https://example.com/security/advisory",
          issue_date: "2026-12-01",
          published_at: "2026-12-01T12:00:00.000Z",
          title: "GL.iNet router advisory CVE-2026-77001",
          summary: "GL.iNet advisory published.",
          source_name: "Example Security"
        },
        expected: {
          connected: false,
          reason: "same_source"
        }
      },
      {
        name: "same-day-zero-days-apart-abstains",
        source: {
          url: "https://example.com/security/same-day-second",
          issue_date: "2026-12-05",
          published_at: "2026-12-05T19:00:00.000Z",
          title: "Coverage of CVE-2026-77001 active exploitation",
          summary: "Second outlet reports on CVE-2026-77001 the same day.",
          source_name: "Example Security"
        },
        target: {
          url: "https://news.example.org/2026/12/same-day-first",
          issue_date: "2026-12-05",
          published_at: "2026-12-05T10:00:00.000Z",
          title: "Initial coverage of CVE-2026-77001 active exploitation",
          summary: "First outlet reports on CVE-2026-77001 earlier the same day.",
          source_name: "Example News"
        },
        expected: {
          connected: false,
          reason: "not_strictly_earlier"
        }
      },
      {
        name: "forward-direction-abstains",
        source: {
          url: "https://example.com/security/older-item",
          issue_date: "2026-12-01",
          published_at: "2026-12-01T12:00:00.000Z",
          title: "Initial CVE-2026-77001 disclosure",
          summary: "Initial advisory.",
          source_name: "Example Security"
        },
        target: {
          url: "https://news.example.org/2026/12/newer-item",
          issue_date: "2026-12-05",
          published_at: "2026-12-05T12:00:00.000Z",
          title: "Later CVE-2026-77001 exploitation",
          summary: "Later follow-up.",
          source_name: "Example News"
        },
        expected: {
          connected: false,
          reason: "not_strictly_earlier"
        }
      },
      {
        name: "generic-terms-only-abstains",
        source: {
          url: "https://example.com/security/generic-cloud-flaw-followup",
          issue_date: "2026-12-05",
          published_at: "2026-12-05T15:00:00.000Z",
          title: "Hackers exploit cloud flaw in critical router devices during breach response",
          summary: "Security users and customers warned as new attacks confirm patched zero-day vulnerability.",
          source_name: "Example Security"
        },
        target: {
          url: "https://news.example.org/2026/11/generic-cloud-flaw-initial",
          issue_date: "2026-11-22",
          published_at: "2026-11-22T15:00:00.000Z",
          title: "Hackers exploit cloud flaw to install malware on routers and devices",
          summary: "Warns customers of critical vulnerability and security breach during active attacks.",
          source_name: "Example News"
        },
        expected: {
          connected: false,
          reason: "no_distinctive_anchor"
        }
      },
      {
        name: "single-uncorroborated-anchor-abstains",
        source: {
          url: "https://example.com/security/veeam-executive-announcement",
          issue_date: "2026-12-05",
          published_at: "2026-12-05T15:00:00.000Z",
          title: "Veeam appoints chief financial officer",
          summary: "Executive leadership transition announced for next quarter.",
          source_name: "Example Security"
        },
        target: {
          url: "https://news.example.org/2026/11/veeam-console-patch",
          issue_date: "2026-11-20",
          published_at: "2026-11-20T15:00:00.000Z",
          title: "Veeam patches backup console RCE flaw",
          summary: "Critical vulnerability in backup software patched.",
          source_name: "Example News"
        },
        expected: {
          connected: false,
          reason: "insufficient_corroboration"
        }
      },
      {
        name: "high-frequency-anchor-over-corpus-ceiling-abstains",
        source: {
          url: "https://example.com/security/acmecorp-firmware-update",
          issue_date: "2026-12-05",
          published_at: "2026-12-05T15:00:00.000Z",
          title: "AcmeCorp ships firmware update for enterprise routers",
          summary: "AcmeCorp released new router firmware packages.",
          source_name: "Example Security"
        },
        target: {
          url: "https://news.example.org/2026/11/acmecorp-firmware-bug",
          issue_date: "2026-11-30",
          published_at: "2026-11-30T15:00:00.000Z",
          title: "AcmeCorp discloses firmware bug in enterprise routers",
          summary: "AcmeCorp noted an issue affecting router firmware.",
          source_name: "Example News"
        },
        corpus_stats: {
          corpus_size: 200,
          anchor_doc_counts: {
            acmecorp: 15
          }
        },
        expected: {
          connected: false,
          reason: "anchor_exceeds_frequency_bound"
        }
      }
    ]
  }
};

// src/reporting-connections.ts
var import_effect_runtime = require("./effect-runtime");
var import_feed_content_policy = require("./feed-content-policy");
var import_generated_artifact_contracts = require("./generated-artifact-contracts");
var import_public_site = require("./public-site");
var import_reporting_identity = require("./reporting-identity");
var REPORTING_CONNECTIONS_SCHEMA_VERSION = 1;
var REPORTING_CONNECTIONS_CONTRACT_NAME = "reporting-connections";
var REPORTING_CONNECTIONS_CONTRACT_VERSION = 1;
var REPORTING_CONNECTIONS_WINDOW_DAYS = reporting_connections_v1_default.parameters.window_days;
var REPORTING_CONNECTIONS_MIN_DAYS_APART = reporting_connections_v1_default.parameters.min_days_apart;
var REPORTING_CONNECTIONS_MAX_PER_ITEM = reporting_connections_v1_default.parameters.max_connections_per_item;
var MAX_ANCHOR_DOC_COUNT = reporting_connections_v1_default.parameters.max_anchor_doc_count;
var MAX_ANCHOR_DOC_RATIO = reporting_connections_v1_default.parameters.max_anchor_doc_ratio;
var MIN_CORPUS_SIZE_FOR_RATIO = reporting_connections_v1_default.parameters.min_corpus_size_for_ratio;
var EPISTEMIC_DISCLOSURE = reporting_connections_v1_default.parameters.epistemic_disclosure;
var ALLOWED_CONNECTION_BASES = Object.freeze([
  "same_cve",
  "cites_prior_source",
  "inferred_30d_thread"
]);
var BASIS_PRIORITY = Object.freeze({
  same_cve: 0,
  cites_prior_source: 1,
  inferred_30d_thread: 2
});
var EPISTEMIC_LABELS = Object.freeze({
  same_cve: reporting_connections_v1_default.parameters.epistemic_labels.same_cve,
  cites_prior_source: reporting_connections_v1_default.parameters.epistemic_labels.cites_prior_source,
  inferred_30d_thread: reporting_connections_v1_default.parameters.epistemic_labels.inferred_30d_thread
});
var CONNECTIONS_TOP_LEVEL_KEYS = Object.freeze(
  [...reporting_connections_v1_default.schema.required_top_level_fields].sort(compareAscii)
);
var CONNECTION_ENTRY_KEYS = Object.freeze(
  [...reporting_connections_v1_default.schema.required_connection_fields].sort(compareAscii)
);
var STOPWORDS = new Set(reporting_connections_v1_default.normalization_and_tokenization.stopwords);
var GENERIC_SECURITY_TERMS = new Set(
  reporting_connections_v1_default.normalization_and_tokenization.generic_security_terms
);
var EXCLUDED_ANCHOR_TERMS = /* @__PURE__ */ new Set([...STOPWORDS, ...GENERIC_SECURITY_TERMS]);
var CORROBORATION_STOPWORDS = /* @__PURE__ */ new Set([
  ...STOPWORDS,
  "company",
  "companies",
  "organization",
  "organizations",
  "group",
  "groups",
  "team",
  "teams",
  "security",
  "cybersecurity",
  "users",
  "user",
  "customers",
  "customer",
  "data",
  "system",
  "systems",
  "service",
  "services",
  "researchers",
  "researcher",
  "threat",
  "actors",
  "actor",
  "hackers",
  "hacker",
  "attackers",
  "attacker",
  "dark",
  "reading",
  "bleeping",
  "computer",
  "editors",
  "news",
  "cover",
  "chance",
  "discuss",
  "didn",
  "video"
]);
var ISSUE_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
var REPORTING_FRAGMENT_PATTERN = /^#reporting-[0-9a-f]{12}$/;
var CVE_MATCH_PATTERN = /\bCVE-\d{4}-\d{4,}\b/gi;
var CVE_TOKEN_PATTERN = /^cve-\d{4}-\d{4,}$/i;
var RAW_TOKEN_PATTERN = /[A-Za-z0-9]+(?:[._-][A-Za-z0-9]+)*/g;
var VERSION_NUMBER_PATTERN = /^\d+(?:\.\d+)*$/;
var IPV4_PATTERN = /^(?:\d{1,3}\.){3}\d{1,3}$/;
var INLINE_URL_PATTERN = /https?:\/\/[^\s<>)"'\]}]+/gi;
var ORDINAL_OR_UNIT_PATTERN = /^\d+(?:st|nd|rd|th|k|m|b|gb|mb|tb|kb|h|d|s|x)$/i;
var DOTTED_SUFFIX_EXCLUSION_PATTERN = /\.(?:com|org|net|edu|gov|io|co|uk|de|dll|exe|js|py|pdf)$/i;
var MS_PER_DAY = 864e5;
function compareAscii(left, right) {
  return left < right ? -1 : left > right ? 1 : 0;
}
function normalizeSiteOrigin(siteOrigin = (0, import_public_site.emittedOrigin)("SentryDigest")) {
  const parsed = new URL(siteOrigin);
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error("Site origin must use http or https");
  }
  const normalized = parsed.toString();
  return normalized.endsWith("/") ? normalized : `${normalized}/`;
}
function isValidUtcDateString(value) {
  if (!import_effect_runtime.Predicate.isString(value) || !ISSUE_DATE_PATTERN.test(value)) {
    return false;
  }
  const parsed = /* @__PURE__ */ new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}
function calendarDaysBetween(laterDay, earlierDay) {
  if (!isValidUtcDateString(laterDay) || !isValidUtcDateString(earlierDay)) {
    throw new Error(`Invalid UTC calendar date pair: ${laterDay} vs ${earlierDay}`);
  }
  const laterMs = Date.parse(`${laterDay}T00:00:00.000Z`);
  const earlierMs = Date.parse(`${earlierDay}T00:00:00.000Z`);
  return Math.round((laterMs - earlierMs) / MS_PER_DAY);
}
function resolveItemUtcDay(item) {
  const timestamp = item.published_at ?? item.date;
  if (timestamp !== void 0 && timestamp !== null && timestamp !== "") {
    const parsed = timestamp instanceof Date ? timestamp : new Date(timestamp);
    if (Number.isFinite(parsed.getTime())) {
      return parsed.toISOString().slice(0, 10);
    }
  }
  if (isValidUtcDateString(item.issue_date)) {
    return item.issue_date;
  }
  return null;
}
function resolveItemPublishedAtIso(item) {
  const timestamp = item.published_at ?? item.date;
  if (timestamp !== void 0 && timestamp !== null && timestamp !== "") {
    const parsed = timestamp instanceof Date ? timestamp : new Date(timestamp);
    if (Number.isFinite(parsed.getTime())) {
      return parsed.toISOString();
    }
  }
  if (isValidUtcDateString(item.issue_date)) {
    return `${item.issue_date}T00:00:00.000Z`;
  }
  throw new Error("Connection item must have a valid published_at, date, or issue_date");
}
function extractCves(item) {
  const found = /* @__PURE__ */ new Set();
  if (Array.isArray(item.cves)) {
    for (const cve of item.cves) {
      if (import_effect_runtime.Predicate.isString(cve) && CVE_TOKEN_PATTERN.test(cve.trim())) {
        found.add(cve.trim().toUpperCase());
      }
    }
  }
  const text = `${item.title ?? ""} ${item.summary ?? ""} ${String(item.url ?? item.link ?? "")}`;
  for (const match of text.match(CVE_MATCH_PATTERN) || []) {
    found.add(match.toUpperCase());
  }
  return Array.from(found).sort(compareAscii);
}
function extractNormalizedReferencedUrls(item) {
  const urls = /* @__PURE__ */ new Set();
  const addCandidate = (raw) => {
    if (!import_effect_runtime.Predicate.isString(raw)) return;
    const trimmed = raw.trim().replace(/(?<![.,;:!?])[.,;:!?]+$/, "");
    if (!trimmed) return;
    try {
      urls.add((0, import_reporting_identity.normalizeArticleUrl)(trimmed));
    } catch {
    }
  };
  if (Array.isArray(item.referenced_urls)) {
    for (const candidate of item.referenced_urls) {
      addCandidate(candidate);
    }
  }
  const text = `${item.title ?? ""} ${item.summary ?? ""}`;
  for (const match of text.match(INLINE_URL_PATTERN) || []) {
    addCandidate(match);
  }
  return urls;
}
function stripPossessives(text) {
  return text.replace(/['’]s\b/g, "");
}
function isGlobalIpv4(raw) {
  if (!IPV4_PATTERN.test(raw)) return false;
  const parts = raw.split(".").map((part) => Number.parseInt(part, 10));
  if (parts.some((part) => !Number.isInteger(part) || part < 0 || part > 255)) {
    return false;
  }
  const [a, b] = parts;
  if (a === 0 || a === 10 || a === 127 || a >= 224) return false;
  if (a === 100 && b >= 64 && b <= 127) return false;
  if (a === 169 && b === 254) return false;
  if (a === 172 && b >= 16 && b <= 31) return false;
  if (a === 192 && b === 168) return false;
  return true;
}
function isStructuralEntity(raw) {
  if (CVE_TOKEN_PATTERN.test(raw)) {
    return false;
  }
  if (raw.includes(".") && /[A-Za-z]/.test(raw)) {
    return true;
  }
  if (isGlobalIpv4(raw)) {
    return true;
  }
  if (/[A-Za-z]/.test(raw) && /[0-9]/.test(raw)) {
    if (!ORDINAL_OR_UNIT_PATTERN.test(raw)) {
      return true;
    }
  }
  if (/[a-z][A-Z]/.test(raw)) {
    return true;
  }
  if (raw.length >= 3 && raw === raw.toUpperCase() && /[A-Z]/.test(raw)) {
    return true;
  }
  return false;
}
function normalizeAnchorKey(token) {
  const lower = token.toLowerCase();
  if (lower.includes(".") && /[a-z]/.test(lower) && !DOTTED_SUFFIX_EXCLUSION_PATTERN.test(lower)) {
    return lower.replace(/\./g, "");
  }
  return lower;
}
function extractSentenceCaseProperNouns(text, skipSentenceStarts) {
  const cleaned = stripPossessives(text);
  const matches = Array.from(cleaned.matchAll(RAW_TOKEN_PATTERN));
  const out = [];
  for (let index = 0; index < matches.length; index += 1) {
    const match = matches[index];
    const raw = match[0];
    if (VERSION_NUMBER_PATTERN.test(raw) || CVE_TOKEN_PATTERN.test(raw)) {
      continue;
    }
    const lower = raw.toLowerCase();
    if (EXCLUDED_ANCHOR_TERMS.has(lower)) {
      continue;
    }
    if (isStructuralEntity(raw)) {
      out.push(raw);
      continue;
    }
    if (/^[A-Z]/.test(raw) && raw.length >= 4) {
      if (!skipSentenceStarts) {
        out.push(raw);
      } else {
        const startOffset = match.index ?? 0;
        const preceding = cleaned.slice(0, startOffset).trimEnd();
        const atStart = index === 0 || /[.!?:"“—–(]$/.test(preceding);
        if (!atStart) {
          out.push(raw);
        }
      }
    }
  }
  return out;
}
function preferAnchorDisplay(existing, candidate) {
  if (!existing) return candidate;
  const existingHasDot = existing.includes(".");
  const candidateHasDot = candidate.includes(".");
  if (candidateHasDot && !existingHasDot) return candidate;
  if (existingHasDot && !candidateHasDot) return existing;
  const existingHasMixed = /[a-z][A-Z]/.test(existing) || /[A-Z][^A-Z]*[a-z]/.test(existing);
  const candidateHasMixed = /[a-z][A-Z]/.test(candidate) || /[A-Z][^A-Z]*[a-z]/.test(candidate);
  if (candidateHasMixed && !existingHasMixed) return candidate;
  return existing;
}
function extractDistinctiveAnchors(title, summary) {
  const anchors = /* @__PURE__ */ new Map();
  const addAnchor = (raw) => {
    const lower = raw.toLowerCase();
    if (lower.length < 2 || EXCLUDED_ANCHOR_TERMS.has(lower) || CVE_TOKEN_PATTERN.test(lower)) {
      return;
    }
    const key = normalizeAnchorKey(lower);
    if (key.length < 2 || EXCLUDED_ANCHOR_TERMS.has(key)) {
      return;
    }
    anchors.set(key, preferAnchorDisplay(anchors.get(key), raw));
  };
  const safeTitle = title ?? "";
  const safeSummary = summary ?? "";
  const cleanedTitle = stripPossessives(safeTitle);
  const titleTokens = cleanedTitle.match(RAW_TOKEN_PATTERN) || [];
  const alphaTitleTokens = titleTokens.filter((token) => /^[A-Za-z]{3,}$/.test(token));
  const lowercaseCount = alphaTitleTokens.filter((token) => token === token.toLowerCase()).length;
  const isSentenceCaseTitle = alphaTitleTokens.length > 0 && lowercaseCount / alphaTitleTokens.length >= 0.45;
  for (const text of [safeTitle, safeSummary]) {
    const cleaned = stripPossessives(text);
    for (const raw of cleaned.match(RAW_TOKEN_PATTERN) || []) {
      if (VERSION_NUMBER_PATTERN.test(raw)) continue;
      if (isStructuralEntity(raw)) {
        addAnchor(raw);
      }
    }
  }
  for (const raw of extractSentenceCaseProperNouns(safeSummary, true)) {
    addAnchor(raw);
  }
  if (isSentenceCaseTitle) {
    for (const raw of extractSentenceCaseProperNouns(safeTitle, false)) {
      addAnchor(raw);
    }
  } else {
    const summaryCapitalized = /* @__PURE__ */ new Set();
    for (const raw of stripPossessives(safeSummary).match(RAW_TOKEN_PATTERN) || []) {
      if (/^[A-Z]/.test(raw) && raw.length >= 4 && !EXCLUDED_ANCHOR_TERMS.has(raw.toLowerCase())) {
        summaryCapitalized.add(raw.toLowerCase());
      }
    }
    for (const raw of titleTokens) {
      if (/^[A-Z]/.test(raw) && raw.length >= 4 && summaryCapitalized.has(raw.toLowerCase())) {
        addAnchor(raw);
      }
    }
  }
  return anchors;
}
function stemCorroborationToken(token) {
  if (token.length >= 6 && /^[a-z]+ies$/.test(token)) {
    return `${token.slice(0, -3)}y`;
  }
  if (token.length >= 5 && /^[a-z]+$/.test(token) && token.endsWith("s") && !/(?:ss|us|is|os|ys)$/.test(token)) {
    return token.slice(0, -1);
  }
  return token;
}
function extractCorroborationTokens(title, summary) {
  const cleaned = stripPossessives(`${title ?? ""} ${summary ?? ""}`).toLowerCase();
  const tokens = /* @__PURE__ */ new Set();
  for (const token of cleaned.match(RAW_TOKEN_PATTERN) || []) {
    if (VERSION_NUMBER_PATTERN.test(token) || token.length < 3 || CVE_TOKEN_PATTERN.test(token)) {
      continue;
    }
    if (!CORROBORATION_STOPWORDS.has(token)) {
      tokens.add(stemCorroborationToken(token));
    }
    if (token.includes("-")) {
      for (const part of token.split("-")) {
        if (part.length >= 3 && !VERSION_NUMBER_PATTERN.test(part) && !CORROBORATION_STOPWORDS.has(part)) {
          tokens.add(stemCorroborationToken(part));
        }
      }
    }
  }
  return tokens;
}
function extractTitleAnchorKeys(title) {
  const cleaned = stripPossessives(title ?? "").toLowerCase();
  const keys = /* @__PURE__ */ new Set();
  for (const token of cleaned.match(RAW_TOKEN_PATTERN) || []) {
    if (VERSION_NUMBER_PATTERN.test(token)) continue;
    keys.add(normalizeAnchorKey(token));
  }
  return keys;
}
function prepareConnectionItem(item, onExtractAnchors) {
  const url = (0, import_reporting_identity.normalizeArticleUrl)(item.url ?? item.link);
  const cves = extractCves(item);
  onExtractAnchors?.();
  return {
    item,
    url,
    day: resolveItemUtcDay(item),
    cves,
    cveSet: new Set(cves),
    anchors: extractDistinctiveAnchors(item.title, item.summary),
    referencedUrls: null,
    titleKeys: null,
    corroborationTokens: null
  };
}
function getPreparedReferencedUrls(prepared) {
  if (prepared.referencedUrls === null) {
    prepared.referencedUrls = extractNormalizedReferencedUrls(prepared.item);
  }
  return prepared.referencedUrls;
}
function getPreparedTitleKeys(prepared) {
  if (prepared.titleKeys === null) {
    prepared.titleKeys = extractTitleAnchorKeys(prepared.item.title);
  }
  return prepared.titleKeys;
}
function getPreparedCorroborationTokens(prepared) {
  if (prepared.corroborationTokens === null) {
    prepared.corroborationTokens = extractCorroborationTokens(
      prepared.item.title,
      prepared.item.summary
    );
  }
  return prepared.corroborationTokens;
}
function isBoundedAnchorKey(key, corpusStats) {
  if (!corpusStats) return true;
  const docCount = corpusStats.anchor_doc_counts[key] ?? 0;
  if (docCount > MAX_ANCHOR_DOC_COUNT) return false;
  if (corpusStats.corpus_size >= MIN_CORPUS_SIZE_FOR_RATIO && docCount / corpusStats.corpus_size > MAX_ANCHOR_DOC_RATIO) {
    return false;
  }
  return true;
}
function evaluatePreparedConnectionPair(source, target, corpusStats = null, onEvaluatePair) {
  onEvaluatePair?.();
  if (source.url === target.url) {
    return { connected: false, reason: "same_source" };
  }
  if (!source.day || !target.day) {
    return { connected: false, reason: "not_strictly_earlier" };
  }
  const daysApart = calendarDaysBetween(source.day, target.day);
  if (daysApart < REPORTING_CONNECTIONS_MIN_DAYS_APART) {
    return { connected: false, reason: "not_strictly_earlier" };
  }
  if (daysApart > REPORTING_CONNECTIONS_WINDOW_DAYS) {
    return { connected: false, reason: "outside_30d_window" };
  }
  const sharedCves = source.cves.filter((cve) => target.cveSet.has(cve));
  if (sharedCves.length > 0) {
    return {
      connected: true,
      basis: "same_cve",
      epistemic_label: EPISTEMIC_LABELS.same_cve,
      days_apart: daysApart,
      shared_terms: sharedCves,
      corroborating_terms: []
    };
  }
  if (getPreparedReferencedUrls(source).has(target.url)) {
    return {
      connected: true,
      basis: "cites_prior_source",
      epistemic_label: EPISTEMIC_LABELS.cites_prior_source,
      days_apart: daysApart,
      shared_terms: [target.url],
      corroborating_terms: []
    };
  }
  const rawSharedKeys = [];
  for (const key of source.anchors.keys()) {
    if (target.anchors.has(key)) {
      rawSharedKeys.push(key);
    }
  }
  if (rawSharedKeys.length === 0) {
    return { connected: false, reason: "no_distinctive_anchor" };
  }
  const boundedKeys = rawSharedKeys.filter((key) => isBoundedAnchorKey(key, corpusStats));
  if (boundedKeys.length === 0) {
    return { connected: false, reason: "anchor_exceeds_frequency_bound" };
  }
  const sourceTitleKeys = getPreparedTitleKeys(source);
  const targetTitleKeys = getPreparedTitleKeys(target);
  const titleBothKeys = boundedKeys.filter(
    (key) => sourceTitleKeys.has(key) && targetTitleKeys.has(key)
  );
  const titleAny = boundedKeys.some(
    (key) => sourceTitleKeys.has(key) || targetTitleKeys.has(key)
  );
  const sourceCorr = getPreparedCorroborationTokens(source);
  const targetCorr = getPreparedCorroborationTokens(target);
  const anchorExclusions = /* @__PURE__ */ new Set();
  for (const key of boundedKeys) {
    anchorExclusions.add(key);
    const sDisplay = source.anchors.get(key);
    const tDisplay = target.anchors.get(key);
    if (sDisplay) anchorExclusions.add(stemCorroborationToken(sDisplay.toLowerCase()));
    if (tDisplay) anchorExclusions.add(stemCorroborationToken(tDisplay.toLowerCase()));
  }
  const sharedCorroborating = Array.from(sourceCorr).filter((token) => targetCorr.has(token) && !anchorExclusions.has(token)).sort(compareAscii);
  const passesMultiAnchor = boundedKeys.length >= reporting_connections_v1_default.parameters.min_distinctive_anchors_without_title_both && titleAny;
  const passesSingleTitleAnchor = titleBothKeys.length >= 1 && sharedCorroborating.length >= reporting_connections_v1_default.parameters.min_corroborating_terms_for_single_title_anchor;
  if (!passesMultiAnchor && !passesSingleTitleAnchor) {
    return { connected: false, reason: "insufficient_corroboration" };
  }
  const sharedTerms = Array.from(
    new Set(
      boundedKeys.map(
        (key) => preferAnchorDisplay(source.anchors.get(key), target.anchors.get(key) || key)
      )
    )
  ).sort(compareAscii);
  return {
    connected: true,
    basis: "inferred_30d_thread",
    epistemic_label: EPISTEMIC_LABELS.inferred_30d_thread,
    days_apart: daysApart,
    shared_terms: sharedTerms,
    corroborating_terms: sharedCorroborating
  };
}
function evaluateConnectionPair(source, target, corpusStats = null) {
  return evaluatePreparedConnectionPair(
    prepareConnectionItem(source),
    prepareConnectionItem(target),
    corpusStats
  );
}
function loadPriorArchiveItems(outputRoot, activeIssueDate) {
  if (!isValidUtcDateString(activeIssueDate)) {
    throw new Error(`Invalid active issue date: ${String(activeIssueDate)}`);
  }
  const archiveRoot = import_node_path.default.join(outputRoot, "archive");
  if (!import_node_fs.default.existsSync(archiveRoot)) {
    return { archiveDatesScanned: [], priorItems: [] };
  }
  const candidateDates = import_node_fs.default.readdirSync(archiveRoot, { withFileTypes: true }).filter((entry) => entry.isDirectory() && isValidUtcDateString(entry.name)).map((entry) => entry.name).filter((issueDate) => {
    if (issueDate >= activeIssueDate) return false;
    const days = calendarDaysBetween(activeIssueDate, issueDate);
    return days >= REPORTING_CONNECTIONS_MIN_DAYS_APART && days <= REPORTING_CONNECTIONS_WINDOW_DAYS;
  }).sort(compareAscii);
  const archiveDatesScanned = [];
  const byUrl = /* @__PURE__ */ new Map();
  for (const issueDate of candidateDates) {
    const manifestPath = import_node_path.default.join(archiveRoot, issueDate, "index.json");
    if (!import_node_fs.default.existsSync(manifestPath)) continue;
    const raw = JSON.parse(import_node_fs.default.readFileSync(manifestPath, "utf8"));
    if (!(0, import_effect_runtime.isPlainObject)(raw) || !Array.isArray(raw.articles)) continue;
    archiveDatesScanned.push(issueDate);
    for (const rawArticle of raw.articles) {
      if (!(0, import_effect_runtime.isPlainObject)(rawArticle) || (0, import_feed_content_policy.isVirtualEventPromotion)(rawArticle)) continue;
      if (!import_effect_runtime.Predicate.isString(rawArticle.link) || !import_effect_runtime.Predicate.isString(rawArticle.title)) continue;
      let normalizedUrl;
      try {
        normalizedUrl = (0, import_reporting_identity.normalizeArticleUrl)(rawArticle.link);
      } catch {
        continue;
      }
      if (byUrl.has(normalizedUrl)) continue;
      const publishedAt = resolveItemPublishedAtIso({
        published_at: import_effect_runtime.Predicate.isString(rawArticle.date) ? rawArticle.date : void 0,
        issue_date: issueDate
      });
      const title = rawArticle.title.trim();
      const summary = import_effect_runtime.Predicate.isString(rawArticle.summary) ? rawArticle.summary.trim() : "";
      const sourceName = import_effect_runtime.Predicate.isString(rawArticle.source) ? rawArticle.source.trim() : "";
      if (!title || !sourceName) continue;
      byUrl.set(normalizedUrl, {
        url: normalizedUrl,
        reporting_fragment: `#${(0, import_reporting_identity.articleFragment)(normalizedUrl)}`,
        issue_date: issueDate,
        published_at: publishedAt,
        title,
        summary,
        source_name: sourceName,
        cves: extractCves({ title, summary, url: normalizedUrl })
      });
    }
  }
  return {
    archiveDatesScanned,
    priorItems: Array.from(byUrl.values())
  };
}
function buildCorpusAnchorStatsFromPrepared(priorProfiles) {
  const counts = {};
  for (const profile of priorProfiles) {
    for (const key of profile.anchors.keys()) {
      counts[key] = (counts[key] || 0) + 1;
    }
  }
  return {
    corpus_size: priorProfiles.length,
    anchor_doc_counts: counts
  };
}
function appendIndexEntry(index, key, value) {
  const bucket = index.get(key);
  if (bucket) {
    bucket.push(value);
  } else {
    index.set(key, [value]);
  }
}
function compareGlobalConnections(left, right) {
  const sourceDiff = compareAscii(left.source_reporting_fragment, right.source_reporting_fragment);
  if (sourceDiff !== 0) return sourceDiff;
  return compareConnectionsForItem(left, right);
}
function compareConnectionsForItem(left, right) {
  const basisDiff = BASIS_PRIORITY[left.basis] - BASIS_PRIORITY[right.basis];
  if (basisDiff !== 0) return basisDiff;
  const sharedDiff = right.shared_terms.length - left.shared_terms.length;
  if (sharedDiff !== 0) return sharedDiff;
  const corrDiff = right.corroborating_terms.length - left.corroborating_terms.length;
  if (corrDiff !== 0) return corrDiff;
  const daysDiff = left.days_apart - right.days_apart;
  if (daysDiff !== 0) return daysDiff;
  const dateDiff = compareAscii(right.target_issue_date, left.target_issue_date);
  if (dateDiff !== 0) return dateDiff;
  return compareAscii(left.target_reporting_fragment, right.target_reporting_fragment);
}
function buildReportingConnections(options) {
  const {
    newsItems,
    outputRoot,
    generatedAt,
    siteOrigin = (0, import_public_site.emittedOrigin)("SentryDigest"),
    excludeCurrentUrls = true,
    maxConnectionsPerItem = REPORTING_CONNECTIONS_MAX_PER_ITEM
  } = options;
  if (!Array.isArray(newsItems)) {
    throw new Error("buildReportingConnections requires a newsItems array");
  }
  const parsedGeneratedAt = generatedAt instanceof Date ? generatedAt : new Date(generatedAt);
  if (!Number.isFinite(parsedGeneratedAt.getTime())) {
    throw new Error("buildReportingConnections requires a valid generatedAt timestamp");
  }
  const generatedAtIso = parsedGeneratedAt.toISOString();
  const activeIssueDate = generatedAtIso.slice(0, 10);
  const normalizedOrigin = normalizeSiteOrigin(siteOrigin);
  const loaded = options.priorItems ? {
    archiveDatesScanned: [...options.archiveDatesScanned || []].sort(compareAscii),
    priorItems: [...options.priorItems]
  } : outputRoot ? loadPriorArchiveItems(outputRoot, activeIssueDate) : { archiveDatesScanned: [], priorItems: [] };
  const currentUrlSet = /* @__PURE__ */ new Set();
  for (const item of newsItems) {
    try {
      currentUrlSet.add((0, import_reporting_identity.normalizeArticleUrl)(item.url ?? item.link));
    } catch {
    }
  }
  const priorProfiles = loaded.priorItems.map(
    (prior) => prepareConnectionItem(prior, options.onExtractAnchors)
  );
  const corpusStats = buildCorpusAnchorStatsFromPrepared(priorProfiles);
  const priorByCve = /* @__PURE__ */ new Map();
  const priorByUrl = /* @__PURE__ */ new Map();
  const priorByBoundedAnchor = /* @__PURE__ */ new Map();
  for (let idx = 0; idx < priorProfiles.length; idx += 1) {
    const profile = priorProfiles[idx];
    if (excludeCurrentUrls && currentUrlSet.has(profile.url)) {
      continue;
    }
    appendIndexEntry(priorByUrl, profile.url, idx);
    for (const cve of profile.cves) {
      appendIndexEntry(priorByCve, cve, idx);
    }
    for (const key of profile.anchors.keys()) {
      if (isBoundedAnchorKey(key, corpusStats)) {
        appendIndexEntry(priorByBoundedAnchor, key, idx);
      }
    }
  }
  const allConnections = [];
  for (const item of newsItems) {
    if ((0, import_feed_content_policy.isVirtualEventPromotion)(item)) continue;
    let sourceUrl;
    try {
      sourceUrl = (0, import_reporting_identity.normalizeArticleUrl)(item.url ?? item.link);
    } catch {
      continue;
    }
    const sourceTitle = import_effect_runtime.Predicate.isString(item.title) ? item.title.trim() : "";
    if (!sourceTitle) continue;
    const sourcePublishedAt = resolveItemPublishedAtIso({
      ...item,
      issue_date: activeIssueDate
    });
    const sourceFragment = `#${(0, import_reporting_identity.articleFragment)(sourceUrl)}`;
    const sourceCandidate = {
      ...item,
      url: sourceUrl,
      issue_date: activeIssueDate,
      published_at: sourcePublishedAt,
      title: sourceTitle,
      summary: import_effect_runtime.Predicate.isString(item.summary) ? item.summary.trim() : ""
    };
    const sourceProfile = prepareConnectionItem(sourceCandidate, options.onExtractAnchors);
    const candidateIndices = /* @__PURE__ */ new Set();
    for (const cve of sourceProfile.cves) {
      for (const idx of priorByCve.get(cve) || []) {
        candidateIndices.add(idx);
      }
    }
    for (const refUrl of getPreparedReferencedUrls(sourceProfile)) {
      for (const idx of priorByUrl.get(refUrl) || []) {
        candidateIndices.add(idx);
      }
    }
    for (const key of sourceProfile.anchors.keys()) {
      for (const idx of priorByBoundedAnchor.get(key) || []) {
        candidateIndices.add(idx);
      }
    }
    const itemMatches = [];
    for (const idx of candidateIndices) {
      const prior = loaded.priorItems[idx];
      if (prior.url === sourceUrl) continue;
      const evaluation = evaluatePreparedConnectionPair(
        sourceProfile,
        priorProfiles[idx],
        corpusStats,
        options.onEvaluatePair
      );
      if (!evaluation.connected) continue;
      itemMatches.push({
        source_url: sourceUrl,
        source_reporting_fragment: sourceFragment,
        source_issue_date: activeIssueDate,
        source_published_at: sourcePublishedAt,
        source_title: sourceTitle,
        target_url: prior.url,
        target_reporting_fragment: prior.reporting_fragment,
        target_issue_date: prior.issue_date,
        target_digest_item_url: `${normalizedOrigin}archive/${prior.issue_date}/${prior.reporting_fragment}`,
        target_published_at: prior.published_at,
        target_title: prior.title,
        target_source_name: prior.source_name,
        basis: evaluation.basis,
        epistemic_label: evaluation.epistemic_label,
        days_apart: evaluation.days_apart,
        shared_terms: evaluation.shared_terms,
        corroborating_terms: evaluation.corroborating_terms
      });
    }
    itemMatches.sort(compareConnectionsForItem);
    allConnections.push(...itemMatches.slice(0, maxConnectionsPerItem));
  }
  allConnections.sort(compareGlobalConnections);
  return {
    schema_version: REPORTING_CONNECTIONS_SCHEMA_VERSION,
    contract: REPORTING_CONNECTIONS_CONTRACT_NAME,
    contract_version: REPORTING_CONNECTIONS_CONTRACT_VERSION,
    issue_date: activeIssueDate,
    generated_at: generatedAtIso,
    window_days: REPORTING_CONNECTIONS_WINDOW_DAYS,
    archive_dates_scanned: loaded.archiveDatesScanned,
    prior_items_scanned: loaded.priorItems.length,
    epistemic_disclosure: EPISTEMIC_DISCLOSURE,
    connections: allConnections
  };
}
function groupConnectionsBySourceFragment(snapshot) {
  const map = /* @__PURE__ */ new Map();
  if (!snapshot || !Array.isArray(snapshot.connections)) {
    return map;
  }
  for (const connection of snapshot.connections) {
    const bareFragment = connection.source_reporting_fragment.replace(/^#/, "");
    const existing = map.get(bareFragment);
    if (existing) {
      existing.push(connection);
    } else {
      map.set(bareFragment, [connection]);
    }
  }
  return map;
}
function formatConnectionBasisSummary(connection) {
  const dayLabel = `${connection.days_apart}d earlier`;
  if (connection.basis === "same_cve") {
    return `${dayLabel} · ${connection.target_issue_date} · Same CVE: ${connection.shared_terms.join(", ")}`;
  }
  if (connection.basis === "cites_prior_source") {
    return `${dayLabel} · ${connection.target_issue_date} · Cited prior source`;
  }
  const shared = connection.shared_terms.length > 0 ? `: ${connection.shared_terms.join(", ")}` : "";
  return `${dayLabel} · ${connection.target_issue_date} · Related (30d)${shared}`;
}
function validateReportingConnections(payload, options = {}) {
  const failures = [];
  const siteOrigin = normalizeSiteOrigin(options.siteOrigin || import_generated_artifact_contracts.SITE_METADATA_CONTRACT.publicSiteUrl);
  if (!(0, import_effect_runtime.isPlainObject)(payload)) {
    failures.push("connections-30d.json must be a JSON object");
    return failures;
  }
  const actualKeys = Object.keys(payload).sort(compareAscii);
  if (JSON.stringify(actualKeys) !== JSON.stringify(CONNECTIONS_TOP_LEVEL_KEYS)) {
    failures.push("connections-30d.json has an unexpected top-level shape");
  }
  if (payload.schema_version !== REPORTING_CONNECTIONS_SCHEMA_VERSION) {
    failures.push("connections-30d.json schema_version must be 1");
  }
  if (payload.contract !== REPORTING_CONNECTIONS_CONTRACT_NAME) {
    failures.push('connections-30d.json contract must be "reporting-connections"');
  }
  if (payload.contract_version !== REPORTING_CONNECTIONS_CONTRACT_VERSION) {
    failures.push("connections-30d.json contract_version must be 1");
  }
  if (payload.window_days !== REPORTING_CONNECTIONS_WINDOW_DAYS) {
    failures.push("connections-30d.json window_days must be 30");
  }
  let validGeneratedAt = null;
  if (!import_effect_runtime.Predicate.isString(payload.generated_at)) {
    failures.push("connections-30d.json generated_at must be an ISO-8601 UTC timestamp");
  } else {
    const parsed = new Date(payload.generated_at);
    if (!Number.isFinite(parsed.getTime()) || parsed.toISOString() !== payload.generated_at) {
      failures.push("connections-30d.json generated_at must be a valid canonical ISO-8601 UTC timestamp");
    } else {
      validGeneratedAt = payload.generated_at;
    }
  }
  const validIssueDate = isValidUtcDateString(payload.issue_date);
  if (!validIssueDate) {
    failures.push("connections-30d.json issue_date must be a valid UTC YYYY-MM-DD date");
  } else if (validGeneratedAt && validGeneratedAt.slice(0, 10) !== payload.issue_date) {
    failures.push("connections-30d.json issue_date must match the UTC date of generated_at");
  }
  if (options.feedInfo && import_effect_runtime.Predicate.isString(options.feedInfo.lastUpdated)) {
    const feedInfoDate = new Date(options.feedInfo.lastUpdated);
    if (Number.isFinite(feedInfoDate.getTime()) && validGeneratedAt && validGeneratedAt !== feedInfoDate.toISOString()) {
      failures.push(
        `connections-30d.json generated_at ${validGeneratedAt} must match feed-info.json lastUpdated ${feedInfoDate.toISOString()}`
      );
    }
  }
  if (!import_effect_runtime.Predicate.isString(payload.epistemic_disclosure) || !payload.epistemic_disclosure.trim()) {
    failures.push("connections-30d.json epistemic_disclosure must be a non-empty string");
  }
  if (typeof payload.prior_items_scanned !== "number" || !Number.isInteger(payload.prior_items_scanned) || payload.prior_items_scanned < 0) {
    failures.push("connections-30d.json prior_items_scanned must be a non-negative integer");
  }
  const scannedDateSet = /* @__PURE__ */ new Set();
  if (!Array.isArray(payload.archive_dates_scanned)) {
    failures.push("connections-30d.json archive_dates_scanned must be an array");
  } else {
    const dates = payload.archive_dates_scanned;
    const sortedUnique = Array.from(new Set(dates)).sort(compareAscii);
    if (JSON.stringify(dates) !== JSON.stringify(sortedUnique)) {
      failures.push("connections-30d.json archive_dates_scanned must be sorted and unique");
    }
    for (const dateValue of dates) {
      if (!isValidUtcDateString(dateValue)) {
        failures.push(`connections-30d.json archive_dates_scanned contains invalid date ${String(dateValue)}`);
        continue;
      }
      scannedDateSet.add(dateValue);
      if (validIssueDate) {
        const delta = calendarDaysBetween(payload.issue_date, dateValue);
        if (delta < REPORTING_CONNECTIONS_MIN_DAYS_APART || delta > REPORTING_CONNECTIONS_WINDOW_DAYS) {
          failures.push(
            `connections-30d.json archive_dates_scanned entry ${dateValue} must be strictly within 1..30 days before ${String(payload.issue_date)}`
          );
        }
      }
    }
  }
  if (!Array.isArray(payload.connections)) {
    failures.push("connections-30d.json connections must be an array");
    return failures;
  }
  const currentUrlSet = /* @__PURE__ */ new Set();
  if (Array.isArray(options.newsData)) {
    for (const article of options.newsData) {
      if ((0, import_effect_runtime.isPlainObject)(article) && import_effect_runtime.Predicate.isString(article.link)) {
        try {
          currentUrlSet.add((0, import_reporting_identity.normalizeArticleUrl)(article.link));
        } catch {
        }
      }
    }
  }
  const seenPairs = /* @__PURE__ */ new Set();
  const perSourceCounts = /* @__PURE__ */ new Map();
  payload.connections.forEach((rawConn, index) => {
    const label = `connections-30d.json connection ${index + 1}`;
    if (!(0, import_effect_runtime.isPlainObject)(rawConn)) {
      failures.push(`${label} must be an object`);
      return;
    }
    const keys = Object.keys(rawConn).sort(compareAscii);
    if (JSON.stringify(keys) !== JSON.stringify(CONNECTION_ENTRY_KEYS)) {
      failures.push(`${label} has an unexpected shape`);
    }
    if ((0, import_feed_content_policy.isVirtualEventPromotion)({ title: rawConn.source_title, summary: "", link: rawConn.source_url }) || (0, import_feed_content_policy.isVirtualEventPromotion)({ title: rawConn.target_title, summary: "", link: rawConn.target_url })) {
      failures.push(`${label} must exclude virtual event promotions`);
    }
    let sourceUrl = null;
    let targetUrl = null;
    if (!import_effect_runtime.Predicate.isString(rawConn.source_url)) {
      failures.push(`${label} source_url must be a canonical http(s) URL`);
    } else {
      try {
        const canonical = (0, import_reporting_identity.normalizeArticleUrl)(rawConn.source_url);
        if (rawConn.source_url !== canonical) {
          failures.push(`${label} source_url must already be normalized to ${canonical}`);
        } else {
          sourceUrl = canonical;
        }
      } catch {
        failures.push(`${label} source_url must be a valid credential-free http(s) URL`);
      }
    }
    if (!import_effect_runtime.Predicate.isString(rawConn.target_url)) {
      failures.push(`${label} target_url must be a canonical http(s) URL`);
    } else {
      try {
        const canonical = (0, import_reporting_identity.normalizeArticleUrl)(rawConn.target_url);
        if (rawConn.target_url !== canonical) {
          failures.push(`${label} target_url must already be normalized to ${canonical}`);
        } else {
          targetUrl = canonical;
        }
      } catch {
        failures.push(`${label} target_url must be a valid credential-free http(s) URL`);
      }
    }
    if (sourceUrl && targetUrl) {
      if (sourceUrl === targetUrl) {
        failures.push(`${label} target_url must not equal source_url (same_source excluded)`);
      }
      const pairKey = `${sourceUrl}\0${targetUrl}`;
      if (seenPairs.has(pairKey)) {
        failures.push(`${label} duplicates a source/target connection pair`);
      }
      seenPairs.add(pairKey);
      const count = (perSourceCounts.get(sourceUrl) || 0) + 1;
      perSourceCounts.set(sourceUrl, count);
      if (count > REPORTING_CONNECTIONS_MAX_PER_ITEM) {
        failures.push(`${label} exceeds max ${REPORTING_CONNECTIONS_MAX_PER_ITEM} connections per source item`);
      }
      if (currentUrlSet.size > 0 && !currentUrlSet.has(sourceUrl)) {
        failures.push(`${label} source_url must belong to current news-data.json`);
      }
    }
    if (sourceUrl) {
      const expectedSourceFragment = `#${(0, import_reporting_identity.articleFragment)(sourceUrl)}`;
      if (!import_effect_runtime.Predicate.isString(rawConn.source_reporting_fragment) || !REPORTING_FRAGMENT_PATTERN.test(rawConn.source_reporting_fragment) || rawConn.source_reporting_fragment !== expectedSourceFragment) {
        failures.push(`${label} source_reporting_fragment must match ${expectedSourceFragment}`);
      }
    }
    if (targetUrl) {
      const expectedTargetFragment = `#${(0, import_reporting_identity.articleFragment)(targetUrl)}`;
      if (!import_effect_runtime.Predicate.isString(rawConn.target_reporting_fragment) || !REPORTING_FRAGMENT_PATTERN.test(rawConn.target_reporting_fragment) || rawConn.target_reporting_fragment !== expectedTargetFragment) {
        failures.push(`${label} target_reporting_fragment must match ${expectedTargetFragment}`);
      }
      if (isValidUtcDateString(rawConn.target_issue_date)) {
        const expectedDigestUrl = `${siteOrigin}archive/${rawConn.target_issue_date}/${expectedTargetFragment}`;
        if (rawConn.target_digest_item_url !== expectedDigestUrl) {
          failures.push(`${label} target_digest_item_url must match ${expectedDigestUrl}`);
        }
      }
    }
    if (!isValidUtcDateString(rawConn.source_issue_date)) {
      failures.push(`${label} source_issue_date must be a valid UTC YYYY-MM-DD date`);
    } else if (validIssueDate && rawConn.source_issue_date !== payload.issue_date) {
      failures.push(`${label} source_issue_date must match top-level issue_date`);
    }
    if (!isValidUtcDateString(rawConn.target_issue_date)) {
      failures.push(`${label} target_issue_date must be a valid UTC YYYY-MM-DD date`);
    } else {
      if (scannedDateSet.size > 0 && !scannedDateSet.has(rawConn.target_issue_date)) {
        failures.push(`${label} target_issue_date ${rawConn.target_issue_date} must be in archive_dates_scanned`);
      }
      if (validIssueDate) {
        const archiveDelta = calendarDaysBetween(payload.issue_date, rawConn.target_issue_date);
        if (archiveDelta < REPORTING_CONNECTIONS_MIN_DAYS_APART || archiveDelta > REPORTING_CONNECTIONS_WINDOW_DAYS) {
          failures.push(`${label} target_issue_date must be strictly earlier within 30 days of issue_date`);
        }
      }
    }
    for (const tsField of ["source_published_at", "target_published_at"]) {
      const val = rawConn[tsField];
      if (!import_effect_runtime.Predicate.isString(val)) {
        failures.push(`${label} ${tsField} must be an ISO-8601 UTC timestamp`);
      } else {
        const parsed = new Date(val);
        if (!Number.isFinite(parsed.getTime()) || parsed.toISOString() !== val) {
          failures.push(`${label} ${tsField} must be a canonical ISO-8601 UTC timestamp`);
        }
      }
    }
    if (typeof rawConn.days_apart !== "number" || !Number.isInteger(rawConn.days_apart) || rawConn.days_apart < REPORTING_CONNECTIONS_MIN_DAYS_APART || rawConn.days_apart > REPORTING_CONNECTIONS_WINDOW_DAYS) {
      failures.push(`${label} days_apart must be an integer between 1 and 30`);
    } else if (import_effect_runtime.Predicate.isString(rawConn.source_published_at) && import_effect_runtime.Predicate.isString(rawConn.target_published_at)) {
      const sDay = rawConn.source_published_at.slice(0, 10);
      const tDay = rawConn.target_published_at.slice(0, 10);
      if (isValidUtcDateString(sDay) && isValidUtcDateString(tDay)) {
        const expectedDelta = calendarDaysBetween(sDay, tDay);
        if (rawConn.days_apart !== expectedDelta) {
          failures.push(`${label} days_apart ${rawConn.days_apart} must match UTC calendar day delta ${expectedDelta}`);
        }
      }
    }
    if (!import_effect_runtime.Predicate.isString(rawConn.basis) || !ALLOWED_CONNECTION_BASES.includes(rawConn.basis)) {
      failures.push(`${label} basis must be one of ${ALLOWED_CONNECTION_BASES.join(", ")}`);
    } else {
      const expectedLabel = EPISTEMIC_LABELS[rawConn.basis];
      if (rawConn.epistemic_label !== expectedLabel) {
        failures.push(`${label} epistemic_label must match "${expectedLabel}"`);
      }
    }
    for (const strField of ["source_title", "target_title", "target_source_name"]) {
      if (!import_effect_runtime.Predicate.isString(rawConn[strField]) || !rawConn[strField].trim()) {
        failures.push(`${label} ${strField} must be a non-empty string`);
      }
    }
    if (!Array.isArray(rawConn.shared_terms) || rawConn.shared_terms.length === 0) {
      failures.push(`${label} shared_terms must be a non-empty string array`);
    } else {
      const validStrings = rawConn.shared_terms.every((t) => import_effect_runtime.Predicate.isString(t) && Boolean(t.trim()));
      const sortedUnique = Array.from(new Set(rawConn.shared_terms)).sort(compareAscii);
      if (!validStrings || JSON.stringify(rawConn.shared_terms) !== JSON.stringify(sortedUnique)) {
        failures.push(`${label} shared_terms must be a sorted unique non-empty string array`);
      }
    }
    if (!Array.isArray(rawConn.corroborating_terms)) {
      failures.push(`${label} corroborating_terms must be an array`);
    } else {
      const validStrings = rawConn.corroborating_terms.every((t) => import_effect_runtime.Predicate.isString(t) && Boolean(t.trim()));
      const sortedUnique = Array.from(new Set(rawConn.corroborating_terms)).sort(compareAscii);
      if (!validStrings || JSON.stringify(rawConn.corroborating_terms) !== JSON.stringify(sortedUnique)) {
        failures.push(`${label} corroborating_terms must be a sorted unique string array`);
      }
    }
  });
  if (options.repoRoot && Array.isArray(options.newsData) && validGeneratedAt) {
    const archiveRoot = import_node_path.default.join(options.repoRoot, "archive");
    if (import_node_fs.default.existsSync(archiveRoot)) {
      const expected = buildReportingConnections({
        outputRoot: options.repoRoot,
        newsItems: options.newsData.filter((item) => (0, import_effect_runtime.isPlainObject)(item)),
        generatedAt: validGeneratedAt,
        siteOrigin
      });
      if (JSON.stringify(payload) !== JSON.stringify(expected)) {
        failures.push("connections-30d.json must match deterministic 30-day archive connection output");
      }
    }
  }
  return failures;
}
function writeReportingConnectionsArtifact(options) {
  const outputRoot = options.outputRoot || import_node_path.default.resolve(__dirname, "..");
  const connectionsPath = options.connectionsPath || import_node_path.default.join(outputRoot, "connections-30d.json");
  const snapshot = options.snapshot || buildReportingConnections({
    outputRoot,
    newsItems: options.newsItems,
    generatedAt: options.generatedAt,
    siteOrigin: options.siteOrigin
  });
  const nextBytes = `${JSON.stringify(snapshot, null, 2)}
`;
  if (!import_node_fs.default.existsSync(connectionsPath) || import_node_fs.default.readFileSync(connectionsPath, "utf8") !== nextBytes) {
    (0, import_effect_runtime.writeFileAtomicSync)(connectionsPath, nextBytes);
  }
  return snapshot;
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  ALLOWED_CONNECTION_BASES,
  BASIS_PRIORITY,
  CONNECTIONS_TOP_LEVEL_KEYS,
  CONNECTION_ENTRY_KEYS,
  EPISTEMIC_DISCLOSURE,
  EPISTEMIC_LABELS,
  MAX_ANCHOR_DOC_COUNT,
  MAX_ANCHOR_DOC_RATIO,
  MIN_CORPUS_SIZE_FOR_RATIO,
  REPORTING_CONNECTIONS_CONTRACT_NAME,
  REPORTING_CONNECTIONS_CONTRACT_VERSION,
  REPORTING_CONNECTIONS_MAX_PER_ITEM,
  REPORTING_CONNECTIONS_MIN_DAYS_APART,
  REPORTING_CONNECTIONS_SCHEMA_VERSION,
  REPORTING_CONNECTIONS_WINDOW_DAYS,
  buildReportingConnections,
  calendarDaysBetween,
  evaluateConnectionPair,
  extractDistinctiveAnchors,
  formatConnectionBasisSummary,
  groupConnectionsBySourceFragment,
  isValidUtcDateString,
  loadPriorArchiveItems,
  normalizeAnchorKey,
  validateReportingConnections,
  writeReportingConnectionsArtifact
});
