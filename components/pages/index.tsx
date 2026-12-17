import { Home } from '@/components/home/Home';
import { SitePage } from '@/components/Shell';
import type { Lang } from '@/lib/i18n';
import { Features } from './Features';
import { LegalPage } from './LegalPage';
import { Privacy } from './Privacy';

export { pageMeta } from '@/lib/meta';
export const SUBPAGES = ['features', 'privacy', 'privacy-policy', 'legal'];

function Body({ lang, page }: { lang: Lang; page: string }) {
  if (page === 'features') return <Features lang={lang} />;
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
