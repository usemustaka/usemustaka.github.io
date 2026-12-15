import type { IconName } from '@/components/Icon';
import { questionGroups } from '@/components/home/Questions';
import { catalogue } from './catalogue';
import { L, href, type Lang } from './i18n';
import { CONNECTED, LINKS, MODULES, type Tone } from './site';

/** One thing the site search can find: a title, a line under it, where it goes, and its kind. */
export type Hit = { t: string; s: string; url: string; icon: IconName; tone?: Tone; k: string };

/** Everything on the site worth finding, built at build time from the same data the pages render. */
export function searchIndex(lang: Lang): Hit[] {
  const features = href(lang, 'features');
  const integrations = href(lang, 'integrations');
  const kind = {
    page: L(lang, 'Halaman', 'Page'),
    feature: L(lang, 'Fitur', 'Feature'),
    preset: 'Preset',
    catalogue: L(lang, 'Katalog', 'Catalogue'),
    integration: L(lang, 'Integrasi', 'Integration'),
    question: L(lang, 'Tanya jawab', 'Question'),
  };

  const pages: Hit[] = [
    { t: L(lang, 'Beranda', 'Home'), s: L(lang, 'Data dan pekerjaan Anda di satu tempat', 'Your data and your work in one place'), url: href(lang, 'index'), icon: 'solar:home-2-bold-duotone', tone: 'slate', k: kind.page },
    { t: L(lang, 'Semua fitur', 'All features'), s: L(lang, 'Setiap bagian Mustaka dan cara kerjanya', 'Every part of Mustaka and how it works'), url: features, icon: 'solar:widget-4-bold-duotone', tone: 'indigo', k: kind.page },
    { t: L(lang, 'Integrasi', 'Integrations'), s: L(lang, 'Email, webhook, dan layanan lain', 'Email, webhooks, and other services'), url: integrations, icon: 'solar:plug-circle-bold-duotone', tone: 'blue', k: kind.page },
    { t: L(lang, 'Harga', 'Pricing'), s: L(lang, 'Cloud, server sendiri, atau Enterprise', 'Cloud, your own server, or Enterprise'), url: href(lang, 'index', '#pricing'), icon: 'solar:wallet-money-bold-duotone', tone: 'amber', k: kind.page },
    { t: L(lang, 'Privasi dan keamanan', 'Privacy and security'), s: L(lang, 'Cloud, server sendiri, Enterprise, siapa melihat apa', 'Cloud, your own server, Enterprise, who sees what'), url: href(lang, 'privacy'), icon: 'solar:shield-keyhole-bold-duotone', tone: 'teal', k: kind.page },
    { t: L(lang, 'Kebijakan Privasi', 'Privacy Policy'), s: L(lang, 'Dokumen hukum', 'Legal document'), url: href(lang, 'privacy-policy'), icon: 'solar:document-text-bold-duotone', tone: 'slate', k: kind.page },
    { t: L(lang, 'Ketentuan Layanan', 'Terms of Service'), s: L(lang, 'Dokumen hukum', 'Legal document'), url: href(lang, 'legal'), icon: 'solar:document-text-bold-duotone', tone: 'slate', k: kind.page },
    { t: 'Docs', s: L(lang, 'Panduan lengkap memakai Mustaka', 'The full guide to using Mustaka'), url: LINKS.docs, icon: 'solar:book-bookmark-bold-duotone', tone: 'blue', k: kind.page },
    { t: L(lang, 'Minta demo', 'Request a demo'), s: LINKS.email, url: LINKS.demo, icon: 'solar:letter-bold-duotone', tone: 'green', k: kind.page },
  ];

  const modules: Hit[] = MODULES.map((m) => ({ t: L(lang, m.name.id, m.name.en), s: L(lang, m.short.id, m.short.en), url: `${features}#${m.slug}`, icon: m.icon, tone: m.tone, k: kind.feature }));

  const presets: Hit[] = [
    { t: L(lang, 'Preset Kepegawaian', 'HR preset'), s: L(lang, 'Data karyawan, cuti, dan absensi', 'Employees, leave, and attendance'), url: `${features}#presets`, icon: 'solar:case-round-bold-duotone', tone: 'orange', k: kind.preset },
    { t: L(lang, 'Preset Sekolah', 'School preset'), s: L(lang, 'Siswa, pegawai, kelas, dan perizinan', 'Students, staff, classes, and permissions'), url: `${features}#presets`, icon: 'solar:square-academic-cap-bold-duotone', tone: 'blue', k: kind.preset },
  ];

  const soon = L(lang, 'menyusul', 'coming soon');
  const rows: Hit[] = catalogue().flatMap((g) => g.rows.map((r) => ({
    t: L(lang, r.id, r.en),
    s: L(lang, g.id, g.en) + (r.status === 'Menyusul' ? `, ${soon}` : ''),
    url: `${features}#catalogue`,
    icon: g.icon,
    tone: g.tone,
    k: kind.catalogue,
  })));

  const built: Hit[] = [
    { t: 'Email (SMTP)', s: L(lang, 'Bawaan', 'Built in'), url: integrations, icon: 'solar:letter-bold-duotone', tone: 'blue', k: kind.integration },
    { t: 'Resend', s: L(lang, 'Bawaan', 'Built in'), url: integrations, icon: 'logos:resend-icon', k: kind.integration },
    { t: 'Webhook', s: L(lang, 'Bawaan', 'Built in'), url: integrations, icon: 'logos:webhooks', k: kind.integration },
    { t: 'HTTP Request', s: L(lang, 'Bawaan', 'Built in'), url: integrations, icon: 'solar:global-bold-duotone', tone: 'teal', k: kind.integration },
  ];
  const connected: Hit[] = CONNECTED.map((c) => ({ t: c.name, s: L(lang, 'Lewat HTTP Request atau Webhook', 'Through HTTP Request or Webhook'), url: integrations, icon: c.icon, k: kind.integration }));

  const questions: Hit[] = questionGroups(lang).flatMap((g) => g.items.map((i) => ({ t: i.q, s: i.a, url: href(lang, 'index', '#questions'), icon: g.icon, tone: g.tone, k: kind.question })));

  return [...pages, ...modules, ...presets, ...built, ...connected, ...questions, ...rows];
}
