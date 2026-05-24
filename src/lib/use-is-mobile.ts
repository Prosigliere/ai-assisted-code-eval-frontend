import { useSyncExternalStore } from 'react';

/** Phone↔desktop divider; matches Tailwind's `md` so CSS and JS agree. */
export const MOBILE_BREAKPOINT = 768;

/**
 * `true` below `breakpoint` (default `md`). Use only where layout *structure* must change
 * (a drawer's side, a menu's surface); use Tailwind `md:` utilities for styling.
 */
export function useIsMobile(breakpoint: number = MOBILE_BREAKPOINT): boolean {
  const query = `(max-width: ${breakpoint - 1}px)`;
  return useSyncExternalStore(
    (onStoreChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener('change', onStoreChange);
      return () => mql.removeEventListener('change', onStoreChange);
    },
    () => window.matchMedia(query).matches,
    () => false, // server / no `window`: assume desktop
  );
}
