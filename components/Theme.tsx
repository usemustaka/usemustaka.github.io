'use client';

import { ThemeProvider as NextThemes, useTheme } from 'next-themes';
import { useState, type CSSProperties, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import s from './Theme.module.css';

export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemes attribute="data-theme" defaultTheme="system" enableSystem disableTransitionOnChange>
      {children}
    </NextThemes>
  );
}

type Drop = { x: number; d: number; t: number; r: number; z: number; icon: number };
const DROPS = 28;
const rand = (a: number, b: number) => a + Math.random() * (b - a);

/** Switches between light and dark. Both icons are rendered; CSS shows the one for the current theme,
    so the button needs no mounted check and never flashes the wrong icon. Where the browser has view
    transitions and motion is welcome, the new theme sweeps down the screen behind a rain of icons. */
export function ThemeToggle({ label, className, sun, moon, rain }: { label: string; className?: string; sun: ReactNode; moon: ReactNode; rain: ReactNode[] }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [drops, setDrops] = useState<Drop[] | null>(null);

  const flip = () => {
    const next = resolvedTheme === 'dark' ? 'light' : 'dark';
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTheme(next);
      return;
    }
    setDrops(Array.from({ length: DROPS }, (_, i) => ({
      x: (i + rand(0.1, 0.9)) * (100 / DROPS), // spread evenly across the width, a little jitter in each lane
      d: rand(0, 0.2),
      t: rand(0.6, 0.8),
      r: rand(-40, 40),
      z: rand(0.75, 1.15),
      icon: i % rain.length,
    })));
    const sweep = document.startViewTransition(() => {
      // set the attribute here so the new snapshot already has the new theme; next-themes stores the choice
      document.documentElement.setAttribute('data-theme', next);
      document.documentElement.style.colorScheme = next;
      setTheme(next);
    });
    sweep.finished.finally(() => setDrops(null));
  };

  return (
    <>
      <button type="button" className={className} aria-label={label} title={label} onClick={flip}>
        <span data-theme-icon="light">{sun}</span>
        <span data-theme-icon="dark">{moon}</span>
      </button>
      {drops && createPortal(
        <div className={s.rain} aria-hidden="true">
          {drops.map((d, i) => (
            <span key={i} className={s.drop} style={{ '--x': `${d.x}%`, '--d': `${d.d}s`, '--t': `${d.t}s`, '--r': `${d.r}deg`, '--z': d.z } as CSSProperties}>
              {rain[d.icon]}
            </span>
          ))}
        </div>,
        document.body,
      )}
    </>
  );
}
