import { type ReactNode } from 'react';
import { render, type RenderOptions } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import {
  createMemoryHistory,
  createRootRouteWithContext,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from '@tanstack/react-router';

function createTestQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });
}

type RenderAppOptions = Omit<RenderOptions, 'wrapper'> & {
  initialUrl?: string;
};

export function renderWithProviders(
  ui: ReactNode,
  { initialUrl = '/', ...options }: RenderAppOptions = {},
) {
  const queryClient = createTestQueryClient();

  const rootRoute = createRootRouteWithContext<{ queryClient: QueryClient }>()({
    component: () => (
      <>
        <Outlet />
        {ui}
      </>
    ),
  });

  const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/',
    component: () => null,
  });

  const catchAllRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '$',
    component: () => null,
  });

  const routeTree = rootRoute.addChildren([indexRoute, catchAllRoute]);
  const history = createMemoryHistory({ initialEntries: [initialUrl] });

  const router = createRouter({
    routeTree,
    context: { queryClient },
    history,
  });

  function Wrapper({ children }: { children: ReactNode }) {
    return (
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router as never} />
        {children}
      </QueryClientProvider>
    );
  }

  const result = render(ui, { wrapper: Wrapper, ...options });

  return { ...result, queryClient, router };
}

/**
 * Render a single component that needs Router + Query context (but is not
 * itself a route). Mounts `ui` once as the root component — use this instead
 * of hand-rolling a QueryClient + memory router per test.
 */
export function renderComponent(
  ui: ReactNode,
  { initialUrl = '/', ...options }: RenderAppOptions = {},
) {
  const queryClient = createTestQueryClient();

  const rootRoute = createRootRouteWithContext<{ queryClient: QueryClient }>()({
    component: () => <>{ui}</>,
  });

  const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/',
    component: () => null,
  });

  const catchAllRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '$',
    component: () => null,
  });

  const routeTree = rootRoute.addChildren([indexRoute, catchAllRoute]);
  const history = createMemoryHistory({ initialEntries: [initialUrl] });

  const router = createRouter({ routeTree, context: { queryClient }, history });

  const result = render(<RouterProvider router={router as never} />, {
    wrapper: ({ children }) => (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    ),
    ...options,
  });

  return { ...result, queryClient, router };
}

export function renderRoute(
  initialUrl: string,
  options?: Omit<RenderOptions, 'wrapper'>,
) {
  const queryClient = createTestQueryClient();

  const rootRoute = createRootRouteWithContext<{ queryClient: QueryClient }>()({
    component: Outlet,
  });

  const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/',
    component: () => null,
  });

  const catchAllRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '$',
    component: () => null,
  });

  const routeTree = rootRoute.addChildren([indexRoute, catchAllRoute]);
  const history = createMemoryHistory({ initialEntries: [initialUrl] });

  const router = createRouter({
    routeTree,
    context: { queryClient },
    history,
  });

  function Wrapper({ children }: { children: ReactNode }) {
    return (
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router as never} />
        {children}
      </QueryClientProvider>
    );
  }

  const result = render(<div />, { wrapper: Wrapper, ...options });
  return { ...result, queryClient, router };
}
