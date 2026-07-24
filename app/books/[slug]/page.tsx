import { notFound } from "next/navigation";
import { getBook, getRecommendations, getAllBookSlugs } from "@/lib/api/books";
import { getReviewsForBook, getAuthor } from "@/lib/api/authors";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ShelfSection } from "@/components/book/ShelfSection";
import { BookDetailClient } from "@/components/book/BookDetailClient";
import type { Shelf } from "@/types";

interface BookPageProps {
  params: Promise<{ slug: string }>;
}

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

      {/* Main Interactive Book Details */}
      <BookDetailClient book={book} author={author} reviews={reviews} />

      {/* Recommendations Shelf */}
      {recommendations.length > 0 && (
        <ShelfSection shelf={recommendationsShelf} />
      )}
    </div>
  );
}
