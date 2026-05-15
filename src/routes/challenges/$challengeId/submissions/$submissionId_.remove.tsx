import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { toast } from 'sonner';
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
import { useRouteModal } from '@/lib/useRouteModal';

function RemoveCandidateConfirmation() {
  const { challengeId } = Route.useParams();
  const navigate = useNavigate();

  const modal = useRouteModal(() => {
    void navigate({
      to: '/challenges/$challengeId',
      params: { challengeId },
    });
  });

  function handleConfirm() {
    toast.info('Candidate removal is not yet supported by the API');
    modal.close();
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
          <AlertDialogAction variant="destructive" onClick={handleConfirm}>
            Remove
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export const Route = createFileRoute(
  '/challenges/$challengeId/submissions/$submissionId_/remove',
)({
  component: RemoveCandidateConfirmation,
});
