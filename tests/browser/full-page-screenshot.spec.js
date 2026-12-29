const fs = require('node:fs');
const { test, expect } = require('@playwright/test');
const { captureFullPage } = require('./full-page-screenshot');

test('reruns replace only the requested PNG and its numbered tiles', async ({ page }, testInfo) => {
  const target = testInfo.outputPath('digest.png');
  const neighbors = ['digest-000.png', 'digest-0001.png', 'digest-001.png.bak', 'digest-other-001.png'];
  for (const name of neighbors) fs.writeFileSync(testInfo.outputPath(name), 'keep');
  fs.writeFileSync(target, 'old single capture');
  fs.writeFileSync(testInfo.outputPath('digest-003.png'), 'old last tile');

  await page.setViewportSize({ width: 390, height: 844 });
  await page.setContent('<!doctype html><body style="height:9000px">');
  await captureFullPage(page, target);
  const captures = () => fs.readdirSync(testInfo.outputDir).filter(name => name.startsWith('digest')).sort();
  expect(captures()).toEqual([...neighbors, 'digest-001.png', 'digest-002.png'].sort());

  await page.setContent('<!doctype html><body>short</body>');
  await captureFullPage(page, target);
  expect(captures()).toEqual([...neighbors, 'digest.png'].sort());
  for (const name of neighbors) expect(fs.readFileSync(testInfo.outputPath(name), 'utf8')).toBe('keep');
});
