import Image from "next/image";
import Link from "next/link";
import { Heart, Star, MessageCircle, BookOpen } from "lucide-react";
import { notFound } from "next/navigation";
import { getBook, getRecommendations, getAllBookSlugs } from "@/lib/api/books";
import { getReviewsForBook, getAuthor } from "@/lib/api/authors";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Pill } from "@/components/ui/Pill";
import { Button } from "@/components/ui/Button";
import { ExpandableText } from "@/components/ui/ExpandableText";
import { ShelfSection } from "@/components/book/ShelfSection";
import type { Shelf } from "@/types";

interface BookPageProps {
  params: Promise<{ slug: string }>;
}

// Required for next output: 'export' static generation
export async function generateStaticParams() {
  return getAllBookSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: BookPageProps) {
  const { slug } = await params;
  const book = await getBook(slug);
  if (!book) return {};
  return {
    title: `${book.title} by ${book.author}`,
    description: book.synopsis.slice(0, 160),
  };
}

export default async function BookPage({ params }: BookPageProps) {
  const { slug } = await params;

  const [book, recommendations, reviews] = await Promise.all([
    getBook(slug),
    getRecommendations(slug),
    getReviewsForBook(slug),
  ]);

  if (!book) notFound();

  const author = await getAuthor(book.authorSlug);

  const recommendationsShelf: Shelf = {
    id: "you-might-also-like",
    title: "You might also like",
    subtitle: "Trending books among readers",
    type: "books",
    books: recommendations,
  };

  return (
    <div className="flex flex-col gap-8 max-w-5xl">
      {/* Breadcrumb */}
      <Breadcrumb
        items={[
          { label: "Browse", href: "/" },
          { label: book.title },
        ]}
      />

      {/* ── Book Info Card ──────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row gap-6 md:gap-10 items-start rounded-card bg-surface-card border border-border-subtle p-5 md:p-8 relative">
        {/* Wishlist button */}
        <button
          aria-label="Add to wishlist"
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-surface-hero transition-colors text-text-muted hover:text-accent-red"
        >
          <Heart className="w-5 h-5" />
        </button>

        {/* Cover */}
        <div className="relative w-36 h-52 sm:w-44 sm:h-64 rounded-card overflow-hidden flex-shrink-0 shadow-lg bg-surface-hero">
          <Image
            src={book.cover}
            alt={book.title}
            fill
            priority
            sizes="(max-width: 640px) 144px, 176px"
            className="object-cover"
            unoptimized
          />
        </div>

        {/* Details */}
        <div className="flex flex-col gap-4 flex-1 min-w-0 pr-8">
          <div className="flex flex-col gap-1">
            <h1 className="font-bold text-text-primary text-xl md:text-2xl lg:text-3xl leading-tight">
              {book.title}
            </h1>
            <p className="text-text-muted text-sm">
              Written by :{" "}
              <Link
                href={`/authors/${book.authorSlug}`}
                className="text-logo-blue hover:underline font-medium"
              >
                {book.author}
              </Link>
            </p>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-1.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(book.rating)
                    ? "fill-accent-red text-accent-red"
                    : "text-border"
                }`}
              />
            ))}
            <span className="text-sm text-text-muted ml-1">
              {book.rating} ({book.reviewCount.toLocaleString()} reviews)
            </span>
          </div>

          {/* Genre pills */}
          <div className="flex flex-wrap gap-2">
            {book.genres.map((genre) => (
              <Pill key={genre} label={genre} variant="pastel" />
            ))}
          </div>

          {/* Action buttons */}
          <div className="flex gap-3 flex-wrap mt-1">
            <Button variant="primary" size="md" className="gap-2" id="read-book-btn">
              <BookOpen className="w-4 h-4" />
              Read
            </Button>
            <Button variant="outline" size="md" className="gap-2" id="chat-now-btn">
              <MessageCircle className="w-4 h-4" />
              Chat Now
            </Button>
          </div>
        </div>
      </div>

      {/* ── About the Book ──────────────────────────────────────────────── */}
      <section className="rounded-card bg-surface-card border border-border-subtle p-5 md:p-6 flex flex-col gap-3">
        <h2 className="font-bold text-text-primary text-base md:text-lg">About the Book</h2>
        <ExpandableText text={book.synopsis} maxLength={320} />
      </section>

      {/* ── Product Details ─────────────────────────────────────────────── */}
      <section className="rounded-card bg-surface-card border border-border-subtle p-5 md:p-6 flex flex-col gap-4">
        <h2 className="font-bold text-text-primary text-base md:text-lg">Product Details</h2>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {Object.entries({
            Publisher:           book.productDetails.publisher,
            "Publication Date":  book.productDetails.publicationDate,
            Language:            book.productDetails.language,
            "Print Length":      book.productDetails.printLength,
          }).map(([label, value]) => (
            <div key={label} className="flex flex-col gap-0.5 border-b border-border-subtle pb-3">
              <dt className="text-xs font-medium text-text-muted uppercase tracking-wide">{label}</dt>
              <dd className="text-sm font-medium text-text-primary">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ── About the Author ────────────────────────────────────────────── */}
      {author && (
        <section className="rounded-card bg-surface-card border border-border-subtle p-5 md:p-6 flex flex-col gap-4">
          <h2 className="font-bold text-text-primary text-base md:text-lg">About the Author</h2>
          <div className="flex gap-4 items-start">
            <div className="relative w-14 h-14 rounded-full overflow-hidden flex-shrink-0 bg-surface-hero">
              <Image
                src={author.photo}
                alt={author.name}
                fill
                sizes="56px"
                className="object-cover"
                unoptimized
              />
            </div>
            <div className="flex flex-col gap-2 flex-1 min-w-0">
              <Link
                href={`/authors/${author.slug}`}
                className="font-semibold text-text-primary hover:text-logo-blue transition-colors"
              >
                {author.name}
              </Link>
              <ExpandableText text={author.bio} maxLength={250} />
            </div>
          </div>
        </section>
      )}

      {/* ── Reviews ─────────────────────────────────────────────────────── */}
      <section className="flex flex-col gap-4">
        <h2 className="font-bold text-text-primary text-base md:text-lg">
          Reviews
          {reviews.length > 0 && (
            <span className="ml-2 text-sm font-normal text-text-muted">
              ({reviews.length})
            </span>
          )}
        </h2>
        {reviews.length === 0 ? (
          <p className="text-text-muted text-sm">No reviews yet. Be the first to review!</p>
        ) : (
          <div className="flex flex-col gap-4">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="flex gap-3 items-start p-4 rounded-card border border-border-subtle bg-surface-card"
              >
                <div className="relative w-9 h-9 rounded-full overflow-hidden flex-shrink-0 bg-surface-hero">
                  <Image
                    src={review.avatar}
                    alt={review.user}
                    fill
                    sizes="36px"
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <div className="flex flex-col gap-1 flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-sm text-text-primary">{review.user}</span>
                    <div className="flex items-center gap-0.5 flex-shrink-0">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 ${
                            i < review.rating
                              ? "fill-accent-red text-accent-red"
                              : "text-border"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-text-muted text-sm leading-relaxed">{review.body}</p>
                  <time className="text-xs text-text-muted mt-0.5">
                    {new Date(review.date).toLocaleDateString("en-IN", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ── You might also like ─────────────────────────────────────────── */}
      {recommendations.length > 0 && (
        <ShelfSection shelf={recommendationsShelf} />
      )}
    </div>
  );
}
