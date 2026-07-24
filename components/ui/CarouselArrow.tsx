import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface CarouselArrowProps {
  direction: "left" | "right";
  onClick: () => void;
  disabled?: boolean;
  className?: string;
}

/**
 * Arrow navigation button for shelf carousels.
 * Appears in section headers — left/right scroll controls.
 */
export function CarouselArrow({ direction, onClick, disabled = false, className }: CarouselArrowProps) {
  const Icon = direction === "left" ? ChevronLeft : ChevronRight;
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={direction === "left" ? "Scroll left" : "Scroll right"}
      className={cn(
        "flex items-center justify-center w-9 h-9 rounded-full border border-border",
        "bg-surface-card text-text-muted transition-all duration-150",
        "hover:border-text-primary hover:text-text-primary hover:bg-surface-hero",
        "active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed",
        className,
      )}
    >
      <Icon className="w-4 h-4" />
    </button>
  );
}
