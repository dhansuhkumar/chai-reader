'use client';

import { useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

const STORAGE_KEY = 'chai-reader-theme';

/**
 * useTheme — manages light/dark mode.
 *
 * On first mount:
 *  1. Checks localStorage for a saved preference.
 *  2. Falls back to the OS/browser `prefers-color-scheme` media query.
 *  3. Applies the `dark` class to <html> and caches the choice in localStorage.
 *
 * toggle() flips the theme and persists the new value.
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>('light');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY) as Theme | null;
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initial: Theme = stored ?? (systemDark ? 'dark' : 'light');

    setTheme(initial);
    document.documentElement.classList.toggle('dark', initial === 'dark');
    setMounted(true);
  }, []);

  const toggle = () => {
    const next: Theme = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    document.documentElement.classList.toggle('dark', next === 'dark');
    localStorage.setItem(STORAGE_KEY, next);
  };

  return { theme, toggle, mounted };
}
