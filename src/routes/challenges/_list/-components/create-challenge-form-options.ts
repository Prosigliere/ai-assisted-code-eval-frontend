import { standardSchemaResolver } from '@hookform/resolvers/standard-schema';
import { z } from 'zod';

const schema = z.object({
  name: z.string().min(1, 'Name is required'),
  description: z.string(),
  specialty: z.string(),
  codeRepository: z.string().url('Must be a valid URL'),
  referenceRepository: z.union([
    z.string().url('Must be a valid URL'),
    z.literal(''),
  ]),
  reviewGuidelineFile: z.instanceof(File).nullable(),
});

export type CreateChallengeFormValues = z.infer<typeof schema>;

/** Pass to `useForm` in the route so the route can read `formState.isDirty`. */
export const createChallengeFormOptions = {
  resolver: standardSchemaResolver(schema),
  defaultValues: {
    name: '',
    description: '',
    specialty: '',
    codeRepository: '',
    referenceRepository: '',
    reviewGuidelineFile: null,
  },
} as const;
