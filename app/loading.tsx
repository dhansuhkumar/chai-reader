import { ShelfSkeleton } from "@/components/ui/Skeleton";
import { Skeleton } from "@/components/ui/Skeleton";

export default function HomeLoading() {
  return (
    <div className="flex flex-col gap-12">
      {/* Hero skeleton */}
      <Skeleton className="w-full h-56 md:h-64 rounded-2xl" />

      {/* Category circles skeleton */}
      <div className="flex flex-col gap-5">
        <Skeleton className="h-7 w-56" />
        <div className="flex gap-6">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex flex-col items-center gap-2 flex-shrink-0">
              <Skeleton className="w-[100px] h-[100px] md:w-[120px] md:h-[120px] rounded-full" />
              <Skeleton className="h-3 w-14" />
            </div>
          ))}
        </div>
      </div>

      {/* Shelf skeletons */}
      {Array.from({ length: 3 }).map((_, i) => (
        <ShelfSkeleton key={i} />
      ))}
    </div>
  );
}
