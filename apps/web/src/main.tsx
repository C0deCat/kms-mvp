import { createRoot } from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { RouterProvider } from '@tanstack/react-router';
import '@kms/ui/styles.css';
import './styles.css';
import './discovery/styles.css';
import { selectInitialAccount } from './api';
import { translationsReady } from './i18n';
import { claimUncontrolledPage, mockWorkerUrl } from './mocks/claim';
import { router } from './router';
import { SessionProvider } from './session';

const mount = createRoot(document.getElementById('root')!);
const query = new QueryClient({
  defaultOptions: { queries: { retry: false, refetchOnWindowFocus: false } },
});

async function start() {
  selectInitialAccount();
  await Promise.all([
    import('./mocks/browser').then(async ({ worker }) => {
      await claimUncontrolledPage();
      return worker.start({
        onUnhandledRequest: 'bypass',
        quiet: true,
        serviceWorker: { url: mockWorkerUrl },
      });
    }),
    translationsReady,
  ]);
  mount.render(
    <QueryClientProvider client={query}>
      <SessionProvider>
        <RouterProvider router={router} />
      </SessionProvider>
    </QueryClientProvider>,
  );
}

void start().catch(() => {
  mount.render(
    <main className="auth-stage">
      <p role="alert">Тестовые данные недоступны. Перезагрузите страницу.</p>
    </main>,
  );
});
