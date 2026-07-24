'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Sparkles, TrendingUp, Users, Settings } from "lucide-react";
import { cn } from "@/lib/utils/cn";

const tabs = [
  { label: "Browse",     href: "/",                  icon: Compass   },
  { label: "New",        href: "/shelf/new-arrivals", icon: Sparkles  },
  { label: "Bestsellers",href: "/shelf/best-sellers", icon: TrendingUp },
  { label: "Authors",    href: "/authors",            icon: Users     },
  { label: "Settings",   href: "/settings",           icon: Settings  },
];

/**
 * Mobile-only bottom navigation bar (5 tabs).
 * Replaces the sidebar on viewports smaller than md (768px).
 * Design decision: bottom nav preferred over hamburger because:
 *  - Native mobile feel (one-thumb reach)
 *  - Better Capacitor/iOS compatibility
 *  - Persistent visible navigation without extra gesture
 */
export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Mobile navigation"
      className={cn(
        "md:hidden fixed bottom-0 left-0 right-0 z-30",
        "bg-surface-page/95 backdrop-blur-sm border-t border-border-subtle",
        "flex items-center justify-around",
        "pb-safe pt-2",
        // Account for iOS safe area
        "pb-[max(8px,env(safe-area-inset-bottom))]",
      )}
    >
      {tabs.map(({ label, href, icon: Icon }) => {
        const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);
        return (
          <Link
            key={label}
            href={href}
            className={cn(
              "flex flex-col items-center gap-0.5 px-3 py-1.5 min-w-[56px]",
              "text-[10px] font-medium transition-colors",
              isActive ? "text-accent-red" : "text-text-muted",
            )}
          >
            <Icon className={cn("w-5 h-5", isActive && "stroke-accent-red")} />
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
