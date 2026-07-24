import { Skeleton } from "@/components/ui/Skeleton";
import { ShelfSkeleton } from "@/components/ui/Skeleton";

export default function AuthorLoading() {
  return (
    <div className="flex flex-col gap-10 max-w-5xl">
      {/* Breadcrumb skeleton */}
      <Skeleton className="h-4 w-56" />

      {/* Author hero skeleton */}
      <div className="flex flex-col sm:flex-row gap-6 rounded-card border border-border-subtle bg-surface-card p-6 md:p-8">
        <Skeleton className="w-32 h-32 sm:w-44 sm:h-44 rounded-card flex-shrink-0" />
        <div className="flex flex-col gap-4 flex-1">
          <Skeleton className="h-8 w-52" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-4/5" />
          <div className="flex gap-2">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-6 w-20 rounded-pill" />
            ))}
          </div>
          <div className="flex gap-3">
            <Skeleton className="h-10 w-36 rounded-pill" />
            <Skeleton className="h-10 w-24 rounded-pill" />
          </div>
        </div>
      </div>

      {/* New releases shelf skeleton */}
      <ShelfSkeleton />

      {/* Text-forward list skeleton */}
      <div className="flex flex-col gap-4">
        <Skeleton className="h-6 w-44" />
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="flex gap-4 rounded-card border border-border-subtle bg-surface-card p-4">
            <Skeleton className="w-16 h-24 rounded-lg flex-shrink-0" />
            <div className="flex flex-col gap-2 flex-1">
              <Skeleton className="h-5 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-8 w-28 rounded-pill mt-2" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
