import { notFound } from "next/navigation";
import { getAuthor, getAllAuthorSlugs } from "@/lib/api/authors";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { AuthorHero } from "@/components/author/AuthorHero";
import { AuthorReleaseCard } from "@/components/author/AuthorReleaseCard";
import { ShelfSection } from "@/components/book/ShelfSection";
import { EmptyState } from "@/components/ui/EmptyState";
import type { Shelf } from "@/types";

interface AuthorPageProps {
  params: Promise<{ slug: string }>;
}

// Required for next output: 'export' static generation
export async function generateStaticParams() {
  return getAllAuthorSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: AuthorPageProps) {
  const { slug } = await params;
  const author = await getAuthor(slug);
  if (!author) return {};
  return {
    title: `${author.name} — Author Profile`,
    description: author.bio.slice(0, 160),
  };
}

export default async function AuthorPage({ params }: AuthorPageProps) {
  const { slug } = await params;
  const author = await getAuthor(slug);

  if (!author) notFound();

  const newReleasesShelf: Shelf = {
    id: `${author.slug}-new-releases`,
    title: "Our New Releases",
    subtitle: "Trending books among readers",
    type: "books",
    books: author.newReleases,
  };

  return (
    <div className="flex flex-col gap-10 max-w-5xl">
      {/* Breadcrumb */}
      <Breadcrumb
        items={[
          { label: "Browse",  href: "/" },
          { label: "Authors", href: "/authors" },
          { label: author.name },
        ]}
      />

      {/* ── Author Hero ─────────────────────────────────────────────────── */}
      <AuthorHero author={author} />

      {/* ── Our New Releases — grid carousel ────────────────────────────── */}
      {author.newReleases.length === 0 ? (
        <EmptyState
          title="No releases yet"
          description="This author hasn't published any books on Chai Reader yet. Check back soon."
        />
      ) : (
        <ShelfSection shelf={newReleasesShelf} />
      )}

      {/* ── Our New Releases — text-forward list ────────────────────────── */}
      {author.newReleases.length > 0 && (
        <section className="flex flex-col gap-5">
          <div className="flex flex-col gap-0.5">
            <h2 className="font-bold text-text-primary text-lg md:text-xl">Our New Releases</h2>
            <p className="text-text-muted text-xs md:text-sm">Trending books among readers</p>
          </div>
          <div className="flex flex-col gap-4">
            {author.newReleases.map((book) => (
              <AuthorReleaseCard key={book.id} book={book} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
