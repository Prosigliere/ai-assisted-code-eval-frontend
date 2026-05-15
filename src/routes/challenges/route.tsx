import { createFileRoute, Outlet } from '@tanstack/react-router';
import { getListChallengesQueryOptions } from '@/api/generated';

export const Route = createFileRoute('/challenges')({
  loader: ({ context }) =>
    context.queryClient.ensureQueryData(getListChallengesQueryOptions()),
  component: () => <Outlet />,
});
