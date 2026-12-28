import React from 'react';
import ReactDOM from 'react-dom/client';

import '@fontsource/instrument-serif';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource-variable/schibsted-grotesk';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';

import './styles/tokens.css';
import './styles/base.css';
import './styles/utilities.css';

import CaseStudy from './components/CaseStudy.jsx';

// Must match what scripts/prerender.js passes, or hydration fails.
const showDrafts = import.meta.env.DEV || import.meta.env.VITE_SHOW_DRAFTS === 'true';

const root = document.getElementById('root');
const page = (
  <React.StrictMode>
    <CaseStudy slug={root.dataset.caseStudy} showDrafts={showDrafts} />
  </React.StrictMode>
);

// Production HTML is prerendered (scripts/prerender.js); the dev server's is empty.
if (root.firstElementChild) {
  ReactDOM.hydrateRoot(root, page);
} else {
  ReactDOM.createRoot(root).render(page);
}
