import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export function ChallengeActionsMenu({
  challengeId,
  challengeName,
}: {
  challengeId: string;
  challengeName: string;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="secondary"
            size="sm"
            aria-label={`Actions for ${challengeName}`}
          />
        }
      >
        <Icon name="dots" className="size-4" />
        Actions
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-auto">
        <DropdownMenuItem
          render={
            <Link to="/challenges/$challengeId/edit" params={{ challengeId }} />
          }
        >
          <Icon name="pencil" className="size-4" />
          Edit challenge
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          variant="destructive"
          render={
            <Link
              to="/challenges/$challengeId/delete"
              params={{ challengeId }}
            />
          }
        >
          <Icon name="trash" className="size-4" />
          Delete challenge
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
