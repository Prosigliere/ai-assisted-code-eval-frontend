import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import {
  getGetSubmissionQueryOptions,
  getGetSubmissionQueryKey,
  getListChallengeSubmissionsQueryKey,
  useGetSubmission,
  useReEvaluateSubmission,
} from '@/api/generated';
import {
  ResponsiveDrawer,
  ResponsiveDrawerContent,
} from '@/components/ui/responsive-drawer';
import { SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { Icon } from '@/components/ui/icon';
import { RouteError } from '@/components/route-error';
import { pollWhileSubmissionPending } from '@/lib/poll-while-pending';
import { useRouteModal } from '@/lib/useRouteModal';
import { useDocumentTitle } from '@/lib/useDocumentTitle';
import { ReviewHeader } from './-components/review-header';
import { ReviewBody } from './-components/review-body';
import { ReviewFooter } from './-components/review-footer';

const DRAWER_CONTENT_CLASS = 'flex flex-col gap-0 p-0';

function ReviewDrawer() {
  const { challengeId, submissionId } = Route.useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const result = useGetSubmission(submissionId, {
    query: {
      refetchInterval: (query) => {
        return pollWhileSubmissionPending(query.state.data?.data.status);
      },
    },
  });

  const submission = result.data?.data;

  useDocumentTitle(
    submission ? `Review: ${submission.candidateName}` : 'Review',
  );

  const reEvaluateMutation = useReEvaluateSubmission();

  const modal = useRouteModal(() => {
    void navigate({
      to: '/challenges/$challengeId',
      params: { challengeId },
      search: (prev) => prev,
    });
  });

  const handleRerun = () => {
    reEvaluateMutation.mutate(
      { submissionId },
      {
        onSuccess: () => {
          void queryClient.invalidateQueries({
            queryKey: getGetSubmissionQueryKey(submissionId),
          });
          void queryClient.invalidateQueries({
            queryKey: getListChallengeSubmissionsQueryKey(challengeId),
          });
          toast.success('Re-evaluation started');
        },
        onError: () => {
          toast.error('Failed to start re-evaluation');
        },
      },
    );
  };

  return (
    <ResponsiveDrawer {...modal.rootProps}>
      <ResponsiveDrawerContent
        showCloseButton={false}
        onDismiss={modal.close}
        className={DRAWER_CONTENT_CLASS}
      >
        <ReviewHeader submission={submission} onClose={modal.close} />
        <div className="min-h-0 flex-1 overflow-y-auto px-4 pt-5 pb-7 md:px-8 md:pt-6">
          <ReviewBody submission={submission} />
        </div>
        <ReviewFooter
          submission={submission}
          onRerun={handleRerun}
          isRerunning={reEvaluateMutation.isPending}
        />
      </ResponsiveDrawerContent>
    </ResponsiveDrawer>
  );
}

function ReviewDrawerError({ error }: { error: Error }) {
  const { challengeId } = Route.useParams();
  const navigate = useNavigate();

  const modal = useRouteModal(() => {
    void navigate({
      to: '/challenges/$challengeId',
      params: { challengeId },
      search: (prev) => prev,
    });
  });

  return (
    <ResponsiveDrawer {...modal.rootProps}>
      <ResponsiveDrawerContent
        showCloseButton={false}
        className={DRAWER_CONTENT_CLASS}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border-soft px-5 pt-6 pb-5 sm:px-8 sm:pt-7">
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-medium uppercase leading-normal tracking-[0.72px] text-fg-subtle">
              Review
            </span>
            <SheetTitle className="text-2xl font-semibold leading-normal tracking-[-0.22px] text-fg sm:text-3xl">
              Unable to load submission
            </SheetTitle>
            <SheetDescription className="sr-only">
              The review for this submission could not be loaded.
            </SheetDescription>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={modal.close}
            className="flex size-8 items-center justify-center rounded-md text-fg-subtle transition-colors hover:bg-subtle-bg hover:text-fg"
          >
            <Icon name="x" className="size-4.5" />
          </button>
        </div>
        <div className="flex min-h-0 flex-1 items-center overflow-y-auto px-5 sm:px-8">
          <RouteError error={error} />
        </div>
      </ResponsiveDrawerContent>
    </ResponsiveDrawer>
  );
}

export const Route = createFileRoute(
  '/challenges/$challengeId/submissions/$submissionId',
)({
  loader: ({ context, params }) =>
    context.queryClient.ensureQueryData(
      getGetSubmissionQueryOptions(params.submissionId),
    ),
  component: ReviewDrawer,
  errorComponent: ({ error }) => <ReviewDrawerError error={error} />,
});
