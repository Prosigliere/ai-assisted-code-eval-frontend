import { UserRole } from '@/api/generated';

/** App capabilities as `resource:action`. The UI checks these, never raw roles. */
export type Permission = 'users:manage';

/** The ONLY place roles are mapped to what they can do. Add a role/permission here. */
const ROLE_PERMISSIONS: Record<UserRole, readonly Permission[]> = {
  [UserRole.Admin]: ['users:manage'],
  [UserRole.Member]: [],
};

export function roleCan(
  roleId: UserRole | undefined,
  permission: Permission,
): boolean {
  if (roleId === undefined) return false;
  return ROLE_PERMISSIONS[roleId]?.includes(permission) ?? false;
}
