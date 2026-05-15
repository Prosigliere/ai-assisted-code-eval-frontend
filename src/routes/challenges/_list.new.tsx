import { createFileRoute } from '@tanstack/react-router';

function CreateChallengeDialog() {
  return <div>Create Challenge (stub)</div>;
}

export const Route = createFileRoute('/challenges/_list/new')({
  component: CreateChallengeDialog,
});
