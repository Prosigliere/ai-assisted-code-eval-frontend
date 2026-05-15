import { createFileRoute, Outlet } from '@tanstack/react-router';

function ChallengesListPage() {
  return (
    <div>
      <h1>Challenges</h1>
      <Outlet />
    </div>
  );
}

export const Route = createFileRoute('/challenges/_list')({
  component: ChallengesListPage,
});
