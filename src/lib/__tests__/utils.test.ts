import { describe, it, expect } from 'vitest';
import { cn, asNullableString } from '../utils';

describe('cn', () => {
  it('joins class names', () => {
    expect(cn('a', 'b')).toBe('a b');
  });

  it('drops falsy values', () => {
    expect(cn('a', false, null, undefined, '', 'b')).toBe('a b');
  });

  it('merges conflicting tailwind classes (last wins)', () => {
    expect(cn('px-2', 'px-4')).toBe('px-4');
  });
});

describe('asNullableString', () => {
  it('returns the string when non-empty', () => {
    expect(asNullableString('hello')).toBe('hello');
  });

  it('returns null for an empty string', () => {
    expect(asNullableString('')).toBeNull();
  });

  it('returns null for non-string values', () => {
    expect(asNullableString(42)).toBeNull();
    expect(asNullableString(null)).toBeNull();
    expect(asNullableString(undefined)).toBeNull();
    expect(asNullableString({})).toBeNull();
  });
});
