import { createFileRoute, Outlet } from '@tanstack/react-router';
import { z } from 'zod';
import {
  getGetChallengeQueryOptions,
  getGetSubmissionQueryOptions,
} from '@/api/generated';
import { RouteError } from '@/components/route-error';
import { CompareSkeleton } from './-components/compare-skeleton';
import { CompareView } from './-components/compare-view';
import { NotEnoughCandidates } from './-components/not-enough-candidates';
import { useCompareData } from './-hooks/use-compare-data';

const compareSearchSchema = z.object({
  ids: z.array(z.string()).optional().default([]),
});

function ComparePage() {
  const { challengeId, challenge, candidates } = useCompareData();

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
