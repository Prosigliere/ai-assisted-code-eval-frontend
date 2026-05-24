import { Icon, type IconName } from '@/components/ui/icon';
import { cn } from '@/lib/utils';

export const chipClassName =
  'group/chip inline-flex items-center gap-2 rounded-pill border border-border bg-card px-3.5 py-2 text-sm font-medium text-fg shadow-card transition-colors hover:border-primary-200 hover:bg-primary-50 hover:text-primary-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';

export const chipIconClassName =
  'size-3.5 transition-colors group-hover/chip:text-primary-600';

function ResourceChip({
  icon,
  label,
  href,
  className,
}: {
  icon: IconName;
  label: string;
  href: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(chipClassName, className)}
    >
      <Icon name={icon} className={chipIconClassName} />
      <span>{label}</span>
      <span className="sr-only">(opens in a new tab)</span>
      <Icon
        name="external"
        className="size-3 text-fg-faint transition-colors group-hover/chip:text-primary-600"
      />
    </a>
  );
}

export { ResourceChip };
