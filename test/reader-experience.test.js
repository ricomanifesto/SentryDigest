const { emittedOrigin } = require('../scripts/public-site');
const assert = require('node:assert/strict');
const test = require('node:test');
const vm = require('node:vm');

const {
  HANDOFF_DESTINATION_CONTRACT,
} = require('../scripts/generated-artifact-contracts');
const {
  assignFirstSeen,
  normalizeFeedText,
  normalizeSummary,
} = require('../scripts/fetch-news');
const {
  deriveArticleFacets,
  generateHTML,
} = require('../scripts/render-news-html');
const {
  validateReaderExperience,
} = require('../scripts/validate-artifacts');

const GENERATED_AT = new Date('2026-08-13T16:01:10.160Z');
const verifiedInsight = {
  insightContext: { mode: 'current', manifest_generated_at: '2026-08-13T15:54:18Z', edition_verified: true },
  currentInsightCves: ['CVE-2026-59310'],
};

function article(overrides = {}) {
  return {
    title: 'Routine security update',
    link: 'https://www.bleepingcomputer.com/news/security/example/',
    date: '2026-08-13T15:13:00.000Z',
    firstSeen: GENERATED_AT.toISOString(),
    source: 'Bleeping Computer',
    summary: 'Security teams are reviewing the latest development.',
    ...overrides,
  };
}

test('ingest normalization decodes repeated entities and removes feed truncation artifacts', () => {
  assert.equal(
    normalizeFeedText('Jewelbug &amp;amp; attackers target cloud services'),
    'Jewelbug & attackers target cloud services',
  );
  assert.equal(
    normalizeSummary('<p>Systems were hacked [...]...</p>'),
    'Systems were hacked…',
  );
  assert.equal(
    normalizeSummary('<p>More reporting follows. [...]...</p>'),
    'More reporting follows…',
  );
  assert.equal(
    normalizeSummary(`${'Investigators are tracing the campaign across affected organizations. '.repeat(3)}During testing,`),
    `${'Investigators are tracing the campaign across affected organizations. '.repeat(3)}During testing…`,
  );
});

test('assignFirstSeen preserves known items and marks only new links with the current build', () => {
  const result = assignFirstSeen(
    [
      article({ link: 'https://example.com/known', firstSeen: undefined }),
      article({ link: 'https://example.com/new', firstSeen: undefined }),
    ],
    [
      article({
        link: 'https://example.com/known',
        date: '2026-08-12T12:00:00.000Z',
        firstSeen: '2026-08-12T15:00:00.000Z',
      }),
    ],
    GENERATED_AT,
  );

  assert.equal(result[0].firstSeen, '2026-08-12T15:00:00.000Z');
  assert.equal(result[1].firstSeen, GENERATED_AT.toISOString());
});

test('severity treats explicit data-theft campaigns as critical impact', () => {
  const facets = deriveArticleFacets(article({
    title: 'City-Forum data-theft campaign targets Salesforce portals',
    summary: 'Attackers stole customer records from exposed service portals.',
  }));

  assert.equal(facets.severity, 'Critical');
  assert.ok(facets.tags.includes('Data Breach'));
});

test('generated digest uses explicit UTC labels and never rewrites them to viewer locale', () => {
  const html = generateHTML([article()], { generatedAt: GENERATED_AT });

  assert.match(html, /Updated <time class="issue-trail-updated" datetime="2026-08-13T16:01:10\.160Z">16:01 UTC · Aug 13<\/time>/);
  assert.match(html, /<time datetime="2026-08-13T15:13:00\.000Z">August 13, 2026 at 3:13 PM UTC<\/time>/);
  assert.doesNotMatch(html, /toLocaleString/);
  assert.doesNotMatch(html, /Last updated/);
});

test('freshness is live, uses a six-hour window, and NEW follows firstSeen', () => {
  const html = generateHTML([
    article(),
    article({
      title: 'Known recent story',
      link: 'https://example.com/known-recent',
      firstSeen: '2026-08-12T16:00:00.000Z',
    }),
  ], { generatedAt: GENERATED_AT });

  assert.match(html, /data-published-at="2026-08-13T15:13:00\.000Z"/);
  assert.match(html, /function updateFreshness\(\)/);
  assert.match(html, /const freshHours = 6/);
  assert.equal((html.match(/<span class="badge-new">NEW<\/span>/g) || []).length, 1);
});

test('taxonomy remains legible while zero-result lanes stay off stage', () => {
  const html = generateHTML([
    article({
      title: 'Ransomware crew steals customer records',
      summary: 'Incident response teams are investigating the compromise.',
    }),
  ], { generatedAt: GENERATED_AT });

  assert.match(html, /<option value="GRCInsight: governance watch">GRCInsight: governance watch<\/option>/);
  assert.match(html, /<span class="handoff-cue-name">GRCInsight: governance watch<\/span>/);
  assert.doesNotMatch(html, /data-lane="Governance watch"/);
  assert.match(html, /<span class="operator-lane-empty" data-lane-empty hidden>No current match<\/span>/);
  assert.doesNotMatch(html, /href="#"[^>]*>No current match/);
});

test('generated digest defaults to light while preserving an explicit dark choice', () => {
  const html = generateHTML([article()], { generatedAt: GENERATED_AT });

  assert.match(html, /const saved = localStorage\.getItem\(themeKey\)/);
  assert.match(html, /root\.setAttribute\('data-theme', saved === 'dark' \? 'dark' : 'light'\)/);
  assert.doesNotMatch(html, /prefers-color-scheme/);
});

test('hollow summary remainders do not create disclosure controls', () => {
  const summary = `${'A'.repeat(150)} hacked [...]...`;
  const html = generateHTML([article({ summary })], { generatedAt: GENERATED_AT });

  assert.doesNotMatch(html, /<details class="summary-disclosure">/);
  assert.doesNotMatch(html, /Show full summary/);
  assert.match(html, /<p class="news-summary">/);
});

test('feed summaries cut off mid-sentence stay visible without a hollow disclosure promise', () => {
  const incompleteSummary = `${'Security teams are reviewing exposed systems while responders correlate active exploitation across affected environments. '.repeat(3)}The investigation also`;
  const html = generateHTML([article({ summary: incompleteSummary })], { generatedAt: GENERATED_AT });

  assert.doesNotMatch(html, /<details class="summary-disclosure">/);
  assert.doesNotMatch(html, /Show full summary/);
  assert.match(html, new RegExp(`<p class="news-summary">${incompleteSummary}…</p>`));
  assert.match(
    html,
    /<a class="summary-continuation" href="https:\/\/www\.bleepingcomputer\.com\/news\/security\/example\/"[^>]*>Continues at Bleeping Computer <span aria-hidden="true">→<\/span><\/a>/,
  );
});

test('truncated summary continuation is escaped, accessible, and points at the article', () => {
  const html = generateHTML([
    article({
      link: 'https://example.com/read?topic=breach&view=full',
      source: 'News & Analysis',
      summary: 'Investigators are tracing the campaign across affected organizations…',
    }),
  ], { generatedAt: GENERATED_AT });

  assert.match(html, /class="summary-continuation"/);
  assert.match(html, /href="https:\/\/example\.com\/read\?topic=breach&amp;view=full"/);
  assert.match(html, /aria-label="Continue reading at News &amp; Analysis"/);
  assert.match(html, />Continues at News &amp; Analysis <span aria-hidden="true">→<\/span><\/a>/);
});

test('reader contracts reject a truncated summary whose continuation path disappears', () => {
  const articles = [article({ summary: 'Investigators are tracing the campaign across affected organizations…' })];
  const html = generateHTML(articles, { generatedAt: GENERATED_AT })
    .replace(/<a class="summary-continuation"[\s\S]*?<\/a>/, '');
  const failures = [];

  validateReaderExperience(html, articles, failures);

  assert.match(failures.join('\n'), /truncated summary 1 must have one continuation link/);
});

test('quiet configured sources remain visible with durable contribution history', () => {
  const html = generateHTML([article()], {
    generatedAt: GENERATED_AT,
    sourceHealth: [
      {
        name: 'Bleeping Computer',
        itemCount: 1,
        lastContributedAt: '2026-08-13T15:13:00.000Z',
      },
      {
        name: 'Krebs on Security',
        itemCount: 0,
        lastContributedAt: '2026-08-09T11:30:00.000Z',
      },
    ],
  });

  assert.match(html, /data-active-sources="1" data-quiet-sources="1"/);
  assert.match(html, /data-health-status="quiet" data-quiet-for-days="4">Krebs on Security quiet since <time datetime="2026-08-09T11:30:00.000Z">August 9, 2026 at 11:30 AM UTC<\/time>/);
  assert.doesNotMatch(html, /data-source-filter="Krebs on Security"/);
  assert.doesNotMatch(html, /HEALTH ONLY/i);
});

test('prolonged source silence is labeled as probable feed failure instead of ordinary quiet', () => {
  const html = generateHTML([article()], {
    generatedAt: new Date('2026-08-31T12:00:00.000Z'),
    sourceHealth: [
      {
        name: 'Bleeping Computer',
        itemCount: 1,
        lastContributedAt: '2026-08-31T11:00:00.000Z',
      },
      {
        name: 'Long Quiet Feed',
        itemCount: 0,
        lastContributedAt: '2026-07-01T12:00:00.000Z',
      },
    ],
  });

  assert.match(html, /data-health-status="stale" data-quiet-for-days="61">Long Quiet Feed no items in 61 days; feed may have moved · last contribution <time datetime="2026-07-01T12:00:00.000Z">July 1, 2026 at 12:00 PM UTC<\/time>/);
  assert.doesNotMatch(html, /data-source-filter="Long Quiet Feed"/);
});

test('handoff cues, legend entries, and lane headings link to downstream products', () => {
  const html = generateHTML([
    article({
      title: 'Ransomware incident triggers regulatory review',
      summary: 'Incident response teams are investigating stolen records and privacy obligations.',
    }),
  ], { generatedAt: GENERATED_AT });

  assert.match(html, new RegExp(`<a class="handoff-cue" href="${HANDOFF_DESTINATION_CONTRACT.destinations['SentryInsight: incident watch']}"`));
  assert.match(html, new RegExp(`<a class="handoff-cue-legend-chip" href="${HANDOFF_DESTINATION_CONTRACT.destinations['GRCInsight: governance watch']}"`));
  assert.match(html, new RegExp(`<a class="operator-lane-heading" data-lane-destination href="${HANDOFF_DESTINATION_CONTRACT.destinations['SentryInsight: incident watch']}"`));
  assert.match(html, new RegExp(`<a class="operator-lane-heading" data-lane-destination href="${HANDOFF_DESTINATION_CONTRACT.destinations['GRCInsight: governance watch']}"`));
});

test('incident handoffs carry complete CVE context while generic and GRC links keep their front doors', () => {
  const cveHtml = generateHTML([
    article({
      title: 'CVE-2026-59310 exploited in a ransomware intrusion',
      summary: 'Incident response teams are investigating stolen credentials and regulatory obligations.',
    }),
  ], { generatedAt: GENERATED_AT });
  const genericHtml = generateHTML([
    article({
      title: 'Ransomware intrusion under investigation',
      summary: 'Incident response teams are investigating stolen credentials and regulatory obligations.',
    }),
  ], { generatedAt: GENERATED_AT });

  assert.match(cveHtml, /<a class="handoff-cue" href="https:\/\/sentryinsight\.ricomanifesto\.com\/"[^>]*>SentryInsight: incident watch · CVE reference: CVE-2026-59310<\/a>/);
  assert.match(cveHtml, /<a class="operator-lane-heading" data-lane-destination href="https:\/\/sentryinsight\.ricomanifesto\.com\/"/);
  assert.match(cveHtml, /<a class="handoff-cue" href="https:\/\/grcinsight\.ricomanifesto\.com\/"[^>]*>GRCInsight: governance watch · general report<\/a>/);
  assert.match(genericHtml, /<a class="handoff-cue" href="https:\/\/sentryinsight\.ricomanifesto\.com\/"[^>]*>SentryInsight: incident watch · general report<\/a>/);
});

test('incident handoffs prefer the first CVE present in the current Insight report', () => {
  const html = generateHTML([
    article({
      title: 'CVE-2026-00001 and CVE-2026-59310 exploited in one intrusion',
      summary: 'Incident response teams are investigating stolen credentials.',
    }),
  ], {
    generatedAt: GENERATED_AT,
    ...verifiedInsight,
  });

  assert.match(html, /sentryinsight\.ricomanifesto\.com\/reports\/2026-08-13T155418Z\.html#cve-2026-59310/);
  assert.doesNotMatch(html, /#cve-2026-00001/);
});

test('rolling article cards expose their stable reporting identity as a permalink', () => {
  const html = generateHTML([article()], { generatedAt: GENERATED_AT });

  assert.match(
    html,
    /<a class="item-permalink" href="#reporting-[0-9a-f]{12}" aria-label="Permalink to this reporting item">Permalink<\/a>/,
  );
});

test('issue trail makes retained history visible beside the current digest', () => {
  const html = generateHTML([article()], {
    generatedAt: new Date('2026-08-14T02:20:21.072Z'),
    retainedIssueDates: ['2026-08-13', '2026-08-14'],
  });

  assert.match(html, /class="previous-issues" href="\.\/archive\/"/);
  assert.match(html, /class="previous-issue" href="\.\/archive\/2026-08-13\/"/);
  assert.match(html, /<time datetime="2026-08-13T00:00:00\.000Z">Aug 13<\/time>/);
});

test('only non-current SentryInsight context is named on the reader surface', () => {
  const base = {
    schema_version: 2,
    checked_at: '2026-08-14T02:20:21.072Z',
    report_date: '2026-08-13',
    manifest_generated_at: '2026-08-13T21:54:18Z',
    report_url: 'https://ricomanifesto.github.io/SentryInsight/',
  };
  const current = generateHTML([article()], {
    generatedAt: GENERATED_AT,
    insightContext: { ...base, mode: 'current' },
  });
  const retained = generateHTML([article()], {
    generatedAt: GENERATED_AT,
    insightContext: { ...base, mode: 'retained' },
  });
  const stale = generateHTML([article()], {
    generatedAt: GENERATED_AT,
    insightContext: { ...base, mode: 'stale' },
  });
  const unavailable = generateHTML([article()], {
    generatedAt: GENERATED_AT,
    insightContext: {
      schema_version: 2,
      mode: 'unavailable',
      checked_at: '2026-08-14T02:20:21.072Z',
      report_date: null,
      manifest_generated_at: null,
      report_url: null,
    },
  });

  assert.doesNotMatch(current, /class="insight-context"/);
  assert.match(retained, /data-context-mode="retained"[^>]*><a class="insight-context-link" href="https:\/\/sentryinsight\.ricomanifesto\.com\/" target="_blank" rel="noopener noreferrer">SentryInsight context<\/a> retained as of <time datetime="2026-08-13T21:54:18Z">August 13, 2026 at 9:54 PM UTC<\/time>/);
  assert.match(stale, /data-context-mode="stale"[^>]*><a class="insight-context-link"[^>]+>SentryInsight context<\/a> as of .* is stale; CVE handoffs use the first-mentioned CVE\./);
  assert.match(unavailable, /data-context-mode="unavailable"[^>]*><a class="insight-context-link" href="https:\/\/sentryinsight\.ricomanifesto\.com\/"[^>]*>SentryInsight context<\/a> unavailable as of .*; CVE handoffs use the first-mentioned CVE\./);
});

test('reader contracts reject an incident handoff that drops available CVE context', () => {
  const articles = [article({
    title: 'CVE-2026-59310 exploited in a ransomware intrusion',
    summary: 'Incident response teams are investigating stolen credentials.',
  })];
  const html = generateHTML(articles, { generatedAt: GENERATED_AT, ...verifiedInsight })
    .replaceAll(`${emittedOrigin('SentryInsight')}reports/2026-08-13T155418Z.html#cve-2026-59310`, emittedOrigin('SentryInsight'));
  const failures = [];

  validateReaderExperience(html, articles, failures, verifiedInsight);

  assert.match(failures.join('\n'), /card 1 handoff cue 1 .* must link to its downstream product/);
});

test('reader contracts reject punctuation stacked before a truncation ellipsis', () => {
  const failures = [];
  validateReaderExperience(
    '<p class="news-summary">Systems were hacked.…</p>',
    [article({ summary: 'Systems were hacked.…' })],
    failures,
  );

  assert.equal(
    failures.filter((failure) => /redundant punctuation before a truncation ellipsis/.test(failure)).length,
    2,
  );
});

test('reader experience contracts reject the observed papercut classes', () => {
  const failures = [];
  validateReaderExperience(
    `<main>
      <time datetime="2026-08-13T16:01:10.160Z">4:01 PM</time>
      <a href="#">No current match</a>
      <details class="summary-disclosure"><p class="summary-full">hacked [...]...</p></details>
      <h2 class="news-title">Jewelbug &amp;amp; attackers</h2>
      <script>new Date().toLocaleString()</script>
    </main>`,
    [article({
      title: 'Jewelbug &amp; attackers',
      summary: 'Systems were hacked [...]...',
    })],
    failures,
  );

  const message = failures.join('\n');
  assert.match(message, /timezone/i);
  assert.match(message, /hash-only/i);
  assert.match(message, /summary/i);
  assert.match(message, /HTML entit/i);
  assert.match(message, /locale-dependent/i);
});

test('current digest masthead uses operator triage subtitle without altering site metadata', () => {
  const currentHtml = generateHTML([article()], {
    generatedAt: GENERATED_AT,
    view: { kind: 'current' },
  });
  const issueHtml = generateHTML([article()], {
    generatedAt: GENERATED_AT,
    view: { kind: 'issue', issueDate: '2026-08-13' },
  });

  assert.match(
    currentHtml,
    /<div class="subtitle">3-hour security feed triage · source health &amp; report handoffs<\/div>/,
  );
  assert.match(currentHtml, /<title>SentryDigest \| Cybersecurity News<\/title>/);
  assert.match(
    currentHtml,
    /<meta name="description" content="A fresh, scannable cybersecurity brief from trusted sources">/,
  );
  assert.match(issueHtml, /<div class="subtitle">Digest for August 13, 2026<\/div>/);
});

test('source coverage summary surfaces quiet and stale feed counts before expanding details', () => {
  const activeOnlyHtml = generateHTML([article()], {
    generatedAt: GENERATED_AT,
    sourceHealth: [
      {
        name: 'Bleeping Computer',
        itemCount: 1,
        lastContributedAt: '2026-08-13T15:13:00.000Z',
      },
    ],
  });
  const quietHtml = generateHTML([article()], {
    generatedAt: GENERATED_AT,
    sourceHealth: [
      {
        name: 'Bleeping Computer',
        itemCount: 1,
        lastContributedAt: '2026-08-13T15:13:00.000Z',
      },
      {
        name: 'Krebs on Security',
        itemCount: 0,
        lastContributedAt: '2026-08-09T11:30:00.000Z',
      },
    ],
  });
  const staleHtml = generateHTML([article()], {
    generatedAt: new Date('2026-08-31T12:00:00.000Z'),
    sourceHealth: [
      {
        name: 'Bleeping Computer',
        itemCount: 1,
        lastContributedAt: '2026-08-31T11:00:00.000Z',
      },
      {
        name: 'Long Quiet Feed',
        itemCount: 0,
        lastContributedAt: '2026-07-01T12:00:00.000Z',
      },
    ],
  });

  assert.match(
    activeOnlyHtml,
    /<summary class="source-coverage-summary">Source coverage <span>1 active feed · 1 article<\/span><\/summary>/,
  );
  assert.match(
    quietHtml,
    /<summary class="source-coverage-summary">Source coverage <span>1 active feed · 1 quiet · 1 article<\/span><\/summary>/,
  );
  assert.match(
    staleHtml,
    /<summary class="source-coverage-summary">Source coverage <span>1 active feed · 1 quiet \(1 stale\) · 1 article<\/span><\/summary>/,
  );
});

test('operator scan lanes render open by default on current digest and collapsed on dated archive issues', () => {
  const triageArticles = [
    article({
      title: 'Ransomware crew steals customer records',
      summary: 'Incident response teams are investigating the compromise.',
    }),
  ];
  const currentHtml = generateHTML(triageArticles, {
    generatedAt: GENERATED_AT,
    view: { kind: 'current' },
  });
  const defaultViewHtml = generateHTML(triageArticles, {
    generatedAt: GENERATED_AT,
  });
  const issueHtml = generateHTML(triageArticles, {
    generatedAt: GENERATED_AT,
    view: { kind: 'issue', issueDate: '2026-08-13' },
  });

  assert.match(currentHtml, /<details id="operatorScan" class="operator-scan" open>/);
  assert.match(defaultViewHtml, /<details id="operatorScan" class="operator-scan" open>/);
  assert.match(issueHtml, /<details id="operatorScan" class="operator-scan">/);
  assert.doesNotMatch(issueHtml, /<details id="operatorScan" class="operator-scan" open>/);
});

function hexToContrastRatio(foregroundHex, backgroundHex) {
  const toLuminance = (hex) => {
    const clean = hex.replace('#', '');
    const [r, g, b] = [0, 2, 4].map((offset) => parseInt(clean.slice(offset, offset + 2), 16) / 255);
    const linear = [r, g, b].map((channel) => (
      channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
    ));
    return (0.2126 * linear[0]) + (0.7152 * linear[1]) + (0.0722 * linear[2]);
  };
  const l1 = toLuminance(foregroundHex);
  const l2 = toLuminance(backgroundHex);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function parseCssThemeTokens(html, selector) {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = html.match(new RegExp(`${escaped}\\s*\\{([\\s\\S]*?)\\}`));
  assert.ok(match, `missing CSS block for ${selector}`);
  const tokens = {};
  for (const [, name, value] of match[1].matchAll(/(--[a-z-]+)\s*:\s*(#[0-9a-f]{6})/gi)) {
    tokens[name] = value.toLowerCase();
  }
  return tokens;
}

test('light and dark theme muted and accent tokens achieve WCAG AA 4.5:1 contrast on chip, bg, and card', () => {
  const html = generateHTML([article()], { generatedAt: GENERATED_AT });
  const light = parseCssThemeTokens(html, ':root');
  const dark = parseCssThemeTokens(html, '[data-theme="dark"]');

  for (const [themeName, tokens] of [['light', light], ['dark', dark]]) {
    for (const foreground of ['--muted', '--accent']) {
      for (const surface of ['--chip', '--bg', '--card']) {
        const ratio = hexToContrastRatio(tokens[foreground], tokens[surface]);
        assert.ok(
          ratio >= 4.5,
          `${themeName} ${foreground} (${tokens[foreground]}) on ${surface} (${tokens[surface]}) was ${ratio.toFixed(2)}:1, expected >= 4.5:1`,
        );
      }
    }
  }
});

test('operator lanes use responsive auto-fit grid, calm card footer order, and reduced-motion rules', () => {
  const html = generateHTML([
    article({
      title: 'Cisco VPN flaw exploited in active attacks',
      summary: 'Responders are tracking exploitation across perimeter appliances.',
    }),
  ], { generatedAt: GENERATED_AT });

  assert.match(html, /\.operator-lanes\s*\{[^}]*grid-template-columns:\s*repeat\(auto-fit,\s*minmax\(260px,\s*1fr\)\)/);
  assert.match(html, /@media\s*\(prefers-reduced-motion:\s*no-preference\)\s*\{[\s\S]*?\.btn:active\s*\{[^}]*transform:\s*translateY\(1px\)[^}]*transition-duration:\s*0ms/);
  assert.match(html, /@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{[\s\S]*?animation-duration:\s*0\.01ms !important[\s\S]*?scroll-behavior:\s*auto !important[\s\S]*?transition-duration:\s*0\.01ms !important/);
  assert.match(html, /\.source-chip,\s*\.age-chip\s*\{[^}]*background:\s*transparent[^}]*border-radius:\s*0[^}]*color:\s*var\(--muted\)[^}]*font-weight:\s*500[^}]*padding:\s*0/);

  const summaryIndex = html.indexOf('<p class="news-summary">');
  const footerIndex = html.indexOf('<div class="card-footer">');
  const facetIndex = html.indexOf('<div class="facet-row">');
  const handoffIndex = html.indexOf('<div class="handoff-row"');
  assert.ok(summaryIndex > 0 && footerIndex > summaryIndex, 'card-footer must render below summary');
  assert.ok(facetIndex > footerIndex && handoffIndex > facetIndex, 'facet-row and handoff-row must render inside card-footer');
});

test('mobile layout unsticks the masthead, aligns anchor clearance, and keeps button parity', () => {
  const html = generateHTML([article()], { generatedAt: GENERATED_AT });
  const mobileMediaMatch = html.match(/@media\s*\(max-width:\s*640px\)\s*\{([\s\S]*?)\n\s*\}/);

  assert.ok(mobileMediaMatch, 'expected a max-width: 640px media query');
  const mobileCss = mobileMediaMatch[1];

  assert.match(html, /header\.site-header\s*\{[^}]*position:\s*sticky;/);
  assert.match(html, /\.anchor-target\s*\{[^}]*scroll-margin-top:\s*96px;/);
  assert.match(mobileCss, /header\.site-header\s*\{[^}]*position:\s*static;/);
  assert.match(mobileCss, /\.anchor-target\s*\{[^}]*scroll-margin-top:\s*16px;/);

  const btnRuleMatch = html.match(/\.btn\s*\{([^}]+)\}/);
  assert.ok(btnRuleMatch, 'expected a .btn CSS rule');
  const btnRule = btnRuleMatch[1];
  assert.match(btnRule, /display:\s*inline-flex;/);
  assert.match(btnRule, /align-items:\s*center;/);
  assert.match(btnRule, /justify-content:\s*center;/);
  assert.match(btnRule, /min-height:\s*38px;/);
  assert.match(btnRule, /text-align:\s*center;/);
  assert.match(btnRule, /text-decoration:\s*none;/);
  assert.match(html, /\.btn\[hidden\]\s*\{\s*display:\s*none;\s*\}/);
});

test('compact filter clear buttons and disclosure summaries expose forgiving tap targets', () => {
  const html = generateHTML([article()], { generatedAt: GENERATED_AT });

  const clearRuleMatch = html.match(/\.active-filter-clear\s*\{([^}]+)\}/);
  assert.ok(clearRuleMatch, 'expected an .active-filter-clear CSS rule');
  const clearRule = clearRuleMatch[1];
  assert.match(clearRule, /min-height:\s*28px;/);
  assert.match(clearRule, /min-width:\s*28px;/);
  assert.match(clearRule, /position:\s*relative;/);
  assert.match(html, /\.active-filter-clear::after\s*\{[^}]*content:\s*"";[^}]*inset:\s*-4px;[^}]*position:\s*absolute;/);

  const summaryGroupMatch = html.match(/\.advanced-filters-summary,\s*\.source-coverage-summary,\s*\.operator-scan-summary\s*\{([^}]+)\}/);
  assert.ok(summaryGroupMatch, 'expected a grouped disclosure summary CSS rule');
  assert.match(summaryGroupMatch[1], /min-height:\s*32px;/);
  assert.match(summaryGroupMatch[1], /padding:\s*6px 0;/);
  assert.doesNotMatch(summaryGroupMatch[1], /display:\s*inline-flex/);

  const legendSummaryMatch = html.match(/\.digest-legend-summary\s*\{([^}]+)\}/);
  assert.ok(legendSummaryMatch, 'expected a .digest-legend-summary CSS rule');
  assert.match(legendSummaryMatch[1], /min-height:\s*32px;/);
  assert.match(legendSummaryMatch[1], /padding:\s*6px 0;/);
  assert.doesNotMatch(legendSummaryMatch[1], /display:\s*inline-flex/);
});

test('deriveArticleFacets tags post-quantum and PKI stories under Cryptography', () => {
  const pqcFacets = deriveArticleFacets(article({
    title: 'Browser vendors accelerate PQC and CNSA migration timelines',
    summary: 'Root store policy updates phase out legacy ECDSA certificate authority keys.',
  }));
  const tlsFacets = deriveArticleFacets(article({
    title: 'TLS handshake ML-KEM hybrid key exchange rollout expands',
    summary: 'Enterprise PKI operators are auditing certificate chains.',
  }));

  assert.ok(pqcFacets.tags.includes('Cryptography'));
  assert.ok(tlsFacets.tags.includes('Cryptography'));
});

test('generated digest exposes accessible Security & GRC Notes discovery links without disturbing RSS contracts', () => {
  const html = generateHTML([article()], {
    generatedAt: GENERATED_AT,
    sourceNames: ['Bleeping Computer'],
  });

  assert.match(
    html,
    /<a class="newsletter-link" href="https:\/\/newsletter\.ricomanifesto\.com\/" target="_blank" rel="noopener noreferrer" aria-label="Subscribe to Security &amp; GRC Notes email briefings">Security &amp; GRC Notes<\/a>/,
  );
  assert.match(
    html,
    /<a data-newsletter-link href="https:\/\/newsletter\.ricomanifesto\.com\/" target="_blank" rel="noopener noreferrer" aria-label="Read Security &amp; GRC Notes email briefings">Security &amp; GRC Notes<\/a>/,
  );
  assert.match(html, /Scheduled every 3 hours/);
});

test('archive index renders only the theme-toggle script without unreachable filter JS', () => {
  const html = generateHTML([], {
    generatedAt: GENERATED_AT,
    view: { kind: 'archive', issues: [] },
  });

  assert.match(html, /const themeKey = 'sentrydigest:theme';/);
  assert.match(html, /document\.getElementById\('themeToggle'\)/);
  assert.doesNotMatch(html, /function applyQueryState/);
  assert.doesNotMatch(html, /function updateCadenceHealth/);
  assert.doesNotMatch(html, /function syncQueryState/);
});

test('reader script projects URLSearchParams on popstate, resets absent params, and clamps invalid select options', () => {
  const html = generateHTML([
    article({ title: 'Ransomware wave hits routers', source: 'Bleeping Computer' }),
    article({ title: 'Cloud identity advisory', link: 'https://example.com/cloud', source: 'Dark Reading' }),
  ], { generatedAt: GENERATED_AT });
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  assert.ok(scripts.length >= 1, 'expected inline reader script');
  const scriptSource = scripts.at(-1)[1];

  function createControl(tagName, optionValues = []) {
    const listeners = {};
    const options = optionValues.map((value) => ({ value, textContent: value || 'All' }));
    return {
      tagName,
      value: '',
      options,
      get selectedOptions() {
        const match = options.find((opt) => opt.value === this.value);
        return match ? [match] : [];
      },
      addEventListener(type, fn) {
        listeners[type] = listeners[type] || [];
        listeners[type].push(fn);
      },
      focus() {},
    };
  }

  const controls = {
    '#search': createControl('INPUT'),
    '#sourceFilter': createControl('SELECT', ['', 'Bleeping Computer', 'Dark Reading']),
    '#severityFilter': createControl('SELECT', ['', 'Critical', 'Elevated', 'Monitor']),
    '#tagFilter': createControl('SELECT', ['', 'Ransomware']),
    '#vendorFilter': createControl('SELECT', ['']),
    '#ageFilter': createControl('SELECT', ['', 'Fresh', 'Recent', 'Older']),
    '#handoffFilter': createControl('SELECT', ['']),
  };

  const replaceStateCalls = [];
  const windowListeners = {};
  const location = {
    pathname: '/',
    search: '?source=Bleeping+Computer&q=ransomware',
    hash: '',
  };
  const windowObj = {
    location,
    history: {
      replaceState(_state, _title, url) {
        replaceStateCalls.push(url);
        const parsed = new URL(url, 'https://sentrydigest.ricomanifesto.com');
        location.pathname = parsed.pathname;
        location.search = parsed.search;
        location.hash = parsed.hash;
      },
    },
    addEventListener(type, fn) {
      windowListeners[type] = windowListeners[type] || [];
      windowListeners[type].push(fn);
    },
    setInterval() {
      return 1;
    },
  };

  const documentObj = {
    documentElement: {
      attrs: {},
      setAttribute(name, value) { this.attrs[name] = value; },
      getAttribute(name) { return this.attrs[name] || null; },
    },
    getElementById() { return null; },
    querySelector(selector) { return controls[selector] || null; },
    querySelectorAll() { return []; },
    createElement() {
      return {
        children: [],
        attrs: {},
        setAttribute(k, v) { this.attrs[k] = v; },
        appendChild(child) { this.children.push(child); },
      };
    },
    createTextNode(text) { return { text }; },
  };

  const sandbox = {
    window: windowObj,
    document: documentObj,
    localStorage: { getItem: () => null, setItem() {} },
    URLSearchParams,
    Date,
    Math,
    Number,
    Array,
    Object,
    Boolean,
    setTimeout,
    clearTimeout,
  };
  vm.runInNewContext(scriptSource, sandbox);

  // Initial query params populate both controls.
  assert.equal(controls['#sourceFilter'].value, 'Bleeping Computer');
  assert.equal(controls['#search'].value, 'ransomware');
  replaceStateCalls.length = 0;

  // Browser Back to "/" fires popstate with empty search -> both controls reset to "" without re-pushing stale params.
  location.search = '';
  for (const handler of windowListeners.popstate || []) handler();
  assert.equal(controls['#sourceFilter'].value, '');
  assert.equal(controls['#search'].value, '');
  assert.equal(location.search, '');
  assert.deepEqual(replaceStateCalls, []);

  // Navigating to an invalid <select> option clamps control.value to "" and cleans the URL.
  location.search = '?source=Unknown+Feed&q=cve';
  for (const handler of windowListeners.popstate || []) handler();
  assert.equal(controls['#sourceFilter'].value, '');
  assert.equal(controls['#search'].value, 'cve');
  assert.equal(location.search, '?q=cve');
  assert.deepEqual(replaceStateCalls, ['/?q=cve']);
});
