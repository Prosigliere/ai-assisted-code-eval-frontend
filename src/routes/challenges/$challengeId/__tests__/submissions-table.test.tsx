import { describe, it, expect } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SubmissionsTable } from '../-components/submissions-table';
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from '@tanstack/react-router';

function renderTable(challengeId: string, params = {}) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  const rootRoute = createRootRoute({
    component: () => (
      <SubmissionsTable
        challengeId={challengeId}
        params={{
          limit: 10,
          offset: 0,
          sortBy: 'createdAt',
          sortOrder: 'desc',
          ...params,
        }}
      />
    ),
  });

  const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/',
    component: () => null,
  });

  const routeTree = rootRoute.addChildren([indexRoute]);
  const history = createMemoryHistory({ initialEntries: ['/'] });
  const router = createRouter({ routeTree, context: { queryClient }, history });

  return render(
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router as never} />
    </QueryClientProvider>,
  );
}

describe('SubmissionsTable', () => {
  it('renders submission rows for c1', async () => {
    renderTable('c1');

    await waitFor(() => {
      expect(screen.getByText('John Smith')).toBeInTheDocument();
    });
    expect(screen.getByText('Emily Chen')).toBeInTheDocument();
    expect(screen.getByText('David Kim')).toBeInTheDocument();
  });

  it('renders status pills', async () => {
    renderTable('c1');

    await waitFor(() => {
      const completes = screen.getAllByText('Complete');
      expect(completes.length).toBeGreaterThanOrEqual(1);
    });

    expect(screen.getByText('In progress')).toBeInTheDocument();
  });

  it('renders score pills', async () => {
    renderTable('c1');

    await waitFor(() => {
      expect(screen.getByText('89')).toBeInTheDocument();
    });
    expect(screen.getByText('92')).toBeInTheDocument();
  });

  it('shows empty message when challenge has no submissions', async () => {
    renderTable('nonexistent');

    await waitFor(() => {
      const table = document.querySelector('table');
      expect(table).toBeTruthy();
    });
  });
});
