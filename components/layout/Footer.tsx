import Link from "next/link";
import { ChaiReaderLogo } from "@/components/ui/ChaiReaderLogo";
import { cn } from "@/lib/utils/cn";

const quickLinks = [
  { label: "Browse Books",  href: "/"                      },
  { label: "New Arrivals",  href: "/shelf/new-arrivals"     },
  { label: "Bestsellers",   href: "/shelf/best-sellers"     },
  { label: "Famous Authors",href: "/authors"               },
  { label: "Liked Books",   href: "/wishlist"              },
];

const categoryLinks = [
  { label: "Self Help",     href: "/shelf/self-help"       },
  { label: "Business",      href: "/shelf/business"        },
  { label: "Tech Books",    href: "/shelf/tech-books"      },
  { label: "Kids",          href: "/shelf/kids"            },
  { label: "Classics",      href: "/shelf/classics"        },
];

const accountLinks = [
  { label: "Settings",      href: "/settings"              },
  { label: "Reading Goals", href: "/settings"              },
  { label: "AI Companion",  href: "/shelf/new-arrivals"     },
  { label: "Wishlist",      href: "/wishlist"              },
];

const linkColumns = [
  { heading: "Quick Links",   links: quickLinks    },
  { heading: "Categories",    links: categoryLinks },
  { heading: "Preferences",   links: accountLinks  },
];

interface FooterProps {
  className?: string;
}

/**
 * Site footer — responsive 4-column layout with functional links, brand blurb, and SVG wave decoration.
 */
export function Footer({ className }: FooterProps) {
  return (
    <footer className={cn("bg-surface-footer dark:bg-slate-900/80 mt-16 border-t border-border-subtle", className)}>
      {/* Decorative wave */}
      <div className="overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 48"
          className="w-full h-10 text-surface-footer dark:text-slate-900 fill-current opacity-80"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0,32 C360,0 1080,64 1440,32 L1440,0 L0,0 Z" fill="#EBF3FB" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Brand column */}
          <div className="flex flex-col gap-4 lg:col-span-1">
            <Link href="/" className="flex items-center">
              <ChaiReaderLogo />
            </Link>
            <p className="text-sm text-text-muted leading-relaxed">
              Chai Reader is an AI-powered book commerce platform designed to transform how people
              discover and experience books through reading, chatting with books, and author interaction.
            </p>
          </div>

          {/* Link columns */}
          {linkColumns.map(({ heading, links }) => (
            <div key={heading} className="flex flex-col gap-3">
              <h3 className="font-semibold text-text-primary text-sm tracking-wide">{heading}</h3>
              <ul className="flex flex-col gap-2">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-sm text-logo-blue hover:underline transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 pt-6 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-muted">
          <span>© {new Date().getFullYear()} Ailaysa Technologies Pvt Ltd. All rights reserved.</span>
          <div className="flex gap-4">
            <Link href="/" className="hover:underline">Terms & Conditions</Link>
            <Link href="/" className="hover:underline">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
