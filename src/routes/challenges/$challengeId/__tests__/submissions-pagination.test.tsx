import { describe, it, expect } from 'vitest';
import { http, HttpResponse } from 'msw';
import { screen, waitFor } from '@testing-library/react';
import { server } from '@/mocks/server';
import { apiUrl } from '@/mocks/config';
import { renderComponent } from '@/test/render';
import {
  SubmissionStatus,
  type PaginatedSubmissionsDto,
  type SubmissionDto,
} from '@/api/generated';
import { SubmissionsList } from '../-components/submissions-list';
import { SUBMISSIONS_SEARCH_DEFAULTS } from '../-components/submissions-search';
import type { SubmissionsSearch } from '../-components/submissions-search';

const BASE_SEARCH: SubmissionsSearch = { ...SUBMISSIONS_SEARCH_DEFAULTS };

function makeSubmissions(count: number): SubmissionDto[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `s${i + 1}`,
    candidateName: `Candidate ${i + 1}`,
    submissionRepo: `org/repo-${i + 1}`,
    status: SubmissionStatus.complete,
    score: 80,
    createdAt: new Date(2024, 0, i + 1).toISOString(),
  }));
}

function mockSubmissions(total: number) {
  const limit = BASE_SEARCH.limit;
  server.use(
    http.get(apiUrl('/challenges/:challengeId/submissions'), () => {
      const result: PaginatedSubmissionsDto = {
        items: makeSubmissions(Math.min(total, limit)),
        total,
        limit,
        offset: 0,
      };
      return HttpResponse.json(result);
    }),
  );
}

function renderList(search: Partial<SubmissionsSearch> = {}) {
  return renderComponent(
    <SubmissionsList challengeId="c1" search={{ ...BASE_SEARCH, ...search }} />,
  );
}

describe('SubmissionsList pagination visibility', () => {
  it('shows the paging controls when the table has more than 5 items', async () => {
    mockSubmissions(12);
    renderList();

    await waitFor(() => {
      expect(screen.getByText('Candidate 1')).toBeInTheDocument();
    });

    expect(screen.getByText(/Showing 1.*of 12/)).toBeInTheDocument();
    expect(screen.getByLabelText('Rows per page')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Previous' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Next' })).toBeInTheDocument();
  });

  it('hides the paging controls when the table has 5 or fewer items', async () => {
    mockSubmissions(3);
    renderList();

    await waitFor(() => {
      expect(screen.getByText('Candidate 1')).toBeInTheDocument();
    });

    expect(screen.queryByText(/Showing/)).not.toBeInTheDocument();
    expect(screen.queryByLabelText('Rows per page')).not.toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: 'Next' }),
    ).not.toBeInTheDocument();
  });

  it('hides the paging controls at exactly 5 items but shows them at 6', async () => {
    mockSubmissions(5);
    const { unmount } = renderList();

    await waitFor(() => {
      expect(screen.getByText('Candidate 1')).toBeInTheDocument();
    });
    expect(screen.queryByLabelText('Rows per page')).not.toBeInTheDocument();

    unmount();

    mockSubmissions(6);
    renderList();

    await waitFor(() => {
      expect(screen.getByLabelText('Rows per page')).toBeInTheDocument();
    });
  });
});
