import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

/**
 * Breadcrumb trail component.
 * Last item is rendered as plain text (current page); all others are links.
 *
 * @example
 * <Breadcrumb items={[{ label: "Browse", href: "/" }, { label: "Death before Breakfast" }]} />
 */
export function Breadcrumb({ items, className }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={cn("flex items-center gap-1 text-sm text-text-muted", className)}>
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <span key={item.label} className="flex items-center gap-1">
            {index > 0 && <ChevronRight className="w-3.5 h-3.5 flex-shrink-0" />}
            {isLast || !item.href ? (
              <span
                className={cn(isLast ? "text-text-primary font-medium" : "text-text-muted")}
                aria-current={isLast ? "page" : undefined}
              >
                {item.label}
              </span>
            ) : (
              <Link href={item.href} className="hover:text-logo-blue transition-colors">
                {item.label}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
