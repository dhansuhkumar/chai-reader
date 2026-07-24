import { cn } from "@/lib/utils/cn";

interface SkeletonProps {
  className?: string;
}

/**
 * Shimmer skeleton block — use to fill loading states.
 * The shimmer animation is defined in globals.css (.shimmer keyframe).
 *
 * @example
 * // Card skeleton
 * <div className="flex flex-col gap-2">
 *   <Skeleton className="h-48 w-full rounded-card" />
 *   <Skeleton className="h-4 w-3/4" />
 *   <Skeleton className="h-3 w-1/2" />
 * </div>
 */
export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        "shimmer rounded-lg",
        className,
      )}
      aria-hidden="true"
    />
  );
}

/** Pre-composed book card skeleton */
export function BookCardSkeleton() {
  return (
    <div className="flex flex-col gap-3 min-w-[160px] flex-shrink-0">
      <Skeleton className="aspect-[2/3] w-full rounded-card" />
      <Skeleton className="h-4 w-4/5" />
      <Skeleton className="h-3 w-3/5" />
      <Skeleton className="h-8 w-full rounded-pill mt-1" />
    </div>
  );
}

/** Pre-composed shelf section skeleton */
export function ShelfSkeleton() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-2">
          <Skeleton className="h-6 w-40" />
          <Skeleton className="h-3 w-52" />
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-9 w-9 rounded-full" />
          <Skeleton className="h-9 w-9 rounded-full" />
        </div>
      </div>
      <div className="flex gap-4 overflow-hidden">
        {Array.from({ length: 5 }).map((_, i) => (
          <BookCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}
