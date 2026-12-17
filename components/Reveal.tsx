'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

// The blocks that reveal on scroll. A [data-stagger] group reveals its children one after another instead.
const TARGETS = 'main section > .container > *, main > .container > *, footer .container > *, [data-stagger] > *';

/** Marks each block with data-reveal and, the first time it comes into view, data-in. The look lives in
    globals.css; html.reveal (set in <head> before the first paint) turns it on. */
export function Reveal() {
  // Shell lives in the layout, so this stays mounted across client-side navigation: rescan every new page.
  const pathname = usePathname();
  useEffect(() => {
    // a block with its own entrance ([data-entrance], like the Privacy hero) is left alone: two entrances would flicker
    const blocks = [...document.querySelectorAll<HTMLElement>(TARGETS)].filter(
      (el) => !el.hasAttribute('data-stagger') && !el.hasAttribute('data-in') && !el.closest('[data-entrance]'),
    );
    document.querySelectorAll<HTMLElement>('[data-stagger]').forEach((group) => {
      [...group.children].forEach((child, i) => (child as HTMLElement).style.setProperty('--i', String(i)));
    });

    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.setAttribute('data-in', '');
        io.unobserve(e.target);
      }
    }, { threshold: 0.12 }); // no bottom inset: the last lines of the page must still be able to cross it

    for (const el of blocks) {
      el.setAttribute('data-reveal', '');
      io.observe(el);
    }
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
