/**
 * Chai Reader — TypeScript Type Definitions
 * All domain types used across the application.
 * Shaped to match eventual real API endpoints — swapping mock for real is
 * a one-file change in lib/api/books.ts and lib/api/authors.ts.
 */

// ─── Book ─────────────────────────────────────────────────────────────────────

export interface ProductDetail {
  publisher: string;
  publicationDate: string;
  language: string;
  printLength: string;
}

export interface Book {
  id: string;
  slug: string;
  title: string;
  author: string;
  /** Slug of the Author record for routing to /authors/[slug] */
  authorSlug: string;
  /** URL to the cover image (aspect-ratio 2:3) */
  cover: string;
  /** Numeric rating 0–5, one decimal place */
  rating: number;
  /** Genre/tag labels shown as pills on Book Detail */
  genres: string[];
  synopsis: string;
  productDetails: ProductDetail;
  reviewCount: number;
}

// ─── Author ───────────────────────────────────────────────────────────────────

export interface Author {
  id: string;
  slug: string;
  name: string;
  /** URL to the author portrait photo (square) */
  photo: string;
  bio: string;
  /** Genre/specialty labels shown as pills on Author Profile */
  genreTags: string[];
  /** Books by this author used in the "Our New Releases" sections */
  newReleases: Book[];
}

// ─── Shelf ────────────────────────────────────────────────────────────────────

export type ShelfType =
  | "books"      // standard horizontal book card carousel
  | "authors"    // author avatar chip row
  | "promo";     // dual promo banner cards

export interface Shelf {
  id: string;
  title: string;
  subtitle: string;
  type: ShelfType;
  books: Book[];
  /** Used only when type === "authors" */
  authors?: Author[];
}

// ─── Review ───────────────────────────────────────────────────────────────────

export interface Review {
  id: string;
  /** Display name of the reviewer */
  user: string;
  /** URL to the reviewer avatar */
  avatar: string;
  rating: number;
  body: string;
  /** ISO date string */
  date: string;
}

// ─── API Response Wrappers ────────────────────────────────────────────────────
// These wrappers are intentionally simple — when swapping to a real backend,
// add pagination/cursor fields here without touching the call sites.

export interface ApiResponse<T> {
  data: T;
  ok: boolean;
  error?: string;
}
