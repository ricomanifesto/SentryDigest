const { emittedOrigin } = require('../../scripts/public-site');
const fs = require('node:fs');
const path = require('node:path');
const { test, expect } = require('@playwright/test');
const { captureFullPage } = require('./full-page-screenshot');
const { generateHTML } = require('../../scripts/render-news-html');
const { renderArchivePage, renderArchiveIndex } = require('../../scripts/digest-archive');
const { articleFragment } = require('../../scripts/reporting-identity');

const dates = ['2026-10-03', '2026-10-04', '2026-10-05'];
const articles = [
  { title: 'NetScaler CVE-2026-88779 actively exploited', summary: 'Incident response teams investigate stolen credentials.', link: 'https://publisher.example/netscaler', date: '2026-10-04T13:00:00Z', source: 'Example' },
  { title: 'tenfold Identity Governance adds features', summary: 'Governance tools update.', link: 'https://publisher.example/tenfold', date: '2026-10-04T12:00:00Z', source: 'Example' },
  { title: 'Other incident CVE-2026-11111 actively exploited', summary: 'Incident response investigation.', link: 'https://publisher.example/other', date: '2026-10-04T11:00:00Z', source: 'Other' },
];
const generatedAt = new Date('2026-10-05T09:00:00Z');

async function readerFixtures(context) {
  await context.route(/^http:\/\/127\.0\.0\.1:4173\/(?:\?.*)?$/,  route => route.fulfill({ contentType: 'text/html', body: generateHTML(articles, {
    insightContext: { mode: 'current', manifest_generated_at: '2026-10-05T08:30:00Z', edition_verified: true },
    generatedAt, retainedIssueDates: dates, currentInsightCves: ['CVE-2026-88779', 'CVE-2026-11111'],
  }) }));
  await context.route('http://127.0.0.1:4173/archive/', route => route.fulfill({ contentType: 'text/html', body: renderArchiveIndex(dates.map(issue_date => ({ issue_date, article_count: 3 }))) }));
  await context.route(/\/archive\/2026-10-0[345]\//, route => {
    const date = new URL(route.request().url()).pathname.split('/')[2];
    return route.fulfill({ contentType: 'text/html', body: renderArchivePage({ schema_version: 1, issue_date: date, generated_at: `${date}T15:00:00Z`, articles: articles.map(article => ({ ...article, id: articleFragment(article.link) })) }, dates) });
  });
}

test('the saved theme needs only the start of the page', async ({ context, page }) => {
  const articlesWithIds = articles.map(article => ({ ...article, id: articleFragment(article.link) }));
  const pages = {
    digest: generateHTML(articles, { generatedAt }),
    archive: renderArchiveIndex(dates.map(issue_date => ({ issue_date, article_count: 3 }))),
    issue: renderArchivePage({ schema_version: 1, issue_date: dates[1], generated_at: generatedAt.toISOString(), articles: articlesWithIds }, dates),
  };
  await context.addInitScript(() => localStorage.setItem('sentrydigest:theme', 'dark'));
  for (const [name, html] of Object.entries(pages)) {
    // Serve the header, but none of the stories or issues.
    const [start, ...rest] = html.split('<main');
    expect(rest, name).toHaveLength(1);
    await context.route(`http://127.0.0.1:4173/partial-${name}`, route => route.fulfill({ contentType: 'text/html', body: start }));
    await page.goto(`/partial-${name}`);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('html'), name).toHaveAttribute('data-theme', 'dark');
    await expect(page.locator('meta[name="theme-color"]'), name).toHaveAttribute('content', '#0c1220');
  }
});

for (const width of [1440, 390]) {
  test(`theme and reader interactions survive archive navigation at ${width}px`, async ({ context, page }) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.setViewportSize({ width, height: 900 });
    await readerFixtures(context);
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#0c1220');
    await page.locator('#search').fill('NetScaler');
    await expect(page.locator('article.news-item:visible')).toHaveCount(1);
    await expect(page).toHaveURL(/q=NetScaler/);
    await page.locator('#themeToggle').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#f6f5f1');
    await page.locator('.previous-issues').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#f6f5f1');
    await page.getByRole('link', { name: 'October 4, 2026', exact: true }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#f6f5f1');
    await expect(page.locator('.subtitle')).toHaveText('Digest for October 4, 2026');
    await expect(page.locator('.brand img')).toBeVisible();
    await expect.poll(() => page.locator('.brand img').evaluate(img => img.complete && img.naturalWidth > 0)).toBe(true);
    await page.locator('#search').fill('missing result');
    await expect(page.locator('#emptyFilteredState')).toBeVisible();
    await page.locator('#emptyResetFilters').click();
    await expect(page.locator('#search')).toBeFocused();
    await expect(page.locator('article.news-item:visible')).toHaveCount(3);
    await page.locator('#sourceFilter').selectOption('Other');
    await expect(page.locator('article.news-item:visible')).toHaveCount(1);
    await page.locator('#resetFilters').click();
    await page.locator('#search').fill('NetScaler');
    await expect(page.locator('article.news-item:visible')).toHaveCount(1);
    await page.getByRole('button', { name: 'Clear Search: NetScaler filter' }).click();
    await expect(page.locator('article.news-item:visible')).toHaveCount(3);
    await expect(page.locator('a[rel="prev"]')).toContainText('Previous issue');
    await page.locator('a[rel="next"]').click();
    await expect(page.locator('.subtitle')).toHaveText('Digest for October 5, 2026');
    await expect(page.locator('a[rel="next"]')).toHaveCount(0);
    await page.goBack();
    await page.goBack();
    await page.goBack();
    await expect(page.locator('#search')).toHaveValue('NetScaler');
    await expect(page.locator('article.news-item:visible')).toHaveCount(1);
    await page.goto('/archive/2026-10-04/');
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(1);
    fs.mkdirSync(path.join(process.cwd(), 'test-results/screenshots'), { recursive: true });
    await captureFullPage(page, `test-results/screenshots/archive-reader-${width}.png`);
    expect(errors).toEqual([]);
  });
}

test('filtered lane follows the visible CVE and general destinations disclose their scope', async ({ context, page }) => {
  await readerFixtures(context);
  await page.goto('/');
  const lane = page.locator('[data-lane-cue="SentryInsight: incident watch"]');
  await expect(lane.locator('[data-lane-destination]')).toHaveAttribute('href', /#cve-2026-88779$/);
  await page.locator('#search').fill('Other incident');
  await expect(lane.locator('[data-lane-destination]')).toHaveAttribute('href', /#cve-2026-11111$/);
  await expect(lane.locator('[data-lane-destination]')).toContainText('CVE analysis: CVE-2026-11111');
  const editionUrl = `${emittedOrigin('SentryInsight')}reports/2026-10-05T083000Z.html`;
  await context.route(editionUrl, route => route.fulfill({ contentType: 'text/html', body: '<h1 id="cve-2026-11111">Matching finding</h1>' }));
  const findingOpened = context.waitForEvent('page');
  await lane.locator('[data-lane-destination]').click();
  const finding = await findingOpened;
  await expect(finding).toHaveURL(`${editionUrl}#cve-2026-11111`);
  await expect(finding.locator('#cve-2026-11111')).toBeVisible();
  await finding.close();
  await page.locator('#resetFilters').click();
  await page.locator('#search').fill('tenfold');
  const grc = page.locator(`article.news-item:visible a.handoff-cue[href="${emittedOrigin('GRCInsight')}"]`);
  await expect(grc).toContainText('general report');
  await context.route(emittedOrigin('GRCInsight'), route => route.fulfill({ contentType: 'text/html', body: '<h1>General report</h1>' }));
  const opened = context.waitForEvent('page');
  await grc.click();
  const destination = await opened;
  await expect(destination).toHaveURL(emittedOrigin('GRCInsight'));
  await destination.close();
  await page.locator('#search').fill('no such article');
  await expect(lane.locator('[data-lane-destination]')).not.toHaveAttribute('href');
});

test('retained issue keeps source, full summary, identity and adjacent links without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  await readerFixtures(context);
  const page = await context.newPage();
  await page.goto(`/archive/2026-10-04/#${articleFragment(articles[0].link)}`);
  const card = page.locator(`#${articleFragment(articles[0].link)}`);
  await expect(card).toBeVisible();
  await expect(card.locator('.news-title a')).toHaveAttribute('href', articles[0].link);
  await expect(card.locator('.news-summary')).toHaveText(articles[0].summary);
  await page.locator('a[rel="prev"]').click();
  await expect(page.locator('.subtitle')).toHaveText('Digest for October 3, 2026');
  await context.close();
});

const enrichedArchiveIssues = [
  {
    issue_date: '2026-10-03',
    article_count: 2,
    sources: ['Bleeping Computer', 'Unit 42'],
    cves: ['CVE-2026-11111'],
    headlines: ['Gateway zero-day CVE-2026-11111 under active scan', 'Ransomware group targets healthcare'],
  },
  {
    issue_date: '2026-10-04',
    article_count: 3,
    sources: ['Cloudflare Security', 'Example'],
    cves: ['CVE-2026-88779'],
    headlines: ['NetScaler CVE-2026-88779 actively exploited', 'Workers OIDC token isolation'],
  },
  {
    issue_date: '2026-10-05',
    article_count: 2,
    sources: ['Unit 42', 'Wiz Research'],
    cves: ['CVE-2026-55555'],
    headlines: ['Kubernetes RBAC privilege escalation advisory', 'Cloud identity chain hardening'],
  },
];

async function enrichedArchiveFixtures(context) {
  const html = renderArchiveIndex(enrichedArchiveIssues);
  await context.route(/^http:\/\/127\.0\.0\.1:4173\/archive\/(?:\?.*)?$/, route =>
    route.fulfill({ contentType: 'text/html', body: html }),
  );
  await context.route(/\/archive\/2026-10-0[345]\//, route => {
    const date = new URL(route.request().url()).pathname.split('/')[2];
    return route.fulfill({
      contentType: 'text/html',
      body: renderArchivePage({
        schema_version: 1,
        issue_date: date,
        generated_at: `${date}T15:00:00Z`,
        articles: articles.map(article => ({ ...article, id: articleFragment(article.link) })),
      }, dates),
    });
  });
}

for (const width of [1280, 375]) {
  test(`archive index filters locally by headline, CVE, source, URL state, and theme at ${width}px`, async ({ context, page }) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.setViewportSize({ width, height: 900 });
    await enrichedArchiveFixtures(context);
    const requests = [];
    page.on('request', request => {
      if (['fetch', 'xhr'].includes(request.resourceType())) requests.push(request.url());
    });

    // Initial URL hydration via ?q=...&source=...
    await page.goto('/archive/?q=cve-2026-88779&source=Cloudflare+Security');
    await expect(page.locator('#archiveSearch')).toHaveValue('cve-2026-88779');
    await expect(page.locator('#archiveSourceFilter')).toHaveValue('Cloudflare Security');
    await expect(page.locator('#archiveIssues > li.archive-issue-item:visible')).toHaveCount(1);
    await expect(page.locator('#archiveIssues > li.archive-issue-item:visible')).toHaveAttribute('data-issue-date', '2026-10-04');
    await expect(page.locator('#archiveFilterStatus')).toHaveText('Showing 1 of 3 retained issues.');

    // Reset restores all issues, clears URL params, and moves focus to #archiveSearch
    await page.locator('#archiveResetFilters').click();
    await expect(page.locator('#archiveSearch')).toBeFocused();
    await expect(page.locator('#archiveIssues > li.archive-issue-item:visible')).toHaveCount(3);
    await expect(page.locator('#archiveFilterStatus')).toContainText('Filters reset. Showing 3 of 3 retained issues.');
    expect(new URL(page.url()).search).toBe('');

    // Headline keyword search
    await page.locator('#archiveSearch').fill('Kubernetes');
    await expect(page.locator('#archiveIssues > li.archive-issue-item:visible')).toHaveCount(1);
    await expect(page.locator('#archiveIssues > li.archive-issue-item:visible')).toHaveAttribute('data-issue-date', '2026-10-05');
    await expect(page).toHaveURL(/q=Kubernetes/);

    // Source dropdown filter + empty match recovery panel
    await page.locator('#archiveSourceFilter').selectOption('Cloudflare Security');
    await expect(page.locator('#archiveIssues > li.archive-issue-item:visible')).toHaveCount(0);
    await expect(page.locator('#archiveEmptyFiltered')).toBeVisible();
    await expect(page.locator('#archiveFilterStatus')).toContainText('Showing 0 of 3 retained issues.');
    await page.locator('#archiveEmptyResetFilters').click();
    await expect(page.locator('#archiveSearch')).toBeFocused();
    await expect(page.locator('#archiveEmptyFiltered')).toBeHidden();
    await expect(page.locator('#archiveIssues > li.archive-issue-item:visible')).toHaveCount(3);

    // Source-only filter matches multiple issues
    await page.locator('#archiveSourceFilter').selectOption('Unit 42');
    await expect(page.locator('#archiveIssues > li.archive-issue-item:visible')).toHaveCount(2);
    await expect(page).toHaveURL(/source=Unit\+42|source=Unit%2042/);
    await page.locator('#archiveResetFilters').click();

    // Unknown ?source= parameter clamps cleanly to All sources without blanking the select
    await page.goto('/archive/?source=Unknown+Feed');
    await expect(page.locator('#archiveSourceFilter')).toHaveValue('');
    expect(await page.locator('#archiveSourceFilter').evaluate(el => el.selectedIndex)).toBe(0);
    await expect(page.locator('#archiveIssues > li.archive-issue-item:visible')).toHaveCount(3);
    await expect(page.locator('#archiveFilterStatus')).toHaveText('Showing 3 of 3 retained issues.');
    expect(requests, 'archive filters must use the delivered issue data').toEqual([]);

    // Check zero horizontal overflow in both light and dark themes
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(1);
    await page.locator('#themeToggle').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(1);
    expect(errors).toEqual([]);
  });
}

test('archive index remains readable and navigable without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  await enrichedArchiveFixtures(context);
  const page = await context.newPage();
  await page.goto('/archive/');
  await expect(page.locator('#archiveIssues > li.archive-issue-item')).toHaveCount(3);
  await expect(page.locator('#archiveEmptyFiltered')).toBeHidden();
  await page.getByRole('link', { name: 'October 4, 2026', exact: true }).click();
  await expect(page.locator('.subtitle')).toHaveText('Digest for October 4, 2026');
  await context.close();
});
