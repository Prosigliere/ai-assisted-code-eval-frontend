import { useNavigate } from '@tanstack/react-router';
import { keepPreviousData } from '@tanstack/react-query';
import {
  useListChallengeSubmissions,
  type ListChallengeSubmissionsParams,
  type SubmissionSortBy,
  type PaginatedSubmissionsDto,
} from '@/api/generated';
import { pollWhileListPending } from '@/lib/poll-while-pending';
import { Table, TableBody, TableCell, TableRow } from '@/components/ui/table';
import { SubmissionsTableHeader } from './submissions-table-header';
import { SubmissionRow } from './submission-row';
import { SubmissionsPagination } from './submissions-pagination';

export function SubmissionsTable({
  challengeId,
  params,
}: {
  challengeId: string;
  params: ListChallengeSubmissionsParams;
}) {
  const navigate = useNavigate();
  const result = useListChallengeSubmissions(challengeId, params, {
    query: {
      placeholderData: keepPreviousData,
      refetchInterval: (query) => {
        const data = query.state.data?.data as
          | PaginatedSubmissionsDto
          | undefined;
        return pollWhileListPending(data?.items);
      },
    },
  });

  const paginated = result.data?.data as PaginatedSubmissionsDto | undefined;
  const submissions = paginated?.items ?? [];
  const total = paginated?.total ?? 0;

  const sortBy = params.sortBy ?? 'createdAt';
  const sortOrder = params.sortOrder ?? 'desc';
  const limit = params.limit ?? 10;
  const offset = params.offset ?? 0;
  const totalPages = Math.ceil(total / limit);
  const currentPage = Math.floor(offset / limit) + 1;

  function goToChallenge(search: ListChallengeSubmissionsParams) {
    void navigate({
      to: '/challenges/$challengeId',
      params: { challengeId },
      search,
    });
  }

  function handleSort(column: SubmissionSortBy) {
    const nextOrder = sortBy === column && sortOrder === 'asc' ? 'desc' : 'asc';
    goToChallenge({
      ...params,
      sortBy: column,
      sortOrder: nextOrder,
      offset: 0,
    });
  }

  return (
    <div className="flex flex-col gap-4">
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
          {submissions.length === 0 && (
            <TableRow>
              <TableCell
                colSpan={7}
                className="text-center text-fg-subtle py-12"
              >
                No submissions yet
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      <SubmissionsPagination
        page={currentPage}
        totalPages={totalPages}
        total={total}
        canGoPrevious={offset > 0}
        canGoNext={offset + limit < total}
        onPrevious={() =>
          goToChallenge({ ...params, offset: Math.max(0, offset - limit) })
        }
        onNext={() => goToChallenge({ ...params, offset: offset + limit })}
      />
    </div>
  );
}
