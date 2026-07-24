import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import type { Book } from "@/types";

interface AuthorReleaseCardProps {
  book: Book;
  className?: string;
}

/**
 * Text-forward release card used in the second "Our New Releases" section on Author Profile.
 * Layout: small cover thumbnail (left) + title + synopsis excerpt + "Read & Chat" button (right).
 * No rating badge — this is a content-forward list view, not the card grid.
 */
export function AuthorReleaseCard({ book, className }: AuthorReleaseCardProps) {
  return (
    <div
      className={cn(
        "flex gap-4 rounded-card border border-border-subtle bg-surface-card p-4 md:p-5",
        "card-hover",
        className,
      )}
    >
      {/* Cover thumbnail */}
      <div className="relative w-16 h-24 sm:w-20 sm:h-28 rounded-lg overflow-hidden flex-shrink-0 bg-surface-hero">
        <Image
          src={book.cover}
          alt={book.title}
          fill
          sizes="80px"
          className="object-cover"
          unoptimized
        />
      </div>

      {/* Content */}
      <div className="flex flex-col gap-2 flex-1 min-w-0">
        <h3 className="font-semibold text-text-primary text-sm md:text-base leading-snug line-clamp-2">
          {book.title}
        </h3>
        <p className="text-text-muted text-xs leading-relaxed line-clamp-3">
          {book.synopsis}
        </p>
        <div className="mt-auto pt-1">
          <Button variant="primary" size="sm" className="gap-1.5">
            <MessageCircle className="w-3.5 h-3.5" />
            Read &amp; Chat
          </Button>
        </div>
      </div>
    </div>
  );
}
