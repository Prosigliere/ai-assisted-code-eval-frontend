import {
  createFileRoute,
  Outlet,
  stripSearchParams,
} from '@tanstack/react-router';
import {
  getGetChallengeQueryOptions,
  getListChallengeSubmissionsQueryOptions,
} from '@/api/generated';
import { PageAction } from '@/components/ui/page-action';
import { RouteError } from '@/components/route-error';
import { SubmissionsList } from './-components/submissions-list/submissions-list';
import {
  SUBMISSIONS_SEARCH_DEFAULTS,
  submissionsSearchSchema,
  toListParams,
} from './-components/submissions-list/submissions-search';
import { ChallengeDetailHeader } from './-components/challenge-detail-header';
import { ChallengeDetailSkeleton } from './-components/challenge-detail-skeleton';
import { useChallengeDetail } from './-hooks/use-challenge-detail';

function ChallengeDetailPage() {
  const { challengeId, challenge, search } = useChallengeDetail();

  return (
    <>
      <div className="flex flex-col gap-6 sm:gap-8">
        <ChallengeDetailHeader
          challengeId={challengeId}
          challenge={challenge}
        />

        <div className="flex flex-col gap-3 sm:gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-base font-medium text-fg-subtle sm:text-lg sm:text-fg">
              Candidates · {challenge.candidateCount}
            </h2>
            <PageAction
              to="/challenges/$challengeId/submissions/new"
              params={{ challengeId }}
              icon="plus"
              label="Add candidate"
            />
          </div>

          <SubmissionsList challengeId={challengeId} search={search} />
        </div>
      </div>

      <Outlet />
    </>
  );
}

export const Route = createFileRoute('/challenges/$challengeId/_detail')({
  validateSearch: submissionsSearchSchema,
  search: { middlewares: [stripSearchParams(SUBMISSIONS_SEARCH_DEFAULTS)] },
  loaderDeps: ({ search }) => search,
  loader: ({ context, params, deps }) =>
    Promise.all([
      context.queryClient.ensureQueryData(
        getGetChallengeQueryOptions(params.challengeId),
      ),
      context.queryClient.ensureQueryData(
        getListChallengeSubmissionsQueryOptions(
          params.challengeId,
          toListParams(deps),
        ),
      ),
    ]),
  component: ChallengeDetailPage,
  pendingComponent: ChallengeDetailSkeleton,
  errorComponent: ({ error }) => <RouteError error={error} />,
});
