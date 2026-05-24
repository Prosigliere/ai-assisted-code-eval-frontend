import { useRef } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';

/** Pull the sheet down past this many pixels to dismiss; otherwise it snaps back. */
const DISMISS_THRESHOLD_PX = 100;
/** How far the drag can fade the sheet before it bottoms out at this opacity. */
const FADE_DISTANCE_PX = 600;
const MIN_OPACITY = 0.4;

type DragState = {
  startY: number;
  dragging: boolean;
  popup: HTMLElement | null;
};

function snapBack(popup: HTMLElement) {
  popup.style.transition = 'transform 200ms ease, opacity 200ms ease';
  popup.style.transform = '';
  popup.style.opacity = '';
}

/**
 * Drag-to-dismiss for the mobile bottom-sheet grabber. Translates the sheet with the
 * finger and, on release past {@link DISMISS_THRESHOLD_PX}, slides it off-screen and calls
 * `onDismiss` (which kicks off Base UI's normal exit). Below the threshold it snaps back.
 * Returns pointer handlers to spread onto the grabber element; a no-op when `onDismiss`
 * is undefined (e.g. the desktop side-drawer, which has no grabber).
 */
export function useDragToDismiss(onDismiss?: () => void | Promise<boolean>) {
  const state = useRef<DragState>({ startY: 0, dragging: false, popup: null });

  function onPointerDown(e: ReactPointerEvent<HTMLElement>) {
    if (!onDismiss || e.button !== 0) return;
    const handle = e.currentTarget;
    const popup = handle.closest<HTMLElement>(
      '[data-slot="sheet-content"], [data-slot="dialog-content"]',
    );
    if (!popup) return;
    state.current = { startY: e.clientY, dragging: true, popup };
    popup.style.transition = 'none';
    handle.setPointerCapture(e.pointerId);
  }

  function onPointerMove(e: ReactPointerEvent<HTMLElement>) {
    const { dragging, popup, startY } = state.current;
    if (!dragging || !popup) return;
    const dy = Math.max(0, e.clientY - startY);
    popup.style.transform = `translateY(${dy}px)`;
    popup.style.opacity = String(
      Math.max(MIN_OPACITY, 1 - dy / FADE_DISTANCE_PX),
    );
  }

  function endDrag(e: ReactPointerEvent<HTMLElement>) {
    const { dragging, popup, startY } = state.current;
    if (!dragging || !popup) return;
    state.current.dragging = false;

    const dy = Math.max(0, e.clientY - startY);
    if (dy > DISMISS_THRESHOLD_PX && onDismiss) {
      // Let the sheet finish sliding out while Base UI runs its exit + unmount.
      popup.style.transition = '';
      popup.style.transform = 'translateY(100%)';
      popup.style.opacity = '0';
      const dismissed = onDismiss();
      if (dismissed instanceof Promise) {
        void dismissed.then((ok) => {
          if (!ok) snapBack(popup);
        });
      }
    } else {
      snapBack(popup);
    }
  }

  return {
    onPointerDown,
    onPointerMove,
    onPointerUp: endDrag,
    onPointerCancel: endDrag,
  };
}
