'use client';

import { useState } from "react";
import { Users, Clock, Landmark, Smile, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils/cn";

// Category circles data (defined here, NOT in the Server page.tsx,
// because the buttons need onClick handlers which can only live in Client Components)
const categories = [
  { label: "People",    Icon: Users,         bg: "bg-pastel-blue"   },
  { label: "History",   Icon: Clock,         bg: "bg-pastel-peach"  },
  { label: "Politics",  Icon: Landmark,      bg: "bg-pastel-tan"    },
  { label: "Kids",      Icon: Smile,         bg: "bg-pastel-cyan"   },
  { label: "Education", Icon: GraduationCap, bg: "bg-pastel-aqua"   },
];

const genreFilters = ["People", "History", "Politics", "Kids", "Education"];

/**
 * Client Component that owns all genre interaction state.
 * Extracted from page.tsx so that onClick handlers are defined inside
 * the client boundary — not passed as props across the server/client boundary,
 * which Next.js does not allow.
 */
export function GenreSection() {
  const [activeFilter, setActiveFilter] = useState<string | null>(null);

  return (
    <section className="flex flex-col gap-5">
      <h2 className="font-bold text-text-primary text-lg md:text-xl">
        Dive into Different Genres
      </h2>

      {/* Pastel category circles */}
      <div className="flex gap-4 md:gap-6 overflow-x-auto scrollbar-hide pb-2">
        {categories.map(({ label, Icon, bg }) => (
          <button
            key={label}
            onClick={() => setActiveFilter(activeFilter === label ? null : label)}
            className="flex flex-col items-center gap-2 flex-shrink-0 group"
            aria-label={`Browse ${label}`}
            aria-pressed={activeFilter === label}
          >
            <div
              className={cn(
                "w-[100px] h-[100px] md:w-[120px] md:h-[120px] rounded-full flex items-center justify-center",
                "transition-all duration-200 group-hover:scale-105 group-hover:shadow-md",
                bg,
                activeFilter === label && "ring-2 ring-offset-2 ring-text-primary scale-105",
              )}
            >
              <Icon className="w-8 h-8 md:w-10 md:h-10 text-text-primary/70" />
            </div>
            <span
              className={cn(
                "text-xs md:text-sm font-medium",
                activeFilter === label ? "text-text-primary" : "text-text-muted",
              )}
            >
              {label}
            </span>
          </button>
        ))}
      </div>

      {/* Dark genre filter pill strip */}
      <div className="flex gap-2 flex-wrap mt-1">
        {genreFilters.map((genre) => (
          <button
            key={genre}
            onClick={() => setActiveFilter(activeFilter === genre ? null : genre)}
            aria-pressed={activeFilter === genre}
            className={cn(
              "inline-flex items-center rounded-pill px-3 py-1 text-xs font-medium whitespace-nowrap",
              "transition-all duration-150 active:scale-95",
              activeFilter === genre
                ? "bg-text-primary text-white"
                : "bg-pill-dark text-white hover:opacity-80",
            )}
          >
            {genre}
          </button>
        ))}
      </div>
    </section>
  );
}
