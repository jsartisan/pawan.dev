// Measures how tall every blog demo's frame is once its demo has run, and
// writes the heights to content/blog/demo-heights.json. The post pages read
// that file at build time and render each frame at its height from the
// start, so the page doesn't jump when the demos load.
//
// Run it after adding or changing a demo:
//
//   pnpm build:static && pnpm measure:demos
//
// It needs a Chromium for Playwright (`pnpm exec playwright install chromium`
// once). Demos it has no height for still work: they start at a default
// height and resize to fit, as they did before.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const appDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(appDir, 'out');
const heightsFile = path.join(appDir, 'content', 'blog', 'demo-heights.json');

// The post column is 624px wide from a 672px viewport up, and the viewport
// minus 48px below that. 390px is a common phone width.
const WIDTHS = { narrow: 390, wide: 1280 };

if (!fs.existsSync(path.join(outDir, 'blog'))) {
  console.error('No static build in out/. Run `pnpm build:static` first.');
  process.exit(1);
}

const types = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
};
const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost').pathname;
  let file = path.join(outDir, decodeURIComponent(url));
  if (!path.extname(file)) file += '.html';
  if (!file.startsWith(outDir) || !fs.existsSync(file)) {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200, {
    'content-type': types[path.extname(file)] ?? 'application/octet-stream',
  });
  fs.createReadStream(file).pipe(res);
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const base = `http://127.0.0.1:${server.address().port}`;

const posts = fs
  .readdirSync(path.join(outDir, 'blog'))
  .filter((f) => f.endsWith('.html'))
  .map((f) => f.replace(/\.html$/, ''));

const heights = {};
const browser = await chromium.launch();
try {
  for (const [key, width] of Object.entries(WIDTHS)) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    for (const slug of posts) {
      await page.goto(`${base}/blog/${slug}`, { waitUntil: 'networkidle' });
      const frames = page.locator('.code-demo iframe');
      const count = await frames.count();
      // Frames load lazily: bring each one into view, then let it report.
      for (let i = 0; i < count; i++) {
        await frames.nth(i).scrollIntoViewIfNeeded();
        await page.waitForTimeout(300);
      }
      await page.waitForTimeout(1000);
      const measured = await page.$$eval('.code-demo iframe', (els) =>
        els.map((el) => [
          el.dataset.demo,
          Math.round(el.getBoundingClientRect().height),
        ]),
      );
      for (const [id, height] of measured) {
        heights[id] = { ...heights[id], [key]: height };
      }
      console.log(`${slug} at ${width}px: ${count} demos`);
    }
    await page.close();
  }
} finally {
  await browser.close();
  server.close();
}

const sorted = Object.fromEntries(
  Object.entries(heights).sort(([a], [b]) => a.localeCompare(b)),
);
fs.writeFileSync(heightsFile, `${JSON.stringify(sorted, null, 2)}\n`);
console.log(
  `Wrote ${Object.keys(sorted).length} demo heights to ${path.relative(appDir, heightsFile)}`,
);
