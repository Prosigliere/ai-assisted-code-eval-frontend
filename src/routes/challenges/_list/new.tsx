import { createFileRoute, useNavigate } from '@tanstack/react-router';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { CreateChallengeForm } from '@/components/challenges/create-challenge-form';

function CreateChallengeDialog() {
  const navigate = useNavigate();

  const close = () => {
    navigate({ to: '/challenges' });
  };

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) close();
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create challenge</DialogTitle>
          <DialogDescription>
            Define a new technical challenge for candidate evaluation.
          </DialogDescription>
        </DialogHeader>

        <CreateChallengeForm onClose={close} />
      </DialogContent>
    </Dialog>
  );
}

export const Route = createFileRoute('/challenges/_list/new')({
  component: CreateChallengeDialog,
});
