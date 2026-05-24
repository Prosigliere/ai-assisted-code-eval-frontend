import * as React from 'react';
import { createLink, type LinkComponent } from '@tanstack/react-router';

import { cn } from '@/lib/utils';
import { buttonVariants } from '@/components/ui/button';
import { Icon, type IconName } from '@/components/ui/icon';

const pageActionClassName = cn(
  'fixed right-5 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-40 size-14 rounded-full p-0',
  'md:static md:size-auto md:h-9 md:gap-1.5 md:rounded-md md:px-3.5',
);

type PageActionBaseProps = Omit<
  React.ComponentPropsWithoutRef<'a'>,
  'color'
> & {
  icon: IconName;
  label: string;
};

const PageActionBase = React.forwardRef<HTMLAnchorElement, PageActionBaseProps>(
  ({ className, icon, label, ...props }, ref) => (
    <a
      ref={ref}
      data-slot="button"
      aria-label={label}
      className={cn(
        buttonVariants({ variant: 'primary' }),
        pageActionClassName,
        className,
      )}
      {...props}
    >
      <Icon name={icon} className="size-5 md:size-4" />
      <span className="sr-only md:not-sr-only">{label}</span>
    </a>
  ),
);
PageActionBase.displayName = 'PageActionBase';

const CreatedPageAction = createLink(PageActionBase);

export const PageAction: LinkComponent<typeof PageActionBase> = (props) => (
  <CreatedPageAction preload="intent" {...props} />
);
