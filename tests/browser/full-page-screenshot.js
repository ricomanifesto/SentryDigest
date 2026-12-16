const fs = require('node:fs');
const path = require('node:path');

// Bound each Chromium capture as the number of articles grows.
const tileHeight = 8192;

async function captureFullPage(page, file) {
  const { width, height, pixelRatio } = await page.evaluate(async () => {
    await document.fonts.ready;
    const { body, documentElement: root } = document;
    return {
      pixelRatio: window.devicePixelRatio,
      width: Math.max(root.scrollWidth, body.scrollWidth),
      height: Math.max(root.scrollHeight, body.scrollHeight),
    };
  });
  // A rerun can have fewer tiles, or switch between tiled and single output.
  // Only clear this exact capture family, preserving other files in shared directories.
  const { dir, base, name, ext } = path.parse(path.resolve(file));
  const tile = (part) => `${name}-${String(part).padStart(3, '0')}${ext}`;
  fs.mkdirSync(dir, { recursive: true });
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const part = Number(entry.name.slice(name.length + 1, -ext.length));
    const numbered = Number.isSafeInteger(part) && part > 0 && entry.name === tile(part);
    if (entry.name !== base && !numbered) continue;
    if (!entry.isFile()) throw new Error(`Refusing to replace non-file screenshot: ${entry.name}`);
    fs.unlinkSync(path.join(dir, entry.name));
  }

  if (height <= tileHeight) {
    const scale = height * pixelRatio > tileHeight ? 'css' : 'device';
    await page.screenshot({ path: file, fullPage: true, scale });
    return;
  }

  // With fullPage, clip coordinates are document-relative. No scrolling or resizing.
  for (let y = 0; y < height; y += tileHeight) {
    await page.screenshot({
      path: path.join(dir, tile(1 + y / tileHeight)),
      fullPage: true,
      scale: 'css',
      clip: { x: 0, y, width, height: Math.min(tileHeight, height - y) },
    });
  }
}

module.exports = { captureFullPage };
