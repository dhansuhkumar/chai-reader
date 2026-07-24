import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { getAllShelves } from "@/lib/api/books";
import { ShelfSection } from "@/components/book/ShelfSection";
import { Button } from "@/components/ui/Button";
import { GenreSection } from "@/components/home/GenreSection";
import { WishlistHeart } from "@/components/ui/WishlistHeart";

export const metadata = {
  title: "Browse Books — Chai Reader",
  description: "Discover new arrivals, bestsellers, genre picks, and more on Chai Reader.",
};

// Recommended For You promo books matching Figma screenshot 2
const recommendedGroup1 = [
  {
    title: "Five Feet Apart",
    slug: "five-feet-apart",
    cover: "https://covers.openlibrary.org/b/id/8885621-L.jpg",
  },
  {
    title: "The Greatest Books of Ancient India",
    slug: "sapiens",
    cover: "https://covers.openlibrary.org/b/id/10541793-L.jpg",
  },
  {
    title: "Looking for La La",
    slug: "looking-for-la-la",
    cover: "https://covers.openlibrary.org/b/id/10521270-L.jpg",
  },
  {
    title: "Curtain Call",
    slug: "curtain-call",
    cover: "https://covers.openlibrary.org/b/id/10521285-L.jpg",
  },
];

const recommendedGroup2 = [
  {
    title: "Find Your Treasure",
    slug: "the-alchemist",
    cover: "https://covers.openlibrary.org/b/id/10313330-L.jpg",
  },
  {
    title: "The Midnight Library",
    slug: "the-midnight-library",
    cover: "https://covers.openlibrary.org/b/id/12889260-L.jpg",
  },
];

export default async function HomePage() {
  const shelves = await getAllShelves();

  const firstShelf = shelves[0]; // New Arrivals
  const remainingShelves = shelves.slice(1);

  return (
    <div className="flex flex-col gap-10 max-w-7xl">
      {/* ── Hero Banner ────────────────────────────────────────────────────── */}
      <section className="relative rounded-2xl overflow-hidden bg-white dark:bg-slate-800/60 p-6 md:p-10 border border-border-subtle/60 flex flex-col md:flex-row items-center justify-between gap-6 min-h-[220px]">
        {/* Text content */}
        <div className="flex flex-col gap-3 flex-1 z-10 max-w-xl">
          <h1 className="font-bold text-text-primary text-3xl md:text-4xl lg:text-5xl tracking-tight leading-tight">
            The Echo of our <span className="text-[#1E1B4B] dark:text-indigo-300 font-extrabold">Silent Pages</span>
          </h1>
          <p className="text-text-muted text-sm md:text-base leading-relaxed">
            A global publishing technology pavilion designed to run alongside major
            international book fairs.
          </p>
          <div className="flex gap-3 mt-3">
            <Link href="/shelf/new-arrivals">
              <Button variant="ghost" size="md" className="gap-2 text-text-primary hover:bg-slate-100 dark:hover:bg-slate-700 font-semibold text-base p-0 cursor-pointer">
                Explore More <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Hero book cover */}
        <Link
          href="/books/death-before-breakfast"
          className="relative w-36 h-52 md:w-44 md:h-64 flex-shrink-0 rounded-xl overflow-hidden shadow-2xl rotate-3 transition-transform hover:rotate-0 duration-300 group cursor-pointer"
        >
          <Image
            src="https://covers.openlibrary.org/b/id/12818862-L.jpg"
            alt="Death before Breakfast"
            fill
            priority
            sizes="(max-width: 768px) 144px, 176px"
            className="object-cover group-hover:scale-105 transition-transform"
            unoptimized
          />
        </Link>
      </section>

      {/* ── "Dive into Different Genres" ─────────────────────────────────── */}
      <GenreSection />

      {/* ── First shelf: New Arrivals ─────────────────────────────────────── */}
      {firstShelf && <ShelfSection shelf={firstShelf} />}

      {/* ── Recommended For You (Matching Figma screenshot 2) ────────────── */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 relative">
        {/* Card 1 — Light Peach background (#FFF3EA) */}
        <div className="relative rounded-2xl bg-[#FFF3EA] dark:bg-amber-950/20 p-6 border border-[#FFE4CF] dark:border-amber-900/30 flex flex-col gap-4 overflow-hidden">
          <div className="flex flex-col gap-1 z-10">
            <h3 className="font-bold text-text-primary text-xl md:text-2xl">
              Recommended For You
            </h3>
            <p className="text-text-muted text-xs md:text-sm max-w-md">
              A global publishing technology pavilion designed to run alongside major
              international book fairs.
            </p>
          </div>

          {/* 4 Covers Row */}
          <div className="flex gap-3 overflow-x-auto scrollbar-hide pt-2 pb-1 z-10">
            {recommendedGroup1.map((b) => (
              <Link
                key={b.slug}
                href={`/books/${b.slug}`}
                className="relative w-28 h-40 md:w-32 md:h-44 rounded-xl overflow-hidden flex-shrink-0 shadow-md group card-hover"
              >
                <Image
                  src={b.cover}
                  alt={b.title}
                  fill
                  sizes="128px"
                  className="object-cover group-hover:scale-105 transition-transform"
                  unoptimized
                />
              </Link>
            ))}
          </div>

          {/* Scroll arrow right */}
          <button className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white dark:bg-slate-800 shadow-md flex items-center justify-center text-text-primary hover:scale-105 active:scale-95 transition-transform">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Card 2 — Light Cyan background (#E6F9FF) */}
        <div className="relative rounded-2xl bg-[#E6F9FF] dark:bg-cyan-950/20 p-6 border border-[#BCEEFA] dark:border-cyan-900/30 flex flex-col gap-4 overflow-hidden">
          <div className="flex flex-col gap-1 z-10">
            <h3 className="font-bold text-text-primary text-xl md:text-2xl">
              Recommended For You
            </h3>
            <p className="text-text-muted text-xs md:text-sm max-w-md">
              A global publishing technology pavilion designed to run alongside major
              international book fairs.
            </p>
          </div>

          {/* Covers Row */}
          <div className="flex gap-3 overflow-x-auto scrollbar-hide pt-2 pb-1 z-10">
            {recommendedGroup2.map((b) => (
              <Link
                key={b.slug}
                href={`/books/${b.slug}`}
                className="relative w-28 h-40 md:w-32 md:h-44 rounded-xl overflow-hidden flex-shrink-0 shadow-md group card-hover"
              >
                <Image
                  src={b.cover}
                  alt={b.title}
                  fill
                  sizes="128px"
                  className="object-cover group-hover:scale-105 transition-transform"
                  unoptimized
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── All remaining shelves ─────────────────────────────────────────── */}
      {remainingShelves.map((shelf) => (
        <ShelfSection key={shelf.id} shelf={shelf} />
      ))}
    </div>
  );
}
