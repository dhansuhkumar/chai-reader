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
  { label: "Self help",    href: "/shelf/self-help",    icon: Brain     },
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
 * Warm cream background (#FFFDF3) in light mode to match Figma exact specs.
 * Desktop: 240px fixed column with full icon + label nav items.
 * Tablet (md): 64px icon-only strip.
 * Mobile: hidden — replaced by <BottomNav />.
 */
export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "hidden md:flex flex-col",
        "w-16 lg:w-60",
        "min-h-screen bg-surface-sidebar border-r border-border-subtle/60",
        "fixed top-0 left-0 z-30",
        "pt-6 pb-6",
        "transition-[width,background-color] duration-300",
        className,
      )}
    >
      {/* Logo — book icon + Chai Reader text in logo-blue (#0D5FD6) */}
      <div className="hidden lg:flex items-center gap-2.5 px-6 mb-8">
        <svg className="w-7 h-7 text-logo-blue flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
        </svg>
        <span className="font-bold text-xl text-logo-blue tracking-tight">Chai Reader</span>
      </div>

      {/* Tablet icon placeholder */}
      <div className="lg:hidden flex justify-center mb-8 px-2">
        <svg className="w-7 h-7 text-logo-blue flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
        </svg>
      </div>

      {/* Nav items */}
      <nav className="flex flex-col gap-1.5 px-3">
        {navItems.map(({ label, href, icon: Icon }) => {
          const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={label}
              href={href}
              title={label}
              className={cn(
                "flex items-center gap-3.5 rounded-pill px-4 py-2.5 transition-all duration-150",
                "text-sm font-medium",
                "lg:justify-start justify-center",
                isActive
                  ? "bg-white dark:bg-slate-800 text-text-primary shadow-sm"
                  : "text-text-muted hover:text-text-primary hover:bg-white/60 dark:hover:bg-slate-800/50",
              )}
            >
              <Icon className={cn("w-5 h-5 flex-shrink-0", isActive ? "text-text-primary" : "text-text-muted")} />
              <span className="hidden lg:inline">{label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
