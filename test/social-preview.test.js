const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const zlib = require('node:zlib');

const { validateArtifacts, validateSocialPreviewImage } = require('../scripts/validate-artifacts');

const REPO_ROOT = path.resolve(__dirname, '..');
const SOCIAL_PREVIEW_PATH = path.join(REPO_ROOT, 'assets', 'social-preview.png');

const PNG_SIGNATURE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i += 1) {
    let c = i;
    for (let k = 0; k < 8; k += 1) {
      c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(buffer) {
  let c = 0xffffffff;
  for (let i = 0; i < buffer.length; i += 1) {
    c = CRC_TABLE[(c ^ buffer[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const typeBytes = Buffer.from(type, 'ascii');
  const lengthBytes = Buffer.alloc(4);
  lengthBytes.writeUInt32BE(data.length, 0);
  const crcInput = Buffer.concat([typeBytes, data]);
  const crcBytes = Buffer.alloc(4);
  crcBytes.writeUInt32BE(crc32(crcInput), 0);
  return Buffer.concat([lengthBytes, typeBytes, data, crcBytes]);
}

function paethPredictor(a, b, c) {
  const p = a + b - c;
  const pa = Math.abs(p - a);
  const pb = Math.abs(p - b);
  const pc = Math.abs(p - c);
  if (pa <= pb && pa <= pc) return a;
  if (pb <= pc) return b;
  return c;
}

function encodeSyntheticPng({
  width = 1280,
  height = 640,
  colorType = 2,
  interlace = 0,
  filterType = 0,
  pixelAt,
  paddingBytes = 0,
}) {
  const bpp = colorType === 6 ? 4 : 3;
  const stride = width * bpp;
  const raw = Buffer.alloc(height * (1 + stride));
  let prevRow = Buffer.alloc(stride);

  for (let y = 0; y < height; y += 1) {
    const row = Buffer.alloc(stride);
    for (let x = 0; x < width; x += 1) {
      const [r, g, b, a = 255] = pixelAt(x, y);
      const offset = x * bpp;
      row[offset] = r;
      row[offset + 1] = g;
      row[offset + 2] = b;
      if (bpp === 4) row[offset + 3] = a;
    }

    const filter = typeof filterType === 'function' ? filterType(y) : filterType;
    const rowOffset = y * (1 + stride);
    raw[rowOffset] = filter;
    for (let i = 0; i < stride; i += 1) {
      const left = i >= bpp ? row[i - bpp] : 0;
      const up = prevRow[i];
      const upLeft = i >= bpp ? prevRow[i - bpp] : 0;
      let filtered = row[i];
      if (filter === 1) filtered = (row[i] - left) & 0xff;
      else if (filter === 2) filtered = (row[i] - up) & 0xff;
      else if (filter === 3) filtered = (row[i] - ((left + up) >> 1)) & 0xff;
      else if (filter === 4) filtered = (row[i] - paethPredictor(left, up, upLeft)) & 0xff;
      raw[rowOffset + 1 + i] = filtered;
    }
    prevRow = row;
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = colorType;
  ihdr[10] = 0; // compression
  ihdr[11] = 0; // filter
  ihdr[12] = interlace;

  const idat = zlib.deflateSync(raw, { level: 1 });
  const chunks = [PNG_SIGNATURE, makeChunk('IHDR', ihdr), makeChunk('IDAT', idat)];
  if (paddingBytes > 0) {
    chunks.push(makeChunk('tEXt', Buffer.concat([Buffer.from('Comment\0'), Buffer.alloc(paddingBytes, 0x41)])));
  }
  chunks.push(makeChunk('IEND', Buffer.alloc(0)));
  return Buffer.concat(chunks);
}

function validPlatePixelAt(x, y) {
  if (x >= 804 && x < 1216 && y >= 64 && y < 576) {
    // Deterministic subtle noise keeps compressed PNG above 20 KB floor
    const grain = ((x * 73 + y * 139) ^ (x * y)) & 7;
    if (y < 320) {
      return [240 - grain, 224 - grain, 214 - grain, 255];
    }
    return [64 + grain, 82 + grain, 124 + grain, 255];
  }
  return [247, 248, 250, 255];
}

test('repository assets/social-preview.png satisfies the social preview contract', () => {
  assert.equal(typeof validateSocialPreviewImage, 'function');
  const failures = validateSocialPreviewImage(SOCIAL_PREVIEW_PATH);
  assert.deepEqual(failures, []);

  const fullResult = validateArtifacts(REPO_ROOT);
  assert.equal(fullResult.valid, true, fullResult.failures.join('\n'));
});

test('validateSocialPreviewImage accepts synthetic valid PNGs across all five scanline filters and RGBA', (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sentrydigest-social-ok-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));

  const pngPath = path.join(dir, 'social-preview.png');
  const pngBytes = encodeSyntheticPng({
    colorType: 6,
    filterType: (y) => y % 5,
    pixelAt: validPlatePixelAt,
    paddingBytes: 22_000,
  });
  fs.writeFileSync(pngPath, pngBytes);

  assert.deepEqual(validateSocialPreviewImage(pngPath), []);
});

test('validateSocialPreviewImage rejects wrong dimensions, dark-legacy background, bad plate colors, bad CRC, and size bounds', (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sentrydigest-social-bad-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));

  // Missing file
  const missingFailures = validateSocialPreviewImage(path.join(dir, 'missing.png'));
  assert.match(missingFailures.join('\n'), /missing/i);

  // Wrong dimensions (1200x630)
  const wrongDimPath = path.join(dir, 'wrong-dim.png');
  fs.writeFileSync(
    wrongDimPath,
    encodeSyntheticPng({
      width: 1200,
      height: 630,
      pixelAt: validPlatePixelAt,
      paddingBytes: 22_000,
    }),
  );
  assert.match(validateSocialPreviewImage(wrongDimPath).join('\n'), /1280x640/);

  // Dark-navy retired template background (#0a0d18)
  const darkBgPath = path.join(dir, 'dark-bg.png');
  fs.writeFileSync(
    darkBgPath,
    encodeSyntheticPng({
      pixelAt: (x, y) => {
        if (x >= 804 && x < 1216 && y >= 64 && y < 576) {
          return validPlatePixelAt(x, y);
        }
        return [10, 13, 24, 255];
      },
      paddingBytes: 22_000,
    }),
  );
  assert.match(validateSocialPreviewImage(darkBgPath).join('\n'), /background/i);

  // Wrong upper plate color (cool blue instead of warm cream/peach)
  const wrongUpperPath = path.join(dir, 'wrong-upper.png');
  fs.writeFileSync(
    wrongUpperPath,
    encodeSyntheticPng({
      pixelAt: (x, y) => {
        if (x >= 804 && x < 1216 && y >= 64 && y < 576) {
          return [62, 80, 121, 255];
        }
        return [247, 248, 250, 255];
      },
      paddingBytes: 22_000,
    }),
  );
  assert.match(validateSocialPreviewImage(wrongUpperPath).join('\n'), /upper plate/i);

  // Wrong lower plate color (warm cream instead of cool slate-blue)
  const wrongLowerPath = path.join(dir, 'wrong-lower.png');
  fs.writeFileSync(
    wrongLowerPath,
    encodeSyntheticPng({
      pixelAt: (x, y) => {
        if (x >= 804 && x < 1216 && y >= 64 && y < 576) {
          return [244, 234, 226, 255];
        }
        return [247, 248, 250, 255];
      },
      paddingBytes: 22_000,
    }),
  );
  assert.match(validateSocialPreviewImage(wrongLowerPath).join('\n'), /lower plate/i);

  // Corrupted chunk CRC
  const badCrcPath = path.join(dir, 'bad-crc.png');
  const validBuf = encodeSyntheticPng({
    pixelAt: validPlatePixelAt,
    paddingBytes: 22_000,
  });
  validBuf[validBuf.length - 1] ^= 0xff;
  fs.writeFileSync(badCrcPath, validBuf);
  assert.match(validateSocialPreviewImage(badCrcPath).join('\n'), /CRC/i);

  // Interlaced PNG rejected
  const interlacedPath = path.join(dir, 'interlaced.png');
  fs.writeFileSync(
    interlacedPath,
    encodeSyntheticPng({
      interlace: 1,
      pixelAt: validPlatePixelAt,
      paddingBytes: 22_000,
    }),
  );
  assert.match(validateSocialPreviewImage(interlacedPath).join('\n'), /non-interlaced/i);

  // Too small (< 20_000 bytes)
  const tinyPath = path.join(dir, 'tiny.png');
  fs.writeFileSync(
    tinyPath,
    encodeSyntheticPng({
      pixelAt: (x, y) => {
        if (x >= 804 && x < 1216 && y >= 64 && y < 576) {
          return y < 320 ? [244, 234, 226] : [62, 80, 121];
        }
        return [247, 248, 250];
      },
    }),
  );
  assert.match(validateSocialPreviewImage(tinyPath).join('\n'), /byte size/i);
});

test('validateArtifacts enforces assets/social-preview.png when assets directory is present', (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sentrydigest-social-repo-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));

  fs.mkdirSync(path.join(dir, 'assets'), { recursive: true });
  const missingResult = validateArtifacts(dir);
  assert.equal(missingResult.valid, false);
  assert.match(missingResult.failures.join('\n'), /assets\/social-preview\.png is missing/);
});

function readPngIhdr(buffer) {
  assert.ok(buffer.length >= 33, 'PNG buffer is too short');
  assert.equal(buffer.subarray(0, 8).equals(PNG_SIGNATURE), true, 'invalid PNG signature');
  assert.equal(buffer.subarray(12, 16).toString('ascii'), 'IHDR', 'first PNG chunk must be IHDR');
  return {
    width: buffer.readUInt32BE(16),
    height: buffer.readUInt32BE(20),
    bitDepth: buffer[24],
    colorType: buffer[25],
  };
}

test('repository vector marks use the editorial briefing masthead geometry and palette', () => {
  for (const [fileName, expectedLabel] of [
    ['icon.svg', 'SentryDigest icon'],
    ['logo.svg', 'SentryDigest logo'],
    ['icon-small.svg', 'SentryDigest icon'],
  ]) {
    const svg = fs.readFileSync(path.join(REPO_ROOT, 'assets', fileName), 'utf8');
    assert.match(svg, /data-mark="editorial-briefing-masthead"/, `${fileName} missing editorial mark`);
    assert.match(svg, new RegExp(`aria-label="${expectedLabel}"`), `${fileName} aria-label mismatch`);
    assert.match(svg, /#11151b/i, `${fileName} missing nocturnal slate tile fill`);
    assert.match(svg, /#f1eee7/i, `${fileName} missing warm limestone fill`);
    assert.match(svg, /#52b796/i, `${fileName} missing mineral forest-jade accent`);
    assert.doesNotMatch(svg, /#ef4444|#991b1b/i, `${fileName} contains retired red palette`);
    assert.doesNotMatch(svg, /<linearGradient|<mask|<text/i, `${fileName} must use pure vector primitives`);
  }
});

test('repository raster brand icons, lockups, favicon.ico, and theme-color metadata satisfy contracts', () => {
  const expectedPngs = [
    { file: 'apple-touch-icon.png', width: 180, height: 180, colorType: 2 },
    { file: 'icon-192.png', width: 192, height: 192, colorType: 6 },
    { file: 'icon-512.png', width: 512, height: 512, colorType: 6 },
    { file: 'logo.png', width: 512, height: 512, colorType: 6 },
    { file: 'logo-lockup-light.png', width: 880, height: 176, colorType: 6 },
    { file: 'logo-lockup-dark.png', width: 880, height: 176, colorType: 6 },
  ];

  for (const spec of expectedPngs) {
    const buf = fs.readFileSync(path.join(REPO_ROOT, 'assets', spec.file));
    const ihdr = readPngIhdr(buf);
    assert.equal(ihdr.width, spec.width, `${spec.file} width mismatch`);
    assert.equal(ihdr.height, spec.height, `${spec.file} height mismatch`);
    assert.equal(ihdr.bitDepth, 8, `${spec.file} bit depth mismatch`);
    assert.equal(ihdr.colorType, spec.colorType, `${spec.file} color type mismatch`);
  }

  const ico = fs.readFileSync(path.join(REPO_ROOT, 'assets', 'favicon.ico'));
  assert.ok(ico.length > 6 + 3 * 16, 'favicon.ico is too small');
  assert.equal(ico.readUInt16LE(0), 0, 'ICO reserved header must be 0');
  assert.equal(ico.readUInt16LE(2), 1, 'ICO type must be 1');
  assert.equal(ico.readUInt16LE(4), 3, 'ICO must contain 3 icon frames');

  const frameSizes = [];
  for (let i = 0; i < 3; i += 1) {
    const entryOffset = 6 + i * 16;
    const width = ico[entryOffset] || 256;
    const height = ico[entryOffset + 1] || 256;
    const bitCount = ico.readUInt16LE(entryOffset + 6);
    const bytesInRes = ico.readUInt32LE(entryOffset + 8);
    const imageOffset = ico.readUInt32LE(entryOffset + 12);
    assert.equal(width, height, `ICO frame ${i} must be square`);
    assert.equal(bitCount, 32, `ICO frame ${i} must be 32-bit RGBA`);
    assert.ok(imageOffset + bytesInRes <= ico.length, `ICO frame ${i} bounds exceed file length`);

    const framePng = ico.subarray(imageOffset, imageOffset + bytesInRes);
    const ihdr = readPngIhdr(framePng);
    assert.equal(ihdr.width, width, `ICO frame ${i} PNG width mismatch`);
    assert.equal(ihdr.height, height, `ICO frame ${i} PNG height mismatch`);
    assert.equal(ihdr.bitDepth, 8, `ICO frame ${i} PNG bit depth mismatch`);
    assert.equal(ihdr.colorType, 6, `ICO frame ${i} PNG must be RGBA`);
    frameSizes.push(width);
  }
  assert.deepEqual(frameSizes, [16, 32, 48]);

  const manifest = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, 'site.webmanifest'), 'utf8'));
  assert.equal(manifest.background_color, '#11151b');
  assert.equal(manifest.theme_color, '#11151b');

  for (const relPath of ['index.html', 'archive/index.html']) {
    const html = fs.readFileSync(path.join(REPO_ROOT, relPath), 'utf8');
    assert.match(html, /<meta name="theme-color" content="#11151b">/, `${relPath} theme-color mismatch`);
  }
});

