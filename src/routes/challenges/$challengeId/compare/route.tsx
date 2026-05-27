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
  const state = useCompareData();

  return (
    <>
      {state.status === 'loading' && <CompareSkeleton />}
      {state.status === 'error' && (
        <RouteError
          error={new Error('This challenge could not be found.')}
          reset={state.reset}
        />
      )}
      {state.status === 'not-enough' && (
        <NotEnoughCandidates
          challengeId={state.challengeId}
          challengeName={state.challengeName}
        />
      )}
      {state.status === 'ready' && (
        <CompareView
          challengeId={state.challengeId}
          challengeName={state.challengeName}
          candidates={state.candidates}
        />
      )}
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
