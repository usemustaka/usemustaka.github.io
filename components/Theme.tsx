'use client';

import { ThemeProvider as NextThemes, useTheme } from 'next-themes';
import type { ReactNode } from 'react';

export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemes attribute="data-theme" defaultTheme="system" enableSystem disableTransitionOnChange>
      {children}
    </NextThemes>
  );
}

/** Switches between light and dark. Both icons are rendered; CSS shows the one for the current theme,
    so the button needs no mounted check and never flashes the wrong icon. */
export function ThemeToggle({ label, className, sun, moon }: { label: string; className?: string; sun: ReactNode; moon: ReactNode }) {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button
      type="button"
      className={className}
      aria-label={label}
      title={label}
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
    >
      <span data-theme-icon="light">{sun}</span>
      <span data-theme-icon="dark">{moon}</span>
    </button>
  );
}
