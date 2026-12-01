#!/usr/bin/env node
// Local preview: builds the site, serves ./dist on http://localhost:4321 and
// rebuilds whenever something in config.mjs, content/, src/ or scripts/ changes.
//
//   npm run dev            (or: node scripts/dev.mjs --port=5000)

import { createServer } from 'node:http';
import { spawnSync } from 'node:child_process';
import { watch, existsSync, statSync, createReadStream } from 'node:fs';
import { join, dirname, extname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const port = Number((process.argv.find((a) => a.startsWith('--port=')) || '').split('=')[1]) || 4321;

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.ico': 'image/x-icon', '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
};

function build() {
  const r = spawnSync(process.execPath, [join(ROOT, 'scripts', 'build.mjs')], { stdio: 'inherit' });
  return r.status === 0;
}

build();

createServer((req, res) => {
  let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let file = normalize(join(DIST, path));
  if (!file.startsWith(DIST)) { res.writeHead(403).end(); return; }
  if (existsSync(file) && statSync(file).isDirectory()) {
    if (!path.endsWith('/')) { res.writeHead(301, { Location: path + '/' }).end(); return; }
    file = join(file, 'index.html');
  }
  let status = 200;
  if (!existsSync(file)) { file = join(DIST, '404.html'); status = 404; }
  res.writeHead(status, { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
  createReadStream(file).pipe(res);
}).listen(port, () => console.log(`\n  Preview: http://localhost:${port}\n  Watching for changes, Ctrl+C to stop.\n`));

let timer;
for (const p of ['config.mjs', 'content', 'src', 'scripts']) {
  watch(join(ROOT, p), { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(() => { console.log('\n  Change detected, rebuilding...'); build(); }, 150);
  });
}
