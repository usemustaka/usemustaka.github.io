import type { ReactNode } from 'react';
import { L, href, type Lang } from '@/lib/i18n';
import { LANDS } from '@/lib/content';

export function PageHero({ pill, title, lead, children }: { pill: string; title: string; lead: string; children?: ReactNode }) {
  return (
    <section className="section sec-auto page-hero" aria-labelledby="page-h">
      <div className="page-hero__card">
        <div className="wrap center-head">
          <span className="pill-label">{pill}</span>
          <h1 id="page-h">{title}</h1>
          <p>{lead}</p>
          {children && <div className="btn-row">{children}</div>}
        </div>
      </div>
    </section>
  );
}

export function DemoButton({ lang }: { lang: Lang }) {
  return (
    <a className="btn btn--primary" href={`mailto:info@sekeco.id?subject=${L(lang, 'Minta%20demo%20Mustaka', 'Mustaka%20demo%20request')}`}>
      {L(lang, 'Minta demo', 'Request a demo')}
    </a>
  );
}

export function Check() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 8.4 2.8 2.8 6.2-6.4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M1 6h9M6.5 2.5 10 6l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
  );
}

export type HubSpec = { layout: 'hub'; alt: string; center: { label: string; icon: string }; spokes: { label: string; icon: string }[] };

/** A hub diagram, drawn by public/assets/diagrams from its spec. */
export function Hub({ spec }: { spec: HubSpec }) {
  return <div className="dg" data-dg-still="" data-diagram={JSON.stringify(spec)} />;
}

/** Cards to the other preset and sector pages. */
export function Others({ lang, current }: { lang: Lang; current: string }) {
  return (
    <section className="section sec-auto" id="lainnya" aria-labelledby="lainnya-h">
      <div className="wrap">
        <div className="center-head">
          <h2 id="lainnya-h">{L(lang, 'Untuk lembaga lain', 'For other institutions')}</h2>
          <p>{L(lang, 'Sekolah hanya Preset pertama. Klinik, toko, perusahaan, yayasan, dan instansi lain memakai mesin yang sama.', 'School is only the first preset. Clinics, shops, companies, foundations, and agencies use the same engine.')}</p>
        </div>
        <div className="others">
          {LANDS.filter((l) => l.page !== current).map((l) => (
            <a key={l.page} className="other" href={href(lang, l.page)}>
              <b>{L(lang, l.id.title, l.en.title)}</b>
              <span>{L(lang, l.id.text, l.en.text)}</span>
              <Arrow />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
