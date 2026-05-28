import { useParams, useSearch } from '@tanstack/react-router';
import { useGetChallenge } from '@/api/generated';
import { useDocumentTitle } from '@/lib/useDocumentTitle';

function useChallengeDetail() {
  const { challengeId } = useParams({
    from: '/challenges/$challengeId/_detail',
  });
  const search = useSearch({ from: '/challenges/$challengeId/_detail' });
  const { data } = useGetChallenge(challengeId);
  const challenge = data!.data;

  useDocumentTitle(challenge.name);

  return { challengeId, challenge, search };
}

export { useChallengeDetail };
