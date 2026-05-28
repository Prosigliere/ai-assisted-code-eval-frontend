import { Link } from '@tanstack/react-router';
import type { ChallengeDetailDto } from '@/api/generated';
import { Badge } from '@/components/ui/badge';
import { ExpandableText } from '@/components/ui/expandable-text';
import { Icon } from '@/components/ui/icon';
import { ResourceChip } from '@/components/ui/resource-chip';
import { asNullableString } from '@/lib/utils';
import { ChallengeActionsMenu } from './challenge-actions-menu';
import { ReviewGuidelineDialog } from './review-guideline-dialog';

function ChallengeDetailHeader({
  challengeId,
  challenge,
}: {
  challengeId: string;
  challenge: ChallengeDetailDto;
}) {
  const refRepo = asNullableString(challenge.referenceRepository);
  const reviewMd = asNullableString(challenge.reviewGuidelineMd);

  return (
    <div className="flex flex-col gap-4 sm:gap-6">
      <Link
        to="/challenges"
        className="inline-flex items-center gap-1.5 self-start text-sm text-fg-subtle hover:text-fg"
      >
        <Icon name="arrow-left" className="size-3.5" />
        Back to challenges
      </Link>

      <div className="flex flex-col gap-1.5 sm:gap-2">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-semibold tracking-tight text-fg">
            {challenge.name}
          </h1>
          <Badge variant="secondary" className="hidden md:inline-flex">
            {challenge.specialty}
          </Badge>
        </div>

        <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-6">
          <div className="min-w-0 md:flex-1">
            <ExpandableText
              text={challenge.description}
              clampClassName="line-clamp-2"
              className="text-sm text-fg-muted sm:text-base"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2 md:flex-none md:justify-end">
            <ResourceChip
              icon="github"
              label="Challenge repo"
              href={challenge.codeRepository}
            />
            {refRepo && (
              <ResourceChip
                icon="monitor"
                label="Reference solution"
                href={refRepo}
              />
            )}
            {reviewMd && <ReviewGuidelineDialog content={reviewMd} />}
            <ChallengeActionsMenu
              challengeId={challengeId}
              challengeName={challenge.name}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export { ChallengeDetailHeader };
