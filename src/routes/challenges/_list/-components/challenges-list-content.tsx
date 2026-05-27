import type { ChallengeListItemDto } from '@/api/generated';
import { ChallengeCard } from './challenge-card';
import { Icon } from '@/components/ui/icon';

function ChallengesListContent({
  challenges,
  query,
}: {
  challenges: ChallengeListItemDto[];
  query?: string;
}) {
  if (challenges.length === 0) {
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
