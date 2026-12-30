const fs = require('node:fs');
const path = require('node:path');
const { expect, test } = require('@playwright/test');
const { captureFullPage } = require('./full-page-screenshot');
const { generateHTML } = require('../../scripts/render-news-html');
const { assertInsightSyncContext } = require('../../scripts/insight-sync-context');

const screenshotDirectory = path.join(process.cwd(), 'test-results/screenshots');
const cadenceFixture = path.join(process.cwd(), 'test-results/cadence.html');
const summaryBehaviorFixture = path.join(process.cwd(), 'test-results/summary-behavior.html');

async function gotoFixture(page, fixture) {
  const url = `http://127.0.0.1:4173/test-results/${path.basename(fixture)}`;
  await page.route(url, (route) => route.fulfill({ path: fixture, contentType: 'text/html' }));
  return page.goto(url);
}

function observeRuntimeFailures(page) {
  const failures = [];
  page.on('console', (message) => {
    if (message.type() === 'error') {
      failures.push(`console: ${message.text()}`);
    }
  });
  page.on('pageerror', (error) => failures.push(`page: ${error.message}`));
  page.on('requestfailed', (request) => failures.push(`request: ${request.url()} ${request.failure()?.errorText || ''}`));
  return failures;
}

test.beforeAll(() => {
  fs.mkdirSync(screenshotDirectory, { recursive: true });
  const newsItems = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'news-data.json'), 'utf8'));
  fs.writeFileSync(cadenceFixture, generateHTML(newsItems, {
    generatedAt: new Date('2026-08-14T10:00:00.000Z'),
    retainedIssueDates: ['2026-08-13', '2026-08-14'],
  }).replace('<head>', '<head>\n  <base href="../">'));
  fs.writeFileSync(summaryBehaviorFixture, generateHTML([{
    ...newsItems[0],
    link: 'https://publisher.example/security-story',
    source: 'Publisher Example',
    summary: 'Responders are still tracing the campaign across affected organizations…',
  }], {
    generatedAt: new Date('2026-08-14T10:00:00.000Z'),
    retainedIssueDates: ['2026-08-13', '2026-08-14'],
  }).replace('<head>', '<head>\n  <base href="../">'));
});

test('rendered digest shows cards and preserves its core interactions', async ({ page }) => {
  const runtimeFailures = observeRuntimeFailures(page);
  const response = await page.goto('/');

  expect(response?.ok()).toBeTruthy();
  await expect(page.locator('h1')).toContainText('SentryDigest');
  const cards = page.locator('article.news-item');
  const totalCards = await cards.count();
  expect(totalCards).toBeGreaterThan(0);
  await expect(cards.first()).toBeVisible();
  const desktopExpPanel = page.locator('#exploitationSignalsPanel');
  if ((await desktopExpPanel.count()) > 0) {
    await expect(desktopExpPanel).toHaveAttribute('open', '');
    const expSummary = desktopExpPanel.locator('summary');
    await expSummary.click();
    await expect(desktopExpPanel).not.toHaveAttribute('open', '');
    await expSummary.click();
    await expect(desktopExpPanel).toHaveAttribute('open', '');
  }
  await expect(cards.first().locator('time')).toContainText('UTC');
  const firstCardId = await cards.first().getAttribute('id');
  const permalink = cards.first().locator('a.item-permalink');
  await expect(permalink).toBeVisible();
  await expect(permalink).toHaveAccessibleName('Permalink to this reporting item');
  await expect(permalink).toHaveAttribute('href', `#${firstCardId}`);
  await permalink.click();
  await expect.poll(() => new URL(page.url()).hash).toBe(`#${firstCardId}`);

  const themeToggle = page.locator('#themeToggle');
  await themeToggle.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', /dark|light/);

  await page.locator('.source-coverage-summary').click();
  const sourceShortcut = page.locator('[data-source-filter]').first();
  const sourceName = await sourceShortcut.getAttribute('data-source-filter');
  await sourceShortcut.click();
  await expect(sourceShortcut).toHaveAttribute('aria-pressed', 'true');
  await expect.poll(() => new URL(page.url()).searchParams.get('source')).toBe(sourceName);
  expect(await page.locator('article.news-item:visible').count()).toBeLessThanOrEqual(totalCards);

  const disclosures = page.locator('details.summary-disclosure:visible');
  const disclosureCount = await disclosures.count();
  if (disclosureCount > 0) {
    const disclosure = disclosures.first();
    await disclosure.locator('summary').click();
    await expect(disclosure).toHaveAttribute('open', '');
    const remainder = await disclosure.locator('.summary-full').innerText();
    expect(remainder.trim().split(/\s+/).length).toBeGreaterThanOrEqual(6);
  } else {
    const plainSummaries = page.locator('article.news-item:visible p.news-summary');
    const plainSummaryCount = await plainSummaries.count();
    expect(plainSummaryCount).toBeGreaterThan(0);
    await expect(plainSummaries.first()).toBeVisible();
    expect((await plainSummaries.first().innerText()).trim().length).toBeGreaterThan(0);
  }

  const continuations = page.locator('a.summary-continuation:visible');
  if ((await continuations.count()) > 0) {
    const continuation = continuations.first();
    const continuationCard = continuation.locator('xpath=ancestor::article[1]');
    await expect(continuation).toHaveAttribute('href', await continuationCard.locator('.news-title a').getAttribute('href'));
    await expect(continuation).toHaveAccessibleName(/^Continue reading at /);
  }

  await expect(page.locator('a.handoff-cue').first()).toHaveAttribute('href', /^https:\/\/(sentryinsight|grcinsight)\.ricomanifesto\.com\//);
  expect(runtimeFailures).toEqual([]);
  await captureFullPage(page, path.join(screenshotDirectory, 'digest-desktop.png'));
});

test('honors OS dark preference on first visit, respects saved overrides, and syncs theme-color across index and archive', async ({ browser }) => {
  // 1. Unset localStorage + OS dark -> dark before first paint across index and archive; toggling persists explicit light override.
  const darkOsContext = await browser.newContext({ colorScheme: 'dark' });
  const darkOsPage = await darkOsContext.newPage();
  const darkOsFailures = observeRuntimeFailures(darkOsPage);
  await darkOsPage.setViewportSize({ width: 1440, height: 1000 });

  await darkOsPage.goto('/');
  await expect(darkOsPage.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(darkOsPage.locator('meta[name="color-scheme"]')).toHaveAttribute('content', 'light dark');
  await expect(darkOsPage.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#0c1220');
  expect(await darkOsPage.evaluate(() => getComputedStyle(document.documentElement).colorScheme)).toBe('dark');

  await darkOsPage.goto('/archive/');
  await expect(darkOsPage.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(darkOsPage.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#0c1220');

  await darkOsPage.goto('/');
  await darkOsPage.locator('#themeToggle').click();
  await expect(darkOsPage.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(darkOsPage.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#f6f5f1');
  expect(await darkOsPage.evaluate(() => getComputedStyle(document.documentElement).colorScheme)).toBe('light');
  await captureFullPage(darkOsPage, path.join(screenshotDirectory, 'digest-desktop-light.png'));

  await darkOsPage.reload();
  await expect(darkOsPage.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(darkOsPage.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#f6f5f1');
  await darkOsPage.goto('/archive/');
  await expect(darkOsPage.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(darkOsPage.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#f6f5f1');
  expect(darkOsFailures).toEqual([]);
  await darkOsContext.close();

  // 2. Explicit stored 'dark' overrides OS light across index and archive.
  const lightOsContext = await browser.newContext({ colorScheme: 'light' });
  await lightOsContext.addInitScript(() => localStorage.setItem('sentrydigest:theme', 'dark'));
  const lightOsPage = await lightOsContext.newPage();
  const lightOsFailures = observeRuntimeFailures(lightOsPage);
  await lightOsPage.goto('/');
  await expect(lightOsPage.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(lightOsPage.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#0c1220');
  await lightOsPage.goto('/archive/');
  await expect(lightOsPage.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(lightOsPage.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#0c1220');
  expect(lightOsFailures).toEqual([]);
  await lightOsContext.close();

  // 3. Blocked localStorage falls back cleanly to OS dark without page errors and keeps #themeToggle working.
  const blockedStorageContext = await browser.newContext({ colorScheme: 'dark' });
  await blockedStorageContext.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      configurable: true,
      get() {
        throw new Error('storage disabled');
      },
    });
  });
  const blockedPage = await blockedStorageContext.newPage();
  const blockedFailures = observeRuntimeFailures(blockedPage);
  await blockedPage.goto('/');
  await expect(blockedPage.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(blockedPage.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#0c1220');
  await blockedPage.locator('#themeToggle').click();
  await expect(blockedPage.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(blockedPage.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#f6f5f1');
  expect(blockedFailures).toEqual([]);
  await blockedStorageContext.close();
});

test('mobile digest has no horizontal overflow', async ({ page }) => {
  const runtimeFailures = observeRuntimeFailures(page);
  // Keep layout independent of when CI runs; overdue cadence has its own test.
  const { lastUpdated } = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'feed-info.json'), 'utf8'));
  await page.clock.setFixedTime(lastUpdated);
  await page.setViewportSize({ width: 390, height: 844 });
  const response = await page.goto('/');

  expect(response?.ok()).toBeTruthy();
  await expect(page.locator('article.news-item').first()).toBeVisible();
  const firstCard = page.locator('article.news-item').first();
  const firstCardId = await firstCard.getAttribute('id');
  await expect(firstCard.locator('a.item-permalink')).toHaveAttribute('href', `#${firstCardId}`);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);
  const mobileExpPanel = page.locator('#exploitationSignalsPanel');
  if ((await mobileExpPanel.count()) > 0) {
    await expect(mobileExpPanel).toHaveAttribute('open', '');
    const expPanelTop = await mobileExpPanel.evaluate((element) => element.getBoundingClientRect().top);
    expect(expPanelTop).toBeLessThan(844);
  } else {
    const firstCardTop = await firstCard.evaluate((element) => element.getBoundingClientRect().top);
    expect(firstCardTop).toBeLessThan(844);
  }
  expect(runtimeFailures).toEqual([]);
  await captureFullPage(page, path.join(screenshotDirectory, 'digest-mobile.png'));
});

test('pre-rendered cards remain readable without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, locale: 'en-US', timezoneId: 'UTC' });
  const page = await context.newPage();
  const runtimeFailures = observeRuntimeFailures(page);
  const response = await page.goto('http://127.0.0.1:4173/');

  expect(response?.ok()).toBeTruthy();
  expect(await page.locator('article.news-item').count()).toBeGreaterThan(0);
  await expect(page.locator('article.news-item').first()).toBeVisible();
  const noJsExpPanel = page.locator('#exploitationSignalsPanel');
  if ((await noJsExpPanel.count()) > 0) {
    await expect(noJsExpPanel).toHaveAttribute('open', '');
  }
  const firstCard = page.locator('article.news-item').first();
  const firstCardId = await firstCard.getAttribute('id');
  await expect(firstCard.locator('a.item-permalink')).toHaveAttribute('href', `#${firstCardId}`);
  await expect(page.locator('.issue-trail-cadence')).toHaveAttribute('data-cadence-state', 'scheduled');
  await expect(page.locator('[data-cadence-label]')).toHaveText('3h cadence');
  const previousIssues = page.locator('a.previous-issues');
  await expect(previousIssues).toBeVisible();
  await previousIssues.click();
  await expect(page.locator('h1')).toHaveText('Previous issues');
  await expect(page.locator('main ol a').first()).toBeVisible();
  expect(runtimeFailures).toEqual([]);
  await context.close();
});

test('summary continuation behavior does not depend on the daily feed mix', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, locale: 'en-US', timezoneId: 'UTC' });
  const page = await context.newPage();
  const runtimeFailures = observeRuntimeFailures(page);
  const response = await gotoFixture(page, summaryBehaviorFixture);

  expect(response?.ok()).toBeTruthy();
  const continuation = page.locator('a.summary-continuation');
  await expect(continuation).toBeVisible();
  await expect(continuation).toHaveAccessibleName('Continue reading at Publisher Example');
  await expect(continuation).toHaveAttribute('href', 'https://publisher.example/security-story');
  expect(runtimeFailures).toEqual([]);
  await context.close();
});

test('cadence stays current at the exact schedule boundary', async ({ browser }) => {
  const context = await browser.newContext({ locale: 'en-US', timezoneId: 'UTC' });
  const page = await context.newPage();
  const runtimeFailures = observeRuntimeFailures(page);
  await page.clock.setFixedTime('2026-08-14T13:00:00.000Z');
  const response = await gotoFixture(page, cadenceFixture);

  expect(response?.ok()).toBeTruthy();
  const cadence = page.locator('.issue-trail-cadence');
  await expect(cadence).toHaveAttribute('data-cadence-state', 'current');
  await expect(cadence.locator('[data-cadence-label]')).toHaveText('3h cadence');
  expect(runtimeFailures).toEqual([]);
  await context.close();
});

test('an open digest names when its cadence falls behind', async ({ browser }) => {
  const context = await browser.newContext({ locale: 'en-US', timezoneId: 'UTC' });
  const page = await context.newPage();
  const runtimeFailures = observeRuntimeFailures(page);
  await page.clock.install({ time: '2026-08-14T12:59:30.000Z' });
  const response = await gotoFixture(page, cadenceFixture);

  expect(response?.ok()).toBeTruthy();
  const cadence = page.locator('.issue-trail-cadence');
  await expect(cadence).toHaveAttribute('data-cadence-state', 'current');
  await page.clock.runFor('01:30');
  await expect(cadence).toHaveAttribute('data-cadence-state', 'overdue');
  await expect(cadence.locator('[data-cadence-label]')).toHaveText('running behind its 3h cadence');
  expect(runtimeFailures).toEqual([]);
  await captureFullPage(page, path.join(screenshotDirectory, 'digest-overdue-cadence.png'));
  await context.close();
});

test('dated digest context resolves stable item links without JavaScript (retained provenance)', async ({ browser }) => {
  const archiveRoot = path.join(process.cwd(), 'archive');
  const issueDate = fs.readdirSync(archiveRoot)
    .filter((name) => /^\d{4}-\d{2}-\d{2}$/.test(name))
    .sort()
    .at(-1);
  const manifest = JSON.parse(
    fs.readFileSync(path.join(archiveRoot, issueDate, 'index.json'), 'utf8')
  );
  const article = manifest.articles[0];
  expect(manifest.schema_version).toBe(2);
  expect(manifest.insight_context).toMatchObject({
    schema_version: 2,
  });
  // Retained provenance may use either configured origin; new snapshots use
  // production. Validate the same contract as the generator, not an old host.
  expect(() => assertInsightSyncContext(manifest.insight_context)).not.toThrow();
  const context = await browser.newContext({
    javaScriptEnabled: false,
    locale: 'en-US',
    timezoneId: 'UTC',
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();
  const runtimeFailures = observeRuntimeFailures(page);
  const response = await page.goto(`http://127.0.0.1:4173/archive/${issueDate}/#${article.id}`);

  expect(response?.ok()).toBeTruthy();
  await expect(page.locator(`#${article.id}`)).toBeVisible();
  await expect(page.locator(`#${article.id} a`).first()).toHaveAttribute('href', article.link);
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  );
  expect(overflow).toBeLessThanOrEqual(1);
  expect(runtimeFailures).toEqual([]);
  await captureFullPage(page, path.join(screenshotDirectory, 'digest-archive-retained-mobile.png'));
  await context.close();
});

function measureCardFooterHierarchy(page) {
  return page.evaluate(() => {
    const cards = Array.from(document.querySelectorAll('article.news-item'));
    const firstCard = cards[0] || null;
    const summarySelector = 'p.news-summary, details.summary-disclosure';
    const firstSummaryEl = firstCard?.querySelector(summarySelector) || null;
    const firstFooterEl = firstCard?.querySelector('.card-footer') || null;
    const firstTitleEl = firstCard?.querySelector('.news-title') || null;
    const firstMetaEl = firstCard?.querySelector('.news-meta') || null;
    const firstBodyEls = firstCard && firstFooterEl
      ? Array.from(firstCard.children).filter((child) => child !== firstFooterEl)
      : [];
    const firstFooterRect = firstFooterEl?.getBoundingClientRect() || null;
    const firstCardFooterBelowBody = Boolean(
      firstTitleEl
      && firstMetaEl
      && firstFooterRect
      && firstTitleEl.getBoundingClientRect().height > 0
      && firstMetaEl.getBoundingClientRect().height > 0
      && firstFooterRect.height > 0
      && firstBodyEls.length > 0
      && firstBodyEls.every((el) => firstFooterRect.top >= el.getBoundingClientRect().bottom - 1),
    );

    const summaryCard = cards.find((card) => Boolean(card.querySelector(summarySelector))) || null;
    const summaryEl = summaryCard?.querySelector(summarySelector) || null;
    const summaryFooterEl = summaryCard?.querySelector('.card-footer') || null;
    const summaryRect = summaryEl?.getBoundingClientRect() || null;
    const summaryFooterRect = summaryFooterEl?.getBoundingClientRect() || null;
    const footerBelowSummary = Boolean(
      summaryRect
      && summaryFooterRect
      && summaryRect.height > 0
      && summaryFooterRect.height > 0
      && summaryFooterRect.top >= summaryRect.bottom - 1,
    );

    return {
      firstCardHasSummary: Boolean(firstSummaryEl),
      firstCardFooterBelowBody,
      hasSummaryCard: Boolean(summaryCard),
      footerBelowSummary,
    };
  });
}

test('light-theme contrast, calm card hierarchy, 375px fit, and 2-lane desktop grid hold in Chromium', async ({ page }) => {
  const runtimeFailures = observeRuntimeFailures(page);
  await page.setViewportSize({ width: 1440, height: 1000 });
  const response = await page.goto('/');
  expect(response?.ok()).toBeTruthy();

  await page.locator('.source-coverage-summary').click();
  await page.locator('.digest-legend-summary').click();

  const metrics = await page.evaluate(() => {
    const parseRgb = (value) => {
      const match = value.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
      if (!match) return null;
      return { r: Number(match[1]), g: Number(match[2]), b: Number(match[3]), a: match[4] === undefined ? 1 : Number(match[4]) };
    };
    const relLum = ({ r, g, b }) => {
      const lin = [r, g, b].map((c) => {
        const s = c / 255;
        return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
      });
      return (0.2126 * lin[0]) + (0.7152 * lin[1]) + (0.0722 * lin[2]);
    };
    const contrast = (fg, bg) => {
      const l1 = relLum(fg);
      const l2 = relLum(bg);
      return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    };
    const effectiveBg = (el) => {
      let current = el;
      while (current) {
        const bg = parseRgb(getComputedStyle(current).backgroundColor);
        if (bg && bg.a > 0) return bg;
        current = current.parentElement;
      }
      return { r: 255, g: 255, b: 255, a: 1 };
    };
    const measureContrast = (selector) => {
      const el = document.querySelector(selector);
      if (!el) return null;
      const fg = parseRgb(getComputedStyle(el).color);
      const bg = effectiveBg(el);
      return Number(contrast(fg, bg).toFixed(2));
    };

    const firstCard = document.querySelector('article.news-item');
    const severity = firstCard?.querySelector('.severity');
    const sourceChip = firstCard?.querySelector('.source-chip');
    const ageChip = firstCard?.querySelector('.age-chip');

    return {
      desktopOverflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      contrasts: {
        issueStatStrong: measureContrast('.issue-stat strong'),
        sourceCountStrong: measureContrast('.source-count strong'),
        feedLinkCount: measureContrast('.feed-link-count'),
        handoffCue: measureContrast('.handoff-cue'),
        handoffDestinationLabel: measureContrast('.handoff-destination-label'),
      },
      severityBgAlpha: severity ? parseRgb(getComputedStyle(severity).backgroundColor)?.a : null,
      sourceChipBgAlpha: sourceChip ? parseRgb(getComputedStyle(sourceChip).backgroundColor)?.a : null,
      ageChipBgAlpha: ageChip ? parseRgb(getComputedStyle(ageChip).backgroundColor)?.a : null,
    };
  });
  const cardFooterHierarchy = await measureCardFooterHierarchy(page);

  expect(metrics.desktopOverflow).toBeLessThanOrEqual(1);
  for (const [label, ratio] of Object.entries(metrics.contrasts)) {
    expect(ratio, `${label} contrast`).toBeGreaterThanOrEqual(4.5);
  }
  expect(metrics.severityBgAlpha).toBeGreaterThan(0);
  expect(metrics.sourceChipBgAlpha).toBe(0);
  expect(metrics.ageChipBgAlpha).toBe(0);
  expect(cardFooterHierarchy.firstCardFooterBelowBody).toBe(true);
  if (cardFooterHierarchy.hasSummaryCard) {
    expect(cardFooterHierarchy.footerBelowSummary).toBe(true);
  }

  await page.setViewportSize({ width: 375, height: 812 });
  const mobileOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(mobileOverflow).toBeLessThanOrEqual(1);

  await page.setViewportSize({ width: 1440, height: 1000 });
  const twoLaneHtml = generateHTML([
    {
      title: 'Ransomware breach CVE-2026-59310 exploited in active attacks',
      link: 'https://publisher.example/story-1',
      date: '2026-10-19T10:00:00.000Z',
      source: 'Example',
      summary: 'Responders investigate stolen credentials and active exploitation.',
    },
  ], { generatedAt: new Date('2026-10-19T12:00:00.000Z') });
  await page.route('http://127.0.0.1:4173/two-lanes', (route) => route.fulfill({
    contentType: 'text/html',
    body: twoLaneHtml,
  }));
  await page.goto('http://127.0.0.1:4173/two-lanes');
  const laneFill = await page.evaluate(() => {
    const grid = document.querySelector('.operator-lanes');
    const lanes = Array.from(document.querySelectorAll('.operator-lane'));
    return {
      count: lanes.length,
      gridWidth: grid.getBoundingClientRect().width,
      laneWidths: lanes.map((lane) => lane.getBoundingClientRect().width),
    };
  });
  expect(laneFill.count).toBe(2);
  expect(laneFill.laneWidths[0] + laneFill.laneWidths[1]).toBeGreaterThan(laneFill.gridWidth * 0.9);
  expect(runtimeFailures).toEqual([]);
});

test('card footer hierarchy holds when the newest card has no summary', async ({ page }) => {
  const runtimeFailures = observeRuntimeFailures(page);
  await page.setViewportSize({ width: 1440, height: 1000 });
  const html = generateHTML([
    {
      title: 'Security advisory published without an RSS summary',
      link: 'https://publisher.example/no-summary-lead',
      date: '2026-10-19T11:30:00.000Z',
      source: 'Example Research',
      summary: '',
    },
    {
      title: 'Ransomware breach CVE-2026-59310 exploited in active attacks',
      link: 'https://publisher.example/summarized-story',
      date: '2026-10-19T10:00:00.000Z',
      source: 'Example News',
      summary: 'Responders investigate stolen credentials and active exploitation.',
    },
  ], { generatedAt: new Date('2026-10-19T12:00:00.000Z') });

  await page.route('http://127.0.0.1:4173/newest-without-summary', (route) => route.fulfill({
    contentType: 'text/html',
    body: html,
  }));
  await page.goto('http://127.0.0.1:4173/newest-without-summary');

  const firstCard = page.locator('article.news-item').first();
  await expect(firstCard.locator('p.news-summary, details.summary-disclosure')).toHaveCount(0);

  const hierarchy = await measureCardFooterHierarchy(page);
  expect(hierarchy.firstCardHasSummary).toBe(false);
  expect(hierarchy.firstCardFooterBelowBody).toBe(true);
  expect(hierarchy.hasSummaryCard).toBe(true);
  expect(hierarchy.footerBelowSummary).toBe(true);

  await page.setViewportSize({ width: 375, height: 812 });
  const mobileHierarchy = await measureCardFooterHierarchy(page);
  expect(mobileHierarchy.firstCardHasSummary).toBe(false);
  expect(mobileHierarchy.firstCardFooterBelowBody).toBe(true);
  expect(mobileHierarchy.hasSummaryCard).toBe(true);
  expect(mobileHierarchy.footerBelowSummary).toBe(true);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth),
  ).toBeLessThanOrEqual(1);
  expect(runtimeFailures).toEqual([]);
});

test('rendered template applies decorative SVG hygiene and zero-churn pre-indexed filtering', async ({ page }) => {
  const { renderArchiveIndex } = require('../../scripts/digest-archive');
  const { buildExploitationSignals } = require('../../scripts/exploitation-signals');
  const runtimeFailures = observeRuntimeFailures(page);
  await page.setViewportSize({ width: 1440, height: 1000 });

  const longRemainder = 'Detailed technical follow-up noting HiddenTailSearchToken across enterprise deployments and mitigation verification steps for responders.';
  const fixtureArticles = [
    {
      title: 'Ransomware advisory CVE-2026-59310 actively exploited in the wild',
      link: 'https://publisher.example/ransomware-59310',
      date: '2026-10-19T11:30:00.000Z',
      source: 'Unit 42',
      summary: `Security teams are tracking active exploitation of CVE-2026-59310 across internet-facing edge gateways and enterprise appliances today. ${longRemainder}`,
    },
    {
      title: 'Second publisher confirms CVE-2026-59310 exploitation',
      link: 'https://publisher.example/ransomware-59310-second',
      date: '2026-10-19T11:00:00.000Z',
      source: 'Bleeping Computer',
      summary: 'Active exploitation reported for CVE-2026-59310 with public proof-of-concept.',
    },
    {
      title: 'Routine identity governance policy update',
      link: 'https://publisher.example/governance-update',
      date: '2026-10-19T10:00:00.000Z',
      source: 'Example Policy',
      summary: 'Organizations review compliance documentation.',
    },
  ];
  const generatedAt = new Date('2026-10-19T12:00:00.000Z');
  const signals = buildExploitationSignals({
    newsItems: fixtureArticles,
    generatedAt,
  });
  const html = generateHTML(fixtureArticles, {
    generatedAt,
    exploitationSignals: signals,
    retainedIssueDates: ['2026-10-18', '2026-10-19'],
  });

  await page.route('http://127.0.0.1:4173/precision-fixture', (route) => route.fulfill({
    contentType: 'text/html',
    body: html,
  }));
  await page.goto('http://127.0.0.1:4173/precision-fixture');

  // Decorative search SVG hygiene.
  await expect(page.locator('.search svg')).toHaveAttribute('aria-hidden', 'true');

  // Install post-init DOM churn counters and exercise search across title and collapsed summary remainder.
  await page.evaluate(() => {
    window.__filterAttrReads = 0;
    window.__laneQueries = 0;
    const watchedAttrs = new Set([
      'data-title', 'data-summary', 'data-source', 'data-severity',
      'data-tags', 'data-vendors', 'data-handoff-cues', 'data-age-bucket', 'data-lane-cue',
    ]);
    const origGetAttr = Element.prototype.getAttribute;
    Element.prototype.getAttribute = function (name) {
      if (watchedAttrs.has(name)) window.__filterAttrReads += 1;
      return origGetAttr.call(this, name);
    };
    const origQs = Element.prototype.querySelector;
    Element.prototype.querySelector = function (sel) {
      if (sel.includes('data-lane-') || sel.includes('.news-title')) window.__laneQueries += 1;
      return origQs.call(this, sel);
    };
    const origQsa = Element.prototype.querySelectorAll;
    Element.prototype.querySelectorAll = function (sel) {
      if (sel.includes('data-handoff-cue')) window.__laneQueries += 1;
      return origQsa.call(this, sel);
    };
  });

  const searchBox = page.locator('#search');
  for (const query of ['r', 'ra', 'ran', 'HiddenTailSearchToken']) {
    await searchBox.fill(query);
    await page.waitForTimeout(160);
  }
  await expect(page.locator('article.news-item:visible')).toHaveCount(1);
  const churn = await page.evaluate(() => ({
    attrReads: window.__filterAttrReads,
    laneQueries: window.__laneQueries,
  }));
  expect(churn.attrReads).toBe(0);
  expect(churn.laneQueries).toBe(0);

  // Archive index zero-churn filtering.
  const archiveHtml = renderArchiveIndex([
    { issue_date: '2026-10-18', article_count: 10, sources: ['Unit 42'], cves: ['CVE-2026-59310'], headlines: ['NetScaler zero-day update'] },
    { issue_date: '2026-10-19', article_count: 12, sources: ['Bleeping Computer'], cves: [], headlines: ['Governance briefing'] },
  ]);
  await page.route('http://127.0.0.1:4173/archive-precision-fixture', (route) => route.fulfill({
    contentType: 'text/html',
    body: archiveHtml,
  }));
  await page.goto('http://127.0.0.1:4173/archive-precision-fixture');

  await page.evaluate(() => {
    window.__archiveAttrReads = 0;
    const origGetAttr = Element.prototype.getAttribute;
    Element.prototype.getAttribute = function (name) {
      if (name === 'data-search' || name === 'data-sources') window.__archiveAttrReads += 1;
      return origGetAttr.call(this, name);
    };
  });
  await page.locator('#archiveSearch').fill('netscaler');
  await expect(page.locator('#archiveIssues > li:visible')).toHaveCount(1);
  expect(await page.evaluate(() => window.__archiveAttrReads)).toBe(0);
  expect(runtimeFailures).toEqual([]);
});

test('surface framing, concentric radii, de-chromed passive metadata, and dateline layout hold across viewports and themes', async ({ page }) => {
  const { renderArchiveIndex } = require('../../scripts/digest-archive');
  const { buildExploitationSignals } = require('../../scripts/exploitation-signals');
  const runtimeFailures = observeRuntimeFailures(page);

  const generatedAt = new Date('2026-10-19T12:00:00.000Z');
  const fixtureArticles = [
    {
      title: 'NetScaler CVE-2026-59310 actively exploited in the wild',
      link: 'https://publisher.example/netscaler-59310',
      date: '2026-10-19T11:30:00.000Z',
      source: 'Unit 42',
      summary: 'Active exploitation reported for CVE-2026-59310 on exposed enterprise appliances.',
    },
    {
      title: 'Second publisher confirms CVE-2026-59310 exploitation',
      link: 'https://publisher.example/netscaler-59310-second',
      date: '2026-10-19T11:00:00.000Z',
      source: 'Bleeping Computer',
      summary: 'Active exploitation reported for CVE-2026-59310 with public proof-of-concept.',
    },
    {
      title: 'General community awareness notes',
      link: 'https://publisher.example/general-notes',
      date: '2026-10-19T10:00:00.000Z',
      source: 'Example News',
      summary: 'Weekly round-up for security practitioners.',
    },
  ];
  const signals = buildExploitationSignals({ newsItems: fixtureArticles, generatedAt });
  const discoveryLeads = {
    schema_version: 1,
    contract: 'cve-discovery-leads',
    contract_version: 1,
    generated_at: generatedAt.toISOString(),
    issue_date: '2026-10-19',
    cve_leads: [
      {
        cve_id: 'CVE-2026-59310',
        leads: [
          {
            url: 'https://advisory.example/cve-2026-59310',
            domain: 'advisory.example',
            label: 'Vendor advisory',
            lead_kind: 'vendor_advisory_or_waf',
          },
        ],
      },
    ],
  };
  const digestHtml = generateHTML(fixtureArticles, {
    generatedAt,
    exploitationSignals: signals,
    cveDiscoveryLeads: discoveryLeads,
    retainedIssueDates: ['2026-10-18', '2026-10-19'],
    sourceHealth: [
      { name: 'Unit 42', itemCount: 1, lastContributedAt: '2026-10-19T11:30:00.000Z' },
      { name: 'Bleeping Computer', itemCount: 1, lastContributedAt: '2026-10-19T11:00:00.000Z' },
      { name: 'Example News', itemCount: 1, lastContributedAt: '2026-10-19T10:00:00.000Z' },
      { name: 'Quiet Source', itemCount: 0, lastContributedAt: '2026-10-12T10:00:00.000Z' },
    ],
  });

  await page.route('http://127.0.0.1:4173/surface-geometry', (route) => route.fulfill({
    contentType: 'text/html',
    body: digestHtml,
  }));
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('http://127.0.0.1:4173/surface-geometry');

  await page.locator('.source-coverage-summary').click();
  await page.locator('.digest-legend-summary').click();
  // Trigger filter insights and active filter chip via source button click.
  const firstSourceBtn = page.locator('.source-count').first();
  const sourceBtnBefore = await firstSourceBtn.evaluate((el) => {
    const style = getComputedStyle(el);
    return {
      bg: style.backgroundColor,
      borderWidth: style.borderTopWidth,
      borderRadius: style.borderRadius,
      tabular: style.fontVariantNumeric,
    };
  });
  expect(sourceBtnBefore.bg).toBe('rgba(0, 0, 0, 0)');
  expect(sourceBtnBefore.borderWidth).toBe('1px');
  expect(sourceBtnBefore.borderRadius).toBe('4px');
  expect(sourceBtnBefore.tabular).toContain('tabular-nums');

  await firstSourceBtn.click();
  await expect(firstSourceBtn).toHaveAttribute('aria-pressed', 'true');
  const pressedStyle = await firstSourceBtn.evaluate((el) => {
    const style = getComputedStyle(el);
    return { bg: style.backgroundColor, color: style.color, borderColor: style.borderTopColor };
  });
  expect(pressedStyle.bg).not.toBe('rgba(0, 0, 0, 0)');
  expect(pressedStyle.bg).toBe(pressedStyle.borderColor);
  // Clear filter so both escalated and monitor handoff cues are visible for inspection.
  await page.locator('#resetFilters').click();
  await page.locator('#search').fill('CVE-2026-59310');
  await expect(page.locator('#filterInsights')).toBeVisible();

  const digestMetrics = await page.evaluate(() => {
    const alphaOf = (color) => {
      const m = color.match(/rgba?\(\d+,\s*\d+,\s*\d+(?:,\s*([\d.]+))?\)/);
      return m ? (m[1] === undefined ? 1 : Number(m[1])) : null;
    };
    const styleOf = (sel) => {
      const el = document.querySelector(sel);
      if (!el) return null;
      const s = getComputedStyle(el);
      return {
        bg: s.backgroundColor,
        bgAlpha: alphaOf(s.backgroundColor),
        color: s.color,
        fontWeight: Number(s.fontWeight),
        borderTopWidth: s.borderTopWidth,
        borderTopStyle: s.borderTopStyle,
        borderInlineStartWidth: s.borderInlineStartWidth,
        borderRadius: s.borderRadius,
        tabular: s.fontVariantNumeric,
      };
    };

    const actionsRect = document.querySelector('.source-coverage-actions').getBoundingClientRect();
    const legendRect = document.querySelector('.digest-legend').getBoundingClientRect();
    const dateline = document.querySelector('.issue-dateline');

    return {
      bodyBg: getComputedStyle(document.body).backgroundColor,
      datelineHasBoth: Boolean(dateline?.querySelector('.issue-strip') && dateline?.querySelector('.issue-trail')),
      legendBelowActions: legendRect.top >= actionsRect.bottom - 1,
      outerCards: {
        dateline: styleOf('.issue-dateline'),
        newsItem: styleOf('.news-item'),
        operatorLane: styleOf('.operator-lane'),
        sourceCoverageBody: styleOf('.source-coverage-body'),
        filterInsights: styleOf('#filterInsights'),
        exploitationBody: styleOf('.exploitation-signals-body'),
      },
      innerControls: {
        search: styleOf('.search'),
        select: styleOf('.select'),
        btn: styleOf('.btn'),
        severity: styleOf('.severity'),
        exploitationTier: styleOf('.exploitation-tier'),
        activeFilterChip: styleOf('.active-filter-chip'),
      },
      passiveSurfaces: {
        issueStat: styleOf('.issue-stat'),
        feedLinkCount: styleOf('.feed-link-count'),
        sourceHealthSpan: styleOf('.source-health-summary span'),
        sourceSignalChip: styleOf('.source-signal-chip'),
        handoffLegendChip: styleOf('.handoff-cue-legend-chip'),
        exploitationPill: styleOf('.exploitation-signal-pill'),
        exploitationLead: styleOf('.exploitation-signal-lead'),
        facetChip: styleOf('.facet-row .chip'),
        filterInsightChip: styleOf('.filter-insight-chip'),
        activeHandoffCue: styleOf('.handoff-cue[data-handoff-cue="SentryInsight: incident watch"]'),
        monitorHandoffCue: styleOf('.handoff-cue[data-handoff-cue="SentryInsight: monitor"]'),
      },
    };
  });

  // Warm-stone light palette (#f6f5f1 = rgb(246, 245, 241), #fcfbf8 = rgb(252, 251, 248)).
  expect(digestMetrics.bodyBg).toBe('rgb(246, 245, 241)');
  expect(digestMetrics.outerCards.newsItem.bg).toBe('rgb(252, 251, 248)');
  expect(digestMetrics.datelineHasBoth).toBe(true);
  expect(digestMetrics.legendBelowActions).toBe(true);

  // Outer cards: 1px solid hairline + 8px radius.
  for (const [name, style] of Object.entries(digestMetrics.outerCards)) {
    expect(style, `${name} must exist`).not.toBeNull();
    expect(style.borderTopWidth, `${name} border width`).toBe('1px');
    expect(style.borderTopStyle, `${name} border style`).toBe('solid');
    expect(style.borderRadius, `${name} border radius`).toBe('8px');
  }
  expect(digestMetrics.outerCards.operatorLane.borderInlineStartWidth).toBe('3px');

  // Inner controls & status badges: 4px radius; semantic status badges retain filled backgrounds.
  for (const [name, style] of Object.entries(digestMetrics.innerControls)) {
    expect(style, `${name} must exist`).not.toBeNull();
    expect(style.borderRadius, `${name} border radius`).toBe('4px');
  }
  expect(digestMetrics.innerControls.severity.bgAlpha).toBeGreaterThan(0);
  expect(digestMetrics.innerControls.exploitationTier.bgAlpha).toBeGreaterThan(0);

  // Passive surfaces: zero gray pill fills; muted monitor fallback cue; tabular numerals on counts.
  for (const [name, style] of Object.entries(digestMetrics.passiveSurfaces)) {
    expect(style, `${name} must exist`).not.toBeNull();
    expect(style.bgAlpha, `${name} must be de-chromed (transparent background)`).toBe(0);
  }
  expect(digestMetrics.passiveSurfaces.monitorHandoffCue.fontWeight).toBeLessThan(
    digestMetrics.passiveSurfaces.activeHandoffCue.fontWeight,
  );
  expect(digestMetrics.passiveSurfaces.monitorHandoffCue.color).not.toBe(
    digestMetrics.passiveSurfaces.activeHandoffCue.color,
  );
  for (const key of ['issueStat', 'feedLinkCount', 'sourceHealthSpan', 'exploitationPill', 'filterInsightChip']) {
    expect(digestMetrics.passiveSurfaces[key].tabular, `${key} tabular-nums`).toContain('tabular-nums');
  }

  // Verify dark deep-slate theme (#0c1220 = rgb(12, 18, 32), #111827 = rgb(17, 24, 39)).
  await page.locator('#themeToggle').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  const darkColors = await page.evaluate(() => ({
    bodyBg: getComputedStyle(document.body).backgroundColor,
    cardBg: getComputedStyle(document.querySelector('.news-item')).backgroundColor,
  }));
  expect(darkColors.bodyBg).toBe('rgb(12, 18, 32)');
  expect(darkColors.cardBg).toBe('rgb(17, 24, 39)');

  // Verify 320px narrow mobile viewport has zero overflow even with Source coverage + Digest legend open.
  await page.setViewportSize({ width: 320, height: 844 });
  const narrowOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(narrowOverflow).toBeLessThanOrEqual(1);

  // Verify archive index concentric 8px/4px radii and de-chromed archive counts & CVE tokens.
  const archiveHtml = renderArchiveIndex([
    {
      issue_date: '2026-10-19',
      article_count: 14,
      sources: ['Unit 42', 'Bleeping Computer'],
      cves: ['CVE-2026-59310', 'CVE-2026-88779'],
      headlines: ['NetScaler CVE-2026-59310 actively exploited'],
    },
  ]);
  await page.route('http://127.0.0.1:4173/archive-surface-geometry', (route) => route.fulfill({
    contentType: 'text/html',
    body: archiveHtml,
  }));
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('http://127.0.0.1:4173/archive-surface-geometry');
  const archiveMetrics = await page.evaluate(() => {
    const styleOf = (sel) => {
      const s = getComputedStyle(document.querySelector(sel));
      return {
        bg: s.backgroundColor,
        borderTopWidth: s.borderTopWidth,
        borderRadius: s.borderRadius,
        tabular: s.fontVariantNumeric,
      };
    };
    return {
      controls: styleOf('.archive-controls'),
      search: styleOf('.archive-search'),
      item: styleOf('.archive-issue-item'),
      count: styleOf('.archive-issue-count'),
      cve: styleOf('.archive-cve-badge'),
    };
  });
  expect(archiveMetrics.controls.borderRadius).toBe('8px');
  expect(archiveMetrics.controls.borderTopWidth).toBe('1px');
  expect(archiveMetrics.search.borderRadius).toBe('4px');
  expect(archiveMetrics.item.borderRadius).toBe('8px');
  expect(archiveMetrics.item.borderTopWidth).toBe('1px');
  expect(archiveMetrics.count.bg).toBe('rgba(0, 0, 0, 0)');
  expect(archiveMetrics.count.tabular).toContain('tabular-nums');
  expect(archiveMetrics.cve.bg).toBe('rgba(0, 0, 0, 0)');
  expect(archiveMetrics.cve.tabular).toContain('tabular-nums');
  expect(runtimeFailures).toEqual([]);
});

test('card typography proportion and standardized top-band vertical rhythm hold on desktop and narrow mobile', async ({ page }) => {
  const { buildExploitationSignals } = require('../../scripts/exploitation-signals');
  const runtimeFailures = observeRuntimeFailures(page);
  const generatedAt = new Date('2026-10-19T12:00:00.000Z');
  const fixtureArticles = [
    {
      title: 'NetScaler CVE-2026-59310 actively exploited in the wild',
      link: 'https://publisher.example/netscaler-59310',
      date: '2026-10-19T11:30:00.000Z',
      source: 'Unit 42',
      summary: 'Active exploitation reported for CVE-2026-59310 on exposed enterprise appliances across multiple regions. Responders have shared updated detection rules, mitigation guidance, and forensic triage notes for affected administrators.',
    },
    {
      title: 'Second publisher confirms CVE-2026-59310 exploitation',
      link: 'https://publisher.example/netscaler-59310-second',
      date: '2026-10-19T11:00:00.000Z',
      source: 'Bleeping Computer',
      summary: 'Active exploitation reported for CVE-2026-59310 with public proof-of-concept.',
    },
  ];
  const signals = buildExploitationSignals({ newsItems: fixtureArticles, generatedAt });
  const html = generateHTML(fixtureArticles, {
    generatedAt,
    exploitationSignals: signals,
    retainedIssueDates: ['2026-10-18', '2026-10-19'],
  });

  await page.route('http://127.0.0.1:4173/typography-rhythm', (route) => route.fulfill({
    contentType: 'text/html',
    body: html,
  }));
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('http://127.0.0.1:4173/typography-rhythm');

  const measureTypographyAndRhythm = () => page.evaluate(() => {
    const parseRgb = (value) => {
      const m = value.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
      return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : null;
    };
    const blend = (fg, bg, opacity) => fg.map((c, idx) => (c * opacity) + (bg[idx] * (1 - opacity)));
    const relLum = (rgb) => {
      const lin = rgb.map((c) => {
        const s = c / 255;
        return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
      });
      return (0.2126 * lin[0]) + (0.7152 * lin[1]) + (0.0722 * lin[2]);
    };
    const contrastRatio = (fg, bg) => {
      const l1 = relLum(fg);
      const l2 = relLum(bg);
      return Number(((Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)).toFixed(2));
    };

    const bodyStyle = getComputedStyle(document.body);
    const titleStyle = getComputedStyle(document.querySelector('.news-title'));
    const summaryEl = document.querySelector('p.news-summary:not(.summary-full)');
    const summaryStyle = getComputedStyle(summaryEl);
    const toggleEl = document.querySelector('.summary-toggle');
    const toggleStyle = getComputedStyle(toggleEl);
    const cardBg = parseRgb(getComputedStyle(document.querySelector('.news-item')).backgroundColor);
    const effectiveSummaryFg = blend(parseRgb(summaryStyle.color), cardBg, Number(summaryStyle.opacity));

    const bands = [
      '.issue-dateline',
      '#advancedFilters',
      '.source-coverage',
      '.exploitation-signals',
      '.operator-scan',
      '.news-container',
    ].map((sel) => {
      const el = document.querySelector(sel);
      const rect = el.getBoundingClientRect();
      return {
        sel,
        marginTop: getComputedStyle(el).marginTop,
        top: rect.top,
        bottom: rect.bottom,
      };
    });
    const gaps = [];
    for (let i = 1; i < bands.length; i += 1) {
      gaps.push({
        from: bands[i - 1].sel,
        to: bands[i].sel,
        gap: Math.round(bands[i].top - bands[i - 1].bottom),
        marginTop: bands[i].marginTop,
      });
    }

    return {
      bodyFontSize: bodyStyle.fontSize,
      titleFontSize: titleStyle.fontSize,
      titleFontWeight: Number(titleStyle.fontWeight),
      titleLetterSpacing: Number.parseFloat(titleStyle.letterSpacing),
      summaryFontSize: summaryStyle.fontSize,
      summaryLineHeight: Number.parseFloat(summaryStyle.lineHeight),
      toggleFontSize: toggleStyle.fontSize,
      toggleLineHeight: Number.parseFloat(toggleStyle.lineHeight),
      summaryContrast: contrastRatio(effectiveSummaryFg, cardBg),
      gaps,
    };
  });

  const lightMetrics = await measureTypographyAndRhythm();
  expect(lightMetrics.bodyFontSize).toBe('16px');
  expect(lightMetrics.titleFontSize).toBe('18px');
  expect(lightMetrics.titleFontWeight).toBe(600);
  expect(lightMetrics.titleLetterSpacing).toBeCloseTo(-0.18, 2);
  expect(lightMetrics.summaryFontSize).toBe('15px');
  expect(lightMetrics.summaryLineHeight).toBeCloseTo(23.25, 1);
  expect(lightMetrics.toggleFontSize).toBe('15px');
  expect(lightMetrics.toggleLineHeight).toBeCloseTo(23.25, 1);
  expect(lightMetrics.summaryContrast).toBeGreaterThanOrEqual(4.5);

  const expectedMargins = {
    '#advancedFilters': '12px',
    '.source-coverage': '12px',
    '.exploitation-signals': '12px',
    '.operator-scan': '12px',
    '.news-container': '16px',
  };
  for (const entry of lightMetrics.gaps) {
    const expectedPx = Number.parseInt(expectedMargins[entry.to], 10);
    expect(entry.marginTop, `${entry.to} margin-top`).toBe(expectedMargins[entry.to]);
    expect(entry.gap, `gap ${entry.from} -> ${entry.to}`).toBe(expectedPx);
  }

  // Verify dark mode summary contrast stays well above WCAG AA.
  await page.locator('#themeToggle').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  const darkMetrics = await measureTypographyAndRhythm();
  expect(darkMetrics.summaryContrast).toBeGreaterThanOrEqual(4.5);

  // Verify mobile (390px and 320px) has zero overflow and non-overlapping top bands.
  for (const width of [390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    const mobileCheck = await page.evaluate(() => {
      const overflow = document.documentElement.scrollWidth - document.documentElement.clientWidth;
      const rects = ['.issue-dateline', '#advancedFilters', '.source-coverage', '.exploitation-signals', '.operator-scan', '.news-container']
        .map((sel) => document.querySelector(sel).getBoundingClientRect());
      let overlaps = 0;
      for (let i = 1; i < rects.length; i += 1) {
        if (rects[i].top < rects[i - 1].bottom - 1) overlaps += 1;
      }
      return { overflow, overlaps };
    });
    expect(mobileCheck.overflow, `mobile overflow at ${width}px`).toBeLessThanOrEqual(1);
    expect(mobileCheck.overlaps, `mobile band overlaps at ${width}px`).toBe(0);
  }
  expect(runtimeFailures).toEqual([]);
});
