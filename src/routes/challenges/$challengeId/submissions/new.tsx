import { createFileRoute } from '@tanstack/react-router';

function AddCandidateDialog() {
  return <div>Add Candidate (stub)</div>;
}

export const Route = createFileRoute(
  '/challenges/$challengeId/submissions/new',
)({
  component: AddCandidateDialog,
});
