import { useParams, useSearch } from '@tanstack/react-router';
import { useGetChallenge, type ChallengeDetailDto } from '@/api/generated';
import { useDocumentTitle } from '@/lib/useDocumentTitle';
import { asNullableString } from '@/lib/utils';
import type { SubmissionsSearch } from '../-components/submissions-list/submissions-search';

type ChallengeDetailState =
  | { status: 'loading' }
  | { status: 'error'; error: Error; reset?: () => void }
  | {
      status: 'ready';
      challengeId: string;
      challenge: ChallengeDetailDto;
      refRepo: string | null;
      reviewMd: string | null;
      search: SubmissionsSearch;
    };

function useChallengeDetail(): ChallengeDetailState {
  const { challengeId } = useParams({
    from: '/challenges/$challengeId/_detail',
  });
  const search = useSearch({ from: '/challenges/$challengeId/_detail' });
  const result = useGetChallenge(challengeId);
  const challenge = result.data?.data;

  useDocumentTitle(challenge?.name);

  if (result.isPending) return { status: 'loading' };

  if (result.isError) {
    const error =
      result.error instanceof Error
        ? result.error
        : new Error('Failed to load this challenge.');
    return { status: 'error', error };
  }

  if (!challenge) {
    return {
      status: 'error',
      error: new Error('This challenge could not be found.'),
      reset: () => void result.refetch(),
    };
  }

  return {
    status: 'ready',
    challengeId,
    challenge,
    refRepo: asNullableString(challenge.referenceRepository),
    reviewMd: asNullableString(challenge.reviewGuidelineMd),
    search,
  };
}

export { useChallengeDetail };
export type { ChallengeDetailState };
