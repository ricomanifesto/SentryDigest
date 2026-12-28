const { emittedOrigin } = require('../../scripts/public-site');
const fs = require('node:fs');
const path = require('node:path');
const { expect, test } = require('@playwright/test');
const { captureFullPage } = require('./full-page-screenshot');
const { generateHTML } = require('../../scripts/render-news-html');
const { renderArchivePage } = require('../../scripts/digest-archive');
const { assertInsightSyncContext } = require('../../scripts/insight-sync-context');

const screenshotDirectory = path.join(process.cwd(), 'test-results/screenshots');
const retainedContextFixture = path.join(process.cwd(), 'test-results/retained-context.html');
const staleContextFixture = path.join(process.cwd(), 'test-results/stale-context.html');
const cadenceFixture = path.join(process.cwd(), 'test-results/cadence.html');
const summaryBehaviorFixture = path.join(process.cwd(), 'test-results/summary-behavior.html');

async function gotoFixture(page, fixture, hash = '') {
  const url = `http://127.0.0.1:4173/test-results/${path.basename(fixture)}`;
  await page.route(url, (route) => route.fulfill({ path: fixture, contentType: 'text/html' }));
  return page.goto(`${url}${hash ? `#${hash}` : ''}`);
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
  const baseContext = {
    schema_version: 2,
    checked_at: '2026-08-14T02:20:21.072Z',
    report_date: '2026-08-13',
    manifest_generated_at: '2026-08-13T21:54:18Z',
    report_url: 'https://ricomanifesto.github.io/SentryInsight/',
  };
  const renderFixture = (mode) => generateHTML(newsItems, {
    generatedAt: new Date('2026-08-14T02:20:21.072Z'),
    insightContext: { ...baseContext, mode },
    retainedIssueDates: ['2026-08-13', '2026-08-14'],
  }).replace('<head>', '<head>\n  <base href="../">');
  fs.writeFileSync(retainedContextFixture, renderFixture('retained'));
  fs.writeFileSync(staleContextFixture, renderFixture('stale'));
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

test('defaults to light when the operating system prefers dark', async ({ browser }) => {
  const context = await browser.newContext({ colorScheme: 'dark' });
  const page = await context.newPage();
  await page.setViewportSize({ width: 1440, height: 1000 });

  await page.goto('/');

  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await captureFullPage(page, path.join(screenshotDirectory, 'digest-desktop-light.png'));
  await page.locator('#themeToggle').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await context.close();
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
  await context.route('https://publisher.example/security-story', async (route) => {
    await route.fulfill({ status: 200, contentType: 'text/html', body: '<title>Publisher story</title>' });
  });
  const response = await gotoFixture(page, summaryBehaviorFixture);

  expect(response?.ok()).toBeTruthy();
  const continuation = page.locator('a.summary-continuation');
  await expect(continuation).toBeVisible();
  await expect(continuation).toHaveAccessibleName('Continue reading at Publisher Example');
  await expect(continuation).toHaveAttribute('href', 'https://publisher.example/security-story');
  const destinationPromise = context.waitForEvent('page');
  await continuation.click();
  const destination = await destinationPromise;
  await expect(destination).toHaveURL('https://publisher.example/security-story');
  await destination.close();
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

test('retained upstream context stays visible without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, locale: 'en-US', timezoneId: 'UTC' });
  const page = await context.newPage();
  const runtimeFailures = observeRuntimeFailures(page);
  const response = await gotoFixture(page, retainedContextFixture);

  expect(response?.ok()).toBeTruthy();
  const contextLine = page.locator('.insight-context[data-context-mode="retained"]');
  await expect(contextLine).toBeVisible();
  await expect(contextLine).toContainText('SentryInsight context retained as of');
  await expect(contextLine.locator('time')).toContainText('UTC');
  const reportLink = contextLine.locator('a.insight-context-link');
  await expect(reportLink).toHaveAttribute('href', emittedOrigin('SentryInsight'));
  await expect(reportLink).toHaveAttribute('rel', 'noopener noreferrer');
  expect(runtimeFailures).toEqual([]);
  await context.close();
});

test('first degraded day stays actionable without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, locale: 'en-US', timezoneId: 'UTC' });
  const page = await context.newPage();
  const runtimeFailures = observeRuntimeFailures(page);
  const response = await gotoFixture(page, staleContextFixture);

  expect(response?.ok()).toBeTruthy();
  const contextLine = page.locator('.insight-context[data-context-mode="stale"]');
  await expect(contextLine).toBeVisible();
  await expect(contextLine).toContainText('is stale; CVE handoffs use the first-mentioned CVE');
  await expect(contextLine.locator('a.insight-context-link')).toHaveAttribute(
    'href',
    emittedOrigin('SentryInsight'),
  );
  expect(runtimeFailures).toEqual([]);
  await captureFullPage(page, path.join(screenshotDirectory, 'digest-stale-context.png'));
  await context.close();
});

for (const provenance of ['retained', 'production']) {
  test(`dated digest context resolves stable item links without JavaScript (${provenance} provenance)`, async ({ browser }) => {
    const archiveRoot = path.join(process.cwd(), 'archive');
    const issueDate = fs.readdirSync(archiveRoot)
      .filter((name) => /^\d{4}-\d{2}-\d{2}$/.test(name))
      .sort()
      .at(-1);
    const manifest = JSON.parse(
      fs.readFileSync(path.join(archiveRoot, issueDate, 'index.json'), 'utf8')
    );
    let readerPath = `/archive/${issueDate}/`;
    if (provenance === 'production') {
      // Exercise a newly generated production-origin stamp even while the
      // committed archive retains its original legacy provenance. Never edit it.
      manifest.insight_context = {
        schema_version: 2,
        mode: 'retained',
        checked_at: manifest.generated_at,
        report_date: manifest.issue_date,
        manifest_generated_at: manifest.generated_at,
        report_url: emittedOrigin('SentryInsight'),
      };
      readerPath = '/test-results/production-archive.html';
      fs.writeFileSync(path.join(process.cwd(), readerPath.slice(1)),
        renderArchivePage(manifest).replace('<head>', `<head>\n  <base href="/archive/${issueDate}/">`));
    }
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
    const response = provenance === 'production'
      ? await gotoFixture(page, path.join(process.cwd(), readerPath.slice(1)), article.id)
      : await page.goto(`http://127.0.0.1:4173${readerPath}#${article.id}`);

    expect(response?.ok()).toBeTruthy();
    await expect(page.locator(`#${article.id}`)).toBeVisible();
    await expect(page.locator(`#${article.id} a`).first()).toHaveAttribute('href', article.link);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflow).toBeLessThanOrEqual(1);
    expect(runtimeFailures).toEqual([]);
    await captureFullPage(page, path.join(screenshotDirectory, `digest-archive-${provenance}-mobile.png`));
    await context.close();
  });
}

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

test('rendered template applies tabular-nums, icon dimensions, decorative SVG hygiene, and zero-churn pre-indexed filtering', async ({ page }) => {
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

  // Explicit icon dimensions, decorative search SVG hygiene, and no redundant card data-title/data-summary.
  await expect(page.locator('.brand img')).toHaveAttribute('width', '28');
  await expect(page.locator('.brand img')).toHaveAttribute('height', '28');
  await expect(page.locator('.search svg')).toHaveAttribute('aria-hidden', 'true');
  const redundantAttrs = await page.locator('article.news-item[data-title], article.news-item[data-summary]').count();
  expect(redundantAttrs).toBe(0);

  // Computed font-variant-numeric: tabular-nums on numeric counters, age chips, and signal pills.
  const tabularChecks = await page.evaluate(() => {
    const selectors = ['#stats', '.operator-lane-count', '.age-chip', '.exploitation-signal-pill'];
    return selectors.map((sel) => {
      const el = document.querySelector(sel);
      return { sel, found: Boolean(el), value: el ? getComputedStyle(el).fontVariantNumeric : null };
    });
  });
  for (const check of tabularChecks) {
    expect(check.found, `expected selector ${check.sel}`).toBe(true);
    expect(check.value, `expected tabular-nums on ${check.sel}`).toContain('tabular-nums');
  }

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

  // Archive index zero-churn filtering & icon/tabular-nums check.
  const archiveHtml = renderArchiveIndex([
    { issue_date: '2026-10-18', article_count: 10, sources: ['Unit 42'], cves: ['CVE-2026-59310'], headlines: ['NetScaler zero-day update'] },
    { issue_date: '2026-10-19', article_count: 12, sources: ['Bleeping Computer'], cves: [], headlines: ['Governance briefing'] },
  ]);
  await page.route('http://127.0.0.1:4173/archive-precision-fixture', (route) => route.fulfill({
    contentType: 'text/html',
    body: archiveHtml,
  }));
  await page.goto('http://127.0.0.1:4173/archive-precision-fixture');
  await expect(page.locator('.brand img')).toHaveAttribute('width', '28');
  await expect(page.locator('.brand img')).toHaveAttribute('height', '28');
  const archiveStatusFont = await page.locator('#archiveFilterStatus').evaluate((el) => getComputedStyle(el).fontVariantNumeric);
  expect(archiveStatusFont).toContain('tabular-nums');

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
