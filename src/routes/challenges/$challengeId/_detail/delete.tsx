import { useQueryClient } from '@tanstack/react-query';
import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { toast } from 'sonner';
import {
  getListChallengesQueryKey,
  useDeleteChallenge,
  useGetChallenge,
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

function DeleteChallengeConfirmation() {
  const { challengeId } = Route.useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const deleteMutation = useDeleteChallenge();
  const { data } = useGetChallenge(challengeId);
  const challengeName = data?.data?.name;

  const modal = useRouteModal(() => {
    void navigate({
      to: '/challenges/$challengeId',
      params: { challengeId },
    });
  });

  function handleConfirm() {
    deleteMutation.mutate(
      { challengeId },
      {
        onSuccess: () => {
          void queryClient.invalidateQueries({
            queryKey: getListChallengesQueryKey(),
          });
          toast.success('Challenge deleted');
          void navigate({ to: '/challenges' });
        },
        onError: () => {
          toast.error('Failed to delete challenge');
        },
      },
    );
  }

  return (
    <AlertDialog {...modal.rootProps}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete challenge</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to delete
            {challengeName ? ` "${challengeName}"` : ' this challenge'}? Its
            candidates and reviews will no longer be accessible. This action
            cannot be undone.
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
            {deleteMutation.isPending ? 'Deleting…' : 'Delete'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export const Route = createFileRoute('/challenges/$challengeId/_detail/delete')(
  {
    component: DeleteChallengeConfirmation,
  },
);
