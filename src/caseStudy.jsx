import React from 'react';
import ReactDOM from 'react-dom/client';

import '@fontsource-variable/schibsted-grotesk';

import './styles/tokens.css';
import './styles/base.css';
import './styles/pointer.css';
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
