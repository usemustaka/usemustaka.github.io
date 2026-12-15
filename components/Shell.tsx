import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Figtree } from 'next/font/google';
import type { ReactNode } from 'react';
import '@/app/globals.css';
import type { Lang } from '@/lib/i18n';
import { Footer } from './Footer';
import { Header } from './Header';
import { ThemeProvider } from './Theme';

const heading = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-bricolage', display: 'swap' });
const body = Figtree({ subsets: ['latin'], variable: '--font-figtree', display: 'swap' });

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0c11' },
  ],
};

export const siteMetadata: Metadata = {
  metadataBase: new URL('https://mustaka.id'),
  icons: { icon: { url: '/favicon.svg', type: 'image/svg+xml' } },
};

/** The root layout of one language: fonts, theme, and the page. */
export function Shell({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={lang} className={`${heading.variable} ${body.variable}`} suppressHydrationWarning>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}

/** Header, the page's main content, and the footer. */
export function SitePage({ lang, page, children }: { lang: Lang; page: string; children: ReactNode }) {
  return (
    <>
      <Header lang={lang} page={page} />
      <main id="main">{children}</main>
      <Footer lang={lang} page={page} />
    </>
  );
}
