'use client';

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface ExpandableTextProps {
  text: string;
  /** Max character count before truncating */
  maxLength?: number;
  className?: string;
}

/**
 * Expandable/collapsible text block.
 * Used for "About the Book" and "About the Author" sections on Book Detail.
 * Collapses to maxLength chars with a "Read More ▾" toggle.
 */
export function ExpandableText({ text, maxLength = 300, className }: ExpandableTextProps) {
  const [expanded, setExpanded] = useState(false);
  const needsTruncation = text.length > maxLength;
  const displayText = expanded || !needsTruncation ? text : `${text.slice(0, maxLength)}...`;

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <p className="text-text-muted text-sm leading-relaxed">{displayText}</p>
      {needsTruncation && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1 text-sm font-medium text-logo-blue hover:underline self-start transition-colors"
        >
          {expanded ? (
            <>Read Less <ChevronUp className="w-3.5 h-3.5" /></>
          ) : (
            <>Read More <ChevronDown className="w-3.5 h-3.5" /></>
          )}
        </button>
      )}
    </div>
  );
}
