// Renders page.html to entry.png at 1024x1024 with the local headless
// Chromium. Run: node render.mjs
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(
  '/home/hatch/workspace/makefun/tools-shots/render-news.mjs',
);
const { chromium } = require('playwright-core');

const here = dirname(fileURLToPath(import.meta.url));
const exe =
  process.env.HOME +
  '/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell';

const browser = await chromium.launch({
  executablePath: exe,
  args: ['--no-sandbox', '--force-device-scale-factor=1'],
});
const page = await browser.newPage({ viewport: { width: 1024, height: 1024 } });
await page.goto('file://' + join(here, 'page.html'));
await page.waitForTimeout(300);
const dims = await page.evaluate(() => ({
  pageH: document.querySelector('.page').scrollHeight,
  innerH: window.innerHeight,
}));
console.log('page scrollHeight:', dims.pageH, 'viewport:', dims.innerH);
await page.screenshot({ path: join(here, 'entry.png') });
await browser.close();
console.log('entry.png written');
