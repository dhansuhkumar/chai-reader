import { notFound } from "next/navigation";
import { getBook, getAllBookSlugs } from "@/lib/api/books";
import { ReaderView } from "@/components/reader/ReaderView";

interface ReaderPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllBookSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ReaderPageProps) {
  const { slug } = await params;
  const book = await getBook(slug);
  if (!book) return {};
  return {
    title: `Reading: ${book.title}`,
    description: `Read ${book.title} on Chai Reader.`,
  };
}

export default async function ReaderPage({ params }: ReaderPageProps) {
  const { slug } = await params;
  const book = await getBook(slug);

  if (!book) notFound();

  return <ReaderView book={book} />;
}
