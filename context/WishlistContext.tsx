'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { storage } from '@/lib/platform/storage';

const WISHLIST_KEY = 'chai-reader-wishlist';

interface WishlistContextType {
  wishlistSlugs: string[];
  toggleWishlist: (slug: string) => void;
  isWishlisted: (slug: string) => boolean;
  wishlistCount: number;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [wishlistSlugs, setWishlistSlugs] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = storage.getJSON<string[]>(WISHLIST_KEY);
    if (saved && Array.isArray(saved)) {
      setWishlistSlugs(saved);
    } else {
      // Default sample wishlisted items
      const initial = ['death-before-breakfast', 'atomic-habits', 'the-psychology-of-money'];
      setWishlistSlugs(initial);
      storage.setJSON(WISHLIST_KEY, initial);
    }
    setMounted(true);
  }, []);

  const toggleWishlist = (slug: string) => {
    setWishlistSlugs((prev) => {
      const next = prev.includes(slug)
        ? prev.filter((s) => s !== slug)
        : [...prev, slug];
      storage.setJSON(WISHLIST_KEY, next);
      return next;
    });
  };

  const isWishlisted = (slug: string) => wishlistSlugs.includes(slug);

  return (
    <WishlistContext.Provider
      value={{
        wishlistSlugs: mounted ? wishlistSlugs : [],
        toggleWishlist,
        isWishlisted,
        wishlistCount: mounted ? wishlistSlugs.length : 0,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
}
