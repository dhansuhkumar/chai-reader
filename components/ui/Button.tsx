import { cn } from "@/lib/utils/cn";
import { type ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** visual style variant */
  variant?: "primary" | "outline" | "ghost";
  /** size */
  size?: "sm" | "md" | "lg";
  /** stretch to full container width */
  fullWidth?: boolean;
}

/**
 * Base button — three variants:
 *  - primary:  dark charcoal fill (#2E2E2E) + white text — all main CTAs (Read & Chat, Chat Now, Explore More)
 *  - outline:  transparent fill, 1.5px border — Login button style
 *  - ghost:    no fill, no border — icon-adjacent or secondary text actions
 */
const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", fullWidth = false, className, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          // Base
          "inline-flex items-center justify-center gap-2 font-medium rounded-pill transition-all duration-150 select-none cursor-pointer",
          "active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed",
          // Variants
          variant === "primary" && "bg-btn-primary text-white hover:bg-[#3d3d3d]",
          variant === "outline" && "border border-border text-text-primary bg-transparent hover:bg-surface-hero",
          variant === "ghost"   && "text-text-muted bg-transparent hover:text-text-primary hover:bg-surface-hero",
          // Sizes
          size === "sm" && "text-xs px-3 py-1.5",
          size === "md" && "text-sm px-4 py-2",
          size === "lg" && "text-base px-6 py-3",
          // Width
          fullWidth && "w-full",
          className,
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
export { Button };
