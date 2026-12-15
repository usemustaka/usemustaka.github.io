import { SECTORS } from '@/lib/content';
import { L, href, type Lang } from '@/lib/i18n';
import { meta } from '@/lib/meta';
import { DemoButton, Hub, Others, PageHero } from './common';

export const sectorMeta = (lang: Lang, page: string) => {
  const d = SECTORS[page][lang];
  return meta(page, d.title, d.lead);
};

export function Sector({ lang, page }: { lang: Lang; page: string }) {
  const S = SECTORS[page];
  const d = S[lang];
  const names = d.items.map(([t]) => t);
  const spec = {
    layout: 'hub' as const,
    alt: L(lang, `${d.center} di tengah dengan yang bisa dirakit: ${names.join(', ')}.`, `${d.center} in the centre with what can be assembled: ${names.join(', ')}.`),
    center: { label: d.center, icon: 'ui:database' },
    spokes: names.map((label, k) => ({ label, icon: S.icons[k] })),
  };
  return (
    <>
      <PageHero pill={d.pill} title={d.name} lead={d.lead}>
        <DemoButton lang={lang} />
        <a className="btn btn--secondary" href={href(lang, 'fitur')}>{L(lang, 'Lihat semua fitur', 'See all capabilities')}</a>
      </PageHero>
      <section className="section sec-auto" id="rakit" aria-labelledby="rakit-h">
        <div className="wrap">
          <div className="grid grid--top">
            <div className="span-6 sector-side">
              <h2 id="rakit-h">{L(lang, 'Yang bisa Anda rakit', 'What you can assemble')}</h2>
              <p>{L(lang, 'Contoh dari proses yang umum. Semuanya dirakit dari entity, workflow, formulir, dan dasbor; tidak ada kode dan tidak ada Extension.', 'Examples from common processes. Each is assembled from entities, workflows, forms, and dashboards; no code and no extensions.')}</p>
              <ul className="sector-list">
                {d.items.map(([t, x, g]) => (
                  <li key={t}><b>{t}</b><span>{x}</span><a className="link" href={href(lang, 'fitur', `#${g}`)}>{L(lang, 'Fitur terkait', 'Related features')}</a></li>
                ))}
              </ul>
            </div>
            <div className="span-5 start-8 sector-visual">
              <div className="frame frame--dots preset-frame" data-visual="">
                <Hub spec={spec} />
              </div>
            </div>
          </div>
        </div>
      </section>
      <Others lang={lang} current={page} />
    </>
  );
}
