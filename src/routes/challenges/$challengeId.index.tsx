import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/challenges/$challengeId/')({
  component: () => null,
});
