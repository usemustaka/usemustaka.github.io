'use client';

import { useEffect } from 'react';

// The page behaviour (nav, motion, diagrams, hero typing) lives in public/assets as plain scripts that change the DOM.
// They load once React has hydrated, so React never meets markup they already changed.
const SCRIPTS = [
  { src: '/assets/system.js', module: true },
  { src: '/assets/motion/motion.js', module: true },
  { src: '/assets/layout/layout.js', module: true },
  { src: '/assets/diagrams/mount.js', module: true },
  { src: '/assets/site.js', module: false },
];

export function Behaviours({ version }: { version: string }) {
  useEffect(() => {
    let cancelled = false;
    (async () => {
      for (const s of SCRIPTS) {
        if (cancelled || document.querySelector(`script[data-behaviour="${s.src}"]`)) continue;
        await new Promise<void>((done) => {
          const el = document.createElement('script');
          el.src = s.module ? s.src : `${s.src}?v=${version}`;
          if (s.module) el.type = 'module';
          el.dataset.behaviour = s.src;
          el.onload = el.onerror = () => done();
          document.body.appendChild(el);
        });
      }
    })();
    return () => { cancelled = true; };
  }, [version]);
  return null;
}
