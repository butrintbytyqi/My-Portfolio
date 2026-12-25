// Runs after `vite build`: renders the app into dist/index.html, so crawlers and
// visitors without JavaScript get the full page. The browser then hydrates it.
import { readFile, writeFile } from 'node:fs/promises';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const file = new URL('../dist/index.html', import.meta.url);
const emptyRoot = '<div id="root"></div>';

const vite = await createServer({
  server: { middlewareMode: true, hmr: false, ws: false },
  appType: 'custom',
  logLevel: 'error',
});

try {
  const { default: App } = await vite.ssrLoadModule('/src/App.jsx');
  const markup = renderToString(createElement(App));
  const html = await readFile(file, 'utf8');
  if (!html.includes(emptyRoot)) throw new Error('No empty #root in dist/index.html');
  await writeFile(file, html.replace(emptyRoot, () => `<div id="root">${markup}</div>`));
  console.log('✓ prerendered dist/index.html');
} finally {
  await vite.close();
}
