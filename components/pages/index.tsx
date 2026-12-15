import type { Metadata } from 'next';
import { Home } from '@/components/home/Home';
import { SitePage } from '@/components/Shell';
import type { Lang } from '@/lib/i18n';
import { featuresMeta, homeMeta, integrationsMeta, legalMeta, privacyMeta, privacyPolicyMeta } from '@/lib/meta';
import { Features } from './Features';
import { Integrations } from './Integrations';
import { LegalPage } from './LegalPage';
import { Privacy } from './Privacy';

export const SUBPAGES = ['features', 'integrations', 'privacy', 'privacy-policy', 'legal'];

export function pageMeta(lang: Lang, page: string): Metadata {
  if (page === 'features') return featuresMeta(lang);
  if (page === 'integrations') return integrationsMeta(lang);
  if (page === 'privacy') return privacyMeta(lang);
  if (page === 'privacy-policy') return privacyPolicyMeta(lang);
  if (page === 'legal') return legalMeta(lang);
  return homeMeta(lang);
}

function Body({ lang, page }: { lang: Lang; page: string }) {
  if (page === 'features') return <Features lang={lang} />;
  if (page === 'integrations') return <Integrations lang={lang} />;
  if (page === 'privacy') return <Privacy lang={lang} />;
  if (page === 'privacy-policy') return <LegalPage lang={lang} doc="privacy" />;
  if (page === 'legal') return <LegalPage lang={lang} doc="terms" />;
  return <Home lang={lang} />;
}

export function Page({ lang, page }: { lang: Lang; page: string }) {
  return (
    <SitePage lang={lang} page={page}>
      <Body lang={lang} page={page} />
    </SitePage>
  );
}
