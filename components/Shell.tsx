import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import type { Lang } from '@/lib/i18n';
import { Behaviours } from './Behaviours';
import { Footer } from './Footer';
import { Header } from './Header';

const CSS = [
  'system.css', 'ui/cards.css', 'motion/motion.css', 'backgrounds/backgrounds.css', 'layout/layout.css', 'icons/icon.css',
  'ui/base.css', 'ui/window/fragment.css', 'ui/checklist/fragment.css', 'ui/notify/fragment.css', 'ui/stat/fragment.css',
  'ui/toggles/fragment.css', 'diagrams/diagram.css',
];
// Classes on <html> before the first paint: entrance, hero animation (unless reduced motion), motion safety net.
const BOOT = "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);"
  + "if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('hero-anim')";
const BOOT_AFTER = "document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)";

// content hash of a file in public/assets, so browsers never keep an old copy after a deploy
const hash = (file: string) => createHash('sha1').update(readFileSync(path.join(process.cwd(), 'public/assets', file))).digest('hex').slice(0, 8);

export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#eef0f3' };

export const siteMetadata: Metadata = {
  icons: { icon: { url: '/favicon.svg', type: 'image/svg+xml' } },
  other: { 'site-kind': 'software', 'page-type': 'software' },
};

export function Shell({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={lang} data-type="software" data-radius="soft" data-buttons="tonal" data-motion="" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Albert+Sans:wght@400..700&family=Caveat:wght@500&family=DM+Mono:wght@400;500&display=swap" />
        {CSS.map((f) => <link key={f} rel="stylesheet" href={`/assets/${f}`} />)}
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
        <script src="/assets/backgrounds/backgrounds.js" />
        <script dangerouslySetInnerHTML={{ __html: BOOT_AFTER }} />
        <link rel="modulepreload" href="/assets/moments/moments.js" />
        <link rel="modulepreload" href="/assets/moments/lib.js" />
        <link rel="modulepreload" href="/assets/moments/liquid-type/moment.js" />
        <link rel="stylesheet" href={`/assets/site.css?v=${hash('site.css')}`} />
      </head>
      <body>
        {children}
        <Behaviours version={hash('site.js')} />
      </body>
    </html>
  );
}

/** Header, the page's main content, and the footer with the closing call to action. */
export function SitePage({ lang, page, children }: { lang: Lang; page: string; children: ReactNode }) {
  return (
    <>
      <Header lang={lang} page={page} />
      <main id="top">{children}</main>
      <Footer lang={lang} />
    </>
  );
}
