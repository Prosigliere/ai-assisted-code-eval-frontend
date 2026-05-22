import { describe, it, expect } from 'vitest';
import { screen, waitFor, within } from '@testing-library/react';
import { renderComponent } from '@/test/render';
import { SubmissionsTable } from '../-components/submissions-table';
import type { SubmissionsSearch } from '../-components/submissions-search';

function renderTable(
  challengeId: string,
  search: Partial<SubmissionsSearch> = {},
) {
  return renderComponent(
    <SubmissionsTable
      challengeId={challengeId}
      search={{
        limit: 10,
        offset: 0,
        sortBy: 'createdAt',
        sortOrder: 'desc',
        search: '',
        status: '',
        score: '',
        ...search,
      }}
    />,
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
      expect(screen.getByRole('table')).toBeInTheDocument();
    });
    const table = within(screen.getByRole('table'));

    await waitFor(() => {
      expect(table.getAllByText('Complete').length).toBeGreaterThanOrEqual(1);
    });
    expect(table.getByText('In progress')).toBeInTheDocument();
  });

  it('renders score pills normalized to the 0–10 scale', async () => {
    renderTable('c1');

    // Scores come back on the 100 scale; the pill displays them as /10.
    await waitFor(() => {
      expect(screen.getByText('8.9')).toBeInTheDocument();
    });
    expect(screen.getByText('9.2')).toBeInTheDocument();
  });

  it('shows the empty message when a challenge has no submissions', async () => {
    renderTable('nonexistent');

    await waitFor(() => {
      expect(screen.getByText('No submissions yet')).toBeInTheDocument();
    });
  });

  it('renders the score band filter chips', async () => {
    renderTable('c1');

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'All' })).toBeInTheDocument();
    });
    expect(screen.getByRole('button', { name: /Strong/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Mid/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Weak/ })).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Unscored' }),
    ).toBeInTheDocument();
  });

  it('filters rows by status', async () => {
    renderTable('c1', { status: 'complete' });

    await waitFor(() => {
      expect(screen.getByText('John Smith')).toBeInTheDocument();
    });
    expect(screen.getByText('David Kim')).toBeInTheDocument();
    // Emily Chen is in progress and should be filtered out.
    expect(screen.queryByText('Emily Chen')).not.toBeInTheDocument();
  });

  it('filters rows by score band', async () => {
    // c2: Sofia Rossi (58 = weak), James Wilson (75 = mid).
    renderTable('c2', { score: 'weak' });

    await waitFor(() => {
      expect(screen.getByText('Sofia Rossi')).toBeInTheDocument();
    });
    expect(screen.queryByText('James Wilson')).not.toBeInTheDocument();
  });

  it('shows the no-match message when filters exclude everything', async () => {
    renderTable('c1', { search: 'no-such-candidate' });

    await waitFor(() => {
      expect(screen.getByRole('table')).toBeInTheDocument();
    });
    const table = within(screen.getByRole('table'));

    await waitFor(() => {
      expect(
        table.getByText(/No submissions match these filters/),
      ).toBeInTheDocument();
    });
    // The in-table empty state offers its own "Clear filters" action.
    expect(
      table.getByRole('button', { name: 'Clear filters' }),
    ).toBeInTheDocument();
  });
});
