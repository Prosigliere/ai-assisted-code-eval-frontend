import { createFileRoute, Link, Outlet, useNavigate } from '@tanstack/react-router';
import { z } from 'zod/v4';
import {
  getGetChallengeQueryOptions,
  getListChallengeSubmissionsQueryOptions,
  getListChallengeSubmissionsQueryKey,
  useGetChallenge,
  useListChallengeSubmissions,
  useEvaluateSubmission,
  type SubmissionDto,
  type ListChallengeSubmissionsParams,
  type SubmissionSortBy,
  type ChallengeDetailDto,
} from '@/api/generated';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { pollWhilePending } from '@/lib/usePollWhilePending';
import { toPillStatus } from '@/lib/submission-status';
import { formatDate } from '@/lib/format';
import { RouteError } from '@/components/route-error';
import { getAvatarColor, getInitials } from '@/lib/avatar';
import { stripProtocol, truncateMiddle } from '@/lib/repo';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ResourceChip } from '@/components/ui/resource-chip';
import { ScorePill } from '@/components/ui/score-pill';
import { StatusPill } from '@/components/ui/status-pill';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Icon } from '@/components/ui/icon';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const searchSchema = z.object({
  limit: z.coerce.number().min(1).max(50).optional().default(10),
  offset: z.coerce.number().min(0).optional().default(0),
  sortBy: z.enum(['createdAt', 'score', 'candidateName', 'status']).optional().default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).optional().default('desc'),
});

function SubmissionRowMenu({ submission, challengeId }: { submission: SubmissionDto; challengeId: string }) {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const evaluateMutation = useEvaluateSubmission();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="ghost" size="icon-xs" />}
      >
        <Icon name="dots" className="size-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem
          onSelect={() => {
            evaluateMutation.mutate(
              { submissionId: submission.id },
              {
                onSuccess: () => {
                  void queryClient.invalidateQueries({
                    queryKey: getListChallengeSubmissionsQueryKey(challengeId),
                  });
                  toast.success('Re-running review…');
                },
                onError: () => {
                  toast.error('Failed to re-run review');
                },
              },
            );
          }}
        >
          <Icon name="refresh" className="size-4" />
          Re-run review
        </DropdownMenuItem>
        <DropdownMenuItem
          onSelect={() => {
            void navigator.clipboard.writeText(submission.submissionRepo);
            toast.success('Repo URL copied to clipboard');
          }}
        >
          <Icon name="copy" className="size-4" />
          Copy repo URL
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          variant="destructive"
          onSelect={() => {
            void navigate({
              to: '/challenges/$challengeId/submissions/$submissionId/remove',
              params: { challengeId, submissionId: submission.id },
            });
          }}
        >
          <Icon name="trash" className="size-4" />
          Remove candidate
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function SubmissionsTable({ challengeId, params }: { challengeId: string; params: ListChallengeSubmissionsParams }) {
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
    const nextOrder = currentSort === column && currentOrder === 'asc' ? 'desc' : 'asc';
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
            <TableHead className="cursor-pointer select-none" onClick={() => handleSort('candidateName')}>
              Candidate{sortIndicator('candidateName')}
            </TableHead>
            <TableHead>Submission repo</TableHead>
            <TableHead className="cursor-pointer select-none" onClick={() => handleSort('score')}>
              Score{sortIndicator('score')}
            </TableHead>
            <TableHead className="cursor-pointer select-none" onClick={() => handleSort('status')}>
              Status{sortIndicator('status')}
            </TableHead>
            <TableHead className="cursor-pointer select-none" onClick={() => handleSort('createdAt')}>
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
                    <span className="font-medium text-fg">{sub.candidateName}</span>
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
                  <SubmissionRowMenu submission={sub} challengeId={challengeId} />
                </TableCell>
              </TableRow>
            );
          })}
          {submissions.length === 0 && (
            <TableRow>
              <TableCell colSpan={7} className="text-center text-fg-subtle py-12">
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

function ChallengeDetailSkeleton() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-8">
      <Skeleton className="mb-6 h-4 w-32" />
      <div className="mb-6 flex items-start justify-between gap-4">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <Skeleton className="h-7 w-56" />
            <Skeleton className="h-5 w-20 rounded-full" />
          </div>
          <Skeleton className="h-5 w-80" />
        </div>
      </div>
      <div className="mb-8 flex gap-3">
        <Skeleton className="h-8 w-36 rounded-md" />
      </div>
      <Skeleton className="mb-4 h-6 w-40" />
      <div className="flex flex-col gap-2">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-12 w-full" />
        ))}
      </div>
    </div>
  );
}

function ChallengeDetailPage() {
  const { challengeId } = Route.useParams();
  const search = Route.useSearch();
  const result = useGetChallenge(challengeId);
  const challenge = result.data?.data as ChallengeDetailDto | undefined;

  if (!challenge) return <ChallengeDetailSkeleton />;

  const refRepo = challenge.referenceRepository as unknown as string | null;
  const reviewMd = challenge.reviewGuidelineMd as unknown as string | null;

  return (
    <div className="mx-auto max-w-5xl px-6 py-8">
      <Link
        to="/challenges"
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-fg-subtle hover:text-fg"
      >
        <Icon name="arrow-left" className="size-3.5" />
        Back to challenges
      </Link>

      <div className="mb-6 flex items-start justify-between gap-4">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-semibold text-fg">{challenge.name}</h1>
            <Badge variant="secondary">{challenge.specialty}</Badge>
          </div>
          <p className="text-base text-fg-muted">{challenge.description}</p>
        </div>
      </div>

      <div className="mb-8 flex flex-wrap items-center gap-3">
        <ResourceChip
          icon="github"
          label="Challenge repo"
          href={challenge.codeRepository}
        />
        {refRepo && (
          <ResourceChip
            icon="monitor"
            label="Reference solution"
            href={refRepo}
          />
        )}
        {reviewMd && (
          <ResourceChip
            icon="book"
            label="Review guideline"
            href={reviewMd}
          />
        )}
      </div>

      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-fg">
          Candidates · {challenge.candidateCount}
        </h2>
        <Button
          variant="secondary"
          size="sm"
          render={
            <Link
              to="/challenges/$challengeId/submissions/new"
              params={{ challengeId }}
            />
          }
        >
          <Icon name="plus" className="size-3.5" />
          Add candidate
        </Button>
      </div>

      <SubmissionsTable challengeId={challengeId} params={search} />

      <Outlet />
    </div>
  );
}

export const Route = createFileRoute('/challenges/$challengeId')({
  validateSearch: searchSchema,
  loader: ({ context, params }) =>
    Promise.all([
      context.queryClient.ensureQueryData(
        getGetChallengeQueryOptions(params.challengeId),
      ),
      context.queryClient.ensureQueryData(
        getListChallengeSubmissionsQueryOptions(params.challengeId),
      ),
    ]),
  component: ChallengeDetailPage,
  pendingComponent: ChallengeDetailSkeleton,
  errorComponent: ({ error }) => (
    <div className="mx-auto max-w-5xl px-6 py-8">
      <RouteError error={error as Error} />
    </div>
  ),
});
