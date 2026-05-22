import { describe, it, expect } from 'vitest';
import { UserRole } from '@/api/generated';
import { roleLabel } from '../roles';

describe('roleLabel', () => {
  it('labels the admin role', () => {
    expect(roleLabel(UserRole.Admin)).toBe('Admin');
  });

  it('labels the member role', () => {
    expect(roleLabel(UserRole.Member)).toBe('Member');
  });

  it('falls back to "Unknown" for an unrecognised role', () => {
    expect(roleLabel(99 as UserRole)).toBe('Unknown');
  });
});
