import Link from "next/link";
import { BookX } from "lucide-react";

export default function BookNotFound() {
  return (
    <div className="flex flex-col items-center justify-center gap-5 py-20 text-center">
      <BookX className="w-16 h-16 text-text-muted" />
      <div className="flex flex-col gap-2">
        <h1 className="font-bold text-text-primary text-2xl">Book not found</h1>
        <p className="text-text-muted text-sm max-w-sm">
          We couldn&apos;t find that book. It may have been removed or the link is incorrect.
        </p>
      </div>
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-pill bg-btn-primary text-white px-5 py-2.5 text-sm font-medium hover:bg-[#3d3d3d] transition-colors active:scale-[0.97]"
      >
        Back to Browse
      </Link>
    </div>
  );
}
