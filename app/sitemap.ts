import type { MetadataRoute } from 'next';
import { localizeHref } from '@/lib/docs/i18n';
import { source } from '@/lib/docs/source';
import { href } from '@/lib/i18n';
import { PAGES, SITE } from '@/lib/meta';

export const dynamic = 'force-static';

/** every product page and every docs page, each with its Indonesian and English address */
export default function sitemap(): MetadataRoute.Sitemap {
  const pair = (id: string, en: string, priority: number) => ({
    url: SITE + id,
    lastModified: new Date(),
    priority,
    alternates: { languages: { id: SITE + id, en: SITE + en } },
  });

  const site = Object.keys(PAGES).map((page) => pair(href('id', page), href('en', page), page === 'index' ? 1 : 0.8));
  // /docs itself only redirects, so it is left out; the export serves every page as <route>/index.html, hence the slash
  const docs = source.getPages('id').filter((p) => p.slugs.length)
    .map((p) => pair(`${p.url}/`, `${localizeHref(p.url, 'en')}/`, 0.6));

  return [...site, ...docs];
}
