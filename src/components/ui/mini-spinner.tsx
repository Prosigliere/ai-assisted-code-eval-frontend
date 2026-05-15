import { cn } from '@/lib/utils';

function MiniSpinner({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        'inline-block size-3 animate-spin rounded-full border-[1.5px] border-current border-t-transparent',
        className,
      )}
      role="status"
      aria-label="Loading"
    />
  );
}

export { MiniSpinner };
