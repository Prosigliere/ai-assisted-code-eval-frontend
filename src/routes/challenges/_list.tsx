import { createFileRoute, Link, Outlet } from '@tanstack/react-router';
import { useListChallenges } from '@/api/generated';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { ChallengesListContent } from '@/components/challenges/challenges-list-content';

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

      <ChallengesListContent
        challenges={challenges}
        isLoading={isLoading}
        isError={isError}
        error={error as Error | null}
      />

      <Outlet />
    </div>
  );
}

export const Route = createFileRoute('/challenges/_list')({
  component: ChallengesListPage,
});
