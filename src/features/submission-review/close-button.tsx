import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';

export function CloseButton({ onClose }: { onClose: () => void }) {
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Close"
      onClick={onClose}
      className="text-fg-subtle"
    >
      <Icon name="x" className="size-4.5" />
    </Button>
  );
}
