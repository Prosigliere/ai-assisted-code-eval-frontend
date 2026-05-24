import { cn } from '@/lib/utils';
import { useIsMobile, MOBILE_BREAKPOINT } from '@/lib/use-is-mobile';
import { useDragToDismiss } from '@/lib/use-drag-to-dismiss';

function DragGrabber({
  onDismiss,
  breakpoint = MOBILE_BREAKPOINT,
  className,
}: {
  onDismiss?: () => void | Promise<boolean>;
  breakpoint?: number;
  className?: string;
}) {
  const isMobile = useIsMobile(breakpoint);
  const dragHandlers = useDragToDismiss(isMobile ? onDismiss : undefined);

  return (
    <div
      {...dragHandlers}
      aria-hidden="true"
      className={cn(
        'flex shrink-0 touch-none cursor-grab justify-center pt-2 pb-1 select-none active:cursor-grabbing',
        className,
      )}
    >
      <div className="h-1.5 w-10 rounded-full bg-border" />
    </div>
  );
}

export { DragGrabber };
