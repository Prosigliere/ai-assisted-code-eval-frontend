import { useQueryClient } from '@tanstack/react-query';
import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { toast } from 'sonner';
import {
  getGetChallengeQueryKey,
  getListChallengeSubmissionsQueryKey,
  useDeleteSubmission,
} from '@/api/generated';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { MiniSpinner } from '@/components/ui/mini-spinner';
import { useRouteModal } from '@/lib/useRouteModal';

function RemoveCandidateConfirmation() {
  const { challengeId, submissionId } = Route.useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const deleteMutation = useDeleteSubmission();

  const modal = useRouteModal(() => {
    void navigate({
      to: '/challenges/$challengeId',
      params: { challengeId },
    });
  });

  function handleConfirm() {
    deleteMutation.mutate(
      { submissionId },
      {
        onSuccess: () => {
          void queryClient.invalidateQueries({
            queryKey: getListChallengeSubmissionsQueryKey(challengeId),
          });
          void queryClient.invalidateQueries({
            queryKey: getGetChallengeQueryKey(challengeId),
          });
          toast.success('Candidate removed');
          modal.close();
        },
        onError: () => {
          toast.error('Failed to remove candidate');
        },
      },
    );
  }

  return (
    <AlertDialog {...modal.rootProps}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Remove candidate</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to remove this candidate? This action cannot
            be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={modal.close}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            onClick={handleConfirm}
            disabled={deleteMutation.isPending}
          >
            {deleteMutation.isPending && <MiniSpinner />}
            {deleteMutation.isPending ? 'Removing…' : 'Remove'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export const Route = createFileRoute(
  '/challenges/$challengeId/_detail/submissions/$submissionId_/remove',
)({
  component: RemoveCandidateConfirmation,
});
