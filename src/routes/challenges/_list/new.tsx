import { createFileRoute, useNavigate } from '@tanstack/react-router';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { CreateChallengeForm } from './-components/create-challenge-form';
import { useRouteModal } from '@/lib/useRouteModal';

function CreateChallengeDialog() {
  const navigate = useNavigate();

  const modal = useRouteModal(() => {
    void navigate({ to: '/challenges' });
  });

  return (
    <Dialog {...modal.rootProps}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create challenge</DialogTitle>
          <DialogDescription>
            Define a new technical challenge for candidate evaluation.
          </DialogDescription>
        </DialogHeader>

        <CreateChallengeForm onClose={modal.close} />
      </DialogContent>
    </Dialog>
  );
}

export const Route = createFileRoute('/challenges/_list/new')({
  component: CreateChallengeDialog,
});
