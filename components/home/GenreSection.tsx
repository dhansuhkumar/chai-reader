'use client';

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils/cn";

// Genre data with background image URLs matching Figma screenshot 1
const genres = [
  {
    id: "people",
    label: "People",
    bgImage: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "history",
    label: "History",
    bgImage: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "politics",
    label: "Politics",
    bgImage: "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "kids",
    label: "Kids",
    bgImage: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "education",
    label: "Education",
    bgImage: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=400&q=80",
  },
];

/**
 * GenreSection component:
 * Renders wide oval genre chips with background photos and centered white text,
 * exactly matching Figma screenshot 1 under "Dive into Different Genres".
 */
export function GenreSection() {
  const [activeFilter, setActiveFilter] = useState<string | null>(null);

  return (
    <section className="flex flex-col gap-4">
      <h2 className="font-bold text-text-primary text-xl md:text-2xl tracking-tight">
        Dive into Different Genres
      </h2>

      {/* Horizontal row of oval image pills */}
      <div className="flex gap-4 overflow-x-auto scrollbar-hide py-1">
        {genres.map((genre) => {
          const isActive = activeFilter === genre.id;
          return (
            <button
              key={genre.id}
              onClick={() => setActiveFilter(isActive ? null : genre.id)}
              className={cn(
                "relative group flex items-center justify-center flex-shrink-0",
                "w-44 h-16 md:w-52 md:h-20 rounded-full overflow-hidden shadow-sm",
                "transition-all duration-200 cursor-pointer active:scale-95",
                isActive ? "ring-3 ring-logo-blue scale-105" : "hover:scale-[1.03] hover:shadow-md",
              )}
            >
              {/* Background Image */}
              <Image
                src={genre.bgImage}
                alt={genre.label}
                fill
                sizes="(max-width: 768px) 176px, 208px"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                unoptimized
              />

              {/* Dark Overlay gradient for contrast */}
              <div className="absolute inset-0 bg-black/45 group-hover:bg-black/35 transition-colors" />

              {/* Centered White Label Text */}
              <span className="relative z-10 font-semibold text-white text-base md:text-lg tracking-wide drop-shadow-sm">
                {genre.label}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
