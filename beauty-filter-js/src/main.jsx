/**
 * React application entry point
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './ui/App.jsx';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
