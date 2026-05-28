import { useSearch } from '@tanstack/react-router';
import { useListChallenges } from '@/api/generated';

function useFilteredChallenges() {
  const { q } = useSearch({ from: '/challenges/_list' });
  const { data } = useListChallenges();
  const challenges = data!.data;
  const query = q.trim().toLowerCase();

  const visible = query
    ? challenges.filter(
        (c) =>
          c.name.toLowerCase().includes(query) ||
          c.description.toLowerCase().includes(query),
      )
    : challenges;

  return { q, query, visible };
}

export { useFilteredChallenges };
