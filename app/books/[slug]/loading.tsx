import { Skeleton } from "@/components/ui/Skeleton";
import { ShelfSkeleton } from "@/components/ui/Skeleton";

export default function BookLoading() {
  return (
    <div className="flex flex-col gap-8 max-w-5xl">
      {/* Breadcrumb skeleton */}
      <Skeleton className="h-4 w-48" />

      {/* Book info card skeleton */}
      <div className="flex flex-col sm:flex-row gap-6 rounded-card border border-border-subtle bg-surface-card p-5 md:p-8">
        <Skeleton className="w-36 h-52 sm:w-44 sm:h-64 rounded-card flex-shrink-0" />
        <div className="flex flex-col gap-4 flex-1">
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-4 w-40" />
          <div className="flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="w-4 h-4 rounded-full" />
            ))}
          </div>
          <div className="flex gap-2">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-6 w-20 rounded-pill" />
            ))}
          </div>
          <div className="flex gap-3">
            <Skeleton className="h-10 w-28 rounded-pill" />
            <Skeleton className="h-10 w-28 rounded-pill" />
          </div>
        </div>
      </div>

      {/* About the Book skeleton */}
      <div className="flex flex-col gap-3 rounded-card border border-border-subtle bg-surface-card p-5">
        <Skeleton className="h-5 w-36" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
        <Skeleton className="h-4 w-4/5" />
      </div>

      {/* Product Details skeleton */}
      <div className="flex flex-col gap-3 rounded-card border border-border-subtle bg-surface-card p-5">
        <Skeleton className="h-5 w-36" />
        <div className="grid grid-cols-2 gap-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex flex-col gap-1.5">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-4 w-32" />
            </div>
          ))}
        </div>
      </div>

      {/* Recommendations shelf skeleton */}
      <ShelfSkeleton />
    </div>
  );
}
