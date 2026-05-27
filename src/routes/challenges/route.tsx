import { createFileRoute, Outlet, redirect } from '@tanstack/react-router';
import { isAuthenticated } from '@/lib/auth';
import { RouteError } from '@/components/route-error';
import { PageContainer } from '@/components/page-container';

export const Route = createFileRoute('/challenges')({
  beforeLoad: () => {
    if (!isAuthenticated()) {
      throw redirect({ to: '/login' });
    }
  },
  component: () => (
    <PageContainer>
      <Outlet />
    </PageContainer>
  ),
  errorComponent: ({ error }) => (
    <PageContainer>
      <RouteError error={error} />
    </PageContainer>
  ),
});
