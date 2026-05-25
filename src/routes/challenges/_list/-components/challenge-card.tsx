import { Link } from '@tanstack/react-router';
import type { ChallengeListItemDto } from '@/api/generated';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScorePill } from '@/components/ui/score-pill';
import { Icon } from '@/components/ui/icon';

function ChallengeCard({ challenge }: { challenge: ChallengeListItemDto }) {
  return (
    <Link
      to="/challenges/$challengeId"
      params={{ challengeId: challenge.slug }}
      className="block"
    >
      <Card className="h-full transition-shadow hover:shadow-md">
        <CardHeader>
          <div className="flex items-start justify-between gap-2">
            <CardTitle>{challenge.name}</CardTitle>
            <Badge variant="secondary" className="hidden sm:inline-flex">
              {challenge.specialty}
            </Badge>
            <Icon
              name="chevron-right"
              className="size-5 shrink-0 text-fg-faint sm:hidden"
            />
          </div>
          <CardDescription className="line-clamp-2">
            {challenge.description}
          </CardDescription>
        </CardHeader>
        <CardFooter className="mt-auto flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-xs text-fg-subtle">
            <Icon name="users" className="size-3.5" />
            {challenge.candidateCount}{' '}
            {challenge.candidateCount === 1 ? 'candidate' : 'candidates'}
          </span>
          <span className="flex items-center gap-1.5 text-xs text-fg-subtle">
            Avg
            <ScorePill value={challenge.averageScore} scale={100} />
          </span>
        </CardFooter>
      </Card>
    </Link>
  );
}

export { ChallengeCard };
