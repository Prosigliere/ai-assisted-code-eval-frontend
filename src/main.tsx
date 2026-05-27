import '@/styles/globals.css';
import '@fontsource-variable/inter/index.css';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from 'next-themes';
import { createRouter, RouterProvider } from '@tanstack/react-router';
import { z } from 'zod';
import { routeTree } from './routeTree.gen';
import { ApiError } from '@/api/custom-fetch';
import { getToken, setToken } from '@/lib/auth';
import { AuthProvider } from '@/lib/auth-context';
import { Devtools } from '@/components/devtools';

z.config({ jitless: true });

const DEV_MOCK_TOKEN = 'dev-mock-token';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Treat loader-primed cache as fresh so navigation doesn't double-fetch.
      staleTime: 30_000,
      // Retry transient server/network errors only — never 4xx.
      retry: (failureCount, error) => {
        const status = error instanceof ApiError ? error.status : undefined;
        if (status && status < 500) return false;
        return failureCount < 2;
      },
    },
    mutations: { retry: false },
  },
});

const router = createRouter({
  routeTree,
  context: { queryClient },
  defaultPreload: 'intent',
});

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

async function bootstrap() {
  if (import.meta.env.DEV && import.meta.env.MODE === 'mock') {
    const { worker } = await import('./mocks/browser');
    await worker.start({ onUnhandledRequest: 'warn' });

    if (!navigator.webdriver && !getToken()) {
      setToken(DEV_MOCK_TOKEN);
    }
  }

  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
      >
        <AuthProvider>
          <QueryClientProvider client={queryClient}>
            <RouterProvider router={router} />
            <Devtools router={router} />
          </QueryClientProvider>
        </AuthProvider>
      </ThemeProvider>
    </React.StrictMode>,
  );
}

void bootstrap();
