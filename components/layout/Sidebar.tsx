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
import { ChaiReaderLogo } from "@/components/ui/ChaiReaderLogo";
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
 * Left navigation sidebar:
 * - Warm cream background (#FFFDF3) in light mode
 * - ChaiReaderLogo in blue (#0D5FD6) + dark text
 * - High contrast nav links in light and dark modes
 */
export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "hidden md:flex flex-col",
        "w-16 lg:w-60",
        "min-h-screen bg-surface-sidebar border-r border-border-subtle/70",
        "fixed top-0 left-0 z-30",
        "pt-6 pb-6",
        "transition-[width,background-color] duration-300",
        className,
      )}
    >
      {/* Chai Reader Logo */}
      <div className="hidden lg:flex items-center px-6 mb-8">
        <Link href="/">
          <ChaiReaderLogo />
        </Link>
      </div>

      {/* Tablet Icon Logo */}
      <div className="lg:hidden flex justify-center mb-8 px-2">
        <Link href="/">
          <ChaiReaderLogo iconOnly />
        </Link>
      </div>

      {/* Nav items — high contrast text */}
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
                  ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs font-semibold"
                  : "text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/60 dark:hover:bg-slate-800/50",
              )}
            >
              <Icon className={cn("w-5 h-5 flex-shrink-0", isActive ? "text-logo-blue" : "text-slate-500 dark:text-slate-400")} />
              <span className="hidden lg:inline">{label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
