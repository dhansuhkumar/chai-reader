'use client';

import { useState } from 'react';
import {
  Moon,
  Sun,
  BookOpen,
  Sparkles,
  User,
  Sliders,
  HardDrive,
  Check,
  RotateCcw,
  Volume2,
} from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils/cn';

export default function SettingsPage() {
  const { theme, toggle } = useTheme();

  // Reader preference state
  const [fontFamily, setFontFamily] = useState<'sans' | 'serif' | 'mono'>('sans');
  const [fontSize, setFontSize] = useState<number>(16);
  const [aiTone, setAiTone] = useState<'casual' | 'academic' | 'creative'>('casual');
  const [autoSummarize, setAutoSummarize] = useState<boolean>(true);
  const [readingGoal, setReadingGoal] = useState<number>(12);
  const [savedSuccess, setSavedSuccess] = useState<boolean>(false);

  const handleSave = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div className="flex flex-col gap-8 max-w-4xl pb-12">
      {/* Breadcrumb */}
      <Breadcrumb
        items={[
          { label: 'Browse', href: '/' },
          { label: 'Settings' },
        ]}
      />

      {/* Header */}
      <div className="flex flex-col gap-1 border-b border-border-subtle pb-5">
        <h1 className="font-bold text-text-primary text-3xl md:text-4xl tracking-tight">
          Settings & Preferences
        </h1>
        <p className="text-text-muted text-sm md:text-base">
          Customize your Chai Reader interface, AI assistant tone, and reading experience.
        </p>
      </div>

      <div className="flex flex-col gap-8">
        {/* ── 1. Appearance & Theme ───────────────────────────────────────── */}
        <section className="rounded-card border border-border-subtle/80 bg-surface-card p-6 flex flex-col gap-5 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-logo-blue/10 flex items-center justify-center text-logo-blue">
              <Sun className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-semibold text-text-primary text-lg">Appearance & Theme</h2>
              <p className="text-text-muted text-xs">Switch between light and dark modes</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => theme === 'dark' && toggle()}
              className={cn(
                'flex flex-col items-center gap-3 p-4 rounded-xl border text-center transition-all cursor-pointer',
                theme === 'light'
                  ? 'border-logo-blue bg-blue-50/50 text-logo-blue font-semibold ring-2 ring-logo-blue/20'
                  : 'border-border-subtle bg-surface-hero text-text-muted hover:border-border'
              )}
            >
              <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
                <Sun className="w-5 h-5" />
              </div>
              <span className="text-sm">Light Mode</span>
            </button>

            <button
              onClick={() => theme === 'light' && toggle()}
              className={cn(
                'flex flex-col items-center gap-3 p-4 rounded-xl border text-center transition-all cursor-pointer',
                theme === 'dark'
                  ? 'border-logo-blue bg-blue-950/30 text-blue-400 font-semibold ring-2 ring-logo-blue/20'
                  : 'border-border-subtle bg-surface-hero text-text-muted hover:border-border'
              )}
            >
              <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-indigo-400">
                <Moon className="w-5 h-5" />
              </div>
              <span className="text-sm">Dark Mode</span>
            </button>
          </div>
        </section>

        {/* ── 2. Reading Customization ─────────────────────────────────────── */}
        <section className="rounded-card border border-border-subtle/80 bg-surface-card p-6 flex flex-col gap-5 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-accent-red/10 flex items-center justify-center text-accent-red">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-semibold text-text-primary text-lg">Reading Controls</h2>
              <p className="text-text-muted text-xs">Set your preferred font and text sizing for reader mode</p>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {/* Font Family */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                Reader Font Family
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'sans', label: 'Inter (Sans)' },
                  { id: 'serif', label: 'Merriweather (Serif)' },
                  { id: 'mono', label: 'JetBrains (Mono)' },
                ].map(({ id, label }) => (
                  <button
                    key={id}
                    onClick={() => setFontFamily(id as any)}
                    className={cn(
                      'py-2.5 px-3 text-xs rounded-lg border font-medium transition-all cursor-pointer',
                      fontFamily === id
                        ? 'border-logo-blue bg-logo-blue/5 text-logo-blue font-bold'
                        : 'border-border-subtle text-text-primary hover:bg-surface-hero'
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Font Size Slider */}
            <div className="flex flex-col gap-2 pt-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold uppercase tracking-wider text-text-muted">Default Text Size</span>
                <span className="font-bold text-text-primary">{fontSize}px</span>
              </div>
              <input
                type="range"
                min="12"
                max="24"
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                className="w-full accent-logo-blue cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-text-muted">
                <span>Small (12px)</span>
                <span>Normal (16px)</span>
                <span>Large (24px)</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── 3. AI Assistant Settings ─────────────────────────────────────── */}
        <section className="rounded-card border border-border-subtle/80 bg-surface-card p-6 flex flex-col gap-5 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-600">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-semibold text-text-primary text-lg">AI Book Assistant</h2>
              <p className="text-text-muted text-xs">Configure how the AI chats and answers questions about books</p>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {/* Tone Selector */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                AI Response Persona
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'casual', label: 'Friendly & Casual' },
                  { id: 'academic', label: 'Deep & Academic' },
                  { id: 'creative', label: 'Storyteller Tone' },
                ].map(({ id, label }) => (
                  <button
                    key={id}
                    onClick={() => setAiTone(id as any)}
                    className={cn(
                      'py-2.5 px-3 text-xs rounded-lg border font-medium transition-all cursor-pointer',
                      aiTone === id
                        ? 'border-purple-600 bg-purple-50 dark:bg-purple-950/40 text-purple-600 font-bold'
                        : 'border-border-subtle text-text-primary hover:bg-surface-hero'
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Toggle Auto Summarize */}
            <div className="flex items-center justify-between pt-2 border-t border-border-subtle">
              <div>
                <p className="text-sm font-medium text-text-primary">Auto-generate Chapter Summaries</p>
                <p className="text-xs text-text-muted">Display quick key takeaways when opening a new chapter</p>
              </div>
              <input
                type="checkbox"
                checked={autoSummarize}
                onChange={(e) => setAutoSummarize(e.target.checked)}
                className="w-5 h-5 rounded text-logo-blue accent-logo-blue cursor-pointer"
              />
            </div>
          </div>
        </section>

        {/* ── 4. Reading Goals & Profile ──────────────────────────────────── */}
        <section className="rounded-card border border-border-subtle/80 bg-surface-card p-6 flex flex-col gap-5 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-600">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-semibold text-text-primary text-lg">Reading Goals</h2>
              <p className="text-text-muted text-xs">Set your annual reading target</p>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-text-primary">2026 Target Books</span>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setReadingGoal(Math.max(1, readingGoal - 1))}
                className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-text-primary hover:bg-surface-hero font-bold"
              >
                -
              </button>
              <span className="font-bold text-lg text-text-primary w-8 text-center">{readingGoal}</span>
              <button
                onClick={() => setReadingGoal(readingGoal + 1)}
                className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-text-primary hover:bg-surface-hero font-bold"
              >
                +
              </button>
            </div>
          </div>
        </section>

        {/* Save button */}
        <div className="flex items-center justify-between pt-4">
          <Button variant="primary" size="lg" onClick={handleSave} className="gap-2 px-8">
            {savedSuccess ? (
              <>
                <Check className="w-5 h-5 text-emerald-400" /> Preferences Saved!
              </>
            ) : (
              'Save Preferences'
            )}
          </Button>

          <Button variant="ghost" size="md" className="gap-2 text-text-muted">
            <RotateCcw className="w-4 h-4" /> Reset Defaults
          </Button>
        </div>
      </div>
    </div>
  );
}
