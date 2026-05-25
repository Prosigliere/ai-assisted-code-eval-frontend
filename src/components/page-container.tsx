import type { ReactNode } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { cn } from '@/lib/utils';
import { useAuth } from '@/lib/useAuth';
import { Button } from '@/components/ui/button';
import { LinkButton } from '@/components/ui/link-button';
import { Icon } from '@/components/ui/icon';
import { Can } from '@/components/can';
import { ThemeToggle } from '@/components/theme-toggle';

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
        <header className="sticky top-0 z-30 border-b border-border bg-card supports-backdrop-filter:bg-card/80 supports-backdrop-filter:backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8">
            <Link
              to="/challenges"
              className="rounded text-sm font-semibold text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              AI Code Eval
            </Link>
            <div className="flex items-center gap-1">
              <ThemeToggle />
              <Can I="users:manage">
                <LinkButton
                  to="/users"
                  variant="ghost"
                  size="sm"
                  aria-label="Manage users"
                >
                  <Icon name="users" className="size-4" />
                  <span className="hidden md:inline">Manage users</span>
                </LinkButton>
              </Can>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                aria-label="Logout"
              >
                <Icon name="log-out" className="size-4" />
                <span className="hidden md:inline">Logout</span>
              </Button>
            </div>
          </div>
        </header>
      )}
      <main
        id="main-content"
        tabIndex={-1}
        className={cn(
          'mx-auto w-full max-w-7xl px-4 py-4 pb-24 outline-none sm:px-6 sm:py-8 sm:pb-8 lg:px-8',
          className,
        )}
      >
        {children}
      </main>
    </>
  );
}
