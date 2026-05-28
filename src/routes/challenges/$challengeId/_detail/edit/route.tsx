import { useForm } from 'react-hook-form';
import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { getGetChallengeQueryOptions, useGetChallenge } from '@/api/generated';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { useRouteModal } from '@/lib/useRouteModal';
import { useUnsavedChangesGuard } from '@/lib/useUnsavedChangesGuard';
import { asNullableString } from '@/lib/utils';
import { EditChallengeForm } from './-components/edit-challenge-form';
import { challengeFormOptions } from '@/features/challenge-form/challenge-form';

function EditChallengeDialog() {
  const { challengeId } = Route.useParams();
  const navigate = useNavigate();
  const { data } = useGetChallenge(challengeId);
  const challenge = data?.data;

  const form = useForm(
    challengeFormOptions({
      name: challenge?.name ?? '',
      description: challenge?.description ?? '',
      specialty: challenge?.specialty ?? '',
      codeRepository: challenge?.codeRepository ?? '',
      referenceRepository:
        asNullableString(challenge?.referenceRepository) ?? '',
    }),
  );
  const { isDirty } = form.formState;

  const routeModal = useRouteModal(() => {
    void navigate({
      to: '/challenges/$challengeId',
      params: { challengeId },
    });
  });

  const modal = useUnsavedChangesGuard({
    modal: routeModal,
    hasUnsavedChanges: () => isDirty,
  });

  return (
    <Dialog {...modal.rootProps}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit challenge</DialogTitle>
          <DialogDescription>
            Update the challenge details. The URL slug stays the same.
          </DialogDescription>
        </DialogHeader>

        <EditChallengeForm
          form={form}
          challengeId={challengeId}
          hasGuideline={!!asNullableString(challenge?.reviewGuidelineMd)}
          onClose={modal.close}
          onSaved={routeModal.close}
        />
      </DialogContent>
    </Dialog>
  );
}

export const Route = createFileRoute('/challenges/$challengeId/_detail/edit')({
  loader: ({ context, params }) =>
    context.queryClient.ensureQueryData(
      getGetChallengeQueryOptions(params.challengeId),
    ),
  component: EditChallengeDialog,
});
