// Builds pawan.dev as plain static files (HTML, CSS, JS) in `out/`, for hosts
// that only serve files, such as Telegram Serverless (see tgcloud.jsonc).
//
// The site's pages are already static. The API route handlers
// (`src/app/api`, `src/app/(payload)`) are not, and `output: 'export'` refuses
// to build them. They are moved aside for the duration of the build and
// always put back afterwards, so the regular `next build` (Vercel) is unchanged.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const appDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const stashDir = path.join(appDir, '.static-export-stash');
const serverOnlyDirs = ['src/app/api', 'src/app/(payload)'];

const moved = [];

function restore() {
  while (moved.length) {
    const { from, to } = moved.pop();
    fs.renameSync(to, from);
  }
  fs.rmSync(stashDir, { force: true, recursive: true });
}

if (fs.existsSync(stashDir)) {
  console.error(
    `${path.relative(appDir, stashDir)}/ already exists: an earlier static build ` +
      'was interrupted. Move its folders back into src/app, then delete it.',
  );
  process.exit(1);
}

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    restore();
    process.exit(130);
  });
}

let status = 1;
try {
  fs.mkdirSync(stashDir);
  for (const rel of serverOnlyDirs) {
    const from = path.join(appDir, rel);
    if (!fs.existsSync(from)) continue;
    const to = path.join(stashDir, rel.replace(/[\\/()]/g, '_'));
    fs.renameSync(from, to);
    moved.push({ from, to });
  }

  const result = spawnSync('next', ['build'], {
    cwd: appDir,
    env: {
      ...process.env,
      STATIC_EXPORT: '1',
      // Canonical URLs, robots.txt and the sitemap keep pointing at pawan.dev,
      // wherever the static copy is served from.
      NEXT_PUBLIC_SITE_URL:
        process.env.NEXT_PUBLIC_SITE_URL || 'https://pawan.dev',
    },
    shell: process.platform === 'win32',
    stdio: 'inherit',
  });
  status = result.status ?? 1;
} finally {
  restore();
}

process.exit(status);
