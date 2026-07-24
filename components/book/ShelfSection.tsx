'use client';

import { useRef, useCallback } from "react";
import { CarouselArrow } from "@/components/ui/CarouselArrow";
import { BookCard } from "@/components/book/BookCard";
import { AuthorAvatarChip } from "@/components/author/AuthorAvatarChip";
import { EmptyState } from "@/components/ui/EmptyState";
import { cn } from "@/lib/utils/cn";
import type { Shelf } from "@/types";

interface ShelfSectionProps {
  shelf: Shelf;
  className?: string;
}

const SCROLL_AMOUNT = 600; // px per arrow click

/**
 * Shelf section — the core repeated pattern across the entire Home page.
 * Built ONCE and reused for every shelf type:
 *  - "books"   → horizontal BookCard carousel
 *  - "authors" → AuthorAvatarChip row
 *
 * Header: bold title + muted subtitle + left/right arrow controls.
 * Carousel: smooth scroll-behavior, scrollbar hidden, touch-friendly.
 */
export function ShelfSection({ shelf, className }: ShelfSectionProps) {
  const carouselRef = useRef<HTMLDivElement>(null);

  const scroll = useCallback((direction: "left" | "right") => {
    if (!carouselRef.current) return;
    carouselRef.current.scrollBy({
      left: direction === "left" ? -SCROLL_AMOUNT : SCROLL_AMOUNT,
      behavior: "smooth",
    });
  }, []);

  const hasContent =
    shelf.type === "authors"
      ? (shelf.authors?.length ?? 0) > 0
      : shelf.books.length > 0;

  return (
    <section className={cn("flex flex-col gap-4", className)} aria-label={shelf.title}>
      {/* Section header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-0.5">
          <h2 className="font-bold text-text-primary text-lg md:text-xl leading-tight">
            {shelf.title}
          </h2>
          <p className="text-text-muted text-xs md:text-sm">{shelf.subtitle}</p>
        </div>
        <div className="flex gap-2 flex-shrink-0 mt-1">
          <CarouselArrow direction="left"  onClick={() => scroll("left")}  />
          <CarouselArrow direction="right" onClick={() => scroll("right")} />
        </div>
      </div>

      {/* Carousel or empty state */}
      {!hasContent ? (
        <EmptyState
          title={`No ${shelf.title.toLowerCase()} yet`}
          description="Check back soon for new additions."
        />
      ) : (
        <div
          ref={carouselRef}
          className="flex gap-4 overflow-x-auto scrollbar-hide pb-2 scroll-smooth"
          style={{ scrollSnapType: "x mandatory" }}
        >
          {shelf.type === "authors"
            ? shelf.authors?.map((author) => (
                <div key={author.id} style={{ scrollSnapAlign: "start" }}>
                  <AuthorAvatarChip author={author} />
                </div>
              ))
            : shelf.books.map((book) => (
                <div key={book.id} style={{ scrollSnapAlign: "start" }}>
                  <BookCard book={book} />
                </div>
              ))}
        </div>
      )}
    </section>
  );
}
