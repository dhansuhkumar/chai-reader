import { cn } from "@/lib/utils/cn";

interface PillProps {
  label: string;
  /** dark = home genre filter chips; pastel = book detail genre tags */
  variant?: "dark" | "pastel";
  className?: string;
  onClick?: () => void;
}

/**
 * Genre / tag pill chip.
 * - dark:   used on Home genre filter strip (People, History, Politics…)
 * - pastel: used on Book Detail + Author Profile genre tag labels
 */
export function Pill({ label, variant = "dark", className, onClick }: PillProps) {
  const Tag = onClick ? "button" : "span";
  return (
    <Tag
      onClick={onClick}
      className={cn(
        "inline-flex items-center rounded-pill px-3 py-1 text-xs font-medium whitespace-nowrap",
        variant === "dark" && "bg-pill-dark text-white",
        variant === "pastel" && "bg-surface-hero text-text-primary border border-border-subtle",
        onClick && "cursor-pointer transition-opacity hover:opacity-80 active:scale-95",
        className,
      )}
    >
      {label}
    </Tag>
  );
}
