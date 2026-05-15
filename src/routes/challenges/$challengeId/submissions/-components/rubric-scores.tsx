import type { RubricScoresDto } from '@/api/generated';
import { RUBRIC_LABELS, BAR_FILL, rubricTone } from '@/lib/rubric';
import { cn } from '@/lib/utils';
import { SectionHeading } from './section-heading';

export function RubricScores({ scores }: { scores: RubricScoresDto }) {
  const keys = Object.keys(RUBRIC_LABELS) as (keyof RubricScoresDto)[];

  return (
    <section className="mb-7">
      <SectionHeading>Rubric Scores</SectionHeading>
      <div>
        {keys.map((key) => {
          const value = scores[key];
          return (
            <div
              key={key}
              className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1.5 border-b border-border-soft py-3.5 last:border-0"
            >
              <span className="text-sm font-medium leading-[20.25px] text-fg">
                {RUBRIC_LABELS[key]}
              </span>
              <span className="text-sm font-semibold leading-[19.5px] tabular-nums text-fg">
                {value}%
              </span>
              <div className="col-span-2 h-1.5 overflow-hidden rounded-full bg-border-soft">
                <div
                  className={cn(
                    'h-full rounded-full',
                    BAR_FILL[rubricTone(value)],
                  )}
                  style={{ width: `${value}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
