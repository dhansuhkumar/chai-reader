import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils/cn";
import type { Author } from "@/types";

interface AuthorAvatarChipProps {
  author: Author;
  className?: string;
}

/**
 * Author avatar chip — circular photo (80px) + name below.
 * Used in:
 *  - "Famous Authors" avatar row on Home
 *  - "Speak with Authors" shelf on Home
 */
export function AuthorAvatarChip({ author, className }: AuthorAvatarChipProps) {
  return (
    <Link
      href={`/authors/${author.slug}`}
      className={cn(
        "group flex flex-col items-center gap-2 flex-shrink-0",
        "w-24 text-center",
        className,
      )}
    >
      <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-border-subtle transition-all duration-200 group-hover:border-logo-blue group-hover:scale-105 flex-shrink-0">
        <Image
          src={author.photo}
          alt={author.name}
          fill
          sizes="80px"
          className="object-cover"
          unoptimized
        />
      </div>
      <span className="text-xs font-medium text-text-primary leading-tight line-clamp-2">
        {author.name}
      </span>
    </Link>
  );
}
