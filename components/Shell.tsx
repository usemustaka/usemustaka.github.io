import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { loadPage, v, type Lang } from '@/lib/page';

const CSS = [
  'assets/system.css', 'assets/ui/cards.css', 'assets/motion/motion.css', 'assets/backgrounds/backgrounds.css',
  'assets/layout/layout.css', 'assets/icons/icon.css', 'assets/ui/base.css', 'assets/ui/window/fragment.css',
  'assets/ui/checklist/fragment.css', 'assets/ui/notify/fragment.css', 'assets/ui/stat/fragment.css',
  'assets/ui/toggles/fragment.css', 'assets/diagrams/diagram.css',
];
const MODULES = ['assets/system.js', 'assets/motion/motion.js', 'assets/layout/layout.js', 'assets/diagrams/mount.js'];
// Set classes on <html> before the first paint, as the static pages did.
const BOOT = [
  "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)",
  "if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('hero-anim')",
];
const BOOT_AFTER = "document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)";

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
        {CSS.map((href) => <link key={href} rel="stylesheet" href={`/${href}`} />)}
        {BOOT.map((js) => <script key={js} dangerouslySetInnerHTML={{ __html: js }} />)}
        <script src="/assets/backgrounds/backgrounds.js" />
        <script dangerouslySetInnerHTML={{ __html: BOOT_AFTER }} />
        <link rel="modulepreload" href="/assets/moments/moments.js" />
        <link rel="modulepreload" href="/assets/moments/lib.js" />
        <link rel="modulepreload" href="/assets/moments/liquid-type/moment.js" />
        <link rel="stylesheet" href={v('assets/site.css')} />
      </head>
      <body>
        {children}
        {MODULES.map((src) => <script key={src} type="module" src={`/${src}`} />)}
        <script src={v('assets/site.js')} defer />
      </body>
    </html>
  );
}

// One page of content/: header, main and footer as the generator wrote them.
// The assets/ scripts change this markup before React hydrates; React leaves it as it is, so the warning is muted.
export function Page({ lang, name }: { lang: Lang; name: string }) {
  return <div style={{ display: 'contents' }} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: loadPage(lang, name).body }} />;
}
