"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/validate-social-preview.ts
var validate_social_preview_exports = {};
__export(validate_social_preview_exports, {
  SOCIAL_PREVIEW_RELATIVE_PATH: () => SOCIAL_PREVIEW_RELATIVE_PATH,
  validateSocialPreviewImage: () => validateSocialPreviewImage
});
module.exports = __toCommonJS(validate_social_preview_exports);
var import_node_fs = __toESM(require("node:fs"));
var import_node_zlib = __toESM(require("node:zlib"));
var import_artifact_inspection = require("./artifact-inspection");
var SOCIAL_PREVIEW_RELATIVE_PATH = "assets/social-preview.png";
var SOCIAL_PREVIEW_WIDTH = 1280;
var SOCIAL_PREVIEW_HEIGHT = 640;
var SOCIAL_PREVIEW_MIN_BYTES = 2e4;
var SOCIAL_PREVIEW_MAX_BYTES = 9e5;
var PNG_SIGNATURE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
var PNG_CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i += 1) {
    let c = i;
    for (let bit = 0; bit < 8; bit += 1) {
      c = (c & 1) !== 0 ? 3988292384 ^ c >>> 1 : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
})();
function computePngCrc32(bytes) {
  let crc = 4294967295;
  for (let i = 0; i < bytes.length; i += 1) {
    crc = PNG_CRC_TABLE[(crc ^ bytes[i]) & 255] ^ crc >>> 8;
  }
  return (crc ^ 4294967295) >>> 0;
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
function validateSocialPreviewImage(filePath, failures = []) {
  if (!import_node_fs.default.existsSync(filePath)) {
    (0, import_artifact_inspection.fail)(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} is missing`);
    return failures;
  }
  const bytes = import_node_fs.default.readFileSync(filePath);
  if (bytes.length < SOCIAL_PREVIEW_MIN_BYTES || bytes.length > SOCIAL_PREVIEW_MAX_BYTES) {
    (0, import_artifact_inspection.fail)(
      failures,
      `${SOCIAL_PREVIEW_RELATIVE_PATH} byte size ${bytes.length} must be between ${SOCIAL_PREVIEW_MIN_BYTES} and ${SOCIAL_PREVIEW_MAX_BYTES}`
    );
  }
  if (bytes.length < 8 || !bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
    (0, import_artifact_inspection.fail)(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} must have a valid PNG signature`);
    return failures;
  }
  let offset = 8;
  let chunkIndex = 0;
  let ihdr = null;
  const idatChunks = [];
  let seenIend = false;
  while (offset < bytes.length) {
    if (offset + 12 > bytes.length) {
      (0, import_artifact_inspection.fail)(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} has a truncated PNG chunk`);
      return failures;
    }
    const chunkLength = bytes.readUInt32BE(offset);
    if (chunkLength > 2147483647 || offset + 12 + chunkLength > bytes.length) {
      (0, import_artifact_inspection.fail)(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} has an invalid or truncated PNG chunk`);
      return failures;
    }
    const chunkType = bytes.toString("ascii", offset + 4, offset + 8);
    const chunkData = bytes.subarray(offset + 8, offset + 8 + chunkLength);
    const expectedCrc = bytes.readUInt32BE(offset + 8 + chunkLength);
    const actualCrc = computePngCrc32(bytes.subarray(offset + 4, offset + 8 + chunkLength));
    if (actualCrc !== expectedCrc) {
      (0, import_artifact_inspection.fail)(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} chunk ${chunkType} has an invalid CRC`);
      return failures;
    }
    if (chunkIndex === 0) {
      if (chunkType !== "IHDR" || chunkLength !== 13) {
        (0, import_artifact_inspection.fail)(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} must begin with a 13-byte IHDR chunk`);
        return failures;
      }
      ihdr = {
        width: chunkData.readUInt32BE(0),
        height: chunkData.readUInt32BE(4),
        bitDepth: chunkData[8],
        colorType: chunkData[9],
        compression: chunkData[10],
        filterMethod: chunkData[11],
        interlace: chunkData[12]
      };
    } else if (chunkType === "IDAT") {
      idatChunks.push(chunkData);
    } else if (chunkType === "IEND") {
      if (chunkLength !== 0) {
        (0, import_artifact_inspection.fail)(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} IEND chunk must be empty`);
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
    (0, import_artifact_inspection.fail)(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} is missing an IEND chunk`);
    return failures;
  }
  if (offset !== bytes.length) {
    (0, import_artifact_inspection.fail)(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} has trailing bytes after IEND`);
    return failures;
  }
  if (!ihdr) {
    (0, import_artifact_inspection.fail)(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} is missing an IHDR chunk`);
    return failures;
  }
  let headerValid = true;
  if (ihdr.width !== SOCIAL_PREVIEW_WIDTH || ihdr.height !== SOCIAL_PREVIEW_HEIGHT) {
    (0, import_artifact_inspection.fail)(
      failures,
      `${SOCIAL_PREVIEW_RELATIVE_PATH} dimensions must be ${SOCIAL_PREVIEW_WIDTH}x${SOCIAL_PREVIEW_HEIGHT}, found ${ihdr.width}x${ihdr.height}`
    );
    headerValid = false;
  }
  if (ihdr.bitDepth !== 8) {
    (0, import_artifact_inspection.fail)(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} must use 8-bit depth, found ${ihdr.bitDepth}`);
    headerValid = false;
  }
  if (ihdr.colorType !== 2 && ihdr.colorType !== 6) {
    (0, import_artifact_inspection.fail)(
      failures,
      `${SOCIAL_PREVIEW_RELATIVE_PATH} must use 8-bit RGB or RGBA color type, found ${ihdr.colorType}`
    );
    headerValid = false;
  }
  if (ihdr.compression !== 0 || ihdr.filterMethod !== 0) {
    (0, import_artifact_inspection.fail)(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} must use standard PNG compression and filter methods`);
    headerValid = false;
  }
  if (ihdr.interlace !== 0) {
    (0, import_artifact_inspection.fail)(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} must be non-interlaced`);
    headerValid = false;
  }
  if (!headerValid) {
    return failures;
  }
  if (idatChunks.length === 0) {
    (0, import_artifact_inspection.fail)(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} is missing IDAT image data`);
    return failures;
  }
  let raw;
  try {
    raw = import_node_zlib.default.inflateSync(Buffer.concat(idatChunks));
  } catch (error) {
    (0, import_artifact_inspection.fail)(
      failures,
      `${SOCIAL_PREVIEW_RELATIVE_PATH} IDAT decompression failed: ${error instanceof Error ? error.message : String(error)}`
    );
    return failures;
  }
  const bpp = ihdr.colorType === 6 ? 4 : 3;
  const stride = ihdr.width * bpp;
  const expectedRawLength = ihdr.height * (1 + stride);
  if (raw.length !== expectedRawLength) {
    (0, import_artifact_inspection.fail)(
      failures,
      `${SOCIAL_PREVIEW_RELATIVE_PATH} decoded image length ${raw.length} does not match expected ${expectedRawLength}`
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
        pixels[dstOffset + i] = raw[srcOffset + i] + left & 255;
      }
    } else if (filter === 2) {
      for (let i = 0; i < stride; i += 1) {
        const up = y > 0 ? pixels[prevOffset + i] : 0;
        pixels[dstOffset + i] = raw[srcOffset + i] + up & 255;
      }
    } else if (filter === 3) {
      for (let i = 0; i < stride; i += 1) {
        const left = i >= bpp ? pixels[dstOffset + i - bpp] : 0;
        const up = y > 0 ? pixels[prevOffset + i] : 0;
        pixels[dstOffset + i] = raw[srcOffset + i] + (left + up >> 1) & 255;
      }
    } else if (filter === 4) {
      for (let i = 0; i < stride; i += 1) {
        const left = i >= bpp ? pixels[dstOffset + i - bpp] : 0;
        const up = y > 0 ? pixels[prevOffset + i] : 0;
        const upLeft = y > 0 && i >= bpp ? pixels[prevOffset + i - bpp] : 0;
        pixels[dstOffset + i] = raw[srcOffset + i] + paethPredictor(left, up, upLeft) & 255;
      }
    } else {
      (0, import_artifact_inspection.fail)(failures, `${SOCIAL_PREVIEW_RELATIVE_PATH} uses unsupported PNG scanline filter ${filter}`);
      return failures;
    }
  }
  const getPixel = (x, y) => {
    const idx = y * stride + x * bpp;
    return [pixels[idx], pixels[idx + 1], pixels[idx + 2]];
  };
  const averageRegionRgb = (x0, x1, y0, y1) => {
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
    (0, import_artifact_inspection.fail)(
      failures,
      `${SOCIAL_PREVIEW_RELATIVE_PATH} left background at (64, 40) must be light (got rgb(${bgR}, ${bgG}, ${bgB}))`
    );
  }
  const [upR, upG, upB] = averageRegionRgb(900, 1120, 88, 112);
  if (!(upR > 215 && upR >= upB)) {
    (0, import_artifact_inspection.fail)(
      failures,
      `${SOCIAL_PREVIEW_RELATIVE_PATH} upper plate region (900..1120, 88..112) must be warm morning cream/peach (got avg rgb(${Math.round(upR)}, ${Math.round(upG)}, ${Math.round(upB)}))`
    );
  }
  const [loR, loG, loB] = averageRegionRgb(900, 1120, 540, 560);
  if (!(loB > loR + 20 && loR < 110)) {
    (0, import_artifact_inspection.fail)(
      failures,
      `${SOCIAL_PREVIEW_RELATIVE_PATH} lower plate region (900..1120, 540..560) must be cool slate-blue (got avg rgb(${Math.round(loR)}, ${Math.round(loG)}, ${Math.round(loB)}))`
    );
  }
  return failures;
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  SOCIAL_PREVIEW_RELATIVE_PATH,
  validateSocialPreviewImage
});
