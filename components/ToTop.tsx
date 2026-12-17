'use client';

import type { ReactNode } from 'react';
import s from './ToTop.module.css';

/** The floating back-to-top button. Its ring fills with how far the page has scrolled, and it fades in once the
    page has moved; both are scroll-driven CSS (ToTop.module.css), so the only script is the click. The page's
    scroll-behavior (globals.css) makes the trip smooth, or instant with reduced motion. The icon is drawn on the
    server and passed in, so the icon sets stay out of the client bundle. */
export function ToTop({ label, icon }: { label: string; icon: ReactNode }) {
  return (
    <button type="button" className={s.top} aria-label={label} title={label} onClick={() => window.scrollTo({ top: 0 })}>
      <svg className={s.ring} viewBox="0 0 48 48" aria-hidden="true">
        <circle className={s.track} cx="24" cy="24" r="22" />
        <circle className={s.progress} cx="24" cy="24" r="22" pathLength="100" />
      </svg>
      {/* two copies of the arrow: on hover the first slides out at the top and the second rises in from below */}
      <span className={s.arrow} aria-hidden="true">
        <span>{icon}</span>
        <span>{icon}</span>
      </span>
    </button>
  );
}
