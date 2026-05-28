import {
  challengeFormOptions,
  type ChallengeFormValues,
} from '@/features/challenge-form/challenge-form';

export type CreateChallengeFormValues = ChallengeFormValues;

/** Pass to `useForm` in the route so the route can read `formState.isDirty`. */
export const createChallengeFormOptions = challengeFormOptions();
