import { notFound } from "next/navigation";
import { getShelf } from "@/lib/api/books";
import { BookCard } from "@/components/book/BookCard";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { EmptyState } from "@/components/ui/EmptyState";

interface ShelfPageProps {
  params: Promise<{ id: string }>;
}

const validShelfIds = [
  "new-arrivals",
  "best-sellers",
  "self-help",
  "business",
  "tech-books",
  "kids",
  "classics",
  "crime-fiction",
  "non-fiction",
  "academics",
  "people",
  "history",
  "politics",
  "education",
];

export async function generateStaticParams() {
  return validShelfIds.map((id) => ({ id }));
}

export async function generateMetadata({ params }: ShelfPageProps) {
  const { id } = await params;
  const shelf = await getShelf(id);
  if (!shelf) return {};
  return {
    title: `${shelf.title} — Chai Reader`,
    description: `Explore ${shelf.title} books on Chai Reader.`,
  };
}

export default async function ShelfPage({ params }: ShelfPageProps) {
  const { id } = await params;
  const shelf = await getShelf(id);

  if (!shelf) notFound();

  return (
    <div className="flex flex-col gap-8 max-w-7xl">
      {/* Breadcrumb */}
      <Breadcrumb
        items={[
          { label: "Browse", href: "/" },
          { label: shelf.title },
        ]}
      />

      {/* Shelf Header */}
      <div className="flex flex-col gap-1.5 border-b border-border-subtle pb-5">
        <h1 className="font-bold text-text-primary text-3xl md:text-4xl tracking-tight">
          {shelf.title}
        </h1>
        <p className="text-text-muted text-sm md:text-base">
          {shelf.subtitle} • {shelf.books.length} {shelf.books.length === 1 ? 'book' : 'books'} available
        </p>
      </div>

      {/* Book Grid or Empty State */}
      {shelf.books.length === 0 ? (
        <EmptyState
          title={`No ${shelf.title.toLowerCase()} books yet`}
          description="Check back soon for new additions to this category."
        />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
          {shelf.books.map((book) => (
            <BookCard key={book.id} book={book} className="w-full" />
          ))}
        </div>
      )}
    </div>
  );
}
