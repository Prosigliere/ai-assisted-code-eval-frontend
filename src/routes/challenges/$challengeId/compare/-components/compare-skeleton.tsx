import { Skeleton } from '@/components/ui/skeleton';

function CompareSkeleton() {
  return (
    <div role="status" aria-busy="true" className="flex flex-col gap-8 pb-16">
      <span className="sr-only">Loading comparison…</span>
      <div className="flex flex-col gap-4">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-8 w-72" />
      </div>
      <Skeleton className="h-130 w-full rounded-lg" />
      <Skeleton className="h-48 w-full rounded-lg" />
    </div>
  );
}

export { CompareSkeleton };
