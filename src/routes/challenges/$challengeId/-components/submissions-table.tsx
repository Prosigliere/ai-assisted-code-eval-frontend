import { useNavigate } from '@tanstack/react-router';
import { keepPreviousData } from '@tanstack/react-query';
import {
  useListChallengeSubmissions,
  type SubmissionSortBy,
} from '@/api/generated';
import { pollWhileListPending } from '@/lib/poll-while-pending';
import { Table, TableBody, TableCell, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { SubmissionsTableHeader } from './submissions-table-header';
import { SubmissionRow } from './submission-row';
import { SubmissionsPagination } from './submissions-pagination';
import { SubmissionsFilterBar } from './submissions-filter-bar';
import { toListParams, type SubmissionsSearch } from './submissions-search';

export function SubmissionsTable({
  challengeId,
  search,
}: {
  challengeId: string;
  search: SubmissionsSearch;
}) {
  const navigate = useNavigate();
  const result = useListChallengeSubmissions(
    challengeId,
    toListParams(search),
    {
      query: {
        placeholderData: keepPreviousData,
        refetchInterval: (query) => {
          return pollWhileListPending(query.state.data?.data.items);
        },
      },
    },
  );

  const paginated = result.data?.data;
  const submissions = paginated?.items ?? [];
  const total = paginated?.total ?? 0;

  const { sortBy, sortOrder, limit, offset } = search;
  const totalPages = Math.ceil(total / limit);
  const rangeStart = total === 0 ? 0 : offset + 1;
  const rangeEnd = Math.min(offset + limit, total);

  const filtersActive =
    search.search !== '' || search.status !== '' || search.score !== '';
  const hasSubmissions = filtersActive || total > 0;

  function go(next: SubmissionsSearch, replace = false) {
    void navigate({
      to: '/challenges/$challengeId',
      params: { challengeId },
      search: next,
      replace,
    });
  }

  function handleSort(column: SubmissionSortBy) {
    const nextOrder = sortBy === column && sortOrder === 'asc' ? 'desc' : 'asc';
    go({ ...search, sortBy: column, sortOrder: nextOrder, offset: 0 });
  }

  function clearFilters() {
    go({ ...search, search: '', status: '', score: '', offset: 0 }, true);
  }

  return (
    <div className="flex flex-col gap-4">
      {hasSubmissions && (
        <SubmissionsFilterBar
          search={search.search}
          score={search.score}
          filtersActive={filtersActive}
          onSearchChange={(value) =>
            go({ ...search, search: value, offset: 0 }, true)
          }
          onScoreChange={(value) =>
            go({ ...search, score: value, offset: 0 }, true)
          }
          onClear={clearFilters}
        />
      )}

      <Table>
        <SubmissionsTableHeader
          sortBy={sortBy}
          sortOrder={sortOrder}
          onSort={handleSort}
        />
        <TableBody>
          {submissions.map((sub) => (
            <SubmissionRow
              key={sub.id}
              submission={sub}
              challengeId={challengeId}
            />
          ))}
          {!hasSubmissions && (
            <TableRow>
              <TableCell
                colSpan={7}
                className="text-center text-fg-subtle py-12"
              >
                No submissions yet
              </TableCell>
            </TableRow>
          )}
          {hasSubmissions && submissions.length === 0 && (
            <TableRow>
              <TableCell
                colSpan={7}
                className="text-center text-fg-subtle py-12"
              >
                No submissions match these filters.{' '}
                <Button
                  type="button"
                  variant="link"
                  size="sm"
                  onClick={clearFilters}
                  className="px-0"
                >
                  Clear filters
                </Button>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      <SubmissionsPagination
        rangeStart={rangeStart}
        rangeEnd={rangeEnd}
        totalPages={totalPages}
        total={total}
        canGoPrevious={offset > 0}
        canGoNext={offset + limit < total}
        onPrevious={() =>
          go({ ...search, offset: Math.max(0, offset - limit) })
        }
        onNext={() => go({ ...search, offset: offset + limit })}
      />
    </div>
  );
}
