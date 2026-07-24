'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Compass,
  Sparkles,
  TrendingUp,
  Brain,
  Briefcase,
  Code2,
  Smile,
  BookMarked,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";

const navItems = [
  { label: "Browse",       href: "/",               icon: Compass   },
  { label: "New Arrivals", href: "/shelf/new-arrivals", icon: Sparkles  },
  { label: "Best Sellers", href: "/shelf/best-sellers", icon: TrendingUp },
  { label: "Self Help",    href: "/shelf/self-help",    icon: Brain     },
  { label: "Business",     href: "/shelf/business",     icon: Briefcase },
  { label: "Tech",         href: "/shelf/tech-books",   icon: Code2     },
  { label: "Kids",         href: "/shelf/kids",         icon: Smile     },
  { label: "Classics",     href: "/shelf/classics",     icon: BookMarked},
  { label: "Settings",     href: "/settings",           icon: Settings  },
];

interface SidebarProps {
  className?: string;
}

/**
 * Left navigation sidebar.
 * Desktop: 240px fixed column with full icon + label nav items.
 * Tablet (md): 64px icon-only strip (labels hidden).
 * Mobile: hidden — replaced by <BottomNav />.
 *
 * Active state: full-width red pill (#C62123) with white text.
 */
export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "hidden md:flex flex-col",
        "w-16 lg:w-60",
        "min-h-screen bg-surface-page border-r border-border-subtle",
        "fixed top-0 left-0 z-30",
        "pt-4 pb-6",
        "transition-[width] duration-300",
        className,
      )}
    >
      {/* Logo — hidden at tablet (shown in TopBar instead) */}
      <div className="hidden lg:flex items-center gap-2 px-4 mb-8">
        <div className="w-8 h-8 rounded-lg bg-logo-blue flex items-center justify-center flex-shrink-0">
          <span className="text-white text-sm font-bold">CR</span>
        </div>
        <span className="font-bold text-lg text-logo-blue tracking-tight">Chai Reader</span>
      </div>

      {/* Tablet icon placeholder */}
      <div className="lg:hidden flex justify-center mb-8 px-2">
        <div className="w-8 h-8 rounded-lg bg-logo-blue flex items-center justify-center">
          <span className="text-white text-xs font-bold">CR</span>
        </div>
      </div>

      {/* Nav items */}
      <nav className="flex flex-col gap-1 px-2">
        {navItems.map(({ label, href, icon: Icon }) => {
          const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={label}
              href={href}
              title={label}
              className={cn(
                "flex items-center gap-3 rounded-pill px-3 py-2.5 transition-all duration-150",
                "text-sm font-medium",
                "lg:justify-start justify-center",
                isActive
                  ? "bg-accent-red text-white"
                  : "text-text-muted hover:text-text-primary hover:bg-surface-hero",
              )}
            >
              <Icon className="w-[18px] h-[18px] flex-shrink-0" />
              <span className="hidden lg:inline">{label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
