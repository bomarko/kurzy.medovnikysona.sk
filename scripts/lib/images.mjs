// Small helpers for reading image sizes without any npm dependency.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

/** Returns { width, height } of a WebP file (VP8, VP8L or VP8X). */
export function webpSize(file) {
  const b = readFileSync(file);
  if (b.toString('ascii', 0, 4) !== 'RIFF' || b.toString('ascii', 8, 12) !== 'WEBP') {
    throw new Error(`Not a WebP file: ${file}`);
  }
  const chunk = b.toString('ascii', 12, 16);
  if (chunk === 'VP8X') {
    return { width: 1 + b.readUIntLE(24, 3), height: 1 + b.readUIntLE(27, 3) };
  }
  if (chunk === 'VP8L') {
    const bits = b.readUInt32LE(21);
    return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
  }
  if (chunk === 'VP8 ') {
    return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
  }
  throw new Error(`Unknown WebP chunk ${chunk} in ${file}`);
}

/** Returns { width, height } of a JPEG file. */
export function jpegSize(file) {
  const b = readFileSync(file);
  let i = 2;
  while (i < b.length) {
    if (b[i] !== 0xff) { i++; continue; }
    const marker = b[i + 1];
    const len = b.readUInt16BE(i + 2);
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      return { height: b.readUInt16BE(i + 5), width: b.readUInt16BE(i + 7) };
    }
    i += 2 + len;
  }
  throw new Error(`Could not read JPEG size: ${file}`);
}

/** Returns { width, height } of a PNG file. */
export function pngSize(file) {
  const b = readFileSync(file);
  return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
}

export function imageSize(file) {
  if (/\.webp$/i.test(file)) return webpSize(file);
  if (/\.jpe?g$/i.test(file)) return jpegSize(file);
  if (/\.png$/i.test(file)) return pngSize(file);
  throw new Error(`Unsupported image type: ${file}`);
}

/**
 * Finds all width variants of an image, e.g. name "hero" in a folder with
 * hero-800.webp and hero-1600.webp. Returns them sorted by width, with sizes.
 */
export function findVariants(dir, name) {
  if (!existsSync(dir)) return [];
  const re = new RegExp(`^${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}-(\\d+)\\.webp$`);
  return readdirSync(dir)
    .filter((f) => re.test(f))
    .map((f) => ({ file: f, ...webpSize(join(dir, f)) }))
    .sort((a, b) => a.width - b.width);
}
