import { createFileRoute, Outlet, redirect } from '@tanstack/react-router';
import { getListChallengesQueryOptions } from '@/api/generated';
import { isAuthenticated } from '@/lib/auth';
import { RouteError } from '@/components/route-error';
import { PageContainer } from '@/components/page-container';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardHeader, CardContent } from '@/components/ui/card';

function ChallengesLoadingSkeleton() {
  return (
    <div
      role="status"
      aria-busy="true"
      className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
    >
      <span className="sr-only">Loading…</span>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <Skeleton className="h-7 w-40" />
          <Skeleton className="mt-2 h-4 w-72" />
        </div>
        <Skeleton className="h-9 w-36 rounded-md" />
      </div>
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
    </div>
  );
}

export const Route = createFileRoute('/challenges')({
  beforeLoad: () => {
    if (!isAuthenticated()) {
      throw redirect({ to: '/login' });
    }
  },
  loader: ({ context }) =>
    context.queryClient.ensureQueryData(getListChallengesQueryOptions()),
  component: () => (
    <PageContainer>
      <Outlet />
    </PageContainer>
  ),
  pendingComponent: ChallengesLoadingSkeleton,
  errorComponent: ({ error }) => (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <RouteError error={error} />
    </div>
  ),
});
