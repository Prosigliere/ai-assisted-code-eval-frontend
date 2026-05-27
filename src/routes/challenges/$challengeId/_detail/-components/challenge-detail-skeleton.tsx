import { Skeleton } from '@/components/ui/skeleton';

function ChallengeDetailSkeleton() {
  return (
    <div
      role="status"
      aria-busy="true"
      className="flex flex-col gap-6 sm:gap-8"
    >
      <span className="sr-only">Loading challenge…</span>
      <div className="flex flex-col gap-4 sm:gap-6">
        <Skeleton className="h-4 w-32" />
        <div className="flex flex-col gap-1.5 sm:gap-2">
          <div className="flex items-center gap-3">
            <Skeleton className="h-7 w-56" />
            <Skeleton className="h-5 w-20 rounded-full" />
          </div>
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-6">
            <Skeleton className="h-5 w-80 max-w-full md:flex-1" />
            <div className="flex flex-wrap items-center gap-2">
              <Skeleton className="h-7 w-32 rounded-pill" />
              <Skeleton className="h-7 w-36 rounded-pill" />
              <Skeleton className="h-7 w-32 rounded-pill" />
              <Skeleton className="size-7 rounded-pill" />
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-3 sm:gap-4">
        <Skeleton className="h-6 w-40" />
        <div className="flex flex-col gap-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-12 w-full" />
          ))}
        </div>
      </div>
    </div>
  );
}

export { ChallengeDetailSkeleton };
