import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { profile } from './src/data/profile.js';

// Fills %SITE_URL% in index.html, so the public address is set in one place.
const siteUrl = {
  name: 'site-url',
  transformIndexHtml: {
    order: 'pre',
    handler: (html) => html.replaceAll('%SITE_URL%', profile.site),
  },
};

// Relative base so the same build works on Netlify (/) and
// GitHub Pages project pages (/My-Portfolio/). Safe here: every
// page is a real HTML file, with no client-side routing.
export default defineConfig({
  plugins: [react(), siteUrl],
  base: './',
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        dianeDigital: 'case-studies/dianedigital/index.html',
        doraFinance: 'case-studies/dora-finance/index.html',
        dianesTable: 'case-studies/dianes-table/index.html',
      },
    },
  },
});
