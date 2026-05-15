import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/**
 * Single source of truth for page-level horizontal spacing and max width.
 * Every top-level page renders inside this so the dashboard and detail
 * pages stay visually aligned. Adjust spacing here, not per page.
 */
export function PageContainer({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8',
        className,
      )}
    >
      {children}
    </div>
  );
}
