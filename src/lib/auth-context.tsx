import { useSyncExternalStore } from 'react';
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

  const login = (t: string) => {
    persistToken(t);
    emitChange();
  };

  const logout = () => {
    removeToken();
    emitChange();
  };

  const value = { token, login, logout };

  return <AuthContext value={value}>{children}</AuthContext>;
}
