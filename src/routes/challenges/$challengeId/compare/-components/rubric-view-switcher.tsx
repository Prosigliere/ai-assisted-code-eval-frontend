import { cn } from '@/lib/utils';
import type { RubricView } from './types';

const VIEWS: { value: RubricView; label: string }[] = [
  { value: 'heatmap', label: 'Heatmap' },
  { value: 'bars', label: 'Bars' },
];

export function RubricViewSwitcher({
  value,
  onChange,
}: {
  value: RubricView;
  onChange: (view: RubricView) => void;
}) {
  return (
    <div
      role="group"
      aria-label="Rubric view"
      className="inline-flex items-center gap-1 rounded-lg border border-border bg-subtle-bg p-1"
    >
      {VIEWS.map((view) => {
        const active = view.value === value;
        return (
          <button
            key={view.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(view.value)}
            className={cn(
              'rounded-md px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
              active
                ? 'bg-card text-fg shadow-card'
                : 'text-fg-subtle hover:text-fg',
            )}
          >
            {view.label}
          </button>
        );
      })}
    </div>
  );
}
