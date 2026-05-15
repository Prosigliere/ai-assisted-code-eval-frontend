import { describe, it, expect } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from '@tanstack/react-router';
import { ReviewBody } from '../submissions/-components/review-body';
import { db, toSubmissionDetail } from '@/mocks/data/seed';

function renderInRouter(ui: React.ReactNode) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  const rootRoute = createRootRoute({ component: () => ui });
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

describe('ReviewBody', () => {
  it('shows summary and rubric scores for a complete submission with report', async () => {
    const sub = db.submissions.get('c1')!.find((s) => s.id === 's-u1')!;
    const detail = toSubmissionDetail(sub);

    renderInRouter(<ReviewBody submission={detail} />);
    await act(() => Promise.resolve());

    expect(screen.getByText('Summary')).toBeInTheDocument();
    expect(screen.getByText(/Strong React fundamentals/)).toBeInTheDocument();
    expect(screen.getByText('Code Quality')).toBeInTheDocument();
    expect(screen.getByText('Architecture')).toBeInTheDocument();
    expect(screen.getByText('Testing & Coverage')).toBeInTheDocument();
  });

  it('shows follow-up questions', async () => {
    const sub = db.submissions.get('c1')!.find((s) => s.id === 's-u1')!;
    const detail = toSubmissionDetail(sub);

    renderInRouter(<ReviewBody submission={detail} />);
    await act(() => Promise.resolve());

    expect(
      screen.getByText(/How would you optimize the dashboard/),
    ).toBeInTheDocument();
  });

  it('shows pending state for a non-complete submission', async () => {
    const sub = db.submissions.get('c1')!.find((s) => s.id === 's-u2')!;
    const detail = toSubmissionDetail(sub);

    renderInRouter(<ReviewBody submission={detail} />);
    await act(() => Promise.resolve());

    expect(screen.getByText(/evaluation is in progress/i)).toBeInTheDocument();
  });

  it('shows loading state when submission is undefined', async () => {
    const { container } = renderInRouter(<ReviewBody submission={undefined} />);
    await act(() => Promise.resolve());

    expect(
      container.querySelector('[class*="animate-pulse"], [class*="skeleton"]'),
    ).toBeTruthy();
  });

  it('shows empty/no-report state for a submission without a report', async () => {
    const sub = db.submissions.get('c3')!.find((s) => s.id === 's-u7')!;
    const detail = toSubmissionDetail(sub);

    renderInRouter(<ReviewBody submission={detail} />);
    await act(() => Promise.resolve());

    expect(screen.getByText(/evaluation is in progress/i)).toBeInTheDocument();
  });
});
