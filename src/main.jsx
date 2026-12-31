import React from 'react';
import ReactDOM from 'react-dom/client';

import '@fontsource-variable/schibsted-grotesk';

import './styles/tokens.css';
import './styles/base.css';
import './styles/pointer.css';
import './styles/utilities.css';
import './styles/glass.css';

import App from './App.jsx';

const root = document.getElementById('root');
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Production HTML is prerendered (scripts/prerender.js); the dev server's is empty.
if (root.firstElementChild) {
  ReactDOM.hydrateRoot(root, app);
} else {
  ReactDOM.createRoot(root).render(app);
}
