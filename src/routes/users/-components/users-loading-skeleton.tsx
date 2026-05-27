import { PageContainer } from '@/components/page-container';
import { Skeleton } from '@/components/ui/skeleton';

function UsersLoadingSkeleton() {
  return (
    <PageContainer>
      <div role="status" aria-busy="true" className="flex flex-col gap-6">
        <span className="sr-only">Loading users…</span>
        <div className="flex flex-col gap-2">
          <Skeleton className="h-7 w-40" />
          <Skeleton className="h-4 w-72" />
        </div>
        <div className="flex flex-col gap-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-12 w-full" />
          ))}
        </div>
      </div>
    </PageContainer>
  );
}

export { UsersLoadingSkeleton };
