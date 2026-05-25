import { SectionHeading } from './section-heading';
import { ExpandableText } from '@/components/ui/expandable-text';

export function FollowUpQuestions({ questions }: { questions: string[] }) {
  if (questions.length === 0) return null;

  return (
    <section className="flex flex-col gap-3">
      <SectionHeading>Suggested Follow-up Questions</SectionHeading>
      <ol className="m-0 flex list-none flex-col gap-2.5 p-0">
        {questions.map((q, i) => (
          <li
            key={i}
            className="relative rounded-md border border-border-soft bg-table-head py-3 pr-3.5 pl-10.5"
          >
            <span className="absolute left-3 top-3 flex size-5 items-center justify-center rounded-full bg-primary-50 text-2xs font-bold leading-[16.5px] text-primary-700">
              {i + 1}
            </span>
            <ExpandableText
              text={q}
              clampClassName="line-clamp-2"
              className="text-sm leading-[20.25px] text-fg-muted"
            />
          </li>
        ))}
      </ol>
    </section>
  );
}
