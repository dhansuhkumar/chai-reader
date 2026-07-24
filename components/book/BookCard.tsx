import Link from "next/link";
import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";
import type { Book } from "@/types";

interface BookCardProps {
  book: Book;
  className?: string;
}

/**
 * Reusable book card — used across ALL shelf carousels on every page.
 * Layout: 2:3 cover image with rating badge → title → "by {author}" → "Read & Chat" button.
 *
 * Confirmed spec from PRD Section 3:
 * - Cover: rounded-card, aspect-ratio 2:3
 * - Badge: white circle top-right (star + rating)
 * - Title: bold, 1-line truncate + ellipsis
 * - Author: muted gray "by {name}"
 * - Button: full-width dark charcoal pill, chat icon + "Read & Chat"
 */
export function BookCard({ book, className }: BookCardProps) {
  return (
    <Link
      href={`/books/${book.slug}`}
      className={cn(
        "group flex flex-col rounded-card overflow-hidden",
        "bg-surface-card border border-border-subtle",
        "card-hover flex-shrink-0",
        "w-[160px] md:w-[180px]",
        className,
      )}
    >
      {/* Cover image */}
      <div className="relative aspect-[2/3] overflow-hidden bg-surface-hero">
        <Image
          src={book.cover}
          alt={book.title}
          fill
          sizes="(max-width: 768px) 160px, 180px"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          unoptimized
        />
        <Badge rating={book.rating} />
      </div>

      {/* Card body */}
      <div className="flex flex-col gap-1.5 p-3 flex-1">
        <h3 className="font-semibold text-text-primary text-sm leading-tight truncate">
          {book.title}
        </h3>
        <p className="text-text-muted text-xs truncate">by {book.author}</p>

        {/* Read & Chat CTA */}
        <div className="mt-auto pt-2">
          <Button
            variant="primary"
            size="sm"
            fullWidth
            className="gap-1.5"
            onClick={(e) => {
              // Prevent the parent <Link> from navigating when clicking the button
              e.preventDefault();
              e.stopPropagation();
              window.location.href = `/books/${book.slug}`;
            }}
          >
            <MessageCircle className="w-3.5 h-3.5" />
            Read &amp; Chat
          </Button>
        </div>
      </div>
    </Link>
  );
}
