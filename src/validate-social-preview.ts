import fs from "node:fs";
import zlib from "node:zlib";
import { fail } from "./artifact-inspection";

export const SOCIAL_PREVIEW_RELATIVE_PATH = "assets/social-preview.png";
const SOCIAL_PREVIEW_WIDTH = 1280;
const SOCIAL_PREVIEW_HEIGHT = 640;
const SOCIAL_PREVIEW_MIN_BYTES = 20_000;
const SOCIAL_PREVIEW_MAX_BYTES = 900_000;
const PNG_SIGNATURE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

const PNG_CRC_TABLE: Uint32Array = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i += 1) {
    let c = i;
    for (let bit = 0; bit < 8; bit += 1) {
      c = (c & 1) !== 0 ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function computePngCrc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i += 1) {
    crc = PNG_CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function paethPredictor(a: number, b: number, c: number): number {
  const p = a + b - c;
  const pa = Math.abs(p - a);
  const pb = Math.abs(p - b);
  const pc = Math.abs(p - c);
  if (pa <= pb && pa <= pc) return a;
  if (pb <= pc) return b;
  return c;
}

export function validateSocialPreviewImage(
  filePath: string,
  failures: string[] = [],
): string[] {
  if (!fs.existsSync(filePath)) {
    fail(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} is missing`);
    return failures;
  }

  const bytes = fs.readFileSync(filePath);
  if (bytes.length < SOCIAL_PREVIEW_MIN_BYTES || bytes.length > SOCIAL_PREVIEW_MAX_BYTES) {
    fail(
      failures,
      `${SOCIAL_PREVIEW_RELATIVE_PATH} byte size ${bytes.length} must be between ${SOCIAL_PREVIEW_MIN_BYTES} and ${SOCIAL_PREVIEW_MAX_BYTES}`,
    );
  }

  if (bytes.length < 8 || !bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
    fail(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} must have a valid PNG signature`);
    return failures;
  }

  let offset = 8;
  let chunkIndex = 0;
  let ihdr: {
    readonly width: number;
    readonly height: number;
    readonly bitDepth: number;
    readonly colorType: number;
    readonly compression: number;
    readonly filterMethod: number;
    readonly interlace: number;
  } | null = null;
  const idatChunks: Buffer[] = [];
  let seenIend = false;

  while (offset < bytes.length) {
    if (offset + 12 > bytes.length) {
      fail(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} has a truncated PNG chunk`);
      return failures;
    }

    const chunkLength = bytes.readUInt32BE(offset);
    if (chunkLength > 0x7fffffff || offset + 12 + chunkLength > bytes.length) {
      fail(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} has an invalid or truncated PNG chunk`);
      return failures;
    }

    const chunkType = bytes.toString("ascii", offset + 4, offset + 8);
    const chunkData = bytes.subarray(offset + 8, offset + 8 + chunkLength);
    const expectedCrc = bytes.readUInt32BE(offset + 8 + chunkLength);
    const actualCrc = computePngCrc32(bytes.subarray(offset + 4, offset + 8 + chunkLength));
    if (actualCrc !== expectedCrc) {
      fail(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} chunk ${chunkType} has an invalid CRC`);
      return failures;
    }

    if (chunkIndex === 0) {
      if (chunkType !== "IHDR" || chunkLength !== 13) {
        fail(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} must begin with a 13-byte IHDR chunk`);
        return failures;
      }
      ihdr = {
        width: chunkData.readUInt32BE(0),
        height: chunkData.readUInt32BE(4),
        bitDepth: chunkData[8],
        colorType: chunkData[9],
        compression: chunkData[10],
        filterMethod: chunkData[11],
        interlace: chunkData[12],
      };
    } else if (chunkType === "IDAT") {
      idatChunks.push(chunkData);
    } else if (chunkType === "IEND") {
      if (chunkLength !== 0) {
        fail(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} IEND chunk must be empty`);
        return failures;
      }
      offset += 12 + chunkLength;
      seenIend = true;
      break;
    }

    offset += 12 + chunkLength;
    chunkIndex += 1;
  }

  if (!seenIend) {
    fail(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} is missing an IEND chunk`);
    return failures;
  }
  if (offset !== bytes.length) {
    fail(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} has trailing bytes after IEND`);
    return failures;
  }
  if (!ihdr) {
    fail(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} is missing an IHDR chunk`);
    return failures;
  }

  let headerValid = true;
  if (ihdr.width !== SOCIAL_PREVIEW_WIDTH || ihdr.height !== SOCIAL_PREVIEW_HEIGHT) {
    fail(
      failures,
      `${SOCIAL_PREVIEW_RELATIVE_PATH} dimensions must be ${SOCIAL_PREVIEW_WIDTH}x${SOCIAL_PREVIEW_HEIGHT}, found ${ihdr.width}x${ihdr.height}`,
    );
    headerValid = false;
  }
  if (ihdr.bitDepth !== 8) {
    fail(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} must use 8-bit depth, found ${ihdr.bitDepth}`);
    headerValid = false;
  }
  if (ihdr.colorType !== 2 && ihdr.colorType !== 6) {
    fail(
      failures,
      `${SOCIAL_PREVIEW_RELATIVE_PATH} must use 8-bit RGB or RGBA color type, found ${ihdr.colorType}`,
    );
    headerValid = false;
  }
  if (ihdr.compression !== 0 || ihdr.filterMethod !== 0) {
    fail(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} must use standard PNG compression and filter methods`);
    headerValid = false;
  }
  if (ihdr.interlace !== 0) {
    fail(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} must be non-interlaced`);
    headerValid = false;
  }
  if (!headerValid) {
    return failures;
  }

  if (idatChunks.length === 0) {
    fail(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} is missing IDAT image data`);
    return failures;
  }

  let raw: Buffer;
  try {
    raw = zlib.inflateSync(Buffer.concat(idatChunks));
  } catch (error) {
    fail(
      failures,
      `${SOCIAL_PREVIEW_RELATIVE_PATH} IDAT decompression failed: ${error instanceof Error ? error.message : String(error)}`,
    );
    return failures;
  }

  const bpp = ihdr.colorType === 6 ? 4 : 3;
  const stride = ihdr.width * bpp;
  const expectedRawLength = ihdr.height * (1 + stride);
  if (raw.length !== expectedRawLength) {
    fail(
      failures,
      `${SOCIAL_PREVIEW_RELATIVE_PATH} decoded image length ${raw.length} does not match expected ${expectedRawLength}`,
    );
    return failures;
  }

  const pixels = new Uint8Array(ihdr.height * stride);
  for (let y = 0; y < ihdr.height; y += 1) {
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
      fail(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} uses unsupported PNG scanline filter ${filter}`);
      return failures;
    }
  }

  const getPixel = (x: number, y: number): readonly [number, number, number] => {
    const idx = y * stride + x * bpp;
    return [pixels[idx], pixels[idx + 1], pixels[idx + 2]];
  };

  const averageRegionRgb = (
    x0: number,
    x1: number,
    y0: number,
    y1: number,
  ): readonly [number, number, number] => {
    let sumR = 0;
    let sumG = 0;
    let sumB = 0;
    let count = 0;
    for (let y = y0; y <= y1; y += 1) {
      for (let x = x0; x <= x1; x += 1) {
        const idx = y * stride + x * bpp;
        sumR += pixels[idx];
        sumG += pixels[idx + 1];
        sumB += pixels[idx + 2];
        count += 1;
      }
    }
    return [sumR / count, sumG / count, sumB / count];
  };

  const [bgR, bgG, bgB] = getPixel(64, 40);
  if (!(bgR > 235 && bgG > 235 && bgB > 238)) {
    fail(
      failures,
      `${SOCIAL_PREVIEW_RELATIVE_PATH} left background at (64, 40) must be light (got rgb(${bgR}, ${bgG}, ${bgB}))`,
    );
  }

  const [upR, upG, upB] = averageRegionRgb(900, 1120, 88, 112);
  if (!(upR > 215 && upR >= upB)) {
    fail(
      failures,
      `${SOCIAL_PREVIEW_RELATIVE_PATH} upper plate region (900..1120, 88..112) must be warm morning cream/peach (got avg rgb(${Math.round(upR)}, ${Math.round(upG)}, ${Math.round(upB)}))`,
    );
  }

  const [loR, loG, loB] = averageRegionRgb(900, 1120, 540, 560);
  if (!(loB > loR + 20 && loR < 110)) {
    fail(
      failures,
      `${SOCIAL_PREVIEW_RELATIVE_PATH} lower plate region (900..1120, 540..560) must be cool slate-blue (got avg rgb(${Math.round(loR)}, ${Math.round(loG)}, ${Math.round(loB)}))`,
    );
  }

  return failures;
}
