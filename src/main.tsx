import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { LanguageProvider } from './utils/i18n.tsx';
import { RuntimeErrorBoundary } from './components/RuntimeErrorBoundary.tsx';
import { installGlobalOfflineFetchGuard, flushOfflineOutboxNow } from './utils/offlineContinuityEngine.ts';
import { installGlobalRuntimeAutoHealer } from './utils/runtimeAutoHealer.ts';

installGlobalOfflineFetchGuard();

if (typeof window !== 'undefined') {
  const scheduleHealer = () => {
    installGlobalRuntimeAutoHealer();
  };
  const win = window as Window & { requestIdleCallback?: (cb: () => void, opts?: { timeout?: number }) => number };
  if (typeof win.requestIdleCallback === 'function') {
    win.requestIdleCallback(scheduleHealer, { timeout: 600 });
  } else {
    window.setTimeout(scheduleHealer, 120);
  }
}

if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js', { scope: '/' })
      .then(() => {
        if (navigator.onLine) {
          void flushOfflineOutboxNow();
        }
      })
      .catch(() => {});
  });
}

createRoot(document.getElementById('root')!).render(
  <RuntimeErrorBoundary>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </RuntimeErrorBoundary>
);
