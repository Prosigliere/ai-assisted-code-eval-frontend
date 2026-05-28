import { useFormState, useWatch, type UseFormReturn } from 'react-hook-form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Field } from '@/components/ui/field';
import { FileDrop } from '@/components/ui/file-drop';
import type { ChallengeFormValues } from './challenge-form';

export function ChallengeFormFields({
  form,
  guidelineHint = 'Upload a .md file (optional)',
}: {
  form: UseFormReturn<ChallengeFormValues>;
  guidelineHint?: string;
}) {
  const { register, setValue, control } = form;

  const { errors } = useFormState({ control });
  const reviewGuidelineFile = useWatch({
    control,
    name: 'reviewGuidelineFile',
  });

  return (
    <>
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

      <Field label="Review Guideline" hint={guidelineHint}>
        <FileDrop
          accept=".md"
          value={reviewGuidelineFile ?? null}
          onFile={(f) =>
            setValue('reviewGuidelineFile', f ?? null, {
              shouldValidate: true,
              shouldDirty: true,
            })
          }
        />
      </Field>
    </>
  );
}
