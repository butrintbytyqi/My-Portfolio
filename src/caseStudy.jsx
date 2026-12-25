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

const root = document.getElementById('root');

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <CaseStudy slug={root.dataset.caseStudy} />
  </React.StrictMode>
);
