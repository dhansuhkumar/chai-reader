import { Star } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface BadgeProps {
  rating: number;
  className?: string;
}

/**
 * Rating badge — white circle with star icon + number.
 * Positioned absolute top-right over book cover images.
 */
export function Badge({ rating, className }: BadgeProps) {
  return (
    <div
      className={cn(
        "absolute top-2 right-2 flex items-center gap-0.5",
        "bg-white rounded-full px-1.5 py-1 shadow-sm",
        "text-[11px] font-semibold text-text-primary",
        className,
      )}
    >
      <Star className="w-3 h-3 fill-accent-red text-accent-red" />
      <span>{rating.toFixed(1)}</span>
    </div>
  );
}
