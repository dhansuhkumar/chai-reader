import Link from "next/link";
import { cn } from "@/lib/utils/cn";

const quickLinks = [
  { label: "About", href: "#" },
  { label: "Contact", href: "#" },
  { label: "Home", href: "/" },
  { label: "FAQ", href: "#" },
  { label: "Help Center", href: "#" },
];

const partnerLinks = [
  { label: "For Authors", href: "#" },
  { label: "For Publishers", href: "#" },
  { label: "Become a Partner", href: "#" },
];

const legalLinks = [
  { label: "Terms & Conditions", href: "#" },
  { label: "Privacy Policy", href: "#" },
  { label: "Cookie Policy", href: "#" },
];

const linkColumns = [
  { heading: "Quick Links",   links: quickLinks   },
  { heading: "For Partners",  links: partnerLinks },
  { heading: "Legal",         links: legalLinks   },
];

interface FooterProps {
  className?: string;
}

/**
 * Site footer — light blue-white background, decorative wave, 3 link columns, brand blurb.
 */
export function Footer({ className }: FooterProps) {
  return (
    <footer className={cn("bg-surface-footer mt-16", className)}>
      {/* Decorative wave */}
      <div className="overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 60"
          className="w-full h-14 text-surface-footer fill-current"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0,40 C360,0 1080,80 1440,40 L1440,0 L0,0 Z" fill="#EBF3FB" />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="flex flex-col gap-4 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-logo-blue flex items-center justify-center">
                <span className="text-white text-sm font-bold">CR</span>
              </div>
              <span className="font-bold text-logo-blue text-lg">Chai Reader</span>
            </Link>
            <p className="text-sm text-text-muted leading-relaxed">
              Chai Reader is an AI-powered book commerce platform designed to transform how people
              discover and experience books through reading, chatting with books, and more. It is
              owned and operated by Ailaysa Technologies Pvt Ltd.
            </p>
          </div>

          {/* Link columns */}
          {linkColumns.map(({ heading, links }) => (
            <div key={heading} className="flex flex-col gap-3">
              <h3 className="font-semibold text-text-primary text-sm">{heading}</h3>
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

        <div className="mt-10 pt-6 border-t border-border-subtle text-center text-xs text-text-muted">
          © {new Date().getFullYear()} Ailaysa Technologies Pvt Ltd. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
