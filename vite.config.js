import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base so the same build works on Netlify (/) and
// GitHub Pages project pages (/My-Portfolio/). Safe here: every
// page is a real HTML file, with no client-side routing.
export default defineConfig({
  plugins: [react()],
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
