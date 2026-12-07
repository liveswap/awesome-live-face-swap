#!/usr/bin/env node
/**
 * Zero-dependency reference image preflight checker for real-time AI face swap,
 * live virtual try-on, and restyle studios (PNG, JPEG, WebP).
 *
 * Usage:
 *   node tools/check-reference-crop.mjs path/to/portrait.png
 */
import { readFileSync, statSync } from 'node:fs';
import path from 'node:path';

const MAX_BYTES = 10 * 1024 * 1024; // 10 MB
const MIN_SHORT_EDGE = 128;
const NORMALIZED_MAX_EDGE = 1024;
const LUCY_MIN_NORMALIZED_EDGE = 512;

function readDimensions(buf) {
  // PNG: 8-byte signature followed by IHDR chunk
  if (
    buf.length >= 24 &&
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47
  ) {
    return {
      format: 'PNG',
      width: buf.readUInt32BE(16),
      height: buf.readUInt32BE(20),
    };
  }

  // WebP: RIFF....WEBP
  if (
    buf.length >= 30 &&
    buf.toString('ascii', 0, 4) === 'RIFF' &&
    buf.toString('ascii', 8, 12) === 'WEBP'
  ) {
    const chunk = buf.toString('ascii', 12, 16);
    if (chunk === 'VP8X') {
      return {
        format: 'WebP (VP8X)',
        width: 1 + buf.readUIntLE(24, 3),
        height: 1 + buf.readUIntLE(27, 3),
      };
    }
    if (chunk === 'VP8 ') {
      return {
        format: 'WebP (VP8)',
        width: buf.readUInt16LE(26) & 0x3fff,
        height: buf.readUInt16LE(28) & 0x3fff,
      };
    }
    if (chunk === 'VP8L') {
      const bits = buf.readUInt32LE(21);
      return {
        format: 'WebP (VP8L)',
        width: (bits & 0x3fff) + 1,
        height: ((bits >> 14) & 0x3fff) + 1,
      };
    }
  }

  // JPEG: scan SOF markers
  if (buf.length >= 4 && buf[0] === 0xff && buf[1] === 0xd8) {
    let offset = 2;
    while (offset + 9 < buf.length) {
      if (buf[offset] !== 0xff) {
        offset++;
        continue;
      }
      const marker = buf[offset + 1];
      if (marker === 0xff) {
        offset++;
        continue;
      }
      if (
        (marker >= 0xc0 && marker <= 0xc3) ||
        (marker >= 0xc5 && marker <= 0xc7) ||
        (marker >= 0xc9 && marker <= 0xcb) ||
        (marker >= 0xcd && marker <= 0xcf)
      ) {
        return {
          format: 'JPEG',
          height: buf.readUInt16BE(offset + 5),
          width: buf.readUInt16BE(offset + 7),
        };
      }
      const len = buf.readUInt16BE(offset + 2);
      if (len < 2) break;
      offset += 2 + len;
    }
  }

  return null;
}

const target = process.argv[2];
if (!target) {
  console.error('Usage: node tools/check-reference-crop.mjs <image-path>');
  process.exit(1);
}

const resolved = path.resolve(target);
const stats = statSync(resolved);
const buf = readFileSync(resolved);
const info = readDimensions(buf);

if (!info) {
  console.error(
    `✖ Unsupported format for ${path.basename(resolved)} (use PNG, JPEG, or WebP).`
  );
  process.exit(1);
}

const mb = (stats.size / (1024 * 1024)).toFixed(2);
const shortEdge = Math.min(info.width, info.height);
const longEdge = Math.max(info.width, info.height);
const scale = longEdge > NORMALIZED_MAX_EDGE ? NORMALIZED_MAX_EDGE / longEdge : 1;
const normWidth = Math.round(info.width * scale);
const normHeight = Math.round(info.height * scale);
const normShort = Math.min(normWidth, normHeight);

const sizeOk = stats.size <= MAX_BYTES;
const xmaxOk = sizeOk && shortEdge >= MIN_SHORT_EDGE;
const lucyOk = xmaxOk && normShort >= LUCY_MIN_NORMALIZED_EDGE;

console.log(`File:             ${path.basename(resolved)}`);
console.log(`Format & Size:    ${info.format} · ${mb} MB (max 10.00 MB)`);
console.log(`Dimensions:       ${info.width} × ${info.height} px`);
console.log(`Normalized (1k):  ${normWidth} × ${normHeight} px`);
console.log(
  `X-Max 2.1 ready:  ${xmaxOk ? '✓ PASS (Face Swap / Try-On / Live Filter)' : '✖ FAIL (needs <= 10 MB and >= 128 px short edge)'}`
);
console.log(
  `Lucy 2.6 HD:      ${lucyOk ? '✓ PASS (>= 512 × 512 after 1024 px normalization)' : '⚠ CROP NEEDED (crop closer to 1:1 or 4:5 portrait so both normalized sides stay >= 512 px)'}`
);

process.exit(xmaxOk ? 0 : 1);
