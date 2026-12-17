import type { IconName } from '@/components/Icon';
import { L, type Lang } from '@/lib/i18n';
import { LINKS, type Tone } from '@/lib/site';

/** The three ways to run Mustaka: the pricing cards and the closing call to action both read them. */
export function getPlans(lang: Lang) {
  return [
    {
      icon: 'solar:cloud-bold-duotone' as IconName,
      tone: 'blue' as Tone,
      name: 'Cloud',
      featured: true,
      d: L(lang, 'Mulai tanpa memasang apa pun.', 'Start without installing anything.'),
      items: [
        L(lang, 'Kami urus server, pembaruan, dan cadangan', 'We run the servers, updates, and backups'),
        L(lang, 'Semua fitur Mustaka', 'Every Mustaka feature'),
        L(lang, 'Asisten AI opsional', 'Optional AI assistant'),
        L(lang, 'Masuk dari mana saja', 'Sign in from anywhere'),
      ],
      cta: { label: L(lang, 'Minta demo', 'Request a demo'), url: LINKS.demo },
    },
    {
      icon: 'solar:server-square-bold-duotone' as IconName,
      tone: 'violet' as Tone,
      name: 'Self-host',
      d: L(lang, 'Pasang di server Anda sendiri.', 'Run it on your own server.'),
      items: [
        L(lang, 'Data tidak pernah keluar dari server Anda', 'Your data never leaves your server'),
        L(lang, 'Pemasangan dengan satu perintah', 'Installs with one command'),
        L(lang, 'Cadangan harian dan pembaruan yang aman', 'Daily backups and safe updates'),
        L(lang, 'Pakai domain sendiri', 'Use your own domain'),
      ],
      cta: { label: L(lang, 'Minta penawaran', 'Request a quote'), url: L(lang, LINKS.quote.id, LINKS.quote.en) },
    },
    {
      icon: 'solar:buildings-2-bold-duotone' as IconName,
      tone: 'orange' as Tone,
      name: 'Enterprise',
      d: L(lang, 'Untuk organisasi dengan banyak unit.', 'For organisations with many units.'),
      items: [
        L(lang, 'Banyak unit dalam satu sistem', 'Many units in one system'),
        L(lang, 'Cloud atau server sendiri', 'Cloud or your own server'),
        L(lang, 'Kebutuhan khusus dibahas bersama', 'Special needs worked out together'),
        L(lang, 'Dukungan langsung lewat email', 'Direct support by email'),
      ],
      cta: { label: L(lang, 'Hubungi kami', 'Contact us'), url: `mailto:${LINKS.email}` },
    },
  ];
}
