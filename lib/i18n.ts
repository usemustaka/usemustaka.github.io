export type Lang = 'id' | 'en';

/** The Indonesian or the English copy of one piece of text. */
export const L = <T,>(lang: Lang, id: T, en: T): T => (lang === 'en' ? en : id);

/** The URL of a page in a language: href('en', 'fitur', '#g3') is /en/fitur/#g3. */
export function href(lang: Lang, page: string, hash = '') {
  const base = lang === 'en' ? '/en/' : '/';
  return (page === 'index' ? base : `${base}${page}/`) + hash;
}
