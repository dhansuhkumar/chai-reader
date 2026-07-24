import type { Author, Review } from "@/types";
import { allAuthors, authorsBySlug, reviewsByBookSlug } from "./mock/authorsData";

const delay = (ms = 80) => new Promise<void>((resolve) => setTimeout(resolve, ms));

function maybeThrow() {
  if (process.env.NEXT_PUBLIC_FORCE_ERROR === "1") {
    throw new Error("Simulated API error (NEXT_PUBLIC_FORCE_ERROR=1)");
  }
}

/**
 * Returns an author by slug, or null if not found.
 */
export async function getAuthor(slug: string): Promise<Author | null> {
  await delay();
  maybeThrow();
  return authorsBySlug.get(slug) ?? null;
}

/**
 * Returns reviews for a book by its slug.
 */
export async function getReviewsForBook(bookSlug: string): Promise<Review[]> {
  await delay();
  maybeThrow();
  return reviewsByBookSlug[bookSlug] ?? [];
}

/**
 * All author slugs — used in generateStaticParams for static export.
 */
export function getAllAuthorSlugs(): string[] {
  return allAuthors.map((a) => a.slug);
}
