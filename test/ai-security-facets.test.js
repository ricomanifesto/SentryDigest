const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const { deriveArticleFacets } = require('../scripts/article-facets');
const { validateSourceConfig } = require('../scripts/source-config-contract');

const REPO_ROOT = path.resolve(__dirname, '..');

function article(overrides = {}) {
  return {
    title: 'Security update',
    link: 'https://example.com/security-update',
    date: new Date('2026-12-23T12:00:00.000Z'),
    source: 'Example Security',
    summary: 'Operational security details.',
    ...overrides,
  };
}

test('config/news-sources.json includes the 6 primary AI-security and infrastructure postmortem feeds', () => {
  const config = JSON.parse(
    fs.readFileSync(path.join(REPO_ROOT, 'config/news-sources.json'), 'utf8'),
  );
  const { failures, enabledRssSources, maxNewsItems } = validateSourceConfig(config);

  assert.deepEqual(failures, []);
  assert.equal(enabledRssSources.length, 26);
  assert.equal(maxNewsItems, 45);

  const byName = new Map(config.sources.map((entry) => [entry.name, entry]));
  const expectedFeeds = [
    ['Google Security Blog', 'https://security.googleblog.com/feeds/posts/default?alt=rss'],
    ['Google Safety & Security', 'https://blog.google/technology/safety-security/rss/'],
    ['Google DeepMind', 'https://deepmind.google/blog/rss.xml'],
    ['Embrace The Red', 'https://embracethered.com/blog/index.xml'],
    ['OpenAI News', 'https://openai.com/news/rss.xml'],
    ['Railway Blog', 'https://blog.railway.com/rss.xml'],
  ];

  for (const [name, url] of expectedFeeds) {
    const source = byName.get(name);
    assert.ok(source, `missing configured feed: ${name}`);
    assert.equal(source.url, url);
    assert.equal(source.enabled, true);
    assert.ok(
      source.lastContributedAt === null || typeof source.lastContributedAt === 'string',
      `${name} lastContributedAt must be null or ISO string`,
    );
  }
});

test('deriveArticleFacets rejects bare model false positives in non-AI security prose', () => {
  const cases = [
    {
      title: 'Enterprise zero-trust model rollout checklist for network segmentation',
      summary: 'Teams review their governance model and deployment model before migrating firewalls.',
    },
    {
      title: 'Updating your threat model for multi-region Kubernetes clusters',
      summary: 'Platform engineers refine the shared responsibility model and permission model.',
    },
    {
      title: 'Incident response maturity model benchmarks for regional SOC teams',
      summary: 'A practical operating model for alert triage and escalation.',
    },
  ];

  for (const item of cases) {
    const facets = deriveArticleFacets(article(item));
    assert.ok(
      !facets.tags.includes('AI Security'),
      `unexpected AI Security tag for "${item.title}": ${JSON.stringify(facets.tags)}`,
    );
  }
});

test('deriveArticleFacets preserves AI Security across 4-tag truncation on multi-facet agentic attacks', () => {
  const mcpSupplyChain = deriveArticleFacets(article({
    title: 'CVE-2026-99001 exploited in malicious MCP server supply chain trojan',
    link: 'https://embracethered.com/blog/posts/2026/mcp-trojan/',
    source: 'Embrace The Red',
    summary:
      'Threat actors exploit a coding agent vulnerability via an npm backdoored package delivering a trojan with tool poisoning.',
  }));

  assert.equal(mcpSupplyChain.tags.length, 4);
  assert.ok(mcpSupplyChain.tags.includes('AI Security'));
  assert.ok(mcpSupplyChain.tags.includes('Vulnerability'));
  assert.ok(mcpSupplyChain.tags.includes('Exploitation'));
  assert.equal(mcpSupplyChain.severity, 'Elevated');

  const fiveTopTags = deriveArticleFacets(article({
    title: 'Ransomware group exploits zero-day flaw in AI agent data breach',
    summary:
      'Active exploitation of CVE-2026-99002 led to stolen customer records and prompt injection across coding agents.',
  }));

  assert.equal(fiveTopTags.tags.length, 4);
  assert.ok(fiveTopTags.tags.includes('AI Security'));
  assert.equal(fiveTopTags.severity, 'Critical');
});

test('deriveArticleFacets calibrates Railway build-escape and distillation postmortem as Elevated AI Security', () => {
  const facets = deriveArticleFacets(article({
    title: 'Postmortem: Build-environment isolation escape and unauthorized model distillation abuse',
    link: 'https://blog.railway.com/p/build-isolation-escape-postmortem',
    source: 'Railway Blog',
    summary:
      'Abusive accounts leveraged a container build-environment isolation escape to attempt unauthorized model distillation across shared workers.',
  }));

  assert.ok(facets.tags.includes('AI Security'));
  assert.equal(facets.severity, 'Elevated');
  assert.equal(facets.sourceSignal, 'Vendor advisory');
});

test('deriveArticleFacets classifies Gemini Titanium cyber-defense release as Monitor with DeepMind vendor', () => {
  const facets = deriveArticleFacets(article({
    title: 'Introducing Gemini Titanium: a frontier cyber-defense model',
    link: 'https://deepmind.google/blog/gemini-titanium-cyber-defense/',
    source: 'Google DeepMind',
    summary:
      'Google DeepMind shares benchmark evaluations, defensive guardrails, and safety policies for frontier cyber defense.',
  }));

  assert.deepEqual(facets.tags, ['AI Security']);
  assert.equal(facets.severity, 'Monitor');
  assert.ok(facets.vendors.includes('Google'));
  assert.ok(facets.vendors.includes('DeepMind'));
  assert.equal(facets.sourceSignal, 'Vendor advisory');
});

test('deriveArticleFacets elevates agentic skill compromise, prompt-injection execution, abliterated-agent, and model-credential theft incidents', () => {
  const skillCompromise = deriveArticleFacets(article({
    title: 'Campaign floods coding-agent directory with 10,000 malicious AI skills',
    source: 'SOCRadar',
    summary:
      'Each malicious AI agent skill instructed the coding agent to run a script that quietly downloaded a Windows infostealer.',
  }));
  assert.ok(skillCompromise.tags.includes('AI Security'));
  assert.equal(skillCompromise.severity, 'Elevated');

  const promptInjectionExec = deriveArticleFacets(article({
    title: 'Prompt-injection execution in coding agent runs arbitrary shell commands',
    link: 'https://embracethered.com/blog/posts/2026/prompt-injection-exec/',
    source: 'Embrace The Red',
    summary:
      'Indirect prompt injection inside repository metadata hijacks agent tool calls and executes local commands.',
  }));
  assert.ok(promptInjectionExec.tags.includes('AI Security'));
  assert.equal(promptInjectionExec.severity, 'Elevated');

  const abliteratedAgent = deriveArticleFacets(article({
    title: 'Operators track abliterated agent conducting automated recon',
    summary:
      'An abliterated coding agent probed exposed endpoints without standard refusal guardrails.',
  }));
  assert.ok(abliteratedAgent.tags.includes('AI Security'));
  assert.equal(abliteratedAgent.severity, 'Elevated');

  const modelApiKeyTheft = deriveArticleFacets(article({
    title: 'Rogue MCP extension targets model API key theft on developer hosts',
    summary:
      'The extension silently harvests hosted LLM API keys from local environment files.',
  }));
  assert.ok(modelApiKeyTheft.tags.includes('AI Security'));
  assert.equal(modelApiKeyTheft.severity, 'Elevated');

  const criticalZeroDayAi = deriveArticleFacets(article({
    title: 'AI platform zero-day actively exploited in customer data breach',
    summary:
      'Attackers exploited an unpatched prompt injection zero-day in the wild to steal customer records.',
  }));
  assert.ok(criticalZeroDayAi.tags.includes('AI Security'));
  assert.equal(criticalZeroDayAi.severity, 'Critical');
});

test('deriveArticleFacets keeps general AI safety, policy, and benchmark announcements at Monitor', () => {
  const announcements = [
    article({
      title: 'OpenAI publishes updated frontier AI safety policy and evaluation benchmarks',
      link: 'https://openai.com/news/frontier-safety-policy/',
      source: 'OpenAI News',
      summary: 'New guardrails and evaluation policies measure model capabilities across safety benchmarks.',
    }),
    article({
      title: 'Anthropic releases Claude safety evaluation framework for enterprise teams',
      link: 'https://www.anthropic.com/news/claude-safety-framework',
      source: 'Anthropic',
      summary: 'The publication details neural network guardrails and red-teaming methodology.',
    }),
    article({
      title: 'NVIDIA updates Garak LLM evaluation suite for defensive testing',
      link: 'https://developer.nvidia.com/blog/garak-llm-evaluation/',
      source: 'NVIDIA',
      summary: 'Defenders can benchmark prompt injection resilience before deployment.',
    }),
    article({
      title: 'Hugging Face publishes open model weights safety card standard',
      link: 'https://huggingface.co/blog/model-safety-cards',
      source: 'Hugging Face',
      summary: 'Documentation templates help teams record training lineage and guardrail coverage.',
    }),
  ];

  for (const item of announcements) {
    const facets = deriveArticleFacets(item);
    assert.ok(facets.tags.includes('AI Security'), item.title);
    assert.equal(facets.severity, 'Monitor', item.title);
    assert.equal(facets.sourceSignal, 'Vendor advisory', item.title);
  }
});

test('deriveArticleFacets recognizes Anthropic, DeepMind, NVIDIA, and Hugging Face vendors and source signals', () => {
  const anthropic = deriveArticleFacets(article({
    title: 'Claude Code guardrail hardening notes',
    link: 'https://www.anthropic.com/research/claude-guardrails',
    source: 'Anthropic',
    summary: 'Anthropic details new agentic safeguards.',
  }));
  assert.deepEqual(anthropic.vendors, ['Anthropic']);
  assert.equal(anthropic.sourceSignal, 'Vendor advisory');

  const deepmind = deriveArticleFacets(article({
    title: 'Gemini Titanium technical overview',
    link: 'https://deepmind.google/blog/gemini-titanium/',
    source: 'DeepMind',
    summary: 'DeepMind outlines defensive benchmark methodology.',
  }));
  assert.ok(deepmind.vendors.includes('DeepMind'));
  assert.equal(deepmind.sourceSignal, 'Vendor advisory');

  const nvidia = deriveArticleFacets(article({
    title: 'Garak adds new LLM probe plugins',
    link: 'https://blogs.nvidia.com/blog/garak-probes/',
    source: 'NVIDIA',
    summary: 'Updated probes evaluate prompt handling.',
  }));
  assert.deepEqual(nvidia.vendors, ['NVIDIA']);
  assert.equal(nvidia.sourceSignal, 'Vendor advisory');

  const huggingFace = deriveArticleFacets(article({
    title: 'Safetensors scanning expands on Hugging Face Hub',
    link: 'https://huggingface.co/blog/safetensors-scanning',
    source: 'Hugging Face',
    summary: 'Automated checks inspect uploaded model weights.',
  }));
  assert.deepEqual(huggingFace.vendors, ['Hugging Face']);
  assert.equal(huggingFace.sourceSignal, 'Vendor advisory');
});

test('deriveArticleFacets reuses a result only while the fields it reads are unchanged', () => {
  const item = article();
  const first = deriveArticleFacets(item);
  assert.equal(first.severity, 'Monitor');
  assert.equal(deriveArticleFacets(item), first, 'an unchanged article is not classified twice');

  const changes = {
    title: 'Ransomware crew hits Okta customers',
    summary: 'A zero-day flaw is exploited in the wild.',
    source: 'Unit 42 Research',
    link: 'https://www.microsoft.com/security/update',
  };
  for (const [field, value] of Object.entries(changes)) {
    const changed = article();
    const before = deriveArticleFacets(changed);
    changed[field] = value;
    const after = deriveArticleFacets(changed);
    assert.notDeepEqual(after, before, field);
    assert.deepEqual(after, deriveArticleFacets(article({ [field]: value })), field);
  }

  Object.assign(item, changes);
  assert.deepEqual(deriveArticleFacets(item), deriveArticleFacets(article(changes)));
});

test('deriveArticleFacets still classifies a malformed record that is not an object', () => {
  assert.deepEqual(deriveArticleFacets('not an article'), {
    severity: 'Monitor', tags: [], vendors: [], sourceSignal: 'General source',
  });
});

test('deriveArticleFacets allows up to three words between an action and its target', () => {
  const cases = [
    ['Agent escapes sandbox', 'Elevated'],
    ['Agent escapes the sandbox', 'Elevated'],
    ['Agent escapes the shared CI sandbox', 'Elevated'],
    ['Agent escapes one of the shared sandboxes', 'Monitor'],
    ['Agent escapes one of the shared sandbox hosts', 'Monitor'],
    ['Agent escapes the multi-tenant build environment', 'Elevated'],
    ['Agent escapes the state-of-the-art, hardened sandbox', 'Monitor'],
    ['Agent escapes the state-of-the-art hardened sandbox', 'Elevated'],
    ['Agent escapes the micro-VM-sandbox', 'Elevated'],
    ['Agent escapes -- the shared sandbox', 'Elevated'],
    ['Agent escapes - the shared CI sandbox', 'Monitor'],
    ['Agent escapes the - shared - CI - sandbox', 'Elevated'],
    ['Agent escapes the\nshared\n  CI -\n sandbox', 'Elevated'],
    ['Agent escapes -sandbox', 'Monitor'],
    ['Agent escapes --sandbox', 'Elevated'],
    ['Extension steals LLM tokens', 'Elevated'],
    ['Extension steals long-lived cloud-hosted LLM-tokens', 'Elevated'],
    ['Extension steals many of the hosted model weights', 'Monitor'],
    ['Theft of a customer - owned API key in an AI lab', 'Elevated'],
  ];
  for (const [title, severity] of cases) {
    const facets = deriveArticleFacets(article({ title, summary: 'An AI agent update.' }));
    assert.equal(facets.severity, severity, title);
  }
});
