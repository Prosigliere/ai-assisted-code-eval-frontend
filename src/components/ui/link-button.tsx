import * as React from 'react';
import { createLink, type LinkComponent } from '@tanstack/react-router';
import { type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';
import { buttonVariants } from '@/components/ui/button';

type LinkButtonBaseProps = Omit<React.ComponentPropsWithoutRef<'a'>, 'color'> &
  VariantProps<typeof buttonVariants>;

// A real anchor styled like a Button. Base UI's <Button> forces button
// semantics (role="button" or a dev warning) when its `render` is a link,
// so navigation must use a genuine <a> instead. createLink wires this into
// the router for type-safe `to`/`params`/`search` and intent preloading.
const LinkButtonBase = React.forwardRef<HTMLAnchorElement, LinkButtonBaseProps>(
  ({ className, variant, size, ...props }, ref) => (
    <a
      ref={ref}
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  ),
);
LinkButtonBase.displayName = 'LinkButtonBase';

const CreatedLinkButton = createLink(LinkButtonBase);

export const LinkButton: LinkComponent<typeof LinkButtonBase> = (props) => (
  <CreatedLinkButton preload="intent" {...props} />
);
