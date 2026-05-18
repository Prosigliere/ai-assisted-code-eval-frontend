import type { FieldValues, Path, UseFormReturn } from 'react-hook-form';
import { toast } from 'sonner';

const DEFAULT_FALLBACK = 'Something went wrong. Please try again.';

export function getErrorMessage(
  err: unknown,
  fallback = DEFAULT_FALLBACK,
): string {
  return err instanceof Error && err.message ? err.message : fallback;
}

function humanize(field: string): string {
  const words = field
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[._-]+/g, ' ')
    .trim();
  return words.charAt(0).toUpperCase() + words.slice(1).toLowerCase();
}

function fieldLabel(field: string): string {
  if (typeof document !== 'undefined') {
    const control = document.querySelector(`[name="${CSS.escape(field)}"]`);
    const id = control?.getAttribute('id');
    const label = id
      ? document.querySelector(`label[for="${CSS.escape(id)}"]`)
      : null;
    const text = label?.textContent?.trim();
    if (text) return text;
  }
  return humanize(field);
}

export function handleFormError<T extends FieldValues>(
  err: unknown,
  options: {
    form: UseFormReturn<T>;
    toastPrefix?: string;
    fallback?: string;
  },
): void {
  const message = getErrorMessage(err, options.fallback);

  const { setError, getValues } = options.form;
  const known = new Set<string>(Object.keys(getValues()));
  const matched = new Set<string>();
  const unmatched: string[] = [];

  for (const part of message.split(/\.\s+/)) {
    const segment = part.trim();
    if (!segment) continue;
    const field = segment.split(/\s+/, 1)[0];
    if (known.has(field) && !matched.has(field)) {
      matched.add(field);
      const friendly = fieldLabel(field) + segment.slice(field.length);
      setError(field as Path<T>, { type: 'server', message: friendly });
    } else if (!known.has(field)) {
      unmatched.push(segment);
    }
  }

  if (unmatched.length === 0 && matched.size > 0) return;

  const toastMessage = unmatched.length > 0 ? unmatched.join('. ') : message;
  toast.error(
    options.toastPrefix
      ? `${options.toastPrefix}: ${toastMessage}`
      : toastMessage,
  );
}
