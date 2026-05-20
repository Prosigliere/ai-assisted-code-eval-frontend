import { useCallback, useMemo, useSyncExternalStore } from 'react';
import type { ReactNode } from 'react';
import {
  getToken,
  setToken as persistToken,
  clearToken as removeToken,
} from '@/lib/auth';
import { AuthContext } from '@/lib/useAuth';

let listeners: Array<() => void> = [];
function subscribe(cb: () => void) {
  listeners = [...listeners, cb];
  return () => {
    listeners = listeners.filter((l) => l !== cb);
  };
}
function emitChange() {
  for (const l of listeners) l();
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const token = useSyncExternalStore(subscribe, getToken, () => null);

  const login = useCallback((t: string) => {
    persistToken(t);
    emitChange();
  }, []);

  const logout = useCallback(() => {
    removeToken();
    emitChange();
  }, []);

  const value = useMemo(
    () => ({ token, login, logout }),
    [token, login, logout],
  );

  return <AuthContext value={value}>{children}</AuthContext>;
}
