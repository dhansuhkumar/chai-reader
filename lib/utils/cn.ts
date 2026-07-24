import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind classes without specificity conflicts.
 * Uses clsx for conditional logic + tailwind-merge to deduplicate conflicting classes.
 *
 * @example cn("bg-surface-card p-4", isActive && "bg-btn-primary text-white")
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
