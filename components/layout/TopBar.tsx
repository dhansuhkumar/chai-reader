'use client';

import { useState } from "react";
import Link from "next/link";
import { Search, Heart, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/utils/cn";

interface TopBarProps {
  className?: string;
}

/**
 * Sticky top navigation bar.
 * Contains: search input (centered), ThemeToggle, wishlist/cart icons, and Login button.
 */
export function TopBar({ className }: TopBarProps) {
  const [query, setQuery] = useState("");

  return (
    <header
      className={cn(
        "sticky top-0 z-20 flex items-center gap-4 px-4 md:px-8 py-4",
        "bg-surface-page/95 backdrop-blur-sm border-b border-border-subtle/50",
        className,
      )}
    >
      {/* Logo — only shown on mobile (tablet/desktop uses sidebar) */}
      <Link href="/" className="md:hidden flex items-center gap-2 flex-shrink-0">
        <svg className="w-6 h-6 text-logo-blue flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
        </svg>
        <span className="font-bold text-logo-blue text-base">Chai Reader</span>
      </Link>

      {/* Search — rounded-full input matching Figma */}
      <div className="flex-1 max-w-xl mx-auto relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
        <input
          id="global-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search book title or author..."
          className={cn(
            "w-full pl-10 pr-4 py-2 rounded-full text-sm",
            "bg-white dark:bg-slate-800 border border-border/80 text-text-primary",
            "placeholder:text-text-muted/70 shadow-2xs",
            "outline-none focus:border-logo-blue transition-colors",
          )}
        />
      </div>

      {/* Right actions: Dark Mode toggle + Wishlist + Cart + Login */}
      <div className="flex items-center gap-2 flex-shrink-0">
        <ThemeToggle />

        <button
          aria-label="Wishlist"
          className="p-2 rounded-full hover:bg-surface-hero transition-colors text-text-muted hover:text-text-primary"
        >
          <Heart className="w-5 h-5" />
        </button>
        <button
          aria-label="Cart"
          className="p-2 rounded-full hover:bg-surface-hero transition-colors text-text-muted hover:text-text-primary"
        >
          <ShoppingCart className="w-5 h-5" />
        </button>
        <Button variant="outline" size="sm" id="login-button" className="ml-1 rounded-full px-5 font-normal">
          Login
        </Button>
      </div>
    </header>
  );
}
