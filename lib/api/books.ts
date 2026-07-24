import type { Book, Shelf } from "@/types";
import { allBooks, booksBySlug, shelfBookMap } from "./mock/booksData";
import { allAuthors, authorsBySlug } from "./mock/authorsData";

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
  "self-help":     { title: "Self Help Books",      subtitle: "Personal growth & psychology books" },
  "crime-fiction": { title: "Crime Fiction",        subtitle: "Mystery & detective thrillers" },
  "non-fiction":   { title: "Non Fiction Books",    subtitle: "Real stories & history" },
  academics:       { title: "Academics",            subtitle: "Educational & reference books" },
  business:        { title: "Business Books",       subtitle: "Finance & entrepreneurship" },
  "tech-books":    { title: "Tech Books",           subtitle: "Software & AI technology" },
  kids:            { title: "Kids & Young Adult",   subtitle: "Stories for younger minds" },
  classics:        { title: "Classics",             subtitle: "Timeless literary masterpieces" },
  people:          { title: "People & Biographies", subtitle: "Inspiring lives & memoirs" },
  history:         { title: "History",              subtitle: "Moments that shaped our world" },
  politics:        { title: "Politics & Society",   subtitle: "Government & social thought" },
  education:       { title: "Education",            subtitle: "Learning & knowledge guides" },
};

// ─── API Functions ────────────────────────────────────────────────────────────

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
    ...(standardShelves.filter((s): s is Shelf => s !== null).slice(2, 5)), // self-help, crime, non-fiction
    {
      id: "famous-authors",
      title: "Famous Authors",
      subtitle: "Trending books among readers",
      type: "authors",
      books: [],
      authors: famousAuthors,
    } as Shelf,
    ...(standardShelves.filter((s): s is Shelf => s !== null).slice(5)), // academics, business, tech, kids, classics, etc.
  ];
}

export async function getBook(slug: string): Promise<Book | null> {
  await delay();
  maybeThrow();
  return booksBySlug.get(slug) ?? null;
}

export async function getRecommendations(currentSlug: string): Promise<Book[]> {
  await delay();
  const slugs = shelfBookMap["you-might-also-like"] ?? [];
  return slugs
    .filter((s) => s !== currentSlug)
    .map((s) => booksBySlug.get(s))
    .filter((b): b is Book => b !== undefined);
}

export function getAllBookSlugs(): string[] {
  return allBooks.map((b) => b.slug);
}
