import { Icon, type IconName } from "@/components/ui/icon"
import { cn } from "@/lib/utils"

function ResourceChip({
  icon,
  label,
  href,
  className,
}: {
  icon: IconName
  label: string
  href: string
  className?: string
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border border-border bg-white px-2.5 py-1 text-xs font-medium text-fg-muted transition-colors hover:bg-subtle-bg hover:text-fg",
        className
      )}
    >
      <Icon name={icon} className="size-3.5" />
      <span>{label}</span>
      <Icon name="external" className="size-3 text-fg-faint" />
    </a>
  )
}

export { ResourceChip }
