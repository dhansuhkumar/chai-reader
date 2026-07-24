import { allAuthors } from "@/lib/api/mock/authorsData";
import { AuthorAvatarChip } from "@/components/author/AuthorAvatarChip";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Users } from "lucide-react";

export const metadata = {
  title: "Authors — Chai Reader",
  description: "Discover famous authors, explore their biographies, and chat with authors on Chai Reader.",
};

export default function AuthorsIndexPage() {
  return (
    <div className="flex flex-col gap-8 max-w-7xl">
      {/* Breadcrumb */}
      <Breadcrumb
        items={[
          { label: "Browse", href: "/" },
          { label: "Authors" },
        ]}
      />

      {/* Header */}
      <div className="flex items-center gap-3 border-b border-border-subtle pb-5">
        <div className="w-10 h-10 rounded-full bg-logo-blue/10 flex items-center justify-center text-logo-blue">
          <Users className="w-5 h-5" />
        </div>
        <div>
          <h1 className="font-bold text-text-primary text-2xl md:text-3xl">Famous Authors</h1>
          <p className="text-text-muted text-sm">
            Explore biographies, releases, and chat directly with your favourite authors.
          </p>
        </div>
      </div>

      {/* Authors Grid */}
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-6 justify-items-center">
        {allAuthors.map((author) => (
          <AuthorAvatarChip key={author.id} author={author} />
        ))}
      </div>
    </div>
  );
}
