'use client';

import Link from "next/link";
import Image from "next/image";
import { WishlistHeart } from "@/components/ui/WishlistHeart";
import { cn } from "@/lib/utils/cn";
import type { Book } from "@/types";

interface BookCardProps {
  book: Book;
  className?: string;
}

/**
 * Reusable book card — matching exact Figma specs:
 * 1. 2:3 cover image with white circle heart icon on top right.
 * 2. Title (bold, 1-line truncate).
 * 3. Author ("by {author}" in blue/gray text).
 */
export function BookCard({ book, className }: BookCardProps) {
  return (
    <Link
      href={`/books/${book.slug}`}
      className={cn(
        "group flex flex-col rounded-card overflow-hidden",
        "bg-surface-card border border-border-subtle/70",
        "card-hover flex-shrink-0",
        "w-[160px] md:w-[180px]",
        className,
      )}
    >
      {/* Cover image + Wishlist Heart button top-right */}
      <div className="relative aspect-[2/3] overflow-hidden bg-surface-hero">
        <Image
          src={book.cover}
          alt={book.title}
          fill
          sizes="(max-width: 768px) 160px, 180px"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          unoptimized
        />
        <WishlistHeart />
      </div>

      {/* Card body */}
      <div className="flex flex-col gap-1 p-3 flex-1">
        <h3 className="font-semibold text-text-primary text-sm leading-snug truncate">
          {book.title}
        </h3>
        <p className="text-text-muted text-xs truncate">
          by <span className="text-logo-blue hover:underline">{book.author}</span>
        </p>
      </div>
    </Link>
  );
}
