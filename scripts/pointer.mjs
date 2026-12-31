// Draws the mouse pointer: a water drop whose tip is the point that clicks.
// Run after changing it: node scripts/pointer.mjs (needs Playwright, which is not a dependency).
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');

const drop = 'M3 3 C10 3.9 17.5 6.4 23.6 9.94 A10 10 0 1 1 9.94 23.6 C6.4 17.5 3.9 10 3 3Z';
const art = (link) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
  <defs>
    <linearGradient id="w" x1="4" y1="4" x2="26" y2="26" gradientUnits="userSpaceOnUse">
      ${link
        ? '<stop offset="0" stop-color="#0A3FC4"/><stop offset="1" stop-color="#5CC0F5"/>'
        : '<stop offset="0" stop-color="#001F78"/><stop offset=".55" stop-color="#0A45C8"/><stop offset="1" stop-color="#3FA3EC"/>'}
    </linearGradient>
    <filter id="s" x="-20%" y="-20%" width="150%" height="150%"><feDropShadow dx="0" dy="1" stdDeviation=".9" flood-color="#001a55" flood-opacity=".35"/></filter>
  </defs>
  <g transform="scale(.93)">
    <path d="${drop}" fill="url(#w)" stroke="#fff" stroke-width="3.4" stroke-linejoin="round" paint-order="stroke" filter="url(#s)"/>
    ${link
      ? '<g fill="#041A4D"><ellipse cx="14.6" cy="17" rx="1.6" ry="2.1"/><ellipse cx="21" cy="17" rx="1.6" ry="2.1"/></g><g fill="#fff"><circle cx="15.1" cy="16.2" r=".6"/><circle cx="21.5" cy="16.2" r=".6"/></g><path d="M15.7 21 Q17.8 23.4 19.9 21" fill="none" stroke="#041A4D" stroke-width="1.5" stroke-linecap="round"/>'
      : '<path d="M11.6 20.4 A7.2 7.2 0 0 0 16.2 24.6" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="1.7" stroke-linecap="round"/>'}
  </g>
</svg>`;

const browser = await chromium.launch();
for (const scale of [1, 2]) {
  const page = await browser.newPage({ viewport: { width: 32, height: 32 }, deviceScaleFactor: scale });
  for (const name of ['drop', 'link']) {
    await page.setContent(`<style>body{margin:0}svg{display:block}</style>${art(name === 'link')}`);
    const path = fileURLToPath(new URL(`../src/assets/pointer/${name}@${scale}x.png`, import.meta.url));
    await page.screenshot({ path, omitBackground: true });
  }
}
await browser.close();
