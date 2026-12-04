import * as Sentry from '@sentry/react';

const tracePropagationTargets: (string | RegExp)[] = ['localhost', /^\//];
if (import.meta.env.VITE_API_URL) {
  tracePropagationTargets.push(import.meta.env.VITE_API_URL);
}

Sentry.init({
  dsn:
    import.meta.env.VITE_SENTRY_DSN ||
    'https://166272cb0e4575a48c0db5dc31148568@o4512543223644160.ingest.us.sentry.io/4512543242584064',
  environment: import.meta.env.MODE,
  integrations: [
    Sentry.browserTracingIntegration(),
    Sentry.replayIntegration(),
  ],
  // Tracing: capture 100% of spans in dev, 20% in production
  tracesSampleRate: import.meta.env.PROD ? 0.2 : 1.0,
  // Control for which URLs distributed tracing should be enabled
  tracePropagationTargets,
  // Session Replay: 10% of all sessions, 100% of sessions with an error
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1.0,
});
