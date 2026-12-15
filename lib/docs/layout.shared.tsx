import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { uiTranslations } from 'fumadocs-ui/i18n';
import { Logo } from '@/components/docs/logo';
import { i18n, localizeHref } from './i18n';
import { appName, siteRepo } from './shared';

/** UI strings: English is built in, Bahasa Indonesia is added here. */
export const translations = i18n
  .translations()
  .extend(uiTranslations())
  .add({
    en: { displayName: 'English' },
    id: {
      displayName: 'Bahasa Indonesia',
      'Search(search trigger)': 'Cari',
      'Search(search dialog)': 'Cari',
      'Open Search(search trigger)(aria-label)': 'Buka pencarian',
      'Close Search(search dialog)(aria-label)': 'Tutup pencarian',
      'No results found(search dialog)': 'Tidak ada hasil',
      'Search failed(search dialog)': 'Pencarian gagal',
      'Search failed, showing results for {query}(search dialog)': 'Pencarian gagal, menampilkan hasil untuk {query}',
      'On this page(table of contents)': 'Di halaman ini',
      'No Headings(table of contents)': 'Tidak ada judul',
      'Table of Contents(inline table of contents)': 'Daftar isi',
      'Next Page(pagination)': 'Berikutnya',
      'Previous Page(pagination)': 'Sebelumnya',
      'Last updated on(page footer)': 'Terakhir diperbarui',
      'Edit on GitHub(edit page)': 'Ubah di GitHub',
      'Choose a language(language switcher)': 'Pilih bahasa',
      'Language(language switcher)': 'Bahasa',
      'Theme(site menu)': 'Tema',
      'Light(theme switcher)(aria-label)': 'Terang',
      'Dark(theme switcher)(aria-label)': 'Gelap',
      'System(theme switcher)(aria-label)': 'Sistem',
      'Copy Markdown(page actions)': 'Salin Markdown',
      'Copied Markdown(page actions)': 'Markdown disalin',
      'Open(page actions)': 'Buka',
      'Open in GitHub(page actions)': 'Buka di GitHub',
      'Open in ChatGPT(page actions)': 'Buka di ChatGPT',
      'Open in Claude(page actions)': 'Buka di Claude',
      'Open in Cursor(page actions)': 'Buka di Cursor',
      'Copy Text(code block)(aria-label)': 'Salin',
      'Copied Text(code block)(aria-label)': 'Disalin',
      'Copy Anchor Link(heading anchor)(aria-label)': 'Salin tautan',
      'Copied Anchor Link(heading anchor)(aria-label)': 'Tautan disalin',
      'Copy Link(accordion)(aria-label)': 'Salin tautan',
      'Copied Link(accordion)(aria-label)': 'Tautan disalin',
      'Open Sidebar(sidebar)(aria-label)': 'Buka sidebar',
      'Close Sidebar(sidebar)(aria-label)': 'Tutup sidebar',
      'Collapse Sidebar(sidebar)(aria-label)': 'Ciutkan sidebar',
      'Show Sidebar(sidebar)': 'Tampilkan sidebar',
      'Hide Sidebar(sidebar)': 'Sembunyikan sidebar',
      'Skip to Content(skip link)': 'Langsung ke isi',
      'Page Not Found(404 not found page)': 'Halaman tidak ditemukan',
      'Back to Home(404 not found page)': 'Kembali ke beranda',
      'The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.(404 not found page)':
        'Halaman yang Anda cari mungkin sudah dihapus, berganti nama, atau sementara tidak tersedia.',
    },
  });

export function baseOptions(lang: string): BaseLayoutProps {
  // no `i18n` option: the layout reads the languages from the RootProvider, and the i18n config holds functions that cannot cross to client components
  return {
    nav: {
      title: (
        <>
          <Logo className="h-4 w-auto" />
          <span className="font-heading font-semibold">{appName}</span>
          <span className="text-fd-muted-foreground font-normal">Docs</span>
        </>
      ),
      url: localizeHref('/docs', lang),
    },
    // the docs are part of the product site: one link back to its home page
    links: [{ text: lang === 'en' ? 'Mustaka site' : 'Situs Mustaka', url: lang === 'en' ? '/en/' : '/', active: 'none' }],
    githubUrl: siteRepo,
  };
}
