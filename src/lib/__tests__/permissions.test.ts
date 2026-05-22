import { describe, it, expect } from 'vitest';
import { UserRole } from '@/api/generated';
import { roleCan } from '../permissions';

describe('roleCan', () => {
  it('grants users:manage to admins', () => {
    expect(roleCan(UserRole.Admin, 'users:manage')).toBe(true);
  });

  it('denies users:manage to members', () => {
    expect(roleCan(UserRole.Member, 'users:manage')).toBe(false);
  });

  it('denies everything when the role is unknown', () => {
    expect(roleCan(undefined, 'users:manage')).toBe(false);
    expect(roleCan(99 as UserRole, 'users:manage')).toBe(false);
  });
});
