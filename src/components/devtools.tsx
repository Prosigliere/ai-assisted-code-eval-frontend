import { lazy, Suspense } from 'react';
import type { AnyRouter } from '@tanstack/react-router';

const LazyDevtools = import.meta.env.DEV
  ? lazy(async () => {
      const [{ ReactQueryDevtools }, { TanStackRouterDevtools }] =
        await Promise.all([
          import('@tanstack/react-query-devtools'),
          import('@tanstack/react-router-devtools'),
        ]);
      return {
        default: ({ router }: { router: AnyRouter }) => (
          <>
            <ReactQueryDevtools buttonPosition="bottom-left" />
            <TanStackRouterDevtools router={router} position="bottom-right" />
          </>
        ),
      };
    })
  : null;

export function Devtools({ router }: { router: AnyRouter }) {
  if (!LazyDevtools) return null;
  return (
    <Suspense fallback={null}>
      <LazyDevtools router={router} />
    </Suspense>
  );
}
