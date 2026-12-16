import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Figtree } from 'next/font/google';
import type { ReactNode } from 'react';
import '@/app/globals.css';
import { href, L, type Lang } from '@/lib/i18n';
import { ogImage, PAGES, SITE } from '@/lib/meta';
import { LINKS } from '@/lib/site';
import { Footer } from './Footer';
import { Header } from './Header';
import { Reveal } from './Reveal';
import { ThemeProvider } from './Theme';

const heading = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-bricolage', display: 'swap' });
const body = Figtree({ subsets: ['latin'], variable: '--font-figtree', display: 'swap' });

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0c0e' },
  ],
};

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE),
  icons: { icon: { url: '/favicon.svg', type: 'image/svg+xml' } },
};

/** The root layout of one language: fonts, theme, and the page. */
export function Shell({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={lang} className={`${heading.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        {/* turns the scroll reveal on before the first paint (see globals.css); no JS, no reveal, nothing hidden */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('reveal')" }} />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}

/** What search engines read about Mustaka: the company, the site, and the product. Home page only. */
function StructuredData({ lang }: { lang: Lang }) {
  const c = PAGES.index;
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Organization', '@id': `${SITE}/#org`, name: 'Mustaka', url: `${SITE}/`, logo: `${SITE}/favicon.svg`, email: LINKS.email },
      { '@type': 'WebSite', '@id': `${SITE}/#site`, name: 'Mustaka', url: `${SITE}/`, inLanguage: ['id', 'en'], publisher: { '@id': `${SITE}/#org` } },
      {
        '@type': 'SoftwareApplication',
        name: 'Mustaka',
        url: SITE + href(lang, 'index'),
        description: L(lang, c.description.id, c.description.en),
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        image: SITE + ogImage(lang, 'index'),
        publisher: { '@id': `${SITE}/#org` },
      },
    ],
  };
  // JSON in a script tag: escape "<" so no text in it can close the tag
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

/** Header, the page's main content, and the footer. */
export function SitePage({ lang, page, children }: { lang: Lang; page: string; children: ReactNode }) {
  return (
    <>
      {page === 'index' && <StructuredData lang={lang} />}
      <Header lang={lang} page={page} />
      <main id="main">{children}</main>
      <Footer lang={lang} page={page} />
      <Reveal />
    </>
  );
}
