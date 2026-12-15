import type { Metadata } from 'next';
import { href, L, type Lang } from './i18n';

export function meta(lang: Lang, page: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    openGraph: { type: 'website', title, description, locale: L(lang, 'id_ID', 'en_GB') },
    twitter: { card: 'summary' },
    alternates: { canonical: href(lang, page), languages: { id: href('id', page), en: href('en', page) } },
  };
}

export const homeMeta = (lang: Lang) => meta(lang, 'index',
  L(lang, 'Mustaka: data dan pekerjaan Anda di satu tempat', 'Mustaka: your data and your work in one place'),
  L(lang,
    'Tabel, formulir, persetujuan, tugas, dan laporan dalam satu aplikasi, dengan Asisten AI opsional. Data tetap milik Anda, di server sendiri atau Mustaka Cloud.',
    'Tables, forms, approvals, tasks, and reports in one app, with an optional AI assistant. Your data stays yours, on your server or Mustaka Cloud.'));

export const featuresMeta = (lang: Lang) => meta(lang, 'features',
  L(lang, 'Fitur Mustaka: data, workflow, formulir, tugas, dasbor, Asisten AI', 'Mustaka features: data, workflow, forms, tasks, dashboards, AI Assistant'),
  L(lang,
    'Lihat cara kerja setiap bagian Mustaka, preset siap pakai, dan katalog fitur lengkap.',
    'See how every part of Mustaka works, the ready-made presets, and the full feature catalogue.'));

export const integrationsMeta = (lang: Lang) => meta(lang, 'integrations',
  L(lang, 'Integrasi Mustaka: email, webhook, dan layanan yang Anda pakai', 'Mustaka integrations: email, webhooks, and the tools you use'),
  L(lang,
    'Kirim email, terima data dari aplikasi lain, dan hubungkan Mustaka dengan layanan yang sudah Anda pakai.',
    'Send email, receive data from other apps, and connect Mustaka to the tools you already use.'));

export const privacyMeta = (lang: Lang) => meta(lang, 'privacy',
  L(lang, 'Privasi dan keamanan Mustaka', 'Mustaka privacy and security'),
  L(lang, 'Di Mustaka Cloud, di server sendiri, atau untuk banyak unit: data tetap milik Anda, dan Anda yang menentukan siapa melihat apa.', 'On Mustaka Cloud, on your own server, or across many units: your data stays yours, and you decide who sees what.'));

export const privacyPolicyMeta = (lang: Lang) => meta(lang, 'privacy-policy',
  L(lang, 'Kebijakan Privasi Mustaka', 'Mustaka Privacy Policy'),
  L(lang, 'Bagaimana Mustaka mengumpulkan, memakai, menyimpan, dan melindungi data Anda.', 'How Mustaka collects, uses, stores, and protects your data.'));

export const legalMeta = (lang: Lang) => meta(lang, 'legal',
  L(lang, 'Ketentuan Layanan Mustaka', 'Mustaka Terms of Service'),
  L(lang, 'Ketentuan penggunaan Mustaka Cloud dan lisensi Mustaka Self-host.', 'The terms for using Mustaka Cloud and the Mustaka Self-host licence.'));
