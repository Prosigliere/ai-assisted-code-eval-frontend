import type { UseFormReturn } from 'react-hook-form';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import {
  useUpdateChallenge,
  getGetChallengeQueryKey,
  getListChallengesQueryKey,
} from '@/api/generated';
import type { UpdateChallengeDto } from '@/api/generated';
import { DialogBody, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { MiniSpinner } from '@/components/ui/mini-spinner';
import { handleFormError } from '@/lib/form-errors';
import { ChallengeFormFields } from '../../../../-components/challenge-form-fields';
import type { ChallengeFormValues } from '../../../../-components/challenge-form';

function EditChallengeForm({
  form,
  challengeId,
  hasGuideline,
  onClose,
  onSaved,
}: {
  form: UseFormReturn<ChallengeFormValues>;
  challengeId: string;
  hasGuideline: boolean;
  onClose: () => void;
  onSaved: () => void;
}) {
  const queryClient = useQueryClient();
  const updateMutation = useUpdateChallenge();

  const { handleSubmit, reset } = form;

  const onSubmit = async (values: ChallengeFormValues) => {
    const dto: UpdateChallengeDto = {
      name: values.name,
      description: values.description,
      specialty: values.specialty,
      codeRepository: values.codeRepository,
      referenceRepository: values.referenceRepository,
    };

    if (values.reviewGuidelineFile) {
      dto.reviewGuidelineMd = await values.reviewGuidelineFile.text();
    }

    updateMutation.mutate(
      { challengeId, data: dto },
      {
        onSuccess: () => {
          void queryClient.invalidateQueries({
            queryKey: getGetChallengeQueryKey(challengeId),
          });
          void queryClient.invalidateQueries({
            queryKey: getListChallengesQueryKey(),
          });
          reset(values);
          toast.success('Challenge updated');
          onSaved();
        },
        onError: (err) => {
          handleFormError(err, {
            form,
            toastPrefix: 'Failed to update challenge',
          });
        },
      },
    );
  };

  return (
    <form
      onSubmit={(e) => {
        void handleSubmit(onSubmit)(e);
      }}
    >
      <DialogBody>
        <ChallengeFormFields
          form={form}
          guidelineHint={
            hasGuideline
              ? 'Upload a .md file to replace the current guideline'
              : 'Upload a .md file (optional)'
          }
        />
      </DialogBody>

      <DialogFooter>
        <Button type="button" variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button
          type="submit"
          variant="primary"
          disabled={updateMutation.isPending}
        >
          {updateMutation.isPending && <MiniSpinner />}
          Save changes
        </Button>
      </DialogFooter>
    </form>
  );
}

export { EditChallengeForm };
