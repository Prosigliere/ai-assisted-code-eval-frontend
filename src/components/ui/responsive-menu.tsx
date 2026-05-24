import {
  cloneElement,
  Fragment,
  useState,
  type ReactElement,
  type ReactNode,
} from 'react';

import { cn } from '@/lib/utils';
import { useIsMobile } from '@/lib/use-is-mobile';
import { Icon, type IconName } from '@/components/ui/icon';
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export type ResponsiveMenuItem = {
  key: string;
  label: string;
  icon?: IconName;
  variant?: 'default' | 'destructive';
  disabled?: boolean;
  onClick?: () => void;
  render?: ReactElement<{
    className?: string;
    children?: ReactNode;
    onClick?: () => void;
  }>;
  separatorBefore?: boolean;
};

export function ResponsiveMenu({
  trigger,
  items,
  title,
}: {
  trigger: ReactElement<{ onClick?: () => void }>;
  items: ResponsiveMenuItem[];
  title?: string;
}) {
  const isMobile = useIsMobile();
  const [open, setOpen] = useState(false);

  if (!isMobile) {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger render={trigger} />
        <DropdownMenuContent align="end" className="w-auto">
          {items.map((item) => (
            <Fragment key={item.key}>
              {item.separatorBefore && <DropdownMenuSeparator />}
              <DropdownMenuItem
                variant={item.variant}
                disabled={item.disabled}
                onClick={item.onClick}
                render={item.render}
              >
                {item.icon && <Icon name={item.icon} className="size-4" />}
                {item.label}
              </DropdownMenuItem>
            </Fragment>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  const close = () => setOpen(false);
  const rowClass = (variant: ResponsiveMenuItem['variant']) =>
    cn(
      'flex w-full items-center gap-3 border-b border-border-soft px-4 py-3.5 text-left text-[15px] text-fg last:border-b-0 active:bg-subtle-bg disabled:opacity-50',
      variant === 'destructive' && 'text-destructive',
    );

  return (
    <>
      {cloneElement(trigger, { onClick: () => setOpen(true) })}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          side="bottom"
          showCloseButton={false}
          className="gap-2 border-t-0 bg-transparent p-3 shadow-none"
        >
          <SheetTitle className="sr-only">{title ?? 'Actions'}</SheetTitle>
          <div className="overflow-hidden rounded-2xl bg-card shadow-md">
            {title && (
              <div className="border-b border-border-soft px-4 py-3 text-center text-xs text-fg-subtle">
                {title}
              </div>
            )}
            {items.map((item) => {
              const content = (
                <>
                  {item.icon && <Icon name={item.icon} className="size-4.5" />}
                  {item.label}
                </>
              );
              if (item.render) {
                return cloneElement(
                  item.render,
                  {
                    key: item.key,
                    className: rowClass(item.variant),
                    onClick: close,
                  },
                  content,
                );
              }
              return (
                <button
                  key={item.key}
                  type="button"
                  disabled={item.disabled}
                  className={rowClass(item.variant)}
                  onClick={() => {
                    item.onClick?.();
                    close();
                  }}
                >
                  {content}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            className="w-full rounded-2xl bg-card py-3.5 text-center text-[15px] font-semibold text-primary shadow-md active:bg-subtle-bg"
            onClick={close}
          >
            Cancel
          </button>
        </SheetContent>
      </Sheet>
    </>
  );
}
