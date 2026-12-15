export const appName = 'Mustaka';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';

/** this site's repository: handwritten pages live here, under content/docs */
export const siteRepo = 'https://github.com/usemustaka/usemustaka.github.io';
/** the product's repository: the pages copied by scripts/docs-sync.ts come from there */
export const productRepo = 'https://github.com/usemustaka/mustaka';

/** where a page's source lives on GitHub: synced pages carry their path in the product repository */
export function sourceUrl(page: { path: string; data: { source?: string } }) {
  return page.data.source
    ? `${productRepo}/blob/main/${encodeURI(page.data.source)}`
    : `${siteRepo}/blob/main/${encodeURI(`content/docs/${page.path}`)}`;
}

/** `/og/docs/<slugs>/image.png`, with the language first for a page that is not Indonesian */
export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const lang = page.locale && page.locale !== 'id' ? [page.locale] : [];
  const segments = [...lang, ...page.slugs, 'image.png'];

  return { segments, url: `${docsImageRoute}/${segments.join('/')}` };
}

/** the Markdown copy of a page, written at build time by app/llms.mdx */
export function markdownUrl(page: { slugs: string[]; locale?: string }) {
  const lang = page.locale && page.locale !== 'id' ? `/${page.locale}` : '';
  return `/llms.mdx${lang}${docsRoute}/${page.slugs.join('/')}.md`;
}
