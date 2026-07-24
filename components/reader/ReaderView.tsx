'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, MessageCircle, Type, Minus, Plus, Bookmark, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { AiChatDrawer } from '@/components/chat/AiChatDrawer';
import { cn } from '@/lib/utils/cn';
import type { Book } from '@/types';

interface ReaderViewProps {
  book: Book;
}

export function ReaderView({ book }: ReaderViewProps) {
  const [fontSize, setFontSize] = useState<number>(18);
  const [fontFamily, setFontFamily] = useState<'sans' | 'serif'>('serif');
  const [chatOpen, setChatOpen] = useState<boolean>(false);
  const [chapter, setChapter] = useState<number>(1);

  const totalChapters = 12;
  const progressPercent = Math.round((chapter / totalChapters) * 100);

  return (
    <div className="min-h-screen bg-surface-card text-text-primary flex flex-col font-body">
      {/* Sticky Reader Header */}
      <header className="sticky top-0 z-30 bg-surface-card/95 backdrop-blur-sm border-b border-border-subtle px-4 md:px-8 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link
            href={`/books/${book.slug}`}
            className="flex items-center gap-1.5 text-sm text-text-muted hover:text-text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Exit Reader
          </Link>
          <div className="hidden sm:block h-4 w-px bg-border-subtle" />
          <span className="hidden sm:inline-block font-semibold text-sm text-text-primary truncate max-w-xs">
            {book.title}
          </span>
        </div>

        {/* Center: Reading Controls */}
        <div className="flex items-center gap-2 bg-surface-hero px-3 py-1.5 rounded-full border border-border-subtle">
          <button
            onClick={() => setFontFamily(fontFamily === 'serif' ? 'sans' : 'serif')}
            className="p-1 text-xs font-bold text-text-muted hover:text-text-primary transition-colors"
            title="Toggle Serif/Sans font"
          >
            <Type className="w-4 h-4" />
          </button>
          <div className="h-3 w-px bg-border-subtle" />
          <button
            onClick={() => setFontSize(Math.max(14, fontSize - 2))}
            className="p-1 text-text-muted hover:text-text-primary"
            title="Decrease text size"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <span className="text-xs font-bold w-6 text-center">{fontSize}</span>
          <button
            onClick={() => setFontSize(Math.min(28, fontSize + 2))}
            className="p-1 text-text-muted hover:text-text-primary"
            title="Increase text size"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Right: Theme & AI Chat */}
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Button
            variant="primary"
            size="sm"
            onClick={() => setChatOpen(true)}
            className="gap-2 rounded-full px-4"
          >
            <MessageCircle className="w-4 h-4" /> Chat with AI
          </Button>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="w-full bg-surface-hero h-1">
        <div
          className="bg-logo-blue h-1 transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Main E-Book Content */}
      <main className="flex-1 max-w-3xl mx-auto px-6 py-12 flex flex-col gap-8">
        <div className="flex items-center justify-between border-b border-border-subtle pb-4">
          <span className="text-xs font-semibold text-logo-blue uppercase tracking-widest">
            Chapter {chapter} of {totalChapters}
          </span>
          <span className="text-xs text-text-muted">{progressPercent}% Completed</span>
        </div>

        <article
          className={cn(
            "leading-relaxed transition-all space-y-6",
            fontFamily === 'serif' ? 'font-serif' : 'font-sans'
          )}
          style={{ fontSize: `${fontSize}px` }}
        >
          <h1 className="font-bold text-3xl md:text-4xl text-text-primary tracking-tight font-sans">
            Chapter {chapter}: The Foundation of Discovery
          </h1>

          <p className="first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:text-logo-blue">
            The quiet pulse of the library was interrupted only by the soft turn of ancient pages.
            Every book stored here holds not just written words, but entire worlds waiting to be unlocked.
            When you engage deeply with a text, you begin an invisible conversation between author and reader.
          </p>

          <p>
            {book.synopsis}
          </p>

          <p>
            In the modern era of intelligence, reading is no longer a passive intake of symbols.
            With AI companion tools like Chai Reader, you can question the premises, request immediate chapter summaries,
            and explore deep philosophical consequences right as you read each sentence.
          </p>

          <blockquote className="border-l-4 border-logo-blue pl-4 py-2 my-6 italic text-text-muted bg-logo-blue/5 rounded-r-lg">
            &ldquo;Books are a uniquely portable magic. When paired with real-time dialogue, they become living mentors.&rdquo;
          </blockquote>

          <p>
            As you continue through the remaining chapters of {book.title}, take note of how each idea builds upon the last.
            Use the AI chat button at any point to dissect complex arguments or ask for real-world applications.
          </p>
        </article>

        {/* Chapter Navigation Footer */}
        <div className="flex items-center justify-between border-t border-border-subtle pt-8 mt-8">
          <Button
            variant="outline"
            size="md"
            disabled={chapter === 1}
            onClick={() => setChapter(Math.max(1, chapter - 1))}
            className="gap-2 rounded-full"
          >
            <ChevronLeft className="w-4 h-4" /> Previous Chapter
          </Button>

          <span className="text-xs text-text-muted font-medium">Page {chapter * 24}</span>

          <Button
            variant="primary"
            size="md"
            disabled={chapter === totalChapters}
            onClick={() => setChapter(Math.min(totalChapters, chapter + 1))}
            className="gap-2 rounded-full"
          >
            Next Chapter <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </main>

      {/* AI Chat Drawer */}
      <AiChatDrawer
        isOpen={chatOpen}
        onClose={() => setChatOpen(false)}
        title={book.title}
        coverImage={book.cover}
        type="book"
      />
    </div>
  );
}
