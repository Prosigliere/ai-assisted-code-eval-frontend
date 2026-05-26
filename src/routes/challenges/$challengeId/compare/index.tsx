import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/challenges/$challengeId/compare/')({
  component: () => null,
});
