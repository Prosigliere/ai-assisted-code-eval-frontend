import { useCallback, useRef } from 'react';
import { useBlocker } from '@tanstack/react-router';
import { useConfirm } from '@/components/ui/confirm';
import type { useRouteModal } from '@/lib/useRouteModal';

type RouteModal = ReturnType<typeof useRouteModal>;

type Options = {
  modal: RouteModal;
  hasUnsavedChanges: () => boolean;
};

/**
 * Wraps a route-driven dialog so dismissing it (overlay, Cancel, browser
 * back/refresh) while there are unsaved changes first asks the user to
 * confirm. The confirm is intercepted before the close animation, so a
 * cancelled prompt leaves the dialog open.
 */
export function useUnsavedChangesGuard({ modal, hasUnsavedChanges }: Options) {
  const confirm = useConfirm();
  const discardConfirmed = useRef(false);

  const confirmDiscard = useCallback(async () => {
    if (discardConfirmed.current || !hasUnsavedChanges()) return true;

    const ok = await confirm({
      title: 'Discard changes?',
      message:
        'You have unsaved changes. Are you sure you want to leave and discard them?',
      confirmText: 'Discard',
      cancelText: 'Keep editing',
      confirmVariant: 'destructive',
    });

    if (ok) discardConfirmed.current = true;
    return ok;
  }, [confirm, hasUnsavedChanges]);

  // discardConfirmed keeps the deferred navigate() from useRouteModal from
  // prompting a second time after the overlay has already been confirmed.
  useBlocker({
    shouldBlockFn: async () => !(await confirmDiscard()),
    enableBeforeUnload: hasUnsavedChanges,
  });

  const onOpenChange = useCallback(
    (next: boolean) => {
      if (next) {
        modal.rootProps.onOpenChange(true);
        return;
      }
      if (discardConfirmed.current || !hasUnsavedChanges()) {
        modal.rootProps.onOpenChange(false);
        return;
      }
      void confirmDiscard().then((ok) => {
        if (ok) modal.rootProps.onOpenChange(false);
      });
    },
    [modal, hasUnsavedChanges, confirmDiscard],
  );

  const close = useCallback(() => {
    void confirmDiscard().then((ok) => {
      if (ok) modal.close();
    });
  }, [modal, confirmDiscard]);

  return {
    close,
    rootProps: {
      ...modal.rootProps,
      onOpenChange,
    },
  };
}
