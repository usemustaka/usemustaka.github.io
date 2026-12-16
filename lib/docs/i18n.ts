import { defineI18n } from 'fumadocs-core/i18n';

/**
 * Bahasa Indonesia is the default and lives at `/docs/...`; English at `/en/docs/...`.
 * Content: `page.mdx` is Indonesian, `page.en.mdx` its English version; a page without one falls back to Indonesian.
 */
export const i18n = defineI18n({
  defaultLanguage: 'id',
  languages: ['id', 'en'],
  hideLocale: 'default-locale',
  parser: 'dot',
});

export type Locale = (typeof i18n.languages)[number];

/** an absolute `/docs/...` link in the given language */
export function localizeHref(href: string, lang: string): string {
  if (lang === i18n.defaultLanguage || !href.startsWith('/docs')) return href;
  return `/${lang}${href}`;
}
