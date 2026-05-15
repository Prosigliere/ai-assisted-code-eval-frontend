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
import { Sheet, SheetContent } from '@/components/ui/sheet';
import { isTerminal } from '@/lib/submission-status';
import { ReviewHeader } from './-components/review-header';
import { ReviewBody } from './-components/review-body';
import { ReviewFooter } from './-components/review-footer';

const POLL_INTERVAL = 3_000;

function ReviewDrawer() {
  const { challengeId, submissionId } = Route.useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const result = useGetSubmission(submissionId, {
    query: {
      refetchInterval: (query) => {
        const resp = query.state.data;
        if (resp?.status === 200 && isTerminal(resp.data.status)) return false;
        return POLL_INTERVAL;
      },
    },
  });

  const submission = result.data?.status === 200 ? result.data.data : undefined;

  const evaluateMutation = useEvaluateSubmission();

  const handleClose = () => {
    void navigate({ to: '/challenges/$challengeId', params: { challengeId } });
  };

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
    <Sheet
      open
      onOpenChange={(open) => {
        if (!open) handleClose();
      }}
    >
      <SheetContent
        side="right"
        showCloseButton={false}
        className="flex w-140! max-w-140! flex-col gap-0 border-0! p-0 shadow-drawer"
      >
        <ReviewHeader submission={submission} onClose={handleClose} />
        <div className="min-h-0 flex-1 overflow-y-auto px-8 pt-6 pb-7">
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

export const Route = createFileRoute(
  '/challenges/$challengeId/submissions/$submissionId',
)({
  loader: ({ context, params }) =>
    context.queryClient.ensureQueryData(
      getGetSubmissionQueryOptions(params.submissionId),
    ),
  component: ReviewDrawer,
});
