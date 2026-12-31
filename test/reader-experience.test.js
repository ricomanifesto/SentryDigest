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
} = require('../scripts/fetch-news');
const { deriveArticleFacets } = require('../scripts/article-facets');
const { generateHTML } = require('../scripts/render-news-html');
const {
  renderArchiveIndex,
} = require('../scripts/digest-archive');
const {
  buildExploitationSignals,
} = require('../scripts/exploitation-signals');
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

test('ingest normalization decodes repeated entities', () => {
  assert.equal(
    normalizeFeedText('Jewelbug &amp;amp; attackers target cloud services'),
    'Jewelbug & attackers target cloud services',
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

test('generated digest honors reduced-motion preferences', () => {
  const html = generateHTML([article()], { generatedAt: GENERATED_AT });

  assert.match(html, /@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{[\s\S]*?animation-duration:\s*0\.01ms !important[\s\S]*?scroll-behavior:\s*auto !important[\s\S]*?transition-duration:\s*0\.01ms !important/);
});

test('mobile layout unsticks the masthead, aligns anchor clearance, and keeps hidden buttons hidden', () => {
  const html = generateHTML([article()], { generatedAt: GENERATED_AT });
  const mobileMediaMatch = html.match(/@media\s*\(max-width:\s*640px\)\s*\{([\s\S]*?)\n\s*\}/);

  assert.ok(mobileMediaMatch, 'expected a max-width: 640px media query');
  const mobileCss = mobileMediaMatch[1];

  assert.match(html, /header\.site-header\s*\{[^}]*position:\s*sticky;/);
  assert.match(html, /\.anchor-target\s*\{[^}]*scroll-margin-top:\s*96px;/);
  assert.match(mobileCss, /header\.site-header\s*\{[^}]*position:\s*static;/);
  assert.match(mobileCss, /\.anchor-target\s*\{[^}]*scroll-margin-top:\s*16px;/);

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

test('harmonized warm-stone and deep-slate tokens, concentric radii, and unified dateline hold across digest and archive index', () => {
  const html = generateHTML([
    article({
      title: 'Ransomware breach CVE-2026-59310 exploited',
      summary: 'Incident response teams investigate stolen credentials.',
    }),
    article({
      title: 'General awareness roundup',
      link: 'https://example.com/awareness',
      summary: 'Weekly security overview.',
    }),
  ], {
    generatedAt: GENERATED_AT,
    retainedIssueDates: ['2026-08-12', '2026-08-13'],
  });
  const archiveHtml = renderArchiveIndex([
    {
      issue_date: '2026-08-13',
      article_count: 2,
      sources: ['Bleeping Computer'],
      cves: ['CVE-2026-59310'],
      headlines: ['Ransomware breach CVE-2026-59310 exploited'],
    },
  ]);

  const light = parseCssThemeTokens(html, ':root');
  const dark = parseCssThemeTokens(html, '[data-theme="dark"]');

  assert.equal(light['--bg'], '#f6f5f1');
  assert.equal(light['--card'], '#fcfbf8');
  assert.equal(light['--card-border'], '#dddad0');
  assert.equal(dark['--bg'], '#0c1220');
  assert.equal(dark['--card'], '#111827');
  assert.equal(dark['--card-border'], '#1e293b');

  for (const [themeName, tokens] of [['light', light], ['dark', dark]]) {
    for (const surface of ['--bg', '--card', '--chip']) {
      const fgRatio = hexToContrastRatio(tokens['--fg'], tokens[surface]);
      assert.ok(fgRatio >= 4.5, `${themeName} --fg on ${surface} was ${fgRatio.toFixed(2)}:1`);
    }
    const accentContrastRatio = hexToContrastRatio(tokens['--accent-contrast'], tokens['--accent']);
    assert.ok(
      accentContrastRatio >= 4.5,
      `${themeName} --accent-contrast on --accent was ${accentContrastRatio.toFixed(2)}:1`,
    );
  }

  for (const [label, rendered] of [['digest', html], ['archive index', archiveHtml]]) {
    assert.match(rendered, /--radius-outer:\s*8px;/, `${label} must define 8px outer radius`);
    assert.match(rendered, /--radius-inner:\s*4px;/, `${label} must define 4px inner radius`);
    assert.doesNotMatch(rendered, /border-radius:\s*999px/, `${label} must not emit 999px pill radii`);
  }

  // Unified dateline joins issue-strip and issue-trail while preserving cadence and RSS links.
  assert.match(
    html,
    /<div class="issue-dateline">\s*<section class="issue-strip"[\s\S]*?<\/section>\s*<nav class="issue-trail"[\s\S]*?<\/nav>\s*<\/div>/,
  );
  // Digest legend sits as a direct sibling of .source-coverage-actions inside .source-coverage-body.
  assert.match(
    html,
    /<div class="source-coverage-actions">[\s\S]*?<\/div>\s*<details class="digest-legend"/,
  );
  // Operator lanes use semantic left-border accents; fallback monitor handoff cue is visually muted.
  assert.match(html, /\.operator-lane\[data-lane-cue="SentryInsight: incident watch"\]\s*\{[^}]*border-inline-start-color:/);
  assert.match(html, /\.handoff-cue\[data-handoff-cue="SentryInsight: monitor"\]\s*\{[^}]*color:\s*var\(--muted\);[^}]*font-weight:\s*400;/);
});

test('theme initialization honors OS dark preference, saved overrides, storage errors, and theme-color sync across digest and archive index', () => {
  const digestHtml = generateHTML([article()], { generatedAt: GENERATED_AT });
  const archiveHtml = renderArchiveIndex([
    {
      issue_date: '2026-08-13',
      article_count: 1,
      sources: ['Bleeping Computer'],
      cves: [],
      headlines: ['Routine security update'],
    },
  ]);

  function runThemeLifecycle(html, { stored, throwsOnStorage = false, prefersDark = false }) {
    const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
    assert.ok(scripts.length >= 2, 'expected head theme script and body reader script');
    const headScript = scripts[0][1];
    const bodyScript = scripts.at(-1)[1];

    const storageMap = new Map();
    if (stored !== undefined && stored !== null) {
      storageMap.set('sentrydigest:theme', stored);
    }
    const localStorageObj = {
      getItem(key) {
        if (throwsOnStorage) throw new Error('storage blocked');
        return storageMap.has(key) ? storageMap.get(key) : null;
      },
      setItem(key, value) {
        if (throwsOnStorage) throw new Error('storage blocked');
        storageMap.set(key, String(value));
      },
    };
    const metaAttrs = { content: '#f6f5f1' };
    const metaEl = {
      setAttribute(name, value) { metaAttrs[name] = value; },
      getAttribute(name) { return metaAttrs[name] ?? null; },
    };
    const clickHandlers = [];
    const toggleBtn = {
      addEventListener(type, fn) {
        if (type === 'click') clickHandlers.push(fn);
      },
    };
    const rootAttrs = {};
    const documentObj = {
      documentElement: {
        setAttribute(name, value) { rootAttrs[name] = value; },
        getAttribute(name) { return rootAttrs[name] ?? null; },
      },
      getElementById(id) { return id === 'themeToggle' ? toggleBtn : null; },
      querySelector(sel) { return sel === 'meta[name="theme-color"]' ? metaEl : null; },
      querySelectorAll() { return []; },
      createElement() {
        return { setAttribute() {}, appendChild() {} };
      },
      createTextNode(text) { return { text }; },
    };
    const windowObj = {
      location: { pathname: '/', search: '', hash: '' },
      history: { replaceState() {} },
      addEventListener() {},
      setInterval() { return 1; },
      matchMedia(query) {
        return { matches: query === '(prefers-color-scheme: dark)' && prefersDark };
      },
    };
    const sandbox = {
      window: windowObj,
      document: documentObj,
      localStorage: localStorageObj,
      URLSearchParams,
      Date,
      Math,
      Number,
      Array,
      Object,
      Boolean,
      Set,
      Map,
      setTimeout,
      clearTimeout,
    };

    vm.runInNewContext(headScript, sandbox);
    const afterHead = {
      theme: rootAttrs['data-theme'],
      themeColor: metaAttrs.content,
    };

    vm.runInNewContext(bodyScript, sandbox);
    assert.equal(clickHandlers.length, 1, 'expected one #themeToggle click listener');
    clickHandlers[0]();
    const afterToggle = {
      theme: rootAttrs['data-theme'],
      themeColor: metaAttrs.content,
      persisted: storageMap.get('sentrydigest:theme') ?? null,
    };

    return { afterHead, afterToggle };
  }

  for (const [label, html] of [['digest', digestHtml], ['archive index', archiveHtml]]) {
    assert.match(html, /<meta name="color-scheme" content="light dark">/, `${label} color-scheme meta`);
    assert.match(html, /<meta name="theme-color" content="#f6f5f1">/, `${label} default theme-color meta`);
    assert.match(html, /:root\s*\{[^}]*color-scheme:\s*light;/, `${label} light color-scheme`);
    assert.match(html, /\[data-theme="dark"\]\s*\{[^}]*color-scheme:\s*dark;/, `${label} dark color-scheme`);

    const osDarkUnset = runThemeLifecycle(html, { stored: null, prefersDark: true });
    assert.deepEqual(osDarkUnset.afterHead, { theme: 'dark', themeColor: '#0c1220' }, `${label} unset + OS dark`);
    assert.deepEqual(osDarkUnset.afterToggle, { theme: 'light', themeColor: '#f6f5f1', persisted: 'light' }, `${label} toggle from OS dark`);

    const osLightUnset = runThemeLifecycle(html, { stored: null, prefersDark: false });
    assert.deepEqual(osLightUnset.afterHead, { theme: 'light', themeColor: '#f6f5f1' }, `${label} unset + OS light`);
    assert.deepEqual(osLightUnset.afterToggle, { theme: 'dark', themeColor: '#0c1220', persisted: 'dark' }, `${label} toggle from OS light`);

    const invalidStored = runThemeLifecycle(html, { stored: 'sepia', prefersDark: true });
    assert.deepEqual(invalidStored.afterHead, { theme: 'dark', themeColor: '#0c1220' }, `${label} invalid storage + OS dark`);

    const storageBlocked = runThemeLifecycle(html, { stored: null, throwsOnStorage: true, prefersDark: true });
    assert.deepEqual(storageBlocked.afterHead, { theme: 'dark', themeColor: '#0c1220' }, `${label} blocked storage + OS dark`);
    assert.deepEqual(storageBlocked.afterToggle, { theme: 'light', themeColor: '#f6f5f1', persisted: null }, `${label} blocked storage toggle`);

    const savedLightOverDark = runThemeLifecycle(html, { stored: 'light', prefersDark: true });
    assert.deepEqual(savedLightOverDark.afterHead, { theme: 'light', themeColor: '#f6f5f1' }, `${label} saved light overrides OS dark`);

    const savedDarkOverLight = runThemeLifecycle(html, { stored: 'dark', prefersDark: false });
    assert.deepEqual(savedDarkOverLight.afterHead, { theme: 'dark', themeColor: '#0c1220' }, `${label} saved dark overrides OS light`);
  }
});

test('card typography hierarchy and top-band vertical rhythm tokens hold in rendered CSS', () => {
  const fixtureArticles = [
    article({
      title: 'CVE-2026-59310 actively exploited in enterprise edge gateways',
      source: 'Unit 42',
      summary: 'Active exploitation reported for CVE-2026-59310 across exposed appliances and responders published detection indicators.',
    }),
    article({
      title: 'Second publisher confirms CVE-2026-59310 exploitation',
      link: 'https://www.bleepingcomputer.com/news/security/example-2/',
      source: 'Bleeping Computer',
      summary: 'Active exploitation reported for CVE-2026-59310 with public proof-of-concept.',
    }),
  ];
  const html = generateHTML(fixtureArticles, {
    generatedAt: GENERATED_AT,
    exploitationSignals: buildExploitationSignals({
      newsItems: fixtureArticles,
      generatedAt: GENERATED_AT,
    }),
  });

  assert.match(html, /--text-card:\s*0\.9375rem;/);
  assert.match(html, /\.news-title\s*\{[^}]*font-weight:\s*600;[^}]*letter-spacing:\s*-0\.01em;/);
  assert.match(html, /\.news-summary\s*\{[^}]*font-size:\s*var\(--text-card\);[^}]*line-height:\s*1\.55;/);
  assert.match(html, /\.summary-toggle\s*\{[^}]*font-size:\s*var\(--text-card\);[^}]*line-height:\s*1\.55;/);

  for (const selector of ['\\.advanced-filters', '\\.source-coverage', '\\.exploitation-signals', '\\.operator-scan']) {
    assert.match(html, new RegExp(`${selector}\\s*\\{[^}]*margin-top:\\s*12px;`), `${selector} must use 12px top spacing`);
  }
  assert.match(html, /\.news-container\s*\{[^}]*margin-top:\s*16px;/);
});
