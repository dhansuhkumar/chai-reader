'use client';

import { useState } from "react";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface WishlistHeartProps {
  initialLiked?: boolean;
  className?: string;
}

/**
 * Wishlist heart button — white circle with heart icon.
 * Positioned top-right over book covers as shown in Figma designs.
 */
export function WishlistHeart({ initialLiked = false, className }: WishlistHeartProps) {
  const [liked, setLiked] = useState(initialLiked);

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        setLiked(!liked);
      }}
      aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
      className={cn(
        "absolute top-2.5 right-2.5 z-10 flex items-center justify-center",
        "w-7 h-7 rounded-full bg-white shadow-sm transition-transform duration-150 active:scale-90",
        "hover:bg-slate-50",
        className,
      )}
    >
      <Heart
        className={cn(
          "w-4 h-4 transition-colors",
          liked
            ? "fill-accent-red stroke-accent-red"
            : "stroke-accent-red fill-none"
        )}
      />
    </button>
  );
}
