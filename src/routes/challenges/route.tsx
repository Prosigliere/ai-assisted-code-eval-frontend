import { createFileRoute, Outlet } from '@tanstack/react-router';
import { getListChallengesQueryOptions } from '@/api/generated';
import { PageContainer } from '@/components/page-container';

export const Route = createFileRoute('/challenges')({
  loader: ({ context }) =>
    context.queryClient.ensureQueryData(getListChallengesQueryOptions()),
  component: () => (
    <PageContainer>
      <Outlet />
    </PageContainer>
  ),
});
