import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import {
  getGetSubmissionQueryKey,
  getListChallengeSubmissionsQueryKey,
  useGetSubmission,
  useReEvaluateSubmission,
} from '@/api/generated';
import {
  ResponsiveDrawer,
  ResponsiveDrawerContent,
} from '@/components/ui/responsive-drawer';
import { pollWhileSubmissionPending } from '@/lib/poll-while-pending';
import { useRouteModal } from '@/lib/useRouteModal';
import { useDocumentTitle } from '@/lib/useDocumentTitle';
import { ReviewHeader } from './review-header';
import { ReviewBody } from './review-body';
import { ReviewFooter } from './review-footer';

export { ReviewDrawerError } from './review-drawer-error';

interface ReviewDrawerProps {
  challengeId: string;
  submissionId: string;
  onNavigateAway: () => void;
}

export function ReviewDrawer({
  challengeId,
  submissionId,
  onNavigateAway,
}: ReviewDrawerProps) {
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

  const modal = useRouteModal(onNavigateAway);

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
        className="flex flex-col gap-0 p-0"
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
