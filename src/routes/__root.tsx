import {
  createRootRouteWithContext,
  Outlet,
  useRouter,
} from '@tanstack/react-router';
import type { QueryClient } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';

function Root() {
  return (
    <TooltipProvider>
      <Outlet />
      <Toaster />
    </TooltipProvider>
  );
}

function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-bg p-4">
      <div className="flex max-w-md flex-col items-center gap-4 text-center">
        <span className="text-5xl font-bold text-fg-faint">404</span>
        <h1 className="text-xl font-semibold text-fg">Page not found</h1>
        <p className="text-sm text-fg-muted">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Button variant="secondary" render={<a href="/challenges" />}>
          Go to challenges
        </Button>
      </div>
    </div>
  );
}

function RootErrorComponent({ error }: { error: Error }) {
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-bg p-4">
      <div className="flex max-w-md flex-col items-center gap-4 text-center">
        <div className="flex size-14 items-center justify-center rounded-full bg-destructive/10">
          <Icon name="x" className="size-7 text-destructive" />
        </div>
        <h1 className="text-xl font-semibold text-fg">Something went wrong</h1>
        <p className="text-sm text-fg-muted">
          {error.message || 'An unexpected error occurred.'}
        </p>
        <Button variant="secondary" onClick={() => void router.invalidate()}>
          <Icon name="refresh" className="size-4" />
          Reload
        </Button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()(
  {
    component: Root,
    notFoundComponent: NotFound,
    errorComponent: RootErrorComponent as never,
  },
);
