import { UserRole } from '@/api/generated';

export function roleLabel(roleId: UserRole): string {
  switch (roleId) {
    case UserRole.Admin:
      return 'Admin';
    case UserRole.Member:
      return 'Member';
    default:
      return 'Unknown';
  }
}
