import * as React from 'react';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

/** Wires a control to its label, hint and error for assistive tech. */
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
  const id = React.useId();
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy = error ? errorId : hint ? hintId : undefined;

  const control = React.isValidElement(children)
    ? React.cloneElement(
        children as React.ReactElement<{
          id?: string;
          'aria-invalid'?: boolean;
          'aria-describedby'?: string;
        }>,
        {
          id,
          'aria-describedby': describedBy,
          ...(error ? { 'aria-invalid': true } : {}),
        },
      )
    : children;

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <Label htmlFor={id} className="text-sm font-medium text-fg">
        {label}
      </Label>
      {control}
      {error ? (
        <p id={errorId} role="alert" className="text-xs text-status-failed-fg">
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className="text-xs text-fg-subtle">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export { Field };
