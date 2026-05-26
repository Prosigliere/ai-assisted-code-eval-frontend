import type { UseFormReturn } from 'react-hook-form';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useCreateChallenge, getListChallengesQueryKey } from '@/api/generated';
import type { CreateChallengeDto } from '@/api/generated';
import { DialogBody, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { MiniSpinner } from '@/components/ui/mini-spinner';
import { handleFormError } from '@/lib/form-errors';
import { ChallengeFormFields } from '../../../-components/challenge-form-fields';
import type { CreateChallengeFormValues } from './create-challenge-form-options';

function CreateChallengeForm({
  form,
  onClose,
  onCreated,
}: {
  form: UseFormReturn<CreateChallengeFormValues>;
  onClose: () => void;
  onCreated: () => void;
}) {
  const queryClient = useQueryClient();
  const createMutation = useCreateChallenge();

  const { handleSubmit, reset } = form;

  const onSubmit = async (values: CreateChallengeFormValues) => {
    let reviewGuidelineMd: string | undefined;
    if (values.reviewGuidelineFile) {
      reviewGuidelineMd = await values.reviewGuidelineFile.text();
    }

    const dto: CreateChallengeDto = {
      name: values.name,
      description: values.description ?? '',
      codeRepository: values.codeRepository,
      specialty: values.specialty ?? '',
      referenceRepository: values.referenceRepository || undefined,
      reviewGuidelineMd,
    };

    createMutation.mutate(
      { data: dto },
      {
        onSuccess: () => {
          void queryClient.invalidateQueries({
            queryKey: getListChallengesQueryKey(),
          });
          toast.success('Challenge created');
          reset();
          onCreated();
        },
        onError: (err) => {
          handleFormError(err, {
            form,
            toastPrefix: 'Failed to create challenge',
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
        <ChallengeFormFields form={form} />
      </DialogBody>

      <DialogFooter>
        <Button type="button" variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button
          type="submit"
          variant="primary"
          disabled={createMutation.isPending}
        >
          {createMutation.isPending && <MiniSpinner />}
          Create
        </Button>
      </DialogFooter>
    </form>
  );
}

export { CreateChallengeForm };
