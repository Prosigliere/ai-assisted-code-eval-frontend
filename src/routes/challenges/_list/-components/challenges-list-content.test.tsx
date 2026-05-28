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
import { ChallengesListContent } from './challenges-list-content';
import type { ChallengeListItemDto } from '@/api/generated';
import { db, toChallengeListItem } from '@/mocks/data/seed';

function renderWithRouter(challenges: ChallengeListItemDto[], query?: string) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  const rootRoute = createRootRoute({
    component: () => (
      <ChallengesListContent challenges={challenges} query={query} />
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

describe('Challenges list', () => {
  it('renders seeded challenges', async () => {
    const challenges = db.challenges.map(toChallengeListItem);
    renderWithRouter(challenges);

    await act(() => Promise.resolve());

    expect(screen.getByText('Senior Frontend Engineer')).toBeInTheDocument();
    expect(screen.getByText('Backend Engineer')).toBeInTheDocument();
    expect(screen.getByText('Data Engineer')).toBeInTheDocument();
    expect(screen.getByText('Mobile Developer')).toBeInTheDocument();
  });

  it('renders candidate counts', async () => {
    const challenges = db.challenges.map(toChallengeListItem);
    renderWithRouter(challenges);

    await act(() => Promise.resolve());

    const threes = screen.getAllByText('3 candidates');
    expect(threes.length).toBeGreaterThanOrEqual(1);
  });

  it('renders — for null average score (c4)', async () => {
    const challenges = db.challenges.map(toChallengeListItem);
    renderWithRouter(challenges);

    await act(() => Promise.resolve());

    const dashes = screen.getAllByText('—');
    expect(dashes.length).toBeGreaterThanOrEqual(1);
  });

  it('shows empty state when no challenges', async () => {
    renderWithRouter([]);
    await act(() => Promise.resolve());

    expect(screen.getByText('No challenges yet')).toBeInTheDocument();
  });
});
