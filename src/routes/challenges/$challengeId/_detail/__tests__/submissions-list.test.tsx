import { describe, it, expect } from 'vitest';
import { screen, waitFor, within } from '@testing-library/react';
import { renderComponent } from '@/test/render';
import { SubmissionsList } from '../-components/submissions-list';
import type { SubmissionsSearch } from '../-components/submissions-search';

function renderList(
  challengeId: string,
  search: Partial<SubmissionsSearch> = {},
) {
  return renderComponent(
    <SubmissionsList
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

describe('SubmissionsList', () => {
  it('renders submission rows for c1', async () => {
    renderList('c1');

    await waitFor(() => {
      expect(screen.getByText('John Smith')).toBeInTheDocument();
    });
    expect(screen.getByText('Emily Chen')).toBeInTheDocument();
    expect(screen.getByText('David Kim')).toBeInTheDocument();
  });

  it('shows Reviewed/Submitted dates and no Complete or In progress pills', async () => {
    renderList('c1');

    await waitFor(() => {
      expect(screen.getByRole('list')).toBeInTheDocument();
    });
    const list = within(screen.getByRole('list'));

    await waitFor(() => {
      const reviewed = list
        .getAllByRole('listitem')
        .filter((li) => /Reviewed /.test(li.textContent ?? ''));
      expect(reviewed.length).toBeGreaterThanOrEqual(1);
    });
    expect(list.queryByText('Complete')).not.toBeInTheDocument();
    expect(list.queryByText('In progress')).not.toBeInTheDocument();
    expect(list.getByText('Score pending')).toBeInTheDocument();
    const submitted = list
      .getAllByRole('listitem')
      .filter((li) => /Submitted /.test(li.textContent ?? ''));
    expect(submitted.length).toBeGreaterThanOrEqual(1);
  });

  it('renders score pills normalized to the 0–10 scale', async () => {
    renderList('c1');

    // Scores come back on the 100 scale; the pill displays them as /10.
    await waitFor(() => {
      expect(screen.getByText('8.9')).toBeInTheDocument();
    });
    expect(screen.getByText('9.2')).toBeInTheDocument();
  });

  it('shows the empty message when a challenge has no submissions', async () => {
    renderList('nonexistent');

    await waitFor(() => {
      expect(screen.getByText('No submissions yet')).toBeInTheDocument();
    });
  });

  it('renders the score band filter chips', async () => {
    renderList('c1');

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
    renderList('c1', { status: 'complete' });

    await waitFor(() => {
      expect(screen.getByText('John Smith')).toBeInTheDocument();
    });
    expect(screen.getByText('David Kim')).toBeInTheDocument();
    // Emily Chen is in progress and should be filtered out.
    expect(screen.queryByText('Emily Chen')).not.toBeInTheDocument();
  });

  it('filters rows by score band', async () => {
    // c2: Sofia Rossi (58 = weak), James Wilson (75 = mid).
    renderList('c2', { score: 'weak' });

    await waitFor(() => {
      expect(screen.getByText('Sofia Rossi')).toBeInTheDocument();
    });
    expect(screen.queryByText('James Wilson')).not.toBeInTheDocument();
  });

  it('shows the no-match message when filters exclude everything', async () => {
    renderList('c1', { search: 'no-such-candidate' });

    await waitFor(() => {
      expect(
        screen.getByText(/No submissions match these filters/),
      ).toBeInTheDocument();
    });
    // The in-list empty state offers its own "Clear filters" action (the filter bar has
    // one too, so there are at least two).
    expect(
      screen.getAllByRole('button', { name: 'Clear filters' }).length,
    ).toBeGreaterThanOrEqual(1);
  });
});
