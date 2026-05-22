import { describe, it, expect, beforeEach } from 'vitest';
import { clearToken, getToken, isAuthenticated, setToken } from '../auth';

beforeEach(() => {
  localStorage.clear();
});

describe('auth token storage', () => {
  it('reports no token by default', () => {
    expect(getToken()).toBeNull();
    expect(isAuthenticated()).toBe(false);
  });

  it('persists and reads back a token', () => {
    setToken('jwt-abc');
    expect(getToken()).toBe('jwt-abc');
    expect(isAuthenticated()).toBe(true);
  });

  it('clears a stored token', () => {
    setToken('jwt-abc');
    clearToken();
    expect(getToken()).toBeNull();
    expect(isAuthenticated()).toBe(false);
  });
});
