import { Link, useNavigate } from '@tanstack/react-router';
import {
  useListChallengeSubmissions,
  type ListChallengeSubmissionsParams,
  type SubmissionSortBy,
} from '@/api/generated';
import { pollWhilePending } from '@/lib/usePollWhilePending';
import { toPillStatus } from '@/lib/submission-status';
import { getAvatarColor, getInitials } from '@/lib/avatar';
import { stripProtocol, truncateMiddle } from '@/lib/repo';
import { Button } from '@/components/ui/button';
import { ScorePill } from '@/components/ui/score-pill';
import { StatusPill } from '@/components/ui/status-pill';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Icon } from '@/components/ui/icon';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { SubmissionRowMenu } from './submission-row-menu';

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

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
      refetchInterval: (query) => {
        const items = query.state.data?.data?.items;
        return pollWhilePending(items);
      },
    },
  });

  const paginated = result.data?.data;
  const submissions = paginated?.items ?? [];
  const total = paginated?.total ?? 0;

  const currentSort = params.sortBy ?? 'createdAt';
  const currentOrder = params.sortOrder ?? 'desc';

  function handleSort(column: SubmissionSortBy) {
    const nextOrder =
      currentSort === column && currentOrder === 'asc' ? 'desc' : 'asc';
    void navigate({
      to: '/challenges/$challengeId',
      params: { challengeId },
      search: { ...params, sortBy: column, sortOrder: nextOrder, offset: 0 },
    });
  }

  function sortIndicator(column: string) {
    if (currentSort !== column) return null;
    return currentOrder === 'asc' ? ' ↑' : ' ↓';
  }

  const limit = params.limit ?? 10;
  const offset = params.offset ?? 0;
  const totalPages = Math.ceil(total / limit);
  const currentPage = Math.floor(offset / limit) + 1;

  return (
    <div className="flex flex-col gap-4">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead
              className="cursor-pointer select-none"
              onClick={() => handleSort('candidateName')}
            >
              Candidate{sortIndicator('candidateName')}
            </TableHead>
            <TableHead>Submission repo</TableHead>
            <TableHead
              className="cursor-pointer select-none"
              onClick={() => handleSort('score')}
            >
              Score{sortIndicator('score')}
            </TableHead>
            <TableHead
              className="cursor-pointer select-none"
              onClick={() => handleSort('status')}
            >
              Status{sortIndicator('status')}
            </TableHead>
            <TableHead
              className="cursor-pointer select-none"
              onClick={() => handleSort('createdAt')}
            >
              Submitted{sortIndicator('createdAt')}
            </TableHead>
            <TableHead />
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {submissions.map((sub) => {
            const color = getAvatarColor(sub.candidateName);
            const isComplete = sub.status === 'complete';
            return (
              <TableRow
                key={sub.id}
                className={isComplete ? 'cursor-pointer' : undefined}
                onClick={() => {
                  if (isComplete) {
                    void navigate({
                      to: '/challenges/$challengeId/submissions/$submissionId',
                      params: { challengeId, submissionId: sub.id },
                    });
                  }
                }}
              >
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar size="sm">
                      <AvatarFallback
                        style={{ backgroundColor: color.bg, color: color.fg }}
                        className="text-xs font-medium"
                      >
                        {getInitials(sub.candidateName)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="font-medium text-fg">
                      {sub.candidateName}
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <a
                    href={sub.submissionRepo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {truncateMiddle(stripProtocol(sub.submissionRepo), 35)}
                  </a>
                </TableCell>
                <TableCell>
                  <ScorePill value={sub.score} scale={100} />
                </TableCell>
                <TableCell>
                  <StatusPill status={toPillStatus(sub.status)} />
                </TableCell>
                <TableCell className="text-fg-subtle">
                  {formatDate(sub.createdAt)}
                </TableCell>
                <TableCell>
                  {isComplete && (
                    <Button
                      variant="review"
                      render={
                        <Link
                          to="/challenges/$challengeId/submissions/$submissionId"
                          params={{ challengeId, submissionId: sub.id }}
                          onClick={(e) => e.stopPropagation()}
                        />
                      }
                    >
                      <Icon name="eye" className="size-3" />
                      Review
                    </Button>
                  )}
                </TableCell>
                <TableCell onClick={(e) => e.stopPropagation()}>
                  <SubmissionRowMenu
                    submission={sub}
                    challengeId={challengeId}
                  />
                </TableCell>
              </TableRow>
            );
          })}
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

      {totalPages > 1 && (
        <div className="flex items-center justify-between px-1">
          <span className="text-sm text-fg-subtle">
            Page {currentPage} of {totalPages} · {total} total
          </span>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={offset === 0}
              onClick={() =>
                void navigate({
                  to: '/challenges/$challengeId',
                  params: { challengeId },
                  search: { ...params, offset: Math.max(0, offset - limit) },
                })
              }
            >
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={offset + limit >= total}
              onClick={() =>
                void navigate({
                  to: '/challenges/$challengeId',
                  params: { challengeId },
                  search: { ...params, offset: offset + limit },
                })
              }
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
