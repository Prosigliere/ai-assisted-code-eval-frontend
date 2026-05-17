import { describe, it, expect } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { renderComponent } from '@/test/render';
import { SubmissionsTable } from '../-components/submissions-table';
import type { ListChallengeSubmissionsParams } from '@/api/generated';

function renderTable(
  challengeId: string,
  params: Partial<ListChallengeSubmissionsParams> = {},
) {
  return renderComponent(
    <SubmissionsTable
      challengeId={challengeId}
      params={{
        limit: 10,
        offset: 0,
        sortBy: 'createdAt',
        sortOrder: 'desc',
        ...params,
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
      const completes = screen.getAllByText('Complete');
      expect(completes.length).toBeGreaterThanOrEqual(1);
    });

    expect(screen.getByText('In progress')).toBeInTheDocument();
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
});
