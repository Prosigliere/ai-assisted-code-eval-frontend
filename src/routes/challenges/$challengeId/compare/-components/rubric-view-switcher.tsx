import { Toggle } from '@/components/ui/toggle';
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
      {VIEWS.map((view) => (
        <Toggle
          key={view.value}
          variant="segmented"
          pressed={view.value === value}
          onPressedChange={() => onChange(view.value)}
          className="h-auto rounded-md px-3 py-1.5 hover:bg-transparent aria-pressed:hover:bg-card"
        >
          {view.label}
        </Toggle>
      ))}
    </div>
  );
}
