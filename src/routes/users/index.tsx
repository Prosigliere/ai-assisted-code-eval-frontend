import { createFileRoute, redirect } from '@tanstack/react-router';
import {
  getGetCurrentUserQueryOptions,
  getListUsersQueryOptions,
  useListUsers,
  UserRole,
} from '@/api/generated';
import { isAuthenticated } from '@/lib/auth';
import { getAvatarColor, getInitials } from '@/lib/avatar';
import { formatDate } from '@/lib/format';
import { cn } from '@/lib/utils';
import { useCurrentUser } from '@/lib/useCurrentUser';
import { useDocumentTitle } from '@/lib/useDocumentTitle';
import { PageContainer } from '@/components/page-container';
import { RouteError } from '@/components/route-error';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { UserRoleSelect } from './-components/user-role-select';

function UsersPage() {
  const { data } = useListUsers();
  const users = data?.data ?? [];
  const { user: currentUser } = useCurrentUser();

  useDocumentTitle('Manage users');

  return (
    <PageContainer>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold text-fg">Manage users</h1>
          <p className="text-sm text-fg-muted">
            Everyone who can sign in to AI Code Eval. Set who has admin access.
          </p>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead className="hidden sm:table-cell">Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead className="hidden lg:table-cell">Joined</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => {
              const displayName = user.name ?? user.email;
              const isSelf = user.id === currentUser?.id;
              return (
                <TableRow key={user.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar size="sm" aria-hidden="true">
                        <AvatarFallback
                          className={cn(
                            'text-xs font-medium',
                            getAvatarColor(displayName),
                          )}
                        >
                          {getInitials(displayName)}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium text-fg">
                        {displayName}
                        {isSelf && (
                          <span className="ml-1.5 text-xs text-fg-subtle">
                            (you)
                          </span>
                        )}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="hidden text-fg-subtle sm:table-cell">
                    {user.email}
                  </TableCell>
                  <TableCell>
                    <UserRoleSelect user={user} disabled={isSelf} />
                  </TableCell>
                  <TableCell className="hidden text-fg-subtle lg:table-cell">
                    {formatDate(user.createdAt)}
                  </TableCell>
                </TableRow>
              );
            })}
            {users.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={4}
                  className="py-12 text-center text-fg-subtle"
                >
                  No users yet
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </PageContainer>
  );
}

function UsersLoadingSkeleton() {
  return (
    <PageContainer>
      <div role="status" aria-busy="true" className="flex flex-col gap-6">
        <span className="sr-only">Loading users…</span>
        <div className="flex flex-col gap-2">
          <Skeleton className="h-7 w-40" />
          <Skeleton className="h-4 w-72" />
        </div>
        <div className="flex flex-col gap-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-12 w-full" />
          ))}
        </div>
      </div>
    </PageContainer>
  );
}

export const Route = createFileRoute('/users/')({
  beforeLoad: async ({ context }) => {
    if (!isAuthenticated()) {
      throw redirect({ to: '/login' });
    }
    const me = await context.queryClient.ensureQueryData(
      getGetCurrentUserQueryOptions(),
    );
    if (me.data.roleId !== UserRole.Admin) {
      throw redirect({ to: '/challenges' });
    }
  },
  loader: ({ context }) =>
    context.queryClient.ensureQueryData(getListUsersQueryOptions()),
  component: UsersPage,
  pendingComponent: UsersLoadingSkeleton,
  errorComponent: ({ error }) => (
    <PageContainer>
      <RouteError error={error} />
    </PageContainer>
  ),
});
