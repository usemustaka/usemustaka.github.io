import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Figtree } from 'next/font/google';
import type { ReactNode } from 'react';
import '@/app/globals.css';
import { href, L, type Lang } from '@/lib/i18n';
import { ogImage, PAGES, SITE } from '@/lib/meta';
import { LINKS, MODULES } from '@/lib/site';
import { questionGroups } from './home/Questions';
import { Footer } from './Footer';
import { Header } from './Header';
import { Icon } from './Icon';
import { Reveal } from './Reveal';
import { ThemeProvider } from './Theme';
import { ToTop } from './ToTop';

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
  applicationName: 'Mustaka',
  creator: 'Mustaka',
  publisher: 'Mustaka',
  category: 'technology',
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

/** What search engines and answer engines read about a page. Every page: itself (WebPage) and, below home, where it
    sits (BreadcrumbList). Home adds the company, the site, the product with its modules, and the questions and
    answers (FAQPage), so an assistant can quote them. */
function StructuredData({ lang, page }: { lang: Lang; page: string }) {
  const c = PAGES[page] ?? PAGES.index;
  const url = SITE + href(lang, page);
  const name = L(lang, c.title.id, c.title.en);
  const crumbs = page === 'index' ? null : {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Mustaka', item: SITE + href(lang, 'index') },
      { '@type': 'ListItem', position: 2, name: L(lang, c.headline.id, c.headline.en), item: url },
    ],
  };
  const graph: object[] = [
    {
      '@type': 'WebPage',
      '@id': `${url}#page`,
      url,
      name,
      description: L(lang, c.description.id, c.description.en),
      inLanguage: lang,
      isPartOf: { '@id': `${SITE}/#site` },
      about: { '@id': `${SITE}/#app` },
      primaryImageOfPage: SITE + ogImage(lang, page),
      ...(crumbs && { breadcrumb: { '@id': crumbs['@id'] } }),
    },
    ...(crumbs ? [crumbs] : []),
  ];
  if (page === 'index') {
    const home = PAGES.index;
    graph.push(
      { '@type': 'Organization', '@id': `${SITE}/#org`, name: 'Mustaka', url: `${SITE}/`, logo: `${SITE}/favicon.svg`, email: LINKS.email },
      { '@type': 'WebSite', '@id': `${SITE}/#site`, name: 'Mustaka', url: `${SITE}/`, inLanguage: ['id', 'en'], publisher: { '@id': `${SITE}/#org` } },
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE}/#app`,
        name: 'Mustaka',
        url,
        description: L(lang, home.description.id, home.description.en),
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        // the modules, each with its one-line promise (lib/site.ts); no prices, the brief claims none
        featureList: MODULES.map((m) => `${L(lang, m.name.id, m.name.en)}: ${L(lang, m.short.id, m.short.en)}`),
        image: SITE + ogImage(lang, 'index'),
        publisher: { '@id': `${SITE}/#org` },
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#questions`,
        mainEntity: questionGroups(lang).flatMap((g) => g.items).map((i) => ({
          '@type': 'Question',
          name: i.q,
          acceptedAnswer: { '@type': 'Answer', text: i.a.replaceAll('\n\n', ' ') },
        })),
      },
    );
  }
  const data = { '@context': 'https://schema.org', '@graph': graph };
  // JSON in a script tag: escape "<" so no text in it can close the tag
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

/** Header, the page's main content, and the footer. */
export function SitePage({ lang, page, children }: { lang: Lang; page: string; children: ReactNode }) {
  return (
    <>
      <StructuredData lang={lang} page={page} />
      <Header lang={lang} page={page} />
      <main id="main">{children}</main>
      <Footer lang={lang} page={page} />
      <ToTop label={L(lang, 'Kembali ke atas', 'Back to top')} icon={<Icon name="solar:arrow-up-linear" size={20} />} />
      <Reveal />
    </>
  );
}
