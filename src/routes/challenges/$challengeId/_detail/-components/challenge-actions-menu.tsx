import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { chipIconButtonClassName } from '@/components/ui/resource-chip';
import { cn } from '@/lib/utils';
import {
  ResponsiveMenu,
  type ResponsiveMenuItem,
} from '@/components/ui/responsive-menu';

export function ChallengeActionsMenu({
  challengeId,
  challengeName,
}: {
  challengeId: string;
  challengeName: string;
}) {
  const items: ResponsiveMenuItem[] = [
    {
      key: 'edit',
      label: 'Edit challenge',
      icon: 'pencil',
      render: (
        <Link to="/challenges/$challengeId/edit" params={{ challengeId }} />
      ),
    },
    {
      key: 'delete',
      label: 'Delete challenge',
      icon: 'trash',
      variant: 'destructive',
      separatorBefore: true,
      render: (
        <Link to="/challenges/$challengeId/delete" params={{ challengeId }} />
      ),
    },
  ];

  return (
    <ResponsiveMenu
      title={challengeName}
      trigger={
        <Button
          variant="secondary"
          size="icon-sm"
          aria-label={`Actions for ${challengeName}`}
          className={cn(
            chipIconButtonClassName,
            'aria-expanded:border-primary-200 aria-expanded:bg-primary-50 aria-expanded:text-primary-700',
          )}
        >
          <Icon name="dots" className="size-4" />
        </Button>
      }
      items={items}
    />
  );
}
