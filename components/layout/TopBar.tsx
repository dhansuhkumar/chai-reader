'use client';

import { useState } from "react";
import Link from "next/link";
import { Search, Heart, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { ChaiReaderLogo } from "@/components/ui/ChaiReaderLogo";
import { useWishlist } from "@/context/WishlistContext";
import { cn } from "@/lib/utils/cn";

interface TopBarProps {
  className?: string;
}

/**
 * Sticky top navigation bar.
 * Contains: ChaiReaderLogo (mobile), search input, ThemeToggle, Wishlist button with count badge, Cart, Login.
 */
export function TopBar({ className }: TopBarProps) {
  const [query, setQuery] = useState("");
  const { wishlistCount } = useWishlist();

  return (
    <header
      className={cn(
        "sticky top-0 z-20 flex items-center gap-4 px-4 md:px-8 py-3.5",
        "bg-surface-page/95 backdrop-blur-sm border-b border-border-subtle/60",
        className,
      )}
    >
      {/* Logo — only shown on mobile (tablet/desktop uses sidebar) */}
      <Link href="/" className="md:hidden flex items-center flex-shrink-0">
        <ChaiReaderLogo />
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
            "bg-surface-card border border-border/80 text-text-primary",
            "placeholder:text-text-muted/70 shadow-2xs",
            "outline-none focus:border-logo-blue transition-colors",
          )}
        />
      </div>

      {/* Right actions: Dark Mode toggle + Wishlist with badge + Cart + Login */}
      <div className="flex items-center gap-2 flex-shrink-0">
        <ThemeToggle />

        {/* Wishlist Link + Badge */}
        <Link
          href="/wishlist"
          aria-label={`Wishlist (${wishlistCount} items)`}
          title="View Wishlist"
          className="relative p-2 rounded-full hover:bg-surface-hero transition-colors text-text-muted hover:text-text-primary"
        >
          <Heart className="w-5 h-5 text-accent-red" />
          {wishlistCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-accent-red text-white text-[10px] font-bold flex items-center justify-center">
              {wishlistCount}
            </span>
          )}
        </Link>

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
