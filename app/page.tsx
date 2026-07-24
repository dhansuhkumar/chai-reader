import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllShelves } from "@/lib/api/books";
import { ShelfSection } from "@/components/book/ShelfSection";
import { Button } from "@/components/ui/Button";
import { GenreSection } from "@/components/home/GenreSection";

export const metadata = {
  title: "Browse Books — Chai Reader",
  description: "Discover new arrivals, bestsellers, genre picks, and more on Chai Reader.",
};

// Promo banners — static content, no interactivity needed
const promoBanners = [
  {
    id: "p1",
    title: "Recommended For You",
    description: "Curated picks based on what readers like you are enjoying this month.",
    coverSeed: "book-atomic-habits",
    href: "/books/atomic-habits",
  },
  {
    id: "p2",
    title: "Editor's Choice",
    description: "Hand-picked by our editorial team — timeless reads and hidden gems.",
    coverSeed: "book-midnight-library",
    href: "/books/the-midnight-library",
  },
];

export default async function HomePage() {
  const shelves = await getAllShelves();

  // Split shelves to inject the promo section between New Arrivals and Best Sellers
  const firstShelf = shelves[0];
  const remainingShelves = shelves.slice(1);

  return (
    <div className="flex flex-col gap-12">
      {/* ── Hero Banner ────────────────────────────────────────────────────── */}
      <section className="relative rounded-2xl overflow-hidden bg-surface-hero p-6 md:p-10 flex flex-col md:flex-row items-center gap-6 md:gap-10 min-h-[220px]">
        {/* Text content */}
        <div className="flex flex-col gap-4 flex-1 z-10">
          <p className="text-xs font-medium text-text-muted uppercase tracking-widest">
            Featured
          </p>
          <h1 className="font-bold text-text-primary text-2xl md:text-3xl lg:text-4xl leading-tight max-w-md">
            The Echo of our Silent Pages
          </h1>
          <p className="text-text-muted text-sm md:text-base max-w-sm leading-relaxed">
            A global publishing technology pavilion designed to run alongside major
            international book fairs.
          </p>
          <div className="flex gap-3 mt-2">
            <Button variant="primary" size="md" className="gap-2">
              Explore More <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Hero book cover */}
        <div className="relative w-32 h-48 md:w-40 md:h-56 lg:w-48 lg:h-64 flex-shrink-0 rounded-xl overflow-hidden shadow-xl">
          <Image
            src="https://picsum.photos/seed/hero-book-cover/240/360"
            alt="Featured Book: Life of the Wild"
            fill
            priority
            sizes="(max-width: 768px) 128px, (max-width: 1024px) 160px, 192px"
            className="object-cover"
            unoptimized
          />
        </div>

        {/* Decorative background circle */}
        <div className="absolute -right-16 -top-16 w-72 h-72 rounded-full bg-logo-blue/5 pointer-events-none" />
      </section>

      {/* ── "Dive into Different Genres" + genre filter pills ────────────── */}
      {/* GenreSection is a Client Component — owns onClick state internally
          so event handlers don't cross the server→client prop boundary */}
      <GenreSection />

      {/* ── First shelf: New Arrivals ─────────────────────────────────────── */}
      {firstShelf && <ShelfSection shelf={firstShelf} />}

      {/* ── Recommended For You (promo banners) ──────────────────────────── */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {promoBanners.map((promo) => (
          <Link
            key={promo.id}
            href={promo.href}
            className="group relative flex gap-4 items-center rounded-xl bg-surface-hero p-5 border border-border-subtle overflow-hidden card-hover"
          >
            <div className="flex flex-col gap-2 flex-1 min-w-0 z-10">
              <p className="text-xs font-semibold text-logo-blue uppercase tracking-wide">
                {promo.title}
              </p>
              <p className="text-text-muted text-sm leading-relaxed line-clamp-3">
                {promo.description}
              </p>
              <span className="text-sm font-medium text-text-primary group-hover:underline mt-1 flex items-center gap-1">
                Explore <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
            <div className="relative w-20 h-28 rounded-lg overflow-hidden flex-shrink-0 shadow-md">
              <Image
                src={`https://picsum.photos/seed/${promo.coverSeed}/200/300`}
                alt={promo.title}
                fill
                sizes="80px"
                className="object-cover"
                unoptimized
              />
            </div>
          </Link>
        ))}
      </section>

      {/* ── All remaining shelves ─────────────────────────────────────────── */}
      {remainingShelves.map((shelf) => (
        <ShelfSection key={shelf.id} shelf={shelf} />
      ))}
    </div>
  );
}
