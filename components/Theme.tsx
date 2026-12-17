'use client';

import { ThemeProvider as NextThemes, useTheme } from 'next-themes';
import { useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import type { Tone } from '@/lib/site';
import s from './Theme.module.css';

export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemes attribute="data-theme" defaultTheme="system" enableSystem disableTransitionOnChange>
      {children}
    </NextThemes>
  );
}

export type RainIcon = { tone: Tone; icon: ReactNode };
type Drop = { x: number; d: number; t: number; r: number; z: number; icon: number };
const DROPS = 28;
const START = -80; // px above the top where each icon starts; it ends the same distance below the bottom
const FRAMES = 48;
const rand = (a: number, b: number) => a + Math.random() * (b - a);

// the fall's easing, cubic-bezier(0.3, 0, 0.7, 1), solved in JS so the new theme's edge sits exactly on each icon
const bez = (s: number, a: number, b: number) => 3 * (1 - s) ** 2 * s * a + 3 * (1 - s) * s ** 2 * b + s ** 3;
function ease(p: number) {
  let lo = 0, hi = 1, s = p;
  for (let i = 0; i < 20; i++) {
    s = (lo + hi) / 2;
    if (bez(s, 0.3, 0.7) < p) lo = s; else hi = s;
  }
  return bez(s, 0, 1);
}

/** The new theme's outline at a moment: covered down to each icon, with a smooth wave between neighbours. */
function outline(drops: Drop[], sec: number, w: number, h: number) {
  const pts = drops.map((d) => {
    const p = Math.min(1, Math.max(0, (sec - d.d) / d.t));
    return [(d.x / 100) * w, START + ease(p) * (h - 2 * START)];
  });
  const line: number[][] = [[0, pts[0][1]]];
  pts.forEach(([x, y], i) => {
    line.push([x, y]);
    const next = pts[i + 1] ?? [w, y];
    for (let k = 1; k < 4; k++) {
      const f = k / 4;
      line.push([x + (next[0] - x) * f, y + (next[1] - y) * (1 - Math.cos(Math.PI * f)) / 2]);
    }
  });
  line.push([w, pts[pts.length - 1][1]]);
  const edge = line.reverse().map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(', ');
  return `polygon(0px 0px, ${w}px 0px, ${edge})`;
}

/** Switches between light and dark. Both icons are rendered; CSS shows the one for the current theme,
    so the button needs no mounted check and never flashes the wrong icon. Where the browser has view
    transitions and motion is welcome, icons rain down the screen and carry the new theme with them:
    its edge follows each icon, and each icon trails a glow in its own colour. */
export function ThemeToggle({ label, className, sun, moon, rain }: { label: string; className?: string; sun: ReactNode; moon: ReactNode; rain: RainIcon[] }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [drops, setDrops] = useState<Drop[] | null>(null);
  const layer = useRef<HTMLDivElement>(null);

  const flip = () => {
    const next = resolvedTheme === 'dark' ? 'light' : 'dark';
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTheme(next);
      return;
    }
    const list = Array.from({ length: DROPS }, (_, i) => ({
      x: (i + rand(0.1, 0.9)) * (100 / DROPS), // spread evenly across the width, a little jitter in each lane
      d: rand(0, 0.2),
      t: rand(0.6, 0.8),
      r: rand(-40, 40),
      z: rand(0.75, 1.15),
      icon: i % rain.length,
    }));
    setDrops(list);
    const sweep = document.startViewTransition(() => {
      // set the attribute here so the new snapshot already has the new theme; next-themes stores the choice
      document.documentElement.setAttribute('data-theme', next);
      document.documentElement.style.colorScheme = next;
      setTheme(next);
    });
    sweep.ready.then(() => {
      // the icons and the edge start on the same frame
      layer.current?.setAttribute('data-go', '');
      const end = Math.max(...list.map((d) => d.d + d.t));
      const w = innerWidth, h = innerHeight;
      document.documentElement.animate(
        Array.from({ length: FRAMES + 1 }, (_, i) => ({ clipPath: outline(list, (end * i) / FRAMES, w, h) })),
        { duration: end * 1000, fill: 'both', pseudoElement: '::view-transition-new(root)' },
      );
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
        <div ref={layer} className={s.rain} aria-hidden="true">
          {drops.map((d, i) => (
            <span key={i} className={s.lane} data-tone={rain[d.icon].tone} style={{ '--x': `${d.x}%`, '--d': `${d.d}s`, '--t': `${d.t}s`, '--r': `${d.r}deg`, '--z': d.z } as CSSProperties}>
              <i className={s.trail} />
              <span className={s.drop}>{rain[d.icon].icon}</span>
            </span>
          ))}
        </div>,
        document.body,
      )}
    </>
  );
}
