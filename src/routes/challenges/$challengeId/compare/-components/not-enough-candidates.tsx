import { Link } from '@tanstack/react-router';
import { Icon } from '@/components/ui/icon';

function NotEnoughCandidates({
  challengeId,
  challengeName,
}: {
  challengeId: string;
  challengeName: string;
}) {
  return (
    <div className="flex flex-col gap-4 pb-16">
      <Link
        to="/challenges/$challengeId"
        params={{ challengeId }}
        className="inline-flex items-center gap-1.5 self-start text-sm text-fg-subtle hover:text-fg"
      >
        <Icon name="arrow-left" className="size-3.5" />
        Back to {challengeName}
      </Link>
      <div className="rounded-lg border border-border bg-card py-12 text-center text-sm text-fg-subtle shadow-card">
        Select at least two reviewed candidates to compare.
      </div>
    </div>
  );
}

export { NotEnoughCandidates };
