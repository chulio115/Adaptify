import React from 'react';
import ReactDOM from 'react-dom/client';
// Manrope selbst gehostet (keine Anfrage an Google, DSGVO)
import '@fontsource-variable/manrope/wght.css';
import './index.css';
import './i18n'; // Initialize i18n before App
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
