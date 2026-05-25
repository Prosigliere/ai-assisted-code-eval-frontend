import type { Dialog as SheetPrimitive } from '@base-ui/react/dialog';

import { cn } from '@/lib/utils';
import { useIsMobile } from '@/lib/use-is-mobile';
import { Sheet, SheetContent } from '@/components/ui/sheet';
import { DragGrabber } from '@/components/ui/drag-grabber';

function ResponsiveDrawer(props: SheetPrimitive.Root.Props) {
  return <Sheet {...props} />;
}

function ResponsiveDrawerContent({
  className,
  children,
  showCloseButton = false,
  onDismiss,
  ...props
}: SheetPrimitive.Popup.Props & {
  showCloseButton?: boolean;
  onDismiss?: () => void;
}) {
  const isMobile = useIsMobile();

  return (
    <SheetContent
      side={isMobile ? 'bottom' : 'right'}
      showCloseButton={showCloseButton}
      className={cn(
        'data-[side=right]:w-140 data-[side=right]:lg:w-160 data-[side=right]:xl:w-180 data-[side=right]:2xl:w-200',
        'data-[side=right]:max-w-[92vw] data-[side=right]:sm:max-w-[92vw] data-[side=right]:shadow-drawer',
        'data-[side=bottom]:max-h-[92dvh] data-[side=bottom]:rounded-t-2xl',
        className,
      )}
      {...props}
    >
      <DragGrabber onDismiss={onDismiss} className="md:hidden" />
      {children}
    </SheetContent>
  );
}

export { ResponsiveDrawer, ResponsiveDrawerContent };
