'use client';

import { useState } from "react";
import Link from "next/link";
import { Search, Heart, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";

interface TopBarProps {
  className?: string;
}

/**
 * Sticky top navigation bar.
 * Contains: logo (mobile only), search input (centered), heart + cart icons, Login button.
 */
export function TopBar({ className }: TopBarProps) {
  const [query, setQuery] = useState("");

  return (
    <header
      className={cn(
        "sticky top-0 z-20 flex items-center gap-3 px-4 py-3",
        "bg-surface-page/95 backdrop-blur-sm border-b border-border-subtle",
        className,
      )}
    >
      {/* Logo — only shown on mobile (tablet/desktop uses sidebar) */}
      <Link href="/" className="md:hidden flex items-center gap-2 flex-shrink-0">
        <div className="w-7 h-7 rounded-md bg-logo-blue flex items-center justify-center">
          <span className="text-white text-xs font-bold">CR</span>
        </div>
        <span className="font-bold text-logo-blue text-sm">Chai Reader</span>
      </Link>

      {/* Search — flex-1 to fill remaining space */}
      <div className="flex-1 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
        <input
          id="global-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search book title or author..."
          className={cn(
            "w-full pl-9 pr-4 py-2 rounded-pill text-sm",
            "bg-surface-card border border-border text-text-primary",
            "placeholder:text-text-muted",
            "outline-none focus:border-text-muted transition-colors",
          )}
        />
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-1 flex-shrink-0">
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
        <Button variant="outline" size="sm" id="login-button" className="ml-1">
          Login
        </Button>
      </div>
    </header>
  );
}
