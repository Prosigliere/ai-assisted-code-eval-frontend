import { createFileRoute, Link, Outlet } from '@tanstack/react-router';
import { useListChallenges } from '@/api/generated';
import type { ChallengeListItemDto } from '@/api/generated';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScorePill } from '@/components/ui/score-pill';
import { Skeleton } from '@/components/ui/skeleton';
import { Icon } from '@/components/ui/icon';

function ChallengeCard({ challenge }: { challenge: ChallengeListItemDto }) {
  return (
    <Link to="/challenges/$challengeId" params={{ challengeId: challenge.id }} className="block">
      <Card className="h-full transition-shadow hover:shadow-md">
        <CardHeader>
          <div className="flex items-start justify-between gap-2">
            <CardTitle>{challenge.name}</CardTitle>
            <Badge variant="secondary">{challenge.specialty}</Badge>
          </div>
          <CardDescription className="line-clamp-2">
            {challenge.description}
          </CardDescription>
        </CardHeader>
        <CardFooter className="flex items-center justify-between">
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

function SkeletonGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <Card key={i} className="h-full">
          <CardHeader>
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="mt-1 h-4 w-full" />
          </CardHeader>
          <CardContent>
            <Skeleton className="h-4 w-1/2" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function ChallengesListPage() {
  const { data: result, isLoading, isError, error } = useListChallenges();
  const challenges = result?.data;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-fg">
            Code Challenges
          </h1>
          <p className="mt-1 text-sm text-fg-subtle">
            Manage technical challenges and review candidate submissions.
          </p>
        </div>
        <Button
          variant="primary"
          nativeButton={false}
          render={<Link to="/challenges/new" />}
        >
          <Icon name="plus" className="size-4" />
          Create challenge
        </Button>
      </div>

      {isLoading ? (
        <SkeletonGrid />
      ) : isError ? (
        <div className="rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-6 text-center text-sm text-destructive">
          Failed to load challenges: {(error as Error)?.message ?? 'Unknown error'}
        </div>
      ) : challenges && challenges.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {challenges.map((c) => (
            <ChallengeCard key={c.id} challenge={c} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-2 py-16 text-center text-fg-subtle">
          <Icon name="book" className="size-8 text-fg-faint" />
          <p className="text-sm font-medium">No challenges yet</p>
          <p className="text-xs">
            Create your first challenge to start evaluating candidates.
          </p>
        </div>
      )}

      <Outlet />
    </div>
  );
}

export const Route = createFileRoute('/challenges/_list')({
  component: ChallengesListPage,
});
