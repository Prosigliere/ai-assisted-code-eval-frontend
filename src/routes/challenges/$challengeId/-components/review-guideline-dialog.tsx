import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { lazy, Suspense } from 'react';
import { Icon } from '@/components/ui/icon';

const GuidelineMarkdown = lazy(() => import('./guideline-markdown'));

export function ReviewGuidelineDialog({ content }: { content: string }) {
  return (
    <Dialog>
      <DialogTrigger className="resource-chip inline-flex items-center gap-2 rounded-pill border border-border bg-card px-3.5 py-2 text-sm font-medium text-fg shadow-card transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
        <Icon name="book" className="size-3.5" />
        <span>Review guideline</span>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Review guideline</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <div className="max-h-[60vh] overflow-auto text-sm text-fg-muted [&_a]:text-primary [&_a]:underline [&_code]:rounded [&_code]:bg-muted [&_code]:px-1 [&_code]:py-0.5 [&_code]:text-xs [&_h1]:mt-4 [&_h1]:mb-2 [&_h1]:text-base [&_h1]:font-semibold [&_h1]:text-fg [&_h2]:mt-4 [&_h2]:mb-2 [&_h2]:text-sm [&_h2]:font-semibold [&_h2]:text-fg [&_h3]:mt-3 [&_h3]:mb-1.5 [&_h3]:font-semibold [&_h3]:text-fg [&_li]:my-0.5 [&_ol]:my-2 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:my-2 [&_pre]:overflow-auto [&_pre]:rounded [&_pre]:bg-muted [&_pre]:p-3 [&_ul]:my-2 [&_ul]:list-disc [&_ul]:pl-5">
            <Suspense
              fallback={<p className="text-fg-faint">Loading guideline…</p>}
            >
              <GuidelineMarkdown content={content} />
            </Suspense>
          </div>
        </DialogBody>
      </DialogContent>
    </Dialog>
  );
}
