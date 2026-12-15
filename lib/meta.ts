import type { Metadata } from 'next';
import { href, type Lang } from './i18n';

export function meta(page: string, title: string, description: string, og?: { title: string; description: string }): Metadata {
  return {
    title,
    description,
    openGraph: { type: 'website', title: og?.title ?? title, description: og?.description ?? description },
    twitter: { card: 'summary' },
    alternates: { languages: { id: href('id', page), en: href('en', page) } },
  };
}

export const homeMeta = (lang: Lang) => lang === 'en'
  ? meta('index', 'Mustaka: the low-code platform for administrative systems',
    "Build, run, and change your institution's admin system in the browser. Entities, approvals, workflows, dashboards, audit. Closed-source, on your server.",
    { title: 'Mustaka: your admin system, built by you', description: 'Low-code platform for administrative systems. School system included as a Preset. Any institution, no code.' })
  : meta('index', 'Mustaka: platform low-code untuk sistem administrasi lembaga',
    'Rakit, jalankan, dan ubah sistem administrasi lembaga Anda di browser. Entity, persetujuan, workflow, dasbor, audit. Closed-source, di server Anda.',
    { title: 'Mustaka: sistem administrasi yang Anda rakit sendiri', description: 'Platform low-code untuk sistem administrasi. Sistem sekolah tersedia sebagai Preset. Untuk lembaga apa pun, tanpa koding.' });
