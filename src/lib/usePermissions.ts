import { useCurrentUser } from '@/lib/useCurrentUser';
import { roleCan, type Permission } from '@/lib/permissions';

/** Capability checks for the current user. Use in event handlers / composite logic. */
export function usePermissions() {
  const { user } = useCurrentUser();
  const can = (permission: Permission) => roleCan(user?.roleId, permission);
  return { can };
}
