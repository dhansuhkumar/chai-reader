import Image from "next/image";
import { Pill } from "@/components/ui/Pill";
import { Button } from "@/components/ui/Button";
import { MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import type { Author } from "@/types";

interface AuthorHeroProps {
  author: Author;
  className?: string;
}

/**
 * Author profile hero — large portrait photo (left) + name, bio, genre pills, action buttons (right).
 * Layout reverses to stacked on mobile.
 */
export function AuthorHero({ author, className }: AuthorHeroProps) {
  return (
    <div
      className={cn(
        "flex flex-col sm:flex-row gap-6 md:gap-10 items-start",
        "rounded-card bg-surface-card border border-border-subtle p-6 md:p-8",
        className,
      )}
    >
      {/* Author portrait */}
      <div className="relative w-32 h-32 sm:w-44 sm:h-44 rounded-card overflow-hidden flex-shrink-0 bg-surface-hero">
        <Image
          src={author.photo}
          alt={author.name}
          fill
          sizes="(max-width: 640px) 128px, 176px"
          className="object-cover"
          unoptimized
        />
      </div>

      {/* Author info */}
      <div className="flex flex-col gap-4 flex-1 min-w-0">
        <div className="flex flex-col gap-1">
          <h1 className="font-bold text-text-primary text-2xl md:text-3xl">{author.name}</h1>
        </div>

        <p className="text-text-muted text-sm leading-relaxed line-clamp-4">{author.bio}</p>

        {/* Genre tags */}
        <div className="flex flex-wrap gap-2">
          {author.genreTags.map((tag) => (
            <Pill key={tag} label={tag} variant="pastel" />
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex gap-3 flex-wrap">
          <Button variant="primary" size="md" className="gap-2">
            <MessageCircle className="w-4 h-4" />
            Chat with Author
          </Button>
          <Button variant="outline" size="md">
            Follow
          </Button>
        </div>
      </div>
    </div>
  );
}
