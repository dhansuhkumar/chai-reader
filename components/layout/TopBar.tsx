'use client';

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, Heart, ShoppingCart, X, Star } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { ChaiReaderLogo } from "@/components/ui/ChaiReaderLogo";
import { useWishlist } from "@/context/WishlistContext";
import { allBooks } from "@/lib/api/mock/booksData";
import { allAuthors } from "@/lib/api/mock/authorsData";
import { cn } from "@/lib/utils/cn";

interface TopBarProps {
  className?: string;
}

/**
 * Responsive TopBar header with instant live search results dropdown.
 * Optimized for Mobile (<640px), Tablet (768px-1024px), and Desktop (>1024px).
 */
export function TopBar({ className }: TopBarProps) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const { wishlistCount } = useWishlist();
  const searchRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Filter matching books & authors
  const filteredBooks = query.trim()
    ? allBooks.filter(
        (b) =>
          b.title.toLowerCase().includes(query.toLowerCase()) ||
          b.author.toLowerCase().includes(query.toLowerCase()) ||
          b.genres.some((g) => g.toLowerCase().includes(query.toLowerCase()))
      ).slice(0, 5)
    : [];

  const filteredAuthors = query.trim()
    ? allAuthors.filter((a) =>
        a.name.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 3)
    : [];

  const hasResults = filteredBooks.length > 0 || filteredAuthors.length > 0;

  return (
    <header
      className={cn(
        "sticky top-0 z-40 flex items-center justify-between gap-2 sm:gap-4 px-3 sm:px-6 py-2.5 sm:py-3.5",
        "bg-surface-page/95 backdrop-blur-md border-b border-border-subtle/70",
        className,
      )}
    >
      {/* Logo — Mobile visible */}
      <Link href="/" className="md:hidden flex items-center flex-shrink-0">
        <ChaiReaderLogo iconOnly className="w-8 h-8" />
      </Link>

      {/* Live Search Input Container */}
      <div ref={searchRef} className="flex-1 max-w-xl relative mx-1 sm:mx-auto">
        <div className="relative flex items-center">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
          <input
            id="global-search"
            type="search"
            value={query}
            onFocus={() => setIsOpen(true)}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
            }}
            placeholder="Search book title, author, genre..."
            className={cn(
              "w-full pl-9 pr-8 py-2 rounded-full text-xs sm:text-sm",
              "bg-surface-card border border-border/80 text-text-primary",
              "placeholder:text-text-muted/70 shadow-2xs",
              "outline-none focus:border-logo-blue focus:ring-2 focus:ring-logo-blue/20 transition-all",
            )}
          />
          {query && (
            <button
              onClick={() => {
                setQuery("");
                setIsOpen(false);
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary p-0.5"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Live Search Results Overlay Dropdown */}
        {isOpen && query.trim() && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-surface-card border border-border-subtle rounded-2xl shadow-xl overflow-hidden z-50 animate-slide-up max-h-[80vh] overflow-y-auto">
            {!hasResults ? (
              <div className="p-4 text-center text-xs text-text-muted">
                No books or authors found for &quot;{query}&quot;
              </div>
            ) : (
              <div className="flex flex-col p-2 gap-3">
                {/* Book Results */}
                {filteredBooks.length > 0 && (
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted px-2 pt-1">
                      Books ({filteredBooks.length})
                    </span>
                    {filteredBooks.map((book) => (
                      <Link
                        key={book.id}
                        href={`/books/${book.slug}`}
                        onClick={() => setIsOpen(false)}
                        className="flex items-center gap-3 p-2 rounded-xl hover:bg-surface-hero transition-colors group"
                      >
                        <div className="relative w-9 h-13 rounded overflow-hidden flex-shrink-0 bg-surface-hero">
                          <Image src={book.cover} alt={book.title} fill className="object-cover" unoptimized />
                        </div>
                        <div className="flex flex-col min-w-0 flex-1">
                          <span className="font-semibold text-xs text-text-primary truncate group-hover:text-logo-blue">
                            {book.title}
                          </span>
                          <span className="text-[11px] text-text-muted truncate">by {book.author}</span>
                        </div>
                        <div className="flex items-center gap-1 text-[11px] text-text-muted flex-shrink-0">
                          <Star className="w-3 h-3 fill-accent-red text-accent-red" />
                          <span>{book.rating}</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}

                {/* Author Results */}
                {filteredAuthors.length > 0 && (
                  <div className="flex flex-col gap-1 border-t border-border-subtle pt-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted px-2">
                      Authors ({filteredAuthors.length})
                    </span>
                    {filteredAuthors.map((author) => (
                      <Link
                        key={author.id}
                        href={`/authors/${author.slug}`}
                        onClick={() => setIsOpen(false)}
                        className="flex items-center gap-3 p-2 rounded-xl hover:bg-surface-hero transition-colors group"
                      >
                        <div className="relative w-8 h-8 rounded-full overflow-hidden flex-shrink-0 bg-surface-hero">
                          <Image src={author.photo} alt={author.name} fill className="object-cover" unoptimized />
                        </div>
                        <span className="font-medium text-xs text-text-primary truncate group-hover:text-logo-blue">
                          {author.name}
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Right actions: ThemeToggle + Wishlist with badge + Cart + Login */}
      <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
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

        <Link
          href="/wishlist"
          aria-label="Cart"
          className="p-2 rounded-full hover:bg-surface-hero transition-colors text-text-muted hover:text-text-primary hidden sm:flex"
        >
          <ShoppingCart className="w-5 h-5" />
        </Link>

        <Button variant="outline" size="sm" id="login-button" className="rounded-full px-3.5 sm:px-5 text-xs font-normal">
          Login
        </Button>
      </div>
    </header>
  );
}
