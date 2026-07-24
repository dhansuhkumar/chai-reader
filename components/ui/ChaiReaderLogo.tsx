import React from 'react';
import { cn } from '@/lib/utils/cn';

interface ChaiReaderLogoProps {
  className?: string;
  iconOnly?: boolean;
}

/**
 * Chai Reader Logo component matching Figma:
 * - Open book icon outline in blue (#0D5FD6)
 * - "Chai" text in dark charcoal (#0F172A)
 * - "Reader" text in logo blue (#0D5FD6)
 */
export function ChaiReaderLogo({ className, iconOnly = false }: ChaiReaderLogoProps) {
  return (
    <div className={cn("flex items-center gap-2.5 select-none", className)}>
      {/* Book Icon SVG matching Figma */}
      <svg
        className="w-7 h-7 text-logo-blue flex-shrink-0"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Left page */}
        <path d="M2 6s1.5-2 5-2 5 2 5 2v14s-1.5-1.5-5-1.5-5 1.5-5 1.5V6z" />
        {/* Right page */}
        <path d="M12 6s1.5-2 5-2 5 2 5 2v14s-1.5-1.5-5-1.5-5 1.5-5 1.5V6z" />
      </svg>

      {!iconOnly && (
        <span className="font-bold text-xl tracking-tight flex items-center">
          <span className="text-text-primary">Chai </span>
          <span className="text-logo-blue ml-1.5">Reader</span>
        </span>
      )}
    </div>
  );
}
