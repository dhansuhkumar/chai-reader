'use client';

import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface ErrorCardProps {
  message?: string;
  onRetry?: () => void;
}

/**
 * Error state card — shown when a shelf or page fetch fails.
 * The optional onRetry prop triggers the parent's refetch logic.
 */
export function ErrorCard({
  message = "Something went wrong while loading this section.",
  onRetry,
}: ErrorCardProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-12 px-6 rounded-card border border-border bg-surface-card text-center">
      <AlertCircle className="w-10 h-10 text-accent-red" />
      <div className="flex flex-col gap-1">
        <p className="font-semibold text-text-primary">Failed to load</p>
        <p className="text-sm text-text-muted max-w-sm">{message}</p>
      </div>
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  );
}
