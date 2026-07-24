import type { Book, Shelf } from "@/types";
import { allBooks, booksBySlug, shelfBookMap } from "./mock/booksData";
import { allAuthors, authorsBySlug } from "./mock/authorsData";

// ─── Simulated network latency ────────────────────────────────────────────────
// This small delay makes loading states actually visible in the demo.
// Remove entirely when swapping to a real backend.
const delay = (ms = 80) => new Promise<void>((resolve) => setTimeout(resolve, ms));

function maybeThrow() {
  if (process.env.NEXT_PUBLIC_FORCE_ERROR === "1") {
    throw new Error("Simulated API error (NEXT_PUBLIC_FORCE_ERROR=1)");
  }
}

// ─── Shelf definitions ────────────────────────────────────────────────────────

const shelfMeta: Record<string, { title: string; subtitle: string }> = {
  "new-arrivals":  { title: "New Arrivals",         subtitle: "Trending books among readers" },
  "best-sellers":  { title: "Our Best Sellers",     subtitle: "Trending books among readers" },
  "crime-fiction": { title: "Crime Fiction",        subtitle: "Trending books among readers" },
  "non-fiction":   { title: "Non Fiction Books",    subtitle: "Trending books among readers" },
  academics:       { title: "Academics",            subtitle: "Trending books among readers" },
  business:        { title: "Business",             subtitle: "Trending books among readers" },
  "tech-books":    { title: "Tech Books",           subtitle: "Trending books among readers" },
  classics:        { title: "Classics",             subtitle: "Trending books among readers" },
};

// ─── API Functions ────────────────────────────────────────────────────────────

/**
 * Returns books for a single shelf by id.
 * Shape: { id, title, subtitle, type, books }
 */
export async function getShelf(id: string): Promise<Shelf | null> {
  await delay();
  maybeThrow();

  const meta = shelfMeta[id];
  if (!meta) return null;

  const slugs = shelfBookMap[id] ?? [];
  const books: Book[] = slugs
    .map((slug) => booksBySlug.get(slug))
    .filter((b): b is Book => b !== undefined);

  return { id, ...meta, type: "books", books };
}

/**
 * Returns all shelves for the Home page.
 * Includes the "speak-with-authors" and "famous-authors" special shelves too.
 */
export async function getAllShelves(): Promise<Shelf[]> {
  await delay();
  maybeThrow();

  const standardShelves = await Promise.all(
    Object.keys(shelfMeta).map((id) => getShelf(id))
  );

  const famousAuthors = allAuthors.filter((a) =>
    ["jk-rowling", "chetan-bhagat", "arundhati-roy", "ashwin-sanghi", "paulo-coelho", "morgan-housel", "james-clear", "yuval-noah-harari"].includes(a.slug)
  );

  const speakWithAuthors = allAuthors.filter((a) =>
    ["jk-rowling", "chetan-bhagat", "morgan-housel", "james-clear", "gillian-flynn", "paulo-coelho"].includes(a.slug)
  );

  return [
    ...(standardShelves.filter((s): s is Shelf => s !== null).slice(0, 2)), // new-arrivals, best-sellers
    {
      id: "speak-with-authors",
      title: "Speak with Authors",
      subtitle: "Chat directly with your favourite authors",
      type: "authors",
      books: [],
      authors: speakWithAuthors,
    } as Shelf,
    ...(standardShelves.filter((s): s is Shelf => s !== null).slice(2, 5)), // crime, non-fiction, academics
    {
      id: "famous-authors",
      title: "Famous Authors",
      subtitle: "Trending books among readers",
      type: "authors",
      books: [],
      authors: famousAuthors,
    } as Shelf,
    ...(standardShelves.filter((s): s is Shelf => s !== null).slice(5)), // business, tech, classics
  ];
}

/**
 * Returns a single book by slug, or null if not found.
 */
export async function getBook(slug: string): Promise<Book | null> {
  await delay();
  maybeThrow();
  return booksBySlug.get(slug) ?? null;
}

/**
 * Returns "You might also like" books for a given book (excludes the current book).
 */
export async function getRecommendations(currentSlug: string): Promise<Book[]> {
  await delay();
  const slugs = shelfBookMap["you-might-also-like"] ?? [];
  return slugs
    .filter((s) => s !== currentSlug)
    .map((s) => booksBySlug.get(s))
    .filter((b): b is Book => b !== undefined);
}

/**
 * All book slugs — used in generateStaticParams for static export.
 */
export function getAllBookSlugs(): string[] {
  return allBooks.map((b) => b.slug);
}
