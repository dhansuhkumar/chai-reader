'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import { cn } from '@/lib/utils/cn';

interface ThemeToggleProps {
  className?: string;
}

/**
 * Moon/Sun toggle button.
 * Suppresses rendering until the client has mounted to avoid
 * a hydration mismatch between server HTML (which doesn't know the theme)
 * and the initial client render.
 */
export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, toggle, mounted } = useTheme();

  if (!mounted) {
    // Render a placeholder so layout doesn't shift on mount
    return <div className={cn('w-9 h-9', className)} />;
  }

  return (
    <button
      onClick={toggle}
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
      className={cn(
        'p-2 rounded-full transition-all duration-200',
        'text-text-muted hover:text-text-primary hover:bg-surface-hero',
        'active:scale-95',
        className,
      )}
    >
      {theme === 'dark' ? (
        <Sun className="w-5 h-5 text-yellow-400" />
      ) : (
        <Moon className="w-5 h-5" />
      )}
    </button>
  );
}
