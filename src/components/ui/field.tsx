import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

function Field({
  label,
  hint,
  error,
  children,
  className,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <Label className="text-sm font-medium text-fg">{label}</Label>
      {children}
      {error ? (
        <p className="text-xs text-status-failed-fg">{error}</p>
      ) : hint ? (
        <p className="text-xs text-fg-subtle">{hint}</p>
      ) : null}
    </div>
  );
}

export { Field };
