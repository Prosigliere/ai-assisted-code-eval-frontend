import type { ChallengeListItemDto } from '@/api/generated';
import { ChallengeCard } from './challenge-card';
import { ChallengesSkeletonGrid } from './challenges-skeleton-grid';
import { Icon } from '@/components/ui/icon';

function ChallengesListContent({
  challenges,
  isLoading,
  isError,
  error,
  query,
}: {
  challenges: ChallengeListItemDto[] | undefined;
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
  query?: string;
}) {
  if (isLoading) {
    return <ChallengesSkeletonGrid />;
  }

  if (isError) {
    return (
      <div className="rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-6 text-center text-sm text-destructive">
        Failed to load challenges: {error?.message ?? 'Unknown error'}
      </div>
    );
  }

  if (!challenges || challenges.length === 0) {
    if (query) {
      return (
        <div className="flex flex-col items-center gap-2 py-16 text-center text-fg-subtle">
          <Icon name="search" className="size-8 text-fg-faint" />
          <p className="text-sm font-medium">No challenges match “{query}”.</p>
        </div>
      );
    }

    return (
      <div className="flex flex-col items-center gap-2 py-16 text-center text-fg-subtle">
        <Icon name="book" className="size-8 text-fg-faint" />
        <p className="text-sm font-medium">No challenges yet</p>
        <p className="text-xs">
          Create your first challenge to start evaluating candidates.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
      {challenges.map((c) => (
        <ChallengeCard key={c.id} challenge={c} />
      ))}
    </div>
  );
}

export { ChallengesListContent };
