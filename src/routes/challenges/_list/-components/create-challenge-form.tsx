import type { UseFormReturn } from 'react-hook-form';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useCreateChallenge, getListChallengesQueryKey } from '@/api/generated';
import type { CreateChallengeDto } from '@/api/generated';
import { DialogBody, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Field } from '@/components/ui/field';
import { FileDrop } from '@/components/ui/file-drop';
import { MiniSpinner } from '@/components/ui/mini-spinner';
import type { CreateChallengeFormValues } from './create-challenge-form-options';

function CreateChallengeForm({
  form,
  onClose,
  onCreated,
}: {
  form: UseFormReturn<CreateChallengeFormValues>;
  /** Guarded close (Cancel / overlay). */
  onClose: () => void;
  /** Unguarded close after a successful create (form is still dirty). */
  onCreated: () => void;
}) {
  const queryClient = useQueryClient();
  const createMutation = useCreateChallenge();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = form;

  const reviewGuidelineFile = watch('reviewGuidelineFile');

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
          onCreated();
        },
        onError: (err) => {
          toast.error(
            `Failed to create challenge: ${(err as Error)?.message ?? 'Unknown error'}`,
          );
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
        <Field label="Name" error={errors.name?.message}>
          <Input
            placeholder="e.g. Senior Frontend Engineer"
            {...register('name')}
            aria-invalid={!!errors.name}
          />
        </Field>

        <Field label="Description" error={errors.description?.message}>
          <Textarea
            placeholder="Describe the challenge..."
            rows={3}
            {...register('description')}
            aria-invalid={!!errors.description}
          />
        </Field>

        <Field label="Specialty" error={errors.specialty?.message}>
          <Input
            placeholder="e.g. Frontend, Backend, Data"
            {...register('specialty')}
            aria-invalid={!!errors.specialty}
          />
        </Field>

        <Field label="Code Repository" error={errors.codeRepository?.message}>
          <Input
            placeholder="https://github.com/org/challenge-repo"
            {...register('codeRepository')}
            aria-invalid={!!errors.codeRepository}
          />
        </Field>

        <Field
          label="Reference Repository"
          hint="Optional — solution reference"
          error={errors.referenceRepository?.message}
        >
          <Input
            placeholder="https://github.com/org/solution-repo"
            {...register('referenceRepository')}
            aria-invalid={!!errors.referenceRepository}
          />
        </Field>

        <Field label="Review Guideline" hint="Upload a .md file (optional)">
          <FileDrop
            accept=".md"
            value={reviewGuidelineFile ?? null}
            onFile={(f) =>
              setValue('reviewGuidelineFile', f ?? null, {
                shouldValidate: true,
              })
            }
          />
        </Field>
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
