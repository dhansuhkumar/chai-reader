import Image from "next/image";
import { Pill } from "@/components/ui/Pill";
import { cn } from "@/lib/utils/cn";
import type { Author } from "@/types";

interface AuthorHeroProps {
  author: Author;
  className?: string;
}

/**
 * Author profile hero — matching exact Figma screenshot 3 specs:
 * Square portrait photo (left) + name, bio paragraph, blue genre pills (right).
 */
export function AuthorHero({ author, className }: AuthorHeroProps) {
  return (
    <div
      className={cn(
        "flex flex-col sm:flex-row gap-6 md:gap-8 items-start",
        "p-2 md:p-4",
        className,
      )}
    >
      {/* Author portrait — square rounded photo */}
      <div className="relative w-40 h-40 sm:w-52 sm:h-52 rounded-2xl overflow-hidden flex-shrink-0 bg-surface-hero shadow-xs">
        <Image
          src={author.photo}
          alt={author.name}
          fill
          sizes="(max-width: 640px) 160px, 208px"
          className="object-cover"
          unoptimized
        />
      </div>

      {/* Author info */}
      <div className="flex flex-col gap-3 flex-1 min-w-0 pt-1">
        <h1 className="font-bold text-text-primary text-3xl md:text-4xl tracking-tight">
          {author.name}
        </h1>

        <p className="text-text-muted text-sm md:text-base leading-relaxed">
          {author.bio}
        </p>

        {/* Blue Genre Tags — matching Figma screenshot 3 */}
        <div className="flex flex-wrap gap-2 mt-2">
          {author.genreTags.map((tag) => (
            <Pill key={tag} label={tag} variant="blue" />
          ))}
        </div>
      </div>
    </div>
  );
}
