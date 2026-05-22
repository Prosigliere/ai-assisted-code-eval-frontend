import { standardSchemaResolver } from '@hookform/resolvers/standard-schema';
import { z } from 'zod';

/**
 * Shared schema and defaults for the create and edit challenge forms. Both
 * flows submit the same fields; only the mutation and default values differ.
 */
export const challengeFormSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  description: z.string().min(1, 'Description is required'),
  specialty: z.string().min(1, 'Specialty is required'),
  codeRepository: z.string().url('Must be a valid URL'),
  referenceRepository: z.union([
    z.string().url('Must be a valid URL'),
    z.literal(''),
  ]),
  reviewGuidelineFile: z.instanceof(File).nullable(),
});

export type ChallengeFormValues = z.infer<typeof challengeFormSchema>;

const EMPTY_DEFAULTS: ChallengeFormValues = {
  name: '',
  description: '',
  specialty: '',
  codeRepository: '',
  referenceRepository: '',
  reviewGuidelineFile: null,
};

/** Pass to `useForm` so the route can read `formState.isDirty`. */
export function challengeFormOptions(defaults?: Partial<ChallengeFormValues>) {
  return {
    resolver: standardSchemaResolver(challengeFormSchema),
    defaultValues: { ...EMPTY_DEFAULTS, ...defaults },
  } as const;
}
