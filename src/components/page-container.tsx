import type { ReactNode } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { cn } from '@/lib/utils';
import { useAuth } from '@/lib/useAuth';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';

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
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    void navigate({ to: '/login' });
  };

  return (
    <>
      {token && (
        <header className="border-b border-border bg-card">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
            <span className="text-sm font-semibold text-fg">AI Code Eval</span>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <Icon name="log-out" className="size-4" />
              Logout
            </Button>
          </div>
        </header>
      )}
      <main
        id="main-content"
        tabIndex={-1}
        className={cn(
          'mx-auto w-full max-w-7xl px-4 py-8 outline-none sm:px-6 lg:px-8',
          className,
        )}
      >
        {children}
      </main>
    </>
  );
}
