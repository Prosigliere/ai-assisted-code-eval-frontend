import {
  ResponsiveDrawer,
  ResponsiveDrawerContent,
} from '@/components/ui/responsive-drawer';
import { SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { RouteError } from '@/components/route-error';
import { useRouteModal } from '@/lib/useRouteModal';
import { CloseButton } from './close-button';

interface ReviewDrawerErrorProps {
  error: Error;
  onNavigateAway: () => void;
}

export function ReviewDrawerError({
  error,
  onNavigateAway,
}: ReviewDrawerErrorProps) {
  const modal = useRouteModal(onNavigateAway);

  return (
    <ResponsiveDrawer {...modal.rootProps}>
      <ResponsiveDrawerContent
        showCloseButton={false}
        className="flex flex-col gap-0 p-0"
      >
        <div className="flex items-start justify-between gap-4 border-b border-border-soft px-5 pt-6 pb-5 sm:px-8 sm:pt-7">
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-medium uppercase leading-normal tracking-[0.72px] text-fg-subtle">
              Review
            </span>
            <SheetTitle className="text-2xl font-semibold leading-normal tracking-[-0.22px] text-fg sm:text-3xl">
              Unable to load submission
            </SheetTitle>
            <SheetDescription className="sr-only">
              The review for this submission could not be loaded.
            </SheetDescription>
          </div>
          <CloseButton onClose={modal.close} />
        </div>
        <div className="flex min-h-0 flex-1 items-center overflow-y-auto px-5 sm:px-8">
          <RouteError error={error} />
        </div>
      </ResponsiveDrawerContent>
    </ResponsiveDrawer>
  );
}
