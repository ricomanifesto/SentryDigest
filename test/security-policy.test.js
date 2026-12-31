const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const { classifyTrackedPath } = require('../scripts/build-static-artifact');

const SECURITY_POLICY_PATH = path.join(__dirname, '..', 'SECURITY.md');
const ALLOWED_PORTFOLIO_HOSTS = new Set([
  'sentrydigest.ricomanifesto.com',
  'ricomanifesto.com',
]);
const ALLOWED_SECURITY_EMAIL = 'security@ricomanifesto.com';
const ALLOWED_GITHUB_PREFIX = 'https://github.com/ricomanifesto/SentryDigest/';

test('SECURITY.md defines direct private vulnerability reporting, scope, and expectations', () => {
  const text = fs.readFileSync(SECURITY_POLICY_PATH, 'utf8');

  assert.match(text, /^# Security Policy$/m);
  assert.match(text, /^## Reporting a Vulnerability$/m);
  assert.match(text, /^## Scope$/m);
  assert.match(text, /^## What to Expect$/m);

  assert.ok(
    text.includes('https://github.com/ricomanifesto/SentryDigest/security/advisories/new'),
    'SECURITY.md must link to GitHub Private Vulnerability Reporting',
  );
  assert.ok(
    text.includes(`mailto:${ALLOWED_SECURITY_EMAIL}`),
    'SECURITY.md must provide the direct security@ricomanifesto.com contact',
  );
  assert.ok(
    text.includes('https://github.com/ricomanifesto/SentryDigest/issues'),
    'SECURITY.md must route non-security bugs to GitHub Issues',
  );
  assert.match(
    text,
    /third-party products[\s\S]*contact that product's vendor through its own reporting channel/i,
    'SECURITY.md must exclude third-party products covered in news articles',
  );

  // Positive allowlist for every ricomanifesto.com hostname referenced in SECURITY.md.
  const portfolioHosts = [...text.matchAll(/[a-z0-9.-]*ricomanifesto\.com/gi)].map((m) =>
    m[0].toLowerCase(),
  );
  assert.ok(portfolioHosts.length > 0, 'SECURITY.md must reference the public SentryDigest host');
  for (const host of portfolioHosts) {
    assert.ok(
      ALLOWED_PORTFOLIO_HOSTS.has(host),
      `SECURITY.md referenced unexpected portfolio host: ${host}`,
    );
  }

  // Positive allowlist for every email address in SECURITY.md.
  const emails = [...text.matchAll(/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/gi)].map((m) =>
    m[0].toLowerCase(),
  );
  assert.ok(emails.length > 0, 'SECURITY.md must include the direct security contact email');
  for (const email of emails) {
    assert.equal(
      email,
      ALLOWED_SECURITY_EMAIL,
      `SECURITY.md referenced unexpected email address: ${email}`,
    );
  }

  // Positive allowlist for every GitHub URL in SECURITY.md.
  const githubUrls = [...text.matchAll(/https:\/\/github\.com\/[^\s)>\]]+/gi)].map((m) => m[0]);
  assert.ok(githubUrls.length > 0, 'SECURITY.md must reference SentryDigest GitHub URLs');
  for (const url of githubUrls) {
    assert.ok(
      url.startsWith(ALLOWED_GITHUB_PREFIX),
      `SECURITY.md referenced unexpected GitHub URL: ${url}`,
    );
  }

  for (const forbidden of ['/discussions', 'Use the email link']) {
    assert.equal(
      text.toLowerCase().includes(forbidden.toLowerCase()),
      false,
      `SECURITY.md must not include forbidden text: ${forbidden}`,
    );
  }
});

test('SECURITY.md remains excluded from the published static artifact', () => {
  assert.equal(classifyTrackedPath('SECURITY.md'), 'exclude');
});
