import type { ReactNode } from 'react';
import { usePermissions } from '@/lib/usePermissions';
import type { Permission } from '@/lib/permissions';

/** Renders children only if the current user has the given capability. */
export function Can({
  I: permission,
  children,
}: {
  I: Permission;
  children: ReactNode;
}) {
  const { can } = usePermissions();
  return can(permission) ? children : null;
}
