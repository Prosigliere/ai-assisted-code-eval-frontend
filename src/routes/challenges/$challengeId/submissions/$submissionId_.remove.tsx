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

function RemoveCandidateConfirmation() {
  const { challengeId } = Route.useParams();
  const navigate = useNavigate();

  function handleClose() {
    void navigate({
      to: '/challenges/$challengeId',
      params: { challengeId },
    });
  }

  function handleConfirm() {
    toast.info('Candidate removal is not yet supported by the API');
    handleClose();
  }

  return (
    <AlertDialog
      open
      onOpenChange={(open) => {
        if (!open) handleClose();
      }}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Remove candidate</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to remove this candidate? This action cannot
            be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={handleClose}>Cancel</AlertDialogCancel>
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
