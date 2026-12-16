const fs = require('node:fs');
const { test, expect } = require('@playwright/test');
const { captureFullPage } = require('./full-page-screenshot');

async function inspectPng(page, file) {
  return page.evaluate(async (data) => {
    const image = new Image();
    image.src = 'data:image/png;base64,' + data;
    await image.decode();
    const ctx = document.createElement('canvas').getContext('2d');
    const pixel = (y) => {
      ctx.drawImage(image, 0, -y);
      return [...ctx.getImageData(0, 0, 1, 1).data];
    };
    return { width: image.width, height: image.height, first: pixel(0), last: pixel(image.height - 1) };
  }, fs.readFileSync(file, 'base64'));
}

test('full-page evidence keeps short pages intact and covers tall pages in order', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.setContent('<!doctype html><body style="margin:0;height:1200px">');
  const short = testInfo.outputPath('short.png');
  await captureFullPage(page, short);
  expect(await inspectPng(page, short)).toMatchObject({ width: 390, height: 1200 });

  await page.setContent(`<!doctype html><body style="margin:0">
    <div style="height:8192px;background:red"></div>
    <div style="height:8192px;background:lime"></div>
    <div style="height:37px;background:blue"></div>`);
  await captureFullPage(page, testInfo.outputPath('tall.png'));
  const files = fs.readdirSync(testInfo.outputDir).filter(name => name.startsWith('tall')).sort();
  expect(files).toEqual(['tall-001.png', 'tall-002.png', 'tall-003.png']);

  const colors = [[255, 0, 0, 255], [0, 255, 0, 255], [0, 0, 255, 255]];
  for (const [index, file] of files.entries()) {
    expect(await inspectPng(page, testInfo.outputPath(file))).toEqual({
      width: 390,
      height: index === 2 ? 37 : 8192,
      first: colors[index],
      last: colors[index],
    });
  }
});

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
