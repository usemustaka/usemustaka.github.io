import { RootProvider } from 'fumadocs-ui/provider/next';
import { i18nProvider } from 'fumadocs-ui/i18n';
import { DocsLayout } from 'fumadocs-ui/layouts/notebook';
import { Bricolage_Grotesque, Figtree, Geist_Mono } from 'next/font/google';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@/app/docs.css';
import { baseOptions, translations } from '@/lib/docs/layout.shared';
import { source } from '@/lib/docs/source';
import { appName } from '@/lib/docs/shared';
import type { Locale } from '@/lib/docs/i18n';

export const docsMetadata: Metadata = {
  metadataBase: new URL('https://mustaka.id'),
  title: { template: `%s · ${appName}`, default: `Dokumentasi ${appName}` },
  icons: { icon: { url: '/favicon.svg', type: 'image/svg+xml' } },
};

const figtree = Figtree({ subsets: ['latin'], variable: '--font-sans' });
const bricolage = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-display' });
const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-mono' });

/**
 * The root of the docs pages, one per language (app/(docs) and app/(docs-en)). The docs keep their own
 * <html>, Tailwind and Fumadocs styles apart from the product pages; moving between the two reloads the page.
 * Notebook layout with the title, search, language switch and the section tabs in a navbar across the top.
 */
export function DocsRoot({ lang, children }: { lang: Locale; children: ReactNode }) {
  const { nav, ...base } = baseOptions(lang);
  return (
    <html
      lang={lang}
      className={`${figtree.variable} ${bricolage.variable} ${mono.variable} font-sans antialiased`}
      suppressHydrationWarning
    >
      <body className="flex flex-col min-h-screen">
        {/* GitHub Pages has no server: the search index is a file written at build time (app/api/search) */}
        <RootProvider i18n={i18nProvider(translations, lang)} search={{ options: { type: 'static', api: '/api/search' } }}>
          <DocsLayout {...base} nav={{ ...nav, mode: 'top' }} tabMode="navbar" tree={source.getPageTree(lang)}>
            {children}
          </DocsLayout>
        </RootProvider>
      </body>
    </html>
  );
}
