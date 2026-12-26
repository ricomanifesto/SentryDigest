const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');

const { generateRSSFeed } = require('../scripts/generate-rss');
const {
  FEED_INFO_CONTRACT,
  FEED_INFO_SCHEMA_VERSION,
  RSS_CHANNEL_CONTRACT,
} = require('../scripts/generated-artifact-contracts');

test('generateRSSFeed writes explicit output paths without relying on repo globals', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sentrydigest-rss-'));
  const newsDataPath = path.join(tmpDir, 'news-data.json');
  const configPath = path.join(tmpDir, 'news-sources.json');
  const rssOutputPath = path.join(tmpDir, 'feed.xml');
  const feedInfoPath = path.join(tmpDir, 'feed-info.json');
  const writes = new Map();
  const originalWriteFileSync = fs.writeFileSync;

  fs.writeFileSync(
    newsDataPath,
    JSON.stringify([
      {
        title: 'Critical vendor patch released',
        summary: 'Patch guidance for an exploited product.',
        link: 'https://example.com/vendor-patch',
        source: 'Vendor Advisory',
        date: '2026-06-17T00:30:00.000Z',
      },
    ])
  );
  fs.writeFileSync(
    configPath,
    JSON.stringify({
      sources: [
        { name: 'Vendor Advisory', url: 'https://example.com/vendor-feed.xml', enabled: true, lastContributedAt: '2026-06-17T00:30:00.000Z' },
        { name: 'Quiet Feed', url: 'https://example.com/quiet.xml', enabled: true, lastContributedAt: '2026-06-01T09:00:00.000Z' },
        { name: 'Disabled Feed', enabled: false },
      ],
    })
  );

  fs.writeFileSync = (filePath, content) => {
    writes.set(filePath, String(content));
    return undefined;
  };

  try {
    const result = generateRSSFeed({
      newsDataPath,
      configPath,
      rssOutputPath,
      feedInfoPath,
      now: new Date('2026-06-17T01:00:00.000Z'),
      logger: { log() {}, error() {} },
    });

    assert.equal(result.itemCount, 1);
    assert.equal(result.feedInfo.lastUpdated, '2026-06-17T01:00:00.000Z');
    assert.equal(result.feedInfoPath, feedInfoPath);
    assert.equal(result.rssOutputPath, rssOutputPath);
    assert.match(writes.get(rssOutputPath), /<dc:date>2026-06-17<\/dc:date>/);
    const $rss = require('cheerio').load(writes.get(rssOutputPath), { xmlMode: true });
    assert.equal($rss('channel').children('dc\\:creator').first().text().trim(), RSS_CHANNEL_CONTRACT.creator);
    assert.equal($rss('channel > item').first().children('dc\\:creator').first().text().trim(), 'Vendor Advisory');
    const writtenFeedInfo = JSON.parse(writes.get(feedInfoPath));
    assert.equal(writtenFeedInfo.schema_version, FEED_INFO_SCHEMA_VERSION);
    assert.equal(writtenFeedInfo.schema_version, FEED_INFO_CONTRACT.schemaVersion);
    assert.equal(Object.keys(writtenFeedInfo)[0], 'schema_version');
    assert.equal(writtenFeedInfo.sources.length, 1);
    assert.deepEqual(writtenFeedInfo.sourceHealth, [
      { name: 'Vendor Advisory', itemCount: 1, lastContributedAt: '2026-06-17T00:30:00.000Z', status: 'active', quietForDays: 0 },
      { name: 'Quiet Feed', itemCount: 0, lastContributedAt: '2026-06-01T09:00:00.000Z', status: 'quiet', quietForDays: 15 },
    ]);
  } finally {
    fs.writeFileSync = originalWriteFileSync;
  }
});

test('generateRSSFeed rejects enabled sources outside the canonical RSS source contract', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sentrydigest-rss-source-contract-'));
  const newsDataPath = path.join(tmpDir, 'news-data.json');
  const configPath = path.join(tmpDir, 'news-sources.json');

  fs.writeFileSync(newsDataPath, JSON.stringify([]));
  fs.writeFileSync(
    configPath,
    JSON.stringify({
      sources: [
        {
          name: 'Missing URL Feed',
          enabled: true,
        },
      ],
    })
  );

  assert.throws(
    () => generateRSSFeed({
      newsDataPath,
      configPath,
      rssOutputPath: path.join(tmpDir, 'feed.xml'),
      feedInfoPath: path.join(tmpDir, 'feed-info.json'),
      logger: { log() {}, error() {} },
    }),
    /config source 1 must have an http\(s\) url/
  );
});

test('generateRSSFeed rejects non-boolean source enabled values', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sentrydigest-rss-enabled-contract-'));
  const newsDataPath = path.join(tmpDir, 'news-data.json');
  const configPath = path.join(tmpDir, 'news-sources.json');

  fs.writeFileSync(newsDataPath, JSON.stringify([]));
  fs.writeFileSync(
    configPath,
    JSON.stringify({
      sources: [
        {
          name: 'String Enabled Feed',
          url: 'https://example.com/feed.xml',
          enabled: 'true',
        },
      ],
    })
  );

  assert.throws(
    () => generateRSSFeed({
      newsDataPath,
      configPath,
      rssOutputPath: path.join(tmpDir, 'feed.xml'),
      feedInfoPath: path.join(tmpDir, 'feed-info.json'),
      logger: { log() {}, error() {} },
    }),
    /config source 1 enabled must be a boolean/
  );
});

test('generateRSSFeed rejects malformed news data before writing artifacts', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sentrydigest-rss-news-contract-'));
  const newsDataPath = path.join(tmpDir, 'news-data.json');
  const configPath = path.join(tmpDir, 'news-sources.json');
  const rssOutputPath = path.join(tmpDir, 'feed.xml');
  const feedInfoPath = path.join(tmpDir, 'feed-info.json');

  fs.writeFileSync(
    configPath,
    JSON.stringify({
      sources: [
        { name: 'Example Security', url: 'https://example.com/feed.xml', enabled: true },
      ],
    })
  );

  for (const newsData of [
    { title: 'Not an array' },
    [
      {
        title: 'Missing link',
        source: 'Example Security',
        date: '2026-06-17T00:30:00.000Z',
      },
    ],
  ]) {
    fs.writeFileSync(newsDataPath, JSON.stringify(newsData));
    fs.rmSync(rssOutputPath, { force: true });
    fs.rmSync(feedInfoPath, { force: true });

    assert.throws(
      () => generateRSSFeed({
        newsDataPath,
        configPath,
        rssOutputPath,
        feedInfoPath,
        logger: { log() {}, error() {} },
      }),
      /news-data\.json/
    );
    assert.equal(fs.existsSync(rssOutputPath), false);
    assert.equal(fs.existsSync(feedInfoPath), false);
  }
});

test('generateRSSFeed rejects normalized source-name drift before writing artifacts', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sentrydigest-rss-news-source-drift-'));
  const newsDataPath = path.join(tmpDir, 'news-data.json');
  const configPath = path.join(tmpDir, 'news-sources.json');
  const rssOutputPath = path.join(tmpDir, 'feed.xml');
  const feedInfoPath = path.join(tmpDir, 'feed-info.json');

  fs.writeFileSync(
    newsDataPath,
    JSON.stringify([
      {
        title: 'Source name drift item',
        summary: 'This item should not be written to the RSS output.',
        link: 'https://example.com/source-name-drift-item',
        source: 'enabled feed ',
        date: '2026-06-17T00:30:00.000Z',
      },
    ])
  );
  fs.writeFileSync(
    configPath,
    JSON.stringify({
      sources: [
        { name: 'Enabled Feed', url: 'https://example.com/enabled.xml', enabled: true },
      ],
    })
  );

  assert.throws(
    () => generateRSSFeed({
      newsDataPath,
      configPath,
      rssOutputPath,
      feedInfoPath,
      logger: { log() {}, error() {} },
    }),
    /must match an enabled RSS source/
  );
  assert.equal(fs.existsSync(rssOutputPath), false);
  assert.equal(fs.existsSync(feedInfoPath), false);
});

test('generateRSSFeed rejects too many news items before writing artifacts', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sentrydigest-rss-news-max-items-'));
  const newsDataPath = path.join(tmpDir, 'news-data.json');
  const configPath = path.join(tmpDir, 'news-sources.json');
  const rssOutputPath = path.join(tmpDir, 'feed.xml');
  const feedInfoPath = path.join(tmpDir, 'feed-info.json');

  fs.writeFileSync(
    newsDataPath,
    JSON.stringify([
      {
        title: 'Newest item',
        link: 'https://example.com/newest',
        source: 'Enabled Feed',
        date: '2026-06-18T00:30:00.000Z',
      },
      {
        title: 'Older item',
        link: 'https://example.com/older',
        source: 'Enabled Feed',
        date: '2026-06-17T00:30:00.000Z',
      },
    ])
  );
  fs.writeFileSync(
    configPath,
    JSON.stringify({
      sources: [
        { name: 'Enabled Feed', url: 'https://example.com/enabled.xml', enabled: true },
      ],
      settings: { maxNewsItems: 1 },
    })
  );

  assert.throws(
    () => generateRSSFeed({
      newsDataPath,
      configPath,
      rssOutputPath,
      feedInfoPath,
      logger: { log() {}, error() {} },
    }),
    /exceeds maxNewsItems 1/
  );
  assert.equal(fs.existsSync(rssOutputPath), false);
  assert.equal(fs.existsSync(feedInfoPath), false);
});

test('generateRSSFeed throws for missing news data without exiting module callers', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sentrydigest-rss-missing-'));
  const originalExit = process.exit;
  let exitCalled = false;

  process.exit = code => {
    exitCalled = true;
    throw new Error(`process.exit called with ${code}`);
  };

  try {
    assert.throws(
      () => generateRSSFeed({
        newsDataPath: path.join(tmpDir, 'missing-news-data.json'),
        configPath: path.join(tmpDir, 'news-sources.json'),
        rssOutputPath: path.join(tmpDir, 'feed.xml'),
        feedInfoPath: path.join(tmpDir, 'feed-info.json'),
        logger: { log() {}, error() {} },
      }),
      /News data file not found/
    );
    assert.equal(exitCalled, false);
  } finally {
    process.exit = originalExit;
  }
});

test('generateRSSFeed stamps integer schema_version 1 as the leading feed-info.json property', (t) => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sentrydigest-rss-schema-version-'));
  t.after(() => fs.rmSync(tmpDir, { recursive: true, force: true }));
  const newsDataPath = path.join(tmpDir, 'news-data.json');
  const configPath = path.join(tmpDir, 'news-sources.json');
  const rssOutputPath = path.join(tmpDir, 'feed.xml');
  const feedInfoPath = path.join(tmpDir, 'feed-info.json');

  fs.writeFileSync(
    newsDataPath,
    JSON.stringify([
      {
        title: 'Security bulletin published',
        summary: 'Short advisory summary.',
        link: 'https://example.com/security-bulletin',
        source: 'Example Feed',
        date: '2026-06-17T00:30:00.000Z',
      },
    ]),
  );
  fs.writeFileSync(
    configPath,
    JSON.stringify({
      sources: [
        { name: 'Example Feed', url: 'https://example.com/feed.xml', enabled: true },
      ],
    }),
  );

  const result = generateRSSFeed({
    newsDataPath,
    configPath,
    rssOutputPath,
    feedInfoPath,
    now: new Date('2026-06-17T01:00:00.000Z'),
    logger: { log() {}, error() {} },
  });

  assert.equal(result.feedInfo.schema_version, 1);
  const raw = fs.readFileSync(feedInfoPath, 'utf8');
  const parsed = JSON.parse(raw);
  assert.strictEqual(parsed.schema_version, 1);
  assert.equal(Object.keys(parsed)[0], 'schema_version');
  assert.match(raw, /^\{\n  "schema_version": 1,\n/);
});

test('RSS serializes source names as element text including XML punctuation', t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'digest-xml-source-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const name = 'Research -- News & Reports <daily>';
  const newsDataPath = path.join(root, 'news.json');
  const configPath = path.join(root, 'sources.json');
  const rssOutputPath = path.join(root, 'feed.xml');
  fs.writeFileSync(configPath, JSON.stringify({ sources: [{ name, url: 'https://example.com/rss', enabled: true }] }));
  fs.writeFileSync(newsDataPath, JSON.stringify([{
    source: name, title: 'Update', summary: 'Details', date: '2026-06-17T00:30:00.000Z', link: 'https://example.com/story',
  }]));
  generateRSSFeed({ newsDataPath, configPath, rssOutputPath, feedInfoPath: path.join(root, 'info.json'), logger: { log() {} } });
  const xml = fs.readFileSync(rssOutputPath, 'utf8');
  const $ = require('cheerio').load(xml, { xmlMode: true });
  assert.equal($('channel > comment').text(), 'News aggregated from: ' + name);
  assert.equal($('daily').length, 0);
});
