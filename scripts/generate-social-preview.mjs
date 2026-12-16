import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import zlib from "node:zlib";
import { chromium } from "@playwright/test";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "..");
const OUTPUT_PATH = path.join(REPO_ROOT, "assets", "social-preview.png");

const WIDTH = 1280;
const HEIGHT = 640;
const SCALE = 2;

const PNG_SIGNATURE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i += 1) {
    let c = i;
    for (let bit = 0; bit < 8; bit += 1) {
      c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(bytes) {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i += 1) {
    crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const typeBytes = Buffer.from(type, "ascii");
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

function decodePng(bytes) {
  if (bytes.length < 8 || !bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
    throw new Error("Captured screenshot is not a valid PNG");
  }
  let offset = 8;
  let width = 0;
  let height = 0;
  let bitDepth = 0;
  let colorType = 0;
  const idatChunks = [];
  while (offset < bytes.length) {
    const length = bytes.readUInt32BE(offset);
    const type = bytes.toString("ascii", offset + 4, offset + 8);
    const data = bytes.subarray(offset + 8, offset + 8 + length);
    if (type === "IHDR") {
      width = data.readUInt32BE(0);
      height = data.readUInt32BE(4);
      bitDepth = data[8];
      colorType = data[9];
    } else if (type === "IDAT") {
      idatChunks.push(data);
    } else if (type === "IEND") {
      break;
    }
    offset += 12 + length;
  }
  if (bitDepth !== 8 || (colorType !== 2 && colorType !== 6)) {
    throw new Error(`Unsupported screenshot PNG format: bitDepth=${bitDepth}, colorType=${colorType}`);
  }
  const bpp = colorType === 6 ? 4 : 3;
  const stride = width * bpp;
  const raw = zlib.inflateSync(Buffer.concat(idatChunks));
  const pixels = new Uint8Array(height * stride);
  for (let y = 0; y < height; y += 1) {
    const filter = raw[y * (1 + stride)];
    const srcOffset = y * (1 + stride) + 1;
    const dstOffset = y * stride;
    const prevOffset = (y - 1) * stride;
    if (filter === 0) {
      pixels.set(raw.subarray(srcOffset, srcOffset + stride), dstOffset);
    } else if (filter === 1) {
      for (let i = 0; i < stride; i += 1) {
        const left = i >= bpp ? pixels[dstOffset + i - bpp] : 0;
        pixels[dstOffset + i] = (raw[srcOffset + i] + left) & 0xff;
      }
    } else if (filter === 2) {
      for (let i = 0; i < stride; i += 1) {
        const up = y > 0 ? pixels[prevOffset + i] : 0;
        pixels[dstOffset + i] = (raw[srcOffset + i] + up) & 0xff;
      }
    } else if (filter === 3) {
      for (let i = 0; i < stride; i += 1) {
        const left = i >= bpp ? pixels[dstOffset + i - bpp] : 0;
        const up = y > 0 ? pixels[prevOffset + i] : 0;
        pixels[dstOffset + i] = (raw[srcOffset + i] + ((left + up) >> 1)) & 0xff;
      }
    } else if (filter === 4) {
      for (let i = 0; i < stride; i += 1) {
        const left = i >= bpp ? pixels[dstOffset + i - bpp] : 0;
        const up = y > 0 ? pixels[prevOffset + i] : 0;
        const upLeft = y > 0 && i >= bpp ? pixels[prevOffset + i - bpp] : 0;
        pixels[dstOffset + i] = (raw[srcOffset + i] + paethPredictor(left, up, upLeft)) & 0xff;
      }
    } else {
      throw new Error(`Unsupported PNG scanline filter: ${filter}`);
    }
  }
  return { width, height, bpp, pixels };
}

function downsample2xToRgb(decoded) {
  const expectedWidth = WIDTH * SCALE;
  const expectedHeight = HEIGHT * SCALE;
  if (decoded.width !== expectedWidth || decoded.height !== expectedHeight) {
    throw new Error(
      `Expected ${expectedWidth}x${expectedHeight} screenshot, got ${decoded.width}x${decoded.height}`,
    );
  }
  const { pixels, bpp } = decoded;
  const srcStride = expectedWidth * bpp;
  const rgb = new Uint8Array(WIDTH * HEIGHT * 3);

  for (let y = 0; y < HEIGHT; y += 1) {
    const sy0 = y * 2;
    const sy1 = sy0 + 1;
    const row0 = sy0 * srcStride;
    const row1 = sy1 * srcStride;
    const dstRow = y * WIDTH * 3;
    for (let x = 0; x < WIDTH; x += 1) {
      const sx0 = x * 2 * bpp;
      const sx1 = sx0 + bpp;
      const dst = dstRow + x * 3;
      rgb[dst] = (pixels[row0 + sx0] + pixels[row0 + sx1] + pixels[row1 + sx0] + pixels[row1 + sx1] + 2) >> 2;
      rgb[dst + 1] =
        (pixels[row0 + sx0 + 1] +
          pixels[row0 + sx1 + 1] +
          pixels[row1 + sx0 + 1] +
          pixels[row1 + sx1 + 1] +
          2) >>
        2;
      rgb[dst + 2] =
        (pixels[row0 + sx0 + 2] +
          pixels[row0 + sx1 + 2] +
          pixels[row1 + sx0 + 2] +
          pixels[row1 + sx1 + 2] +
          2) >>
        2;
    }
  }
  return rgb;
}

function encodeRgbPng(width, height, rgb) {
  const bpp = 3;
  const stride = width * bpp;
  const raw = Buffer.alloc(height * (1 + stride));
  const candidates = Array.from({ length: 5 }, () => Buffer.alloc(stride));

  for (let y = 0; y < height; y += 1) {
    const rowStart = y * stride;
    const prevStart = (y - 1) * stride;
    let bestFilter = 0;
    let bestScore = Number.POSITIVE_INFINITY;

    for (let filter = 0; filter < 5; filter += 1) {
      const buf = candidates[filter];
      let score = 0;
      for (let i = 0; i < stride; i += 1) {
        const val = rgb[rowStart + i];
        const left = i >= bpp ? rgb[rowStart + i - bpp] : 0;
        const up = y > 0 ? rgb[prevStart + i] : 0;
        const upLeft = y > 0 && i >= bpp ? rgb[prevStart + i - bpp] : 0;
        let encoded = val;
        if (filter === 1) encoded = (val - left) & 0xff;
        else if (filter === 2) encoded = (val - up) & 0xff;
        else if (filter === 3) encoded = (val - ((left + up) >> 1)) & 0xff;
        else if (filter === 4) encoded = (val - paethPredictor(left, up, upLeft)) & 0xff;
        buf[i] = encoded;
        score += encoded < 128 ? encoded : 256 - encoded;
      }
      if (score < bestScore) {
        bestScore = score;
        bestFilter = filter;
      }
    }

    const dstOffset = y * (1 + stride);
    raw[dstOffset] = bestFilter;
    candidates[bestFilter].copy(raw, dstOffset + 1);
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // 8-bit depth
  ihdr[9] = 2; // RGB color type
  ihdr[10] = 0; // deflate compression
  ihdr[11] = 0; // adaptive filtering
  ihdr[12] = 0; // non-interlaced

  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    PNG_SIGNATURE,
    makeChunk("IHDR", ihdr),
    makeChunk("IDAT", idat),
    makeChunk("IEND", Buffer.alloc(0)),
  ]);
}

function buildPreviewHtml() {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<style>
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
  html, body {
    width: 1280px;
    height: 640px;
    overflow: hidden;
    background: #F7F8FA;
    font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
    text-rendering: geometricPrecision;
  }
  .card {
    position: relative;
    width: 1280px;
    height: 640px;
    background: #F7F8FA;
  }
  .kicker {
    position: absolute;
    left: 64px;
    top: 96px;
    font-size: 18px;
    font-weight: 700;
    line-height: 1;
    letter-spacing: 0.14em;
    color: #2563EB;
    text-transform: uppercase;
  }
  .top-rule {
    position: absolute;
    left: 64px;
    top: 140px;
    width: 636px;
    height: 3px;
    background: #2563EB;
  }
  .headline {
    position: absolute;
    left: 64px;
    top: 182px;
    width: 672px;
    font-size: 54px;
    font-weight: 700;
    line-height: 1.1;
    letter-spacing: -0.025em;
    color: #1F2937;
  }
  .description {
    position: absolute;
    left: 64px;
    top: 338px;
    max-width: 620px;
    font-size: 25px;
    font-weight: 400;
    line-height: 1.42;
    letter-spacing: -0.005em;
    color: #4B5563;
  }
  .bottom-rule {
    position: absolute;
    left: 64px;
    top: 504px;
    width: 556px;
    height: 2px;
    background: #D1D5DB;
  }
  .bottom-rule-lead {
    position: absolute;
    left: 0;
    top: 0;
    width: 72px;
    height: 2px;
    background: #1F2937;
  }
  .domain {
    position: absolute;
    left: 64px;
    top: 528px;
    font-size: 22px;
    font-weight: 600;
    line-height: 1.2;
    letter-spacing: -0.005em;
    color: #1F2937;
  }
  .plate-matte {
    position: absolute;
    left: 816px;
    top: 76px;
    width: 412px;
    height: 512px;
    background: #E5E7EB;
  }
  .plate-canvas {
    position: absolute;
    left: 804px;
    top: 64px;
    width: 412px;
    height: 512px;
    display: block;
  }
</style>
</head>
<body>
  <main class="card">
    <div class="kicker">SENTRYDIGEST</div>
    <div class="top-rule" aria-hidden="true"></div>
    <h1 class="headline">Cybersecurity<br>Morning Brief</h1>
    <p class="description">Scheduled three-hour security briefings with<br>source health and retained dated issues.</p>
    <div class="bottom-rule" aria-hidden="true"><div class="bottom-rule-lead"></div></div>
    <div class="domain">sentrydigest.ricomanifesto.com</div>
    <div class="plate-matte" aria-hidden="true"></div>
    <canvas id="plate" class="plate-canvas" width="824" height="1024"></canvas>
  </main>
  <script>
    (function renderSpecimenPlate() {
      const canvas = document.getElementById("plate");
      const ctx = canvas.getContext("2d");
      const W = canvas.width;
      const H = canvas.height;
      const imageData = ctx.createImageData(W, H);
      const data = imageData.data;

      // Five-stop vertical morning-to-slate gradient
      const stops = [
        { t: 0.00, rgb: [244, 234, 226] }, // #F4EAE2
        { t: 0.25, rgb: [236, 200, 184] }, // #ECC8B8
        { t: 0.50, rgb: [192, 183, 190] }, // #C0B7BE
        { t: 0.75, rgb: [121, 137, 167] }, // #7989A7
        { t: 1.00, rgb: [62, 80, 121] },   // #3E5079
      ];

      function clamp(value, min, max) {
        return value < min ? min : (value > max ? max : value);
      }

      function smoothstep(edge0, edge1, x) {
        const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
        return t * t * (3 - 2 * t);
      }

      function sampleGradient(t) {
        const clamped = clamp(t, 0, 1);
        for (let i = 0; i < stops.length - 1; i += 1) {
          const a = stops[i];
          const b = stops[i + 1];
          if (clamped <= b.t) {
            const local = (clamped - a.t) / (b.t - a.t);
            return [
              a.rgb[0] + (b.rgb[0] - a.rgb[0]) * local,
              a.rgb[1] + (b.rgb[1] - a.rgb[1]) * local,
              a.rgb[2] + (b.rgb[2] - a.rgb[2]) * local,
            ];
          }
        }
        return stops[stops.length - 1].rgb;
      }

      function rgbToHsl(r, g, b) {
        const rn = r / 255;
        const gn = g / 255;
        const bn = b / 255;
        const max = Math.max(rn, gn, bn);
        const min = Math.min(rn, gn, bn);
        const l = (max + min) * 0.5;
        let h = 0;
        let s = 0;
        if (max !== min) {
          const d = max - min;
          s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
          if (max === rn) h = ((gn - bn) / d + (gn < bn ? 6 : 0)) / 6;
          else if (max === gn) h = ((bn - rn) / d + 2) / 6;
          else h = ((rn - gn) / d + 4) / 6;
        }
        return [h, s, l];
      }

      function hueToRgb(p, q, t) {
        let tn = t;
        if (tn < 0) tn += 1;
        if (tn > 1) tn -= 1;
        if (tn < 1 / 6) return p + (q - p) * 6 * tn;
        if (tn < 1 / 2) return q;
        if (tn < 2 / 3) return p + (q - p) * (2 / 3 - tn) * 6;
        return p;
      }

      function hslToRgb(h, s, l) {
        if (s === 0) {
          const v = l * 255;
          return [v, v, v];
        }
        const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
        const p = 2 * l - q;
        return [
          hueToRgb(p, q, h + 1 / 3) * 255,
          hueToRgb(p, q, h) * 255,
          hueToRgb(p, q, h - 1 / 3) * 255,
        ];
      }

      // Deterministic hash for subtle archival paper grain
      function deterministicGrain(x, y) {
        let n = (Math.imul(x, 374761393) + Math.imul(y, 668265263) + 1442695041) | 0;
        n = Math.imul(n ^ (n >>> 13), 1274126177);
        n = n ^ (n >>> 16);
        return ((n >>> 0) / 4294967295) * 2 - 1;
      }

      // Smooth multi-sine topographic elevation field
      function elevationAt(u, v) {
        const w1 = 0.044 * Math.sin(u * Math.PI * 1.75 + 0.55 + v * 0.95);
        const w2 = 0.023 * Math.sin(u * Math.PI * 3.25 - 1.05 - v * 1.55);
        const w3 = 0.011 * Math.cos(u * Math.PI * 5.10 + 1.95 + v * 2.15);
        const w4 = 0.018 * Math.sin((u - 0.30) * Math.PI * 1.35) * Math.cos((v - 0.45) * Math.PI * 1.15);
        return v + w1 + w2 + w3 + w4;
      }

      const BAND_COUNT = 10;
      const LIGHTNESS_STEP = 0.055; // 5.5% lightness terrace step across contour boundaries
      const du = 1 / W;
      const dv = 1 / H;

      for (let y = 0; y < H; y += 1) {
        const v = (y + 0.5) / H;
        for (let x = 0; x < W; x += 1) {
          const u = (x + 0.5) / W;

          const e = elevationAt(u, v);
          const bandFloat = e * BAND_COUNT;
          const bandIndex = Math.floor(bandFloat);
          const bandFrac = bandFloat - bandIndex;

          // Estimate exact screen-space distance to nearest contour isoline
          const eRight = elevationAt(u + du, v);
          const eDown = elevationAt(u, v + dv);
          const gradMag = Math.hypot((eRight - e) * BAND_COUNT, (eDown - e) * BAND_COUNT) || 1e-6;
          const distToEdge = Math.min(bandFrac, 1 - bandFrac);
          const pixelDist = distToEdge / gradMag;

          // Quantized band color anchored to the 5-stop vertical gradient
          const bandCenterT = (bandIndex + 0.5) / BAND_COUNT;
          const baseRgb = sampleGradient(bandCenterT * 0.72 + v * 0.28);
          const [h, s, l] = rgbToHsl(baseRgb[0], baseRgb[1], baseRgb[2]);

          // Apply 5.5% lightness modulation across each contour terrace
          const terraceShift = (0.5 - bandFrac) * LIGHTNESS_STEP;
          const steppedRgb = hslToRgb(h, s, clamp(l + terraceShift, 0.04, 0.97));

          // Anti-aliased lighter isoline ridge (~1.25px logical width, 0.45 peak opacity)
          const ridgeAlpha = 0.45 * (1 - smoothstep(0.95, 1.85, pixelDist));
          let r = steppedRgb[0] * (1 - ridgeAlpha) + 255 * ridgeAlpha;
          let g = steppedRgb[1] * (1 - ridgeAlpha) + 255 * ridgeAlpha;
          let b = steppedRgb[2] * (1 - ridgeAlpha) + 255 * ridgeAlpha;

          // Subtle ~2% fine paper grain to eliminate 8-bit banding
          const grain = deterministicGrain(x, y) * 5.0;
          r = clamp(Math.round(r + grain), 0, 255);
          g = clamp(Math.round(g + grain), 0, 255);
          b = clamp(Math.round(b + grain), 0, 255);

          const idx = (y * W + x) * 4;
          data[idx] = r;
          data[idx + 1] = g;
          data[idx + 2] = b;
          data[idx + 3] = 255;
        }
      }

      ctx.putImageData(imageData, 0, 0);

      // Crisp 1px logical (2px physical) architectural inset frame, 18px logical inside plate
      const inset = 18 * 2;
      const frameGrad = ctx.createLinearGradient(0, inset, 0, H - inset);
      frameGrad.addColorStop(0.0, "rgba(31, 41, 55, 0.14)");
      frameGrad.addColorStop(0.55, "rgba(255, 255, 255, 0.16)");
      frameGrad.addColorStop(1.0, "rgba(255, 255, 255, 0.28)");
      ctx.strokeStyle = frameGrad;
      ctx.lineWidth = 2;
      ctx.strokeRect(inset + 1, inset + 1, W - inset * 2 - 2, H - inset * 2 - 2);

      // Minimal architectural cadence-issue bars in the lower slate-blue zone (aligned with left footer rule, above y=540)
      ctx.fillStyle = "rgba(255, 255, 255, 0.82)";
      const barX = 44 * 2;
      const bars = [
        { y: 428 * 2, w: 112 * 2, h: 5 },
        { y: 440 * 2, w: 72 * 2, h: 4 },
        { y: 452 * 2, w: 146 * 2, h: 4 },
      ];
      for (const bar of bars) {
        ctx.fillRect(barX, bar.y, bar.w, bar.h);
      }
    })();
  </script>
</body>
</html>`;
}

export async function generateSocialPreview(outputPath = OUTPUT_PATH) {
  const browser = await chromium.launch({ headless: true });
  try {
    const context = await browser.newContext({
      viewport: { width: WIDTH, height: HEIGHT },
      deviceScaleFactor: SCALE,
    });
    const page = await context.newPage();
    await page.setContent(buildPreviewHtml(), { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    const screenshotBytes = await page.screenshot({
      type: "png",
      clip: { x: 0, y: 0, width: WIDTH, height: HEIGHT },
    });

    const decoded = decodePng(screenshotBytes);
    const rgb = downsample2xToRgb(decoded);
    const pngBytes = encodeRgbPng(WIDTH, HEIGHT, rgb);

    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    const tmpPath = `${outputPath}.tmp-${process.pid}`;
    fs.writeFileSync(tmpPath, pngBytes);
    fs.renameSync(tmpPath, outputPath);

    const sha256 = crypto.createHash("sha256").update(pngBytes).digest("hex");
    return {
      outputPath,
      bytes: pngBytes.length,
      sha256,
    };
  } finally {
    await browser.close();
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  generateSocialPreview()
    .then(({ outputPath, bytes, sha256 }) => {
      console.log(
        `Generated ${path.relative(REPO_ROOT, outputPath)} (${WIDTH}x${HEIGHT} RGB PNG, ${bytes} bytes, sha256=${sha256}).`,
      );
    })
    .catch((error) => {
      console.error(error instanceof Error ? error.message : String(error));
      process.exit(1);
    });
}
