'use client';

import Link from "next/link";
import { Heart, ArrowLeft } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";
import { allBooks } from "@/lib/api/mock/booksData";
import { BookCard } from "@/components/book/BookCard";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { EmptyState } from "@/components/ui/EmptyState";

export default function WishlistPage() {
  const { wishlistSlugs } = useWishlist();

  const wishlistedBooks = allBooks.filter((book) =>
    wishlistSlugs.includes(book.slug)
  );

  return (
    <div className="flex flex-col gap-8 max-w-7xl">
      {/* Breadcrumb */}
      <Breadcrumb
        items={[
          { label: "Browse", href: "/" },
          { label: "Liked Books" },
        ]}
      />

      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-accent-red/10 flex items-center justify-center">
            <Heart className="w-5 h-5 fill-accent-red text-accent-red" />
          </div>
          <div>
            <h1 className="font-bold text-text-primary text-2xl md:text-3xl">Liked Books</h1>
            <p className="text-text-muted text-sm">
              {wishlistedBooks.length} {wishlistedBooks.length === 1 ? 'book' : 'books'} saved to your wishlist
            </p>
          </div>
        </div>

        <Link
          href="/"
          className="hidden sm:inline-flex items-center gap-2 text-sm font-medium text-logo-blue hover:underline"
        >
          <ArrowLeft className="w-4 h-4" /> Continue Browsing
        </Link>
      </div>

      {/* Book Grid or Empty State */}
      {wishlistedBooks.length === 0 ? (
        <EmptyState
          title="Your wishlist is empty"
          description="Click the heart icon on any book cover to save it to your liked books collection."
          actionLabel="Explore Books"
          onAction={() => window.location.href = "/"}
        />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
          {wishlistedBooks.map((book) => (
            <BookCard key={book.id} book={book} className="w-full" />
          ))}
        </div>
      )}
    </div>
  );
}
