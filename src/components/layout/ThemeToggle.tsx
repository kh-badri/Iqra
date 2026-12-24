'use client';

import * as React from 'react';
import { useTheme } from 'next-themes';
import { Sun, Moon, Laptop } from 'lucide-react';
import { cn } from '@/lib/utils';
import { switchThemeSmoothly } from '@/theme/smoothThemeSwitch';

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className={cn('w-9 h-9 rounded-button bg-surface-alt border border-border animate-shimmer-wave', className)} />
    );
  }

  const cycleTheme = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (theme === 'system') switchThemeSmoothly('light', setTheme, e);
    else if (theme === 'light') switchThemeSmoothly('dark', setTheme, e);
    else switchThemeSmoothly('system', setTheme, e);
  };

  return (
    <button
      type="button"
      onClick={cycleTheme}
      className={cn(
        'w-9 h-9 rounded-button bg-surface-alt border border-border flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-border/40 transition-transform duration-150 active:scale-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary overflow-hidden',
        className
      )}
      aria-label={`Ganti tema. Saat ini: ${theme || 'sistem'}`}
      title={`Tema: ${theme || 'sistem'}`}
    >
      <span key={theme || 'system'} className="inline-flex items-center justify-center animate-theme-icon-in">
        {theme === 'dark' ? (
          <Moon className="w-4 h-4 text-primary" />
        ) : theme === 'light' ? (
          <Sun className="w-4 h-4 text-warning" />
        ) : (
          <Laptop className="w-4 h-4 text-text-secondary" />
        )}
      </span>
    </button>
  );
}
