// Runs after `vite build`: renders each page into its HTML file in dist, so crawlers
// and visitors without JavaScript get the full page. The browser then hydrates it.
import { readFile, writeFile } from 'node:fs/promises';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const showDrafts = process.env.VITE_SHOW_DRAFTS === 'true';

const vite = await createServer({
  server: { middlewareMode: true, hmr: false, ws: false },
  appType: 'custom',
  logLevel: 'error',
});

async function prerender(path, emptyRoot, element) {
  const file = new URL(`../dist/${path}`, import.meta.url);
  const html = await readFile(file, 'utf8');
  if (!html.includes(emptyRoot)) throw new Error(`No empty #root in dist/${path}`);
  const filledRoot = emptyRoot.replace('</div>', () => `${renderToString(element)}</div>`);
  await writeFile(file, html.replace(emptyRoot, () => filledRoot));
  console.log(`✓ prerendered dist/${path}`);
}

try {
  const { default: App } = await vite.ssrLoadModule('/src/App.jsx');
  await prerender('index.html', '<div id="root"></div>', createElement(App));

  const { default: CaseStudy } = await vite.ssrLoadModule('/src/components/CaseStudy.jsx');
  const { caseStudies } = await vite.ssrLoadModule('/src/data/caseStudies.js');
  for (const slug of Object.keys(caseStudies)) {
    await prerender(
      `case-studies/${slug}/index.html`,
      `<div id="root" data-case-study="${slug}"></div>`,
      createElement(CaseStudy, { slug, showDrafts })
    );
  }
} finally {
  await vite.close();
}
