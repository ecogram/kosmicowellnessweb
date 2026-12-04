// Import Sentry before anything else so it can capture errors during startup
import './instrument';
import * as Sentry from '@sentry/react';
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './style.css';
import { Analytics } from '@vercel/analytics/react';

// Auto-recover from Vite dynamic import chunk mismatch when a new deployment occurs
window.addEventListener('vite:preloadError', (event: any) => {
  event?.preventDefault?.();
  const lastReload = sessionStorage.getItem('vite_preload_reload');
  const now = Date.now();
  if (!lastReload || now - parseInt(lastReload, 10) > 10000) {
    sessionStorage.setItem('vite_preload_reload', now.toString());
    window.location.reload();
  }
});

const container = document.getElementById('root') as HTMLElement;
const root = ReactDOM.createRoot(container, {
  // Called when an error is thrown and not caught by an ErrorBoundary
  onUncaughtError: Sentry.reactErrorHandler((error, errorInfo) => {
    console.warn('Uncaught error', error, errorInfo.componentStack);
  }),
  // Called when React catches an error in an ErrorBoundary
  onCaughtError: Sentry.reactErrorHandler(),
  // Called when React automatically recovers from errors
  onRecoverableError: Sentry.reactErrorHandler(),
});

root.render(
  <React.StrictMode>
    <App />
    <Analytics />
  </React.StrictMode>
);

