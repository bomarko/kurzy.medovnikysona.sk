#!/usr/bin/env node
// Converts JPG/PNG photos into optimised WebP files in several widths.
//
// Usage:
//   node scripts/optimize-images.mjs <input file or folder> <output folder> [--widths=800,1600] [--quality=78]
//
// Example (a new course hero photo):
//   node scripts/optimize-images.mjs ~/Desktop/hero.jpg content/courses/novy-kurz/images
//   -> content/courses/novy-kurz/images/hero-800.webp, hero-1600.webp
//
// The output file name is the input name plus "-<width>.webp". The site build
// picks up every width it finds and builds a responsive srcset from them.
// Images are never upscaled: a 500 px photo produces only "<name>-500.webp".
//
// Needs the `cwebp` tool (macOS: `brew install webp`). This is only needed on
// your computer; the deploy build itself has no dependencies.
// Note: cwebp ignores the EXIF rotation of phone photos. If a photo comes out
// sideways, rotate and save it in Photos/Preview first.

import { execFileSync } from 'node:child_process';
import { readdirSync, statSync, mkdirSync, rmSync, mkdtempSync } from 'node:fs';
import { join, basename, extname, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { webpSize } from './lib/images.mjs';

const args = process.argv.slice(2);
const opts = Object.fromEntries(
  args.filter((a) => a.startsWith('--')).map((a) => a.slice(2).split('=')),
);
const [input, outDir] = args.filter((a) => !a.startsWith('--'));
if (!input || !outDir) {
  console.error('Usage: node scripts/optimize-images.mjs <input file or folder> <output folder> [--widths=800,1600] [--quality=78]');
  process.exit(1);
}
const widths = (opts.widths || '800,1600').split(',').map(Number).sort((a, b) => a - b);
const quality = String(opts.quality || 78);

try {
  execFileSync('cwebp', ['-version'], { stdio: 'ignore' });
} catch {
  console.error('cwebp is not installed. On macOS run: brew install webp');
  process.exit(1);
}

const files = statSync(input).isDirectory()
  ? readdirSync(input).filter((f) => /\.(jpe?g|png)$/i.test(f)).map((f) => join(input, f))
  : [input];

mkdirSync(outDir, { recursive: true });
const tmp = mkdtempSync(join(tmpdir(), 'webp-'));

for (const file of files) {
  const name = basename(file, extname(file)).toLowerCase().replace(/[^a-z0-9-]+/g, '-');
  const full = join(tmp, `${name}.webp`);
  execFileSync('cwebp', ['-quiet', '-q', quality, '-m', '6', resolve(file), '-o', full]);
  const { width: original } = webpSize(full);

  const targets = widths.filter((w) => w < original);
  if (original <= widths[widths.length - 1]) targets.push(original);

  for (const w of targets) {
    const out = join(outDir, `${name}-${w}.webp`);
    const resize = w === original ? [] : ['-resize', String(w), '0'];
    execFileSync('cwebp', ['-quiet', '-q', quality, '-m', '6', ...resize, resolve(file), '-o', out]);
    const kb = Math.round(statSync(out).size / 1024);
    console.log(`  ${out}  (${w}px, ${kb} kB)`);
  }
}
rmSync(tmp, { recursive: true, force: true });
