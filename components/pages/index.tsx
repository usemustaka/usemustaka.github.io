import type { Metadata } from 'next';
import { Access } from '@/components/home/Access';
import { Comparison } from '@/components/home/Comparison';
import { Faq } from '@/components/home/Faq';
import { Hero } from '@/components/home/Hero';
import { HowItWorks } from '@/components/home/HowItWorks';
import { Install } from '@/components/home/Install';
import { Integrations } from '@/components/home/Integrations';
import { Presets } from '@/components/home/Presets';
import { Problem } from '@/components/home/Problem';
import { SitePage } from '@/components/Shell';
import type { Lang } from '@/lib/i18n';
import { homeMeta } from '@/lib/meta';
import { Fitur, fiturMeta } from './Fitur';
import { Keamanan, keamananMeta } from './Keamanan';
import { Preset, presetMeta } from './Preset';
import { Sector, sectorMeta } from './Sector';

export const SUBPAGES = ['fitur', 'keamanan', 'preset-sekolah', 'preset-kepegawaian', 'untuk-pesantren', 'untuk-yayasan'];

export function pageMeta(lang: Lang, page: string): Metadata {
  if (page === 'index') return homeMeta(lang);
  if (page === 'fitur') return fiturMeta(lang);
  if (page === 'keamanan') return keamananMeta(lang);
  if (page.startsWith('preset-')) return presetMeta(lang, page);
  return sectorMeta(lang, page);
}

function Body({ lang, page }: { lang: Lang; page: string }) {
  if (page === 'index') {
    return (
      <>
        <Hero lang={lang} />
        <Problem lang={lang} />
        <HowItWorks lang={lang} />
        <Integrations lang={lang} />
        <Comparison lang={lang} />
        <Access lang={lang} />
        <Presets lang={lang} />
        <Install lang={lang} />
        <Faq lang={lang} />
      </>
    );
  }
  if (page === 'fitur') return <Fitur lang={lang} />;
  if (page === 'keamanan') return <Keamanan lang={lang} />;
  if (page.startsWith('preset-')) return <Preset lang={lang} page={page} />;
  return <Sector lang={lang} page={page} />;
}

export function Page({ lang, page }: { lang: Lang; page: string }) {
  return (
    <SitePage lang={lang} page={page}>
      <Body lang={lang} page={page} />
    </SitePage>
  );
}
