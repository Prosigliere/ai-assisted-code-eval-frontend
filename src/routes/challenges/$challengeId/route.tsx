import { createFileRoute, Link, Outlet } from '@tanstack/react-router';
import { z } from 'zod';
import {
  getGetChallengeQueryOptions,
  getListChallengeSubmissionsQueryOptions,
  useGetChallenge,
  type ChallengeDetailDto,
} from '@/api/generated';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ResourceChip } from '@/components/ui/resource-chip';
import { Icon } from '@/components/ui/icon';
import { Skeleton } from '@/components/ui/skeleton';
import { RouteError } from '@/components/route-error';
import { useDocumentTitle } from '@/lib/useDocumentTitle';
import { SubmissionsTable } from './-components/submissions-table';

const searchSchema = z.object({
  limit: z.coerce.number().min(1).max(50).optional().default(10),
  offset: z.coerce.number().min(0).optional().default(0),
  sortBy: z
    .enum(['createdAt', 'score', 'candidateName', 'status'])
    .optional()
    .default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).optional().default('desc'),
});

function ChallengeDetailSkeleton() {
  return (
    <div role="status" aria-busy="true">
      <span className="sr-only">Loading challenge…</span>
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

  useDocumentTitle(challenge?.name);

  if (!challenge) return <ChallengeDetailSkeleton />;

  const refRepo = challenge.referenceRepository as unknown as string | null;
  const reviewMd = challenge.reviewGuidelineMd as unknown as string | null;

  return (
    <>
      <Link
        to="/challenges"
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-fg-subtle hover:text-fg"
      >
        <Icon name="arrow-left" className="size-3.5" />
        Back to challenges
      </Link>

      <div className="mb-6 flex items-start justify-between gap-4">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-3">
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
          <ResourceChip icon="book" label="Review guideline" href={reviewMd} />
        )}
      </div>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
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
    </>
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
  errorComponent: ({ error }) => <RouteError error={error} />,
});
