import { createFileRoute, Link, Outlet } from '@tanstack/react-router';
import { useQueries } from '@tanstack/react-query';
import { z } from 'zod';
import {
  getGetChallengeQueryOptions,
  getGetSubmissionQueryOptions,
  useGetChallenge,
  type ReportDto,
  type SubmissionDetailDto,
} from '@/api/generated';
import { RouteError } from '@/components/route-error';
import { Icon } from '@/components/ui/icon';
import { Skeleton } from '@/components/ui/skeleton';
import { getChartColor } from '@/lib/avatar';
import { useDocumentTitle } from '@/lib/useDocumentTitle';
import { CompareView } from './-components/compare-view';
import type { CompareCandidate } from './-components/types';

const compareSearchSchema = z.object({
  ids: z.array(z.string()).optional().default([]),
});

type WithReport = SubmissionDetailDto & { report: ReportDto };

function CompareSkeleton() {
  return (
    <div role="status" aria-busy="true" className="flex flex-col gap-8 pb-16">
      <span className="sr-only">Loading comparison…</span>
      <div className="flex flex-col gap-4">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-8 w-72" />
      </div>
      <Skeleton className="h-130 w-full rounded-lg" />
      <Skeleton className="h-48 w-full rounded-lg" />
    </div>
  );
}

function NotEnoughCandidates({
  challengeId,
  challengeName,
}: {
  challengeId: string;
  challengeName: string;
}) {
  return (
    <div className="flex flex-col gap-4 pb-16">
      <Link
        to="/challenges/$challengeId"
        params={{ challengeId }}
        className="inline-flex items-center gap-1.5 self-start text-sm text-fg-subtle hover:text-fg"
      >
        <Icon name="arrow-left" className="size-3.5" />
        Back to {challengeName}
      </Link>
      <div className="rounded-lg border border-border bg-card py-12 text-center text-sm text-fg-subtle shadow-card">
        Select at least two reviewed candidates to compare.
      </div>
    </div>
  );
}

function ComparePage() {
  const { challengeId } = Route.useParams();
  const { ids } = Route.useSearch();

  const challengeResult = useGetChallenge(challengeId);
  const challenge = challengeResult.data?.data;

  const submissionResults = useQueries({
    queries: ids.map((id) => getGetSubmissionQueryOptions(id)),
  });

  useDocumentTitle(challenge ? `Compare · ${challenge.name}` : 'Compare');

  if (challengeResult.isPending || submissionResults.some((r) => r.isPending)) {
    return (
      <>
        <CompareSkeleton />
        <Outlet />
      </>
    );
  }

  if (challengeResult.isError || !challenge) {
    return (
      <>
        <RouteError
          error={new Error('This challenge could not be found.')}
          reset={() => void challengeResult.refetch()}
        />
        <Outlet />
      </>
    );
  }

  const candidates: CompareCandidate[] = submissionResults
    .map((r) => r.data?.data)
    .filter((s): s is WithReport => s != null && s.report != null)
    .map((s) => ({
      id: s.id,
      name: s.candidateName,
      avatarUrl: s.candidateAvatarUrl,
      score: s.score,
      color: getChartColor(s.candidateName),
      summary: s.report.summary,
      scores: s.report.rubricScore,
    }));

  if (candidates.length < 2) {
    return (
      <>
        <NotEnoughCandidates
          challengeId={challengeId}
          challengeName={challenge.name}
        />
        <Outlet />
      </>
    );
  }

  return (
    <>
      <CompareView
        challengeId={challengeId}
        challengeName={challenge.name}
        candidates={candidates}
      />
      <Outlet />
    </>
  );
}

export const Route = createFileRoute('/challenges/$challengeId/compare')({
  validateSearch: compareSearchSchema,
  loaderDeps: ({ search }) => ({ ids: search.ids }),
  loader: ({ context, params, deps }) =>
    Promise.all([
      context.queryClient.ensureQueryData(
        getGetChallengeQueryOptions(params.challengeId),
      ),
      ...deps.ids.map((id) =>
        context.queryClient.ensureQueryData(getGetSubmissionQueryOptions(id)),
      ),
    ]),
  component: ComparePage,
  pendingComponent: CompareSkeleton,
  errorComponent: ({ error }) => <RouteError error={error} />,
});
