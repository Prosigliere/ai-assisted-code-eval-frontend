import { useForm } from 'react-hook-form';
import { createFileRoute, useNavigate } from '@tanstack/react-router';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { CreateChallengeForm } from './-components/create-challenge-form';
import { createChallengeFormOptions } from './-components/create-challenge-form-options';
import { useRouteModal } from '@/lib/useRouteModal';
import { useUnsavedChangesGuard } from '@/lib/useUnsavedChangesGuard';

function CreateChallengeDialog() {
  const navigate = useNavigate();
  const form = useForm(createChallengeFormOptions);
  const { isDirty } = form.formState;

  const routeModal = useRouteModal(() => {
    void navigate({ to: '/challenges' });
  });

  const modal = useUnsavedChangesGuard({
    modal: routeModal,
    hasUnsavedChanges: () => isDirty,
  });

  return (
    <Dialog {...modal.rootProps}>
      <DialogContent onDismiss={modal.confirmClose}>
        <DialogHeader>
          <DialogTitle>Create challenge</DialogTitle>
          <DialogDescription>
            Define a new technical challenge for candidate evaluation.
          </DialogDescription>
        </DialogHeader>

        <CreateChallengeForm
          form={form}
          onClose={modal.close}
          onCreated={routeModal.close}
        />
      </DialogContent>
    </Dialog>
  );
}

export const Route = createFileRoute('/challenges/_list/new')({
  component: CreateChallengeDialog,
});
