import { catalogue } from '@/lib/catalogue';
import { L, type Lang } from '@/lib/i18n';
import { meta } from '@/lib/meta';
import { DemoButton, PageHero } from './common';

function counts() {
  const groups = catalogue();
  const total = groups.reduce((n, g) => n + g.rows.length, 0);
  const later = groups.reduce((n, g) => n + g.rows.filter((r) => r.status === 'Menyusul').length, 0);
  return { groups, total, later, now: total - later };
}

export const fiturMeta = (lang: Lang) => {
  const { total } = counts();
  return meta('fitur',
    L(lang, 'Katalog fitur Mustaka: semua fitur dan statusnya', 'Mustaka feature catalogue: every capability and its status'),
    L(lang, `${total} fitur Mustaka dalam 10 kelompok, dari merakit struktur sampai operasional, dengan status Tersedia atau Menyusul.`,
      `${total} Mustaka capabilities in 10 groups, from building the structure to operations, each marked Available or Planned.`));
};

export function Fitur({ lang }: { lang: Lang }) {
  const { groups, total, later, now } = counts();
  const badge = (s: string) => (s === 'Tersedia' ? L(lang, 'Tersedia', 'Available') : L(lang, 'Menyusul', 'Planned'));
  return (
    <>
      <PageHero
        pill={L(lang, 'Katalog fitur', 'Feature catalogue')}
        title={L(lang, 'Semua yang bisa dirakit di Mustaka', 'Everything you can assemble in Mustaka')}
        lead={L(lang, `${now} fitur tersedia hari ini dan ${later} masih dalam rencana. Sebagian fitur masih dalam rencana dan ditandai demikian.`,
          `${now} capabilities available today and ${later} on the roadmap. Some items are on the roadmap; they are marked as such.`)}
      >
        <DemoButton lang={lang} />
      </PageHero>
      <section className="section sec-auto" id="katalog" aria-label={L(lang, 'Daftar fitur', 'Feature list')}>
        <div className="wrap">
          <div className="cat-bar">
            <nav className="chip-row" aria-label={L(lang, 'Kelompok fitur', 'Feature groups')}>
              {groups.map((g) => (
                <a key={g.gid} className="chip-link" href={`#${g.gid}`}>{L(lang, g.id, g.en)}<span>{g.rows.length}</span></a>
              ))}
            </nav>
            <div className="seg" role="group" aria-label={L(lang, 'Saring status', 'Filter by status')} data-filter-for="#katalog">
              <button type="button" aria-pressed="true" data-filter="all">{L(lang, 'Semua', 'All')} <span>{total}</span></button>
              <button type="button" aria-pressed="false" data-filter="Tersedia">{L(lang, 'Tersedia', 'Available')} <span>{now}</span></button>
              <button type="button" aria-pressed="false" data-filter="Menyusul">{L(lang, 'Menyusul', 'Planned')} <span>{later}</span></button>
            </div>
          </div>
          {groups.map((g) => {
            const avail = g.rows.filter((r) => r.status === 'Tersedia').length;
            const planned = g.rows.length - avail;
            return (
              <section key={g.gid} className="fgroup" id={g.gid} aria-labelledby={`${g.gid}-h`}>
                <div className="fgroup__head">
                  <div className="ficons" aria-hidden="true">
                    <span className="fic fic--main"><img data-icon={g.icon} src={`/assets/icons/${g.icon.replace(':', '-')}.svg`} alt="" /></span>
                    <span className="fic fic--num">{g.rows.length}</span>
                    {planned > 0 && <span className="fic fic--later">{planned}</span>}
                  </div>
                  <h2 id={`${g.gid}-h`}>{L(lang, g.id, g.en)}</h2>
                  <p>
                    {`${g.rows.length} ${L(lang, 'fitur', 'features')} · ${avail} ${L(lang, 'tersedia', 'available')}`}
                    {planned > 0 && ` · ${planned} ${L(lang, 'menyusul', 'planned')}`}
                  </p>
                </div>
                <ul className="frows">
                  {g.rows.map((r) => (
                    <li key={r.id} data-status={r.status}>
                      <span>{L(lang, r.id, r.en)}</span>
                      <em className={`badge badge--${r.status === 'Tersedia' ? 'now' : 'later'}`}>{badge(r.status)}</em>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </section>
    </>
  );
}
