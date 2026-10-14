// Copies the analytics runtime from the installed @appsmithorg/kite-analytics
// package into public/. Resolved through Node so it works with the hoisted
// workspace install (node_modules lives at the repository root, not here).
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const appDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pkgDir = path.dirname(
  require.resolve('@appsmithorg/kite-analytics/package.json'),
);
fs.copyFileSync(
  path.join(pkgDir, 'kite-analytics.js'),
  path.join(appDir, 'public', 'kite-analytics.js'),
);
