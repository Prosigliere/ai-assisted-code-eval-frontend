import { useRouter } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';

interface RouteErrorProps {
  error: Error;
  reset?: () => void;
}

export function RouteError({ error, reset }: RouteErrorProps) {
  const router = useRouter();

  const handleRetry = () => {
    if (reset) {
      reset();
    } else {
      void router.invalidate();
    }
  };

  return (
    <div className="mx-auto flex max-w-lg flex-col items-center gap-4 px-4 py-16 text-center">
      <div className="flex size-12 items-center justify-center rounded-full bg-destructive/10">
        <Icon name="x" className="size-6 text-destructive" />
      </div>
      <h2 className="text-lg font-semibold text-fg">Something went wrong</h2>
      <p className="text-sm text-fg-muted">
        {error.message || 'An unexpected error occurred.'}
      </p>
      <Button variant="secondary" size="sm" onClick={handleRetry}>
        <Icon name="refresh" className="size-3.5" />
        Try again
      </Button>
    </div>
  );
}
