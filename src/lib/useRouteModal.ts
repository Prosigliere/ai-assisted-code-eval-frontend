import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Bridges route-driven Base UI overlays with their open/close animations:
 * mount closed and open next frame so the enter transition runs, and defer
 * the unmounting navigation until the close animation finishes.
 */
export function useRouteModal(navigateAway: () => void) {
  const [open, setOpen] = useState(false);
  // Ignore the initial onOpenChangeComplete(false) before the first open.
  const hasOpened = useRef(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      hasOpened.current = true;
      setOpen(true);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  return {
    open,
    close,
    rootProps: {
      open,
      onOpenChange: (next: boolean) => setOpen(next),
      onOpenChangeComplete: (isOpen: boolean) => {
        if (!isOpen && hasOpened.current) navigateAway();
      },
    },
  };
}
