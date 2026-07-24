'use client';

import { Heart } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";
import { cn } from "@/lib/utils/cn";

interface WishlistHeartProps {
  slug: string;
  className?: string;
}

/**
 * Wishlist heart button — white circle with heart icon.
 * Connected to WishlistContext so toggling adds/removes the book from Liked Books.
 */
export function WishlistHeart({ slug, className }: WishlistHeartProps) {
  const { isWishlisted, toggleWishlist } = useWishlist();
  const liked = isWishlisted(slug);

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleWishlist(slug);
      }}
      aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
      className={cn(
        "absolute top-2.5 right-2.5 z-10 flex items-center justify-center",
        "w-7 h-7 rounded-full bg-white shadow-sm transition-transform duration-150 active:scale-90",
        "hover:bg-slate-50 cursor-pointer",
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
