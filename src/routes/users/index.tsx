import { createFileRoute, redirect } from '@tanstack/react-router';
import {
  getGetCurrentUserQueryOptions,
  getListUsersQueryOptions,
  UserRole,
} from '@/api/generated';
import { isAuthenticated } from '@/lib/auth';
import { getAvatarColor, getInitials } from '@/lib/avatar';
import { formatDate } from '@/lib/format';
import { cn } from '@/lib/utils';
import { PageContainer } from '@/components/page-container';
import { RouteError } from '@/components/route-error';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { UserRoleSelect } from './-components/user-role-select';
import { UsersLoadingSkeleton } from './-components/users-loading-skeleton';
import { useUsersPageData } from './-hooks/use-users-page-data';

function UsersPage() {
  const { rows } = useUsersPageData();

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
            {rows.map(({ user, displayName, isSelf }) => (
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
            ))}
            {rows.length === 0 && (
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
