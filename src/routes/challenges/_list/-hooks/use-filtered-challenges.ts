import { useSearch } from '@tanstack/react-router';
import { useListChallenges } from '@/api/generated';

function useFilteredChallenges() {
  const { q } = useSearch({ from: '/challenges/_list' });
  const { data, isLoading, isError, error } = useListChallenges();
  const challenges = data?.data;
  const query = q.trim().toLowerCase();

  const visible =
    query && challenges
      ? challenges.filter(
          (c) =>
            c.name.toLowerCase().includes(query) ||
            c.description.toLowerCase().includes(query),
        )
      : challenges;

  return { q, query, visible, isLoading, isError, error };
}

export { useFilteredChallenges };
