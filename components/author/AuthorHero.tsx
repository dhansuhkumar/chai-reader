'use client';

import { useState } from "react";
import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { Pill } from "@/components/ui/Pill";
import { Button } from "@/components/ui/Button";
import { AiChatDrawer } from "@/components/chat/AiChatDrawer";
import { cn } from "@/lib/utils/cn";
import type { Author } from "@/types";

interface AuthorHeroProps {
  author: Author;
  className?: string;
}

/**
 * Author profile hero — matching exact Figma screenshot 3 specs:
 * Square portrait photo (left) + name, bio paragraph, blue genre pills (right).
 * Clicking "Chat with Author" opens the live AI chat drawer.
 */
export function AuthorHero({ author, className }: AuthorHeroProps) {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <div
      className={cn(
        "flex flex-col sm:flex-row gap-6 md:gap-8 items-start",
        "p-2 md:p-4 relative",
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
        <div className="flex flex-wrap gap-2 mt-1">
          {author.genreTags.map((tag) => (
            <Pill key={tag} label={tag} variant="blue" />
          ))}
        </div>

        {/* Interactive Chat with Author button */}
        <div className="mt-2">
          <Button
            variant="primary"
            size="md"
            onClick={() => setChatOpen(true)}
            className="gap-2 rounded-full px-6"
          >
            <MessageCircle className="w-4 h-4 text-purple-400" />
            Chat with Author
          </Button>
        </div>
      </div>

      {/* AI Chat Drawer for Author */}
      <AiChatDrawer
        isOpen={chatOpen}
        onClose={() => setChatOpen(false)}
        title={author.name}
        subtitle="AI Author Persona"
        coverImage={author.photo}
        type="author"
      />
    </div>
  );
}
