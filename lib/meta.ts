import type { Metadata } from 'next';
import { href, L, type Lang } from './i18n';

export const SITE = 'https://mustaka.id';

type Text = { id: string; en: string };
/** title and description: the page's <title> and meta description; label and headline: the text on its OG image */
type Copy = { title: Text; description: Text; label: Text; headline: Text };

// title and description of the home page are the brief's (mustaka.md §7); every headline is the page's own <h1>
export const PAGES: Record<string, Copy> = {
  index: {
    title: { id: 'Mustaka: data dan pekerjaan Anda di satu tempat', en: 'Mustaka: your data and your work in one place' },
    description: {
      id: 'Tabel, formulir, persetujuan, tugas, dan laporan dalam satu aplikasi, dengan Asisten AI opsional. Data tetap milik Anda, di server sendiri atau Mustaka Cloud.',
      en: 'Tables, forms, approvals, tasks, and reports in one app, with an optional AI assistant. Your data stays yours, on your server or Mustaka Cloud.',
    },
    label: { id: 'Data milik Anda, sepenuhnya', en: 'Your data, fully yours' },
    headline: { id: 'Data dan pekerjaan Anda, rapi di satu tempat.', en: 'Your data and your work, neatly in one place.' },
  },
  features: {
    title: { id: 'Fitur Mustaka: data, workflow, formulir, tugas, dasbor, Asisten AI', en: 'Mustaka features: data, workflow, forms, tasks, dashboards, AI Assistant' },
    description: {
      id: 'Lihat cara kerja setiap bagian Mustaka, integrasi dengan layanan lain, dan preset siap pakai.',
      en: 'See how every part of Mustaka works, how it connects to other services, and the ready-made presets.',
    },
    label: { id: 'Fitur', en: 'Features' },
    headline: { id: 'Semua yang Anda butuhkan untuk mengelola data dan pekerjaan.', en: 'Everything you need to run your data and your work.' },
  },
  privacy: {
    title: { id: 'Privasi dan keamanan Mustaka', en: 'Mustaka privacy and security' },
    description: {
      id: 'Di Mustaka Cloud, di server sendiri, atau untuk banyak unit: data tetap milik Anda, dan Anda yang menentukan siapa melihat apa.',
      en: 'On Mustaka Cloud, on your own server, or across many units: your data stays yours, and you decide who sees what.',
    },
    label: { id: 'Privasi dan keamanan', en: 'Privacy and security' },
    headline: { id: 'Data Anda, aturan Anda.', en: 'Your data, your rules.' },
  },
  'privacy-policy': {
    title: { id: 'Kebijakan Privasi Mustaka', en: 'Mustaka Privacy Policy' },
    description: {
      id: 'Bagaimana Mustaka mengumpulkan, memakai, menyimpan, dan melindungi data Anda.',
      en: 'How Mustaka collects, uses, stores, and protects your data.',
    },
    label: { id: 'Dokumen hukum', en: 'Legal' },
    headline: { id: 'Kebijakan Privasi', en: 'Privacy Policy' },
  },
  legal: {
    title: { id: 'Ketentuan Layanan Mustaka', en: 'Mustaka Terms of Service' },
    description: {
      id: 'Ketentuan penggunaan Mustaka Cloud dan lisensi Mustaka Self-host.',
      en: 'The terms for using Mustaka Cloud and the Mustaka Self-host licence.',
    },
    label: { id: 'Dokumen hukum', en: 'Legal' },
    headline: { id: 'Ketentuan Layanan', en: 'Terms of Service' },
  },
};

/** the page's share image, drawn at build time by app/og/[lang]/[file] */
export const ogImage = (lang: Lang, page: string) => `/og/${lang}/${page}.png`;

/** the brief's natural keywords (mustaka.md §7), for the home page */
const KEYWORDS: Text[] = [
  { id: 'aplikasi pengelolaan data', en: 'data management app' },
  { id: 'aplikasi persetujuan', en: 'approval app' },
  { id: 'aplikasi produktivitas tim', en: 'team productivity app' },
  { id: 'dasbor bisnis', en: 'business dashboard' },
  { id: 'aplikasi data privat', en: 'private data app' },
  { id: 'self-host', en: 'self-hosted' },
];

export function pageMeta(lang: Lang, page: string): Metadata {
  const c = PAGES[page] ?? PAGES.index;
  const title = L(lang, c.title.id, c.title.en);
  const description = L(lang, c.description.id, c.description.en);
  const image = { url: ogImage(lang, page), width: 1200, height: 630, alt: L(lang, c.headline.id, c.headline.en) };
  return {
    title,
    description,
    ...(page === 'index' && { keywords: KEYWORDS.map((k) => L(lang, k.id, k.en)) }),
    // large previews are allowed, so search results and AI answers can show the share image and a long snippet
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
    openGraph: {
      type: 'website',
      siteName: 'Mustaka',
      url: href(lang, page),
      title,
      description,
      locale: L(lang, 'id_ID', 'en_GB'),
      alternateLocale: L(lang, 'en_GB', 'id_ID'),
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
    alternates: {
      canonical: href(lang, page),
      // Indonesian is the default at /, so it is also what any other language gets
      languages: { id: href('id', page), en: href('en', page), 'x-default': href('id', page) },
    },
  };
}
