import {
  createFileRoute,
  Link,
  Outlet,
  stripSearchParams,
} from '@tanstack/react-router';
import {
  getGetChallengeQueryOptions,
  getListChallengeSubmissionsQueryOptions,
  useGetChallenge,
} from '@/api/generated';
import { Badge } from '@/components/ui/badge';
import { PageAction } from '@/components/ui/page-action';
import { ResourceChip } from '@/components/ui/resource-chip';
import { ExpandableText } from '@/components/ui/expandable-text';
import { Icon } from '@/components/ui/icon';
import { Skeleton } from '@/components/ui/skeleton';
import { RouteError } from '@/components/route-error';
import { useDocumentTitle } from '@/lib/useDocumentTitle';
import { asNullableString } from '@/lib/utils';
import { SubmissionsList } from './-components/submissions-list/submissions-list';
import {
  SUBMISSIONS_SEARCH_DEFAULTS,
  submissionsSearchSchema,
  toListParams,
} from './-components/submissions-list/submissions-search';
import { ReviewGuidelineDialog } from './-components/review-guideline-dialog';
import { ChallengeActionsMenu } from './-components/challenge-actions-menu';

function ChallengeDetailSkeleton() {
  return (
    <div
      role="status"
      aria-busy="true"
      className="flex flex-col gap-6 sm:gap-8"
    >
      <span className="sr-only">Loading challenge…</span>
      <div className="flex flex-col gap-4 sm:gap-6">
        <Skeleton className="h-4 w-32" />
        <div className="flex flex-col gap-1.5 sm:gap-2">
          <div className="flex items-center gap-3">
            <Skeleton className="h-7 w-56" />
            <Skeleton className="h-5 w-20 rounded-full" />
          </div>
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-6">
            <Skeleton className="h-5 w-80 max-w-full md:flex-1" />
            <div className="flex flex-wrap items-center gap-2">
              <Skeleton className="h-7 w-32 rounded-pill" />
              <Skeleton className="h-7 w-36 rounded-pill" />
              <Skeleton className="h-7 w-32 rounded-pill" />
              <Skeleton className="size-7 rounded-pill" />
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-3 sm:gap-4">
        <Skeleton className="h-6 w-40" />
        <div className="flex flex-col gap-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-12 w-full" />
          ))}
        </div>
      </div>
    </div>
  );
}

function ChallengeDetailPage() {
  const { challengeId } = Route.useParams();
  const search = Route.useSearch();
  const result = useGetChallenge(challengeId);
  const challenge = result.data?.data;

  useDocumentTitle(challenge?.name);

  // Don't spin forever on an empty/404 response.
  if (result.isPending) return <ChallengeDetailSkeleton />;

  if (result.isError) {
    const error =
      result.error instanceof Error
        ? result.error
        : new Error('Failed to load this challenge.');
    return <RouteError error={error} />;
  }

  if (!challenge) {
    return (
      <RouteError
        error={new Error('This challenge could not be found.')}
        reset={() => void result.refetch()}
      />
    );
  }

  const refRepo = asNullableString(challenge.referenceRepository);
  const reviewMd = asNullableString(challenge.reviewGuidelineMd);

  return (
    <>
      <div className="flex flex-col gap-6 sm:gap-8">
        <div className="flex flex-col gap-4 sm:gap-6">
          <Link
            to="/challenges"
            className="inline-flex items-center gap-1.5 self-start text-sm text-fg-subtle hover:text-fg"
          >
            <Icon name="arrow-left" className="size-3.5" />
            Back to challenges
          </Link>

          <div className="flex flex-col gap-1.5 sm:gap-2">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-semibold tracking-tight text-fg">
                {challenge.name}
              </h1>
              <Badge variant="secondary" className="hidden md:inline-flex">
                {challenge.specialty}
              </Badge>
            </div>

            <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-6">
              <div className="min-w-0 md:flex-1">
                <ExpandableText
                  text={challenge.description}
                  clampClassName="line-clamp-2"
                  className="text-sm text-fg-muted sm:text-base"
                />
              </div>
              <div className="flex flex-wrap items-center gap-2 md:flex-none md:justify-end">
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
                {reviewMd && <ReviewGuidelineDialog content={reviewMd} />}
                <ChallengeActionsMenu
                  challengeId={challengeId}
                  challengeName={challenge.name}
                />
              </div>
            </div>
          </div>
        </div>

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
