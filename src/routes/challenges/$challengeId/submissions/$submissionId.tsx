import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import {
  getGetSubmissionQueryOptions,
  getGetSubmissionQueryKey,
  getListChallengeSubmissionsQueryKey,
  useGetSubmission,
  useEvaluateSubmission,
} from '@/api/generated';
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet';
import { Icon } from '@/components/ui/icon';
import { RouteError } from '@/components/route-error';
import { pollWhileSubmissionPending } from '@/lib/poll-while-pending';
import { useRouteModal } from '@/lib/useRouteModal';
import { useDocumentTitle } from '@/lib/useDocumentTitle';
import { ReviewHeader } from './-components/review-header';
import { ReviewBody } from './-components/review-body';
import { ReviewFooter } from './-components/review-footer';

const DRAWER_CONTENT_CLASS =
  'flex w-full! max-w-full! sm:w-140! sm:max-w-140! flex-col gap-0 border-0! p-0 shadow-drawer';

function ReviewDrawer() {
  const { challengeId, submissionId } = Route.useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const result = useGetSubmission(submissionId, {
    query: {
      refetchInterval: (query) => {
        const resp = query.state.data;
        const status = resp?.status === 200 ? resp.data.status : undefined;
        return pollWhileSubmissionPending(status);
      },
    },
  });

  const submission = result.data?.status === 200 ? result.data.data : undefined;

  useDocumentTitle(
    submission ? `Review: ${submission.candidateName}` : 'Review',
  );

  const evaluateMutation = useEvaluateSubmission();

  const modal = useRouteModal(() => {
    void navigate({ to: '/challenges/$challengeId', params: { challengeId } });
  });

  const handleRerun = () => {
    evaluateMutation.mutate(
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

  const handleExportPdf = () => {
    toast.info('PDF export coming soon');
  };

  return (
    <Sheet {...modal.rootProps}>
      <SheetContent
        side="right"
        showCloseButton={false}
        className={DRAWER_CONTENT_CLASS}
      >
        <ReviewHeader submission={submission} onClose={modal.close} />
        <div className="min-h-0 flex-1 overflow-y-auto px-5 pt-6 pb-7 sm:px-8">
          <ReviewBody submission={submission} />
        </div>
        <ReviewFooter
          onRerun={handleRerun}
          onExportPdf={handleExportPdf}
          isRerunning={evaluateMutation.isPending}
        />
      </SheetContent>
    </Sheet>
  );
}

function ReviewDrawerError({ error }: { error: Error }) {
  const { challengeId } = Route.useParams();
  const navigate = useNavigate();

  const modal = useRouteModal(() => {
    void navigate({ to: '/challenges/$challengeId', params: { challengeId } });
  });

  return (
    <Sheet {...modal.rootProps}>
      <SheetContent
        side="right"
        showCloseButton={false}
        className={DRAWER_CONTENT_CLASS}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border-soft px-5 pt-6 pb-5 sm:px-8 sm:pt-7">
          <div>
            <span className="mb-1.5 block text-xs font-medium uppercase leading-normal tracking-[0.72px] text-fg-subtle">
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
      </SheetContent>
    </Sheet>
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
