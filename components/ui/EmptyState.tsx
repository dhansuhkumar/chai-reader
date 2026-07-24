import { BookOpen } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface EmptyStateProps {
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

/**
 * Empty state illustration + message.
 * Used when a shelf returns no results or a search yields nothing.
 */
export function EmptyState({
  title = "No books found",
  description = "We couldn't find any books for this section. Check back soon.",
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
      <div className="flex items-center justify-center w-16 h-16 rounded-full bg-surface-hero">
        <BookOpen className="w-8 h-8 text-text-muted" />
      </div>
      <div className="flex flex-col gap-1">
        <p className="font-semibold text-text-primary">{title}</p>
        <p className="text-sm text-text-muted max-w-xs">{description}</p>
      </div>
      {actionLabel && onAction && (
        <Button variant="outline" size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
