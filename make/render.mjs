// Renders make/page.html to entry.png at 1024x1024 with the local Chromium build.
// Dev-only helper: the entry itself is main.ts, which copies entry.png byte for byte.
import { chromium } from '/home/garapan/makefun/tools/shot/node_modules/playwright-core/index.mjs';
import { existsSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const out = join(root, 'entry.png');

const candidates = [
  process.env.CHROME_PATH,
  `${process.env.HOME}/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome`,
  `${process.env.HOME}/.cache/ms-playwright/chromium-1255/chrome-linux/chrome`,
].filter(Boolean);
const executablePath = candidates.find((p) => existsSync(p));
if (!executablePath) throw new Error('no chromium found');

const browser = await chromium.launch({
  executablePath,
  args: ['--allow-file-access-from-files', '--font-render-hinting=none', '--disable-lcd-text'],
});
const page = await browser.newPage({ viewport: { width: 1024, height: 1024 }, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(join(here, 'page.html')).href, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(250);
await page.screenshot({ path: out, clip: { x: 0, y: 0, width: 1024, height: 1024 }, type: 'png' });
await browser.close();
console.log('wrote', out, statSync(out).size, 'bytes');
