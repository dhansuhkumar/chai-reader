import { cn } from "@/lib/utils/cn";

interface PillProps {
  label: string;
  /**
   * dark:   home genre filter chips
   * pastel: subtle tag labels
   * blue:   light blue background + blue text matching Figma Author Profile genre tags
   */
  variant?: "dark" | "pastel" | "blue";
  className?: string;
  onClick?: () => void;
}

/**
 * Genre / tag pill chip.
 * - dark:   used on Home genre filter strip
 * - pastel: subtle default tags
 * - blue:   light blue fill + blue text (Figma Author Profile tags)
 */
export function Pill({ label, variant = "blue", className, onClick }: PillProps) {
  const Tag = onClick ? "button" : "span";
  return (
    <Tag
      onClick={onClick}
      className={cn(
        "inline-flex items-center rounded-full px-3.5 py-1 text-xs font-medium whitespace-nowrap border",
        variant === "dark" && "bg-pill-dark text-white border-transparent",
        variant === "pastel" && "bg-surface-hero text-text-primary border-border-subtle",
        variant === "blue" && "bg-[#EBF4FF] dark:bg-blue-950/40 text-logo-blue border-[#BCE0FD] dark:border-blue-800/50",
        onClick && "cursor-pointer transition-opacity hover:opacity-80 active:scale-95",
        className,
      )}
    >
      {label}
    </Tag>
  );
}
