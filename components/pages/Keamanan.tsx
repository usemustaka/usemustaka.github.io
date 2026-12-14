import { SECURITY } from '@/lib/content';
import { L, href, type Lang } from '@/lib/i18n';
import { meta } from '@/lib/meta';
import { Check, DemoButton, PageHero } from './common';

export const keamananMeta = (lang: Lang) => meta('keamanan',
  L(lang, 'Keamanan Mustaka: RLS, enkripsi, Log, cadangan, dan pembaruan', 'Mustaka security: RLS, encryption, Log, backups, and updates'),
  L(lang, 'Isolasi data per organisasi dengan PostgreSQL RLS, kredensial AES-256-GCM, Log tulis-saja, 2FA, cadangan harian, dan pembaruan dengan rollback.',
    'Per-organisation isolation with PostgreSQL RLS, AES-256-GCM credentials, an append-only Log, 2FA, daily backups, and updates with rollback.'));

export function Keamanan({ lang }: { lang: Lang }) {
  const d = SECURITY[lang];
  return (
    <>
      <PageHero
        pill={L(lang, 'Keamanan', 'Security')}
        title={L(lang, 'Aman karena strukturnya, bukan karena janji', 'Secure by structure, not by promise')}
        lead={L(lang, 'Anda bisa menjelaskan ke auditor siapa mengubah apa, kapan, dan dari mana.', 'You can tell an auditor who changed what, when, and from where.')}
      >
        <DemoButton lang={lang} />
        <a className="btn btn--secondary" href={href(lang, 'fitur', '#g3')}>{L(lang, 'Lihat fitur akses', 'See access features')}</a>
      </PageHero>
      <section className="section sec-auto" id="klaim" aria-labelledby="klaim-h">
        <div className="wrap">
          <div className="center-head"><h2 id="klaim-h">{L(lang, 'Tujuh hal yang ditegakkan sistem', 'Seven things the system enforces')}</h2></div>
          <ul className="claims">{d.claims.map(([a, b]) => <li key={a}><b>{a}</b><span>{b}</span></li>)}</ul>
        </div>
      </section>
      <section className="section sec-auto" id="operasional" aria-labelledby="ops-h">
        <div className="wrap">
          <div className="grid grid--top">
            <div className="span-5 stack-5">
              <h2 id="ops-h">{L(lang, 'Operasional dan kepemilikan', 'Operations and ownership')}</h2>
              <p>{L(lang, 'Data tetap di server Anda. Cadangan dan pemulihan bagian dari produk.', 'Data stays on your server. Backups and restores are part of the product.')}</p>
            </div>
            <ul className="ops span-6 start-7">{d.ops.map((o) => <li key={o}><Check /><span>{o}</span></li>)}</ul>
          </div>
          <div className="pipe-card">
            <p className="pipe-card__title">{L(lang, 'Satu skrip pembaruan, dengan rollback bila gagal', 'One update script, rolled back on failure')}</p>
            <ol className="pipe">{d.pipe.map((p, i) => <li key={p}><span className="pipe__n">{i + 1}</span>{p}</li>)}</ol>
          </div>
        </div>
      </section>
    </>
  );
}
