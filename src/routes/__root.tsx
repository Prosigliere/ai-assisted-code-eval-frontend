import { useEffect, useState } from 'react';
import {
  createRootRouteWithContext,
  Outlet,
  useRouter,
  useRouterState,
} from '@tanstack/react-router';
import type { QueryClient } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { ConfirmProvider } from '@/components/ui/confirm';
import { Button } from '@/components/ui/button';
import { LinkButton } from '@/components/ui/link-button';
import { Icon } from '@/components/ui/icon';
import { useDocumentTitle } from '@/lib/useDocumentTitle';

function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only z-toast rounded-md bg-card px-4 py-2 text-sm font-medium text-fg shadow-md outline-2 outline-primary focus-visible:not-sr-only focus-visible:fixed focus-visible:top-4 focus-visible:left-4"
    >
      Skip to main content
    </a>
  );
}

/** Announces the new page title to screen readers after each navigation. */
function RouteAnnouncer() {
  const pathname = useRouterState({
    select: (s) => s.location.pathname,
  });
  const [message, setMessage] = useState('');

  useEffect(() => {
    const id = requestAnimationFrame(() => setMessage(document.title));
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className="sr-only"
    >
      {message}
    </div>
  );
}

function Root() {
  return (
    <TooltipProvider>
      <ConfirmProvider>
        <SkipLink />
        <Outlet />
        <RouteAnnouncer />
        <Toaster />
      </ConfirmProvider>
    </TooltipProvider>
  );
}

function NotFound() {
  useDocumentTitle('Page not found');
  return (
    <main
      id="main-content"
      className="flex min-h-screen items-center justify-center bg-bg p-4"
    >
      <div className="flex max-w-md flex-col items-center gap-4 text-center">
        <span aria-hidden="true" className="text-5xl font-bold text-fg-faint">
          404
        </span>
        <h1 className="text-xl font-semibold text-fg">Page not found</h1>
        <p className="text-sm text-fg-muted">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <LinkButton to="/challenges" variant="secondary">
          Go to challenges
        </LinkButton>
      </div>
    </main>
  );
}

function RootErrorComponent({ error }: { error: Error }) {
  const router = useRouter();
  useDocumentTitle('Something went wrong');

  return (
    <main
      id="main-content"
      className="flex min-h-screen items-center justify-center bg-bg p-4"
    >
      <div
        role="alert"
        className="flex max-w-md flex-col items-center gap-4 text-center"
      >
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
    </main>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()(
  {
    component: Root,
    notFoundComponent: NotFound,
    errorComponent: RootErrorComponent as never,
  },
);
