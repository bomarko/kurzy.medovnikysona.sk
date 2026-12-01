#!/usr/bin/env node
// One-time (or key rotation): prepares the deploy endpoint for Webglobe.
//
//   node scripts/prepare-deploy.mjs
//
// 1. generates a new random deploy key,
// 2. writes ~/Desktop/kurzy-upload/_deploy.php with only the SHA-256 hash of the key baked in,
// 3. writes the key and the next steps to ~/Desktop/kurzy-deploy-key.txt (readable only by you).
// The key is never printed here and never committed. See README, "Deploy".

import { randomBytes, createHash } from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const key = randomBytes(32).toString('hex');
const hash = createHash('sha256').update(key).digest('hex');

const outDir = join(homedir(), 'Desktop', 'kurzy-upload');
mkdirSync(outDir, { recursive: true });
const php = readFileSync(join(ROOT, 'deploy', '_deploy.php'), 'utf8').replace("'__KEY_SHA256__'", `'${hash}'`);
if (!php.includes(hash)) throw new Error('Could not insert the key hash into _deploy.php');
writeFileSync(join(outDir, '_deploy.php'), php);

const keyFile = join(homedir(), 'Desktop', 'kurzy-deploy-key.txt');
writeFileSync(
  keyFile,
  `Deploy key for kurzy.medovnikysona.sk (keep it secret, store it in your password manager, then delete this file)

KEY:
${key}

1. GitHub: repo bomarko/kurzy.medovnikysona.sk -> Settings -> Secrets and variables -> Actions
   -> New repository secret: name DEPLOY_KEY, value = the key above.

2. WebFTP / FileZilla (FTPS): create the folder /_sub/kurzy and upload ~/Desktop/kurzy-upload/_deploy.php into it.

3. Open once in the browser (moves the file into the real subdomain folder):
   https://medovnikysona.sk/_sub/kurzy/_deploy.php?key=${key}

4. Webglobe panel -> Cron -> add a script, every 15 minutes:
   https://kurzy.medovnikysona.sk/_deploy.php?key=${key}
`,
  { mode: 0o600 },
);

console.log(`Written:
  ${join(outDir, '_deploy.php')}   (upload this)
  ${keyFile}   (the key and the next steps, chmod 600)`);
