import { PRESETS } from '@/lib/content';
import { L, href, type Lang } from '@/lib/i18n';
import { meta } from '@/lib/meta';
import { DemoButton, Hub, Others, PageHero } from './common';

export const presetMeta = (lang: Lang, page: string) => {
  const d = PRESETS[page][lang];
  return meta(page, L(lang, `${d.name} Mustaka: entity, peran, workflow, dan dasbor`, `Mustaka ${d.name}: entities, roles, workflows, dashboards`), d.lead);
};

export function Preset({ lang, page }: { lang: Lang; page: string }) {
  const P = PRESETS[page];
  const d = P[lang];
  const steps = L(lang,
    [['Diperiksa penuh', 'Seluruh isi preset diperiksa sebelum ada yang ditulis ke instance.'],
      ['Aman dipasang dua kali', 'Memasang ulang tidak membuat entity, peran, atau menu ganda.'],
      ['Bebas diubah', 'Setelah dipasang, semuanya jadi rakitan biasa: tambah field, ubah workflow, ganti dasbor.']],
    [['Checked in full', 'The whole preset is checked before anything is written to the instance.'],
      ['Installable twice', 'Installing again never duplicates entities, roles, or menus.'],
      ['Fully editable', 'Once installed, it is your own assembly: add fields, change workflows, swap dashboards.']]);
  const spec = {
    layout: 'hub' as const,
    alt: L(lang, `${d.name} di tengah dengan entity-nya: ${d.entities.join(', ')}.`, `The ${d.name} in the centre with its entities: ${d.entities.join(', ')}.`),
    center: { label: d.name, icon: 'ui:database' },
    spokes: d.entities.map((label, i) => ({ label, icon: P.icons[i % P.icons.length] })),
  };
  return (
    <>
      <PageHero pill="Preset" title={d.name} lead={d.lead}>
        <DemoButton lang={lang} />
        <a className="btn btn--secondary" href={href(lang, P.other)}>{d.other}</a>
      </PageHero>
      <section className="section sec-auto" id="isi" aria-labelledby="isi-h">
        <div className="wrap">
          <div className="grid grid--top split-pair">
            <div className="span-5 preset-side">
              <h2 id="isi-h">{L(lang, 'Isi preset', 'What it brings')}</h2>
              <p>{L(lang, 'Entity, peran, izin, menu, contoh workflow, formulir, dasbor, dan setelan.', 'Entities, roles, permissions, menus, example workflows, forms, dashboards, and settings.')}</p>
              <ul className="ent-list">{d.entities.map((e) => <li key={e}>{e}</li>)}</ul>
              <dl className="facts">
                <div><dt>{L(lang, 'Peran', 'Roles')}</dt><dd>{d.roles}</dd></div>
                {d.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
              </dl>
            </div>
            <div className="frame frame--dots span-6 start-7 preset-frame" data-visual="">
              <Hub spec={spec} />
            </div>
          </div>
        </div>
      </section>
      <section className="section sec-auto" id="cara" aria-labelledby="cara-h">
        <div className="wrap">
          <div className="center-head">
            <h2 id="cara-h">{L(lang, 'Cara preset dipasang', 'How a preset installs')}</h2>
            <p>{L(lang, 'Preset bisa digabung: pasang Kepegawaian di atas Sekolah, dan entity bersama bertambah field serta izin, tidak pernah ditimpa.', 'Presets compose: install HR on top of School, and shared entities gain fields and permissions instead of being overwritten.')}</p>
          </div>
          <ol className="steps3">{steps.map(([a, b]) => <li key={a}><b>{a}</b><span>{b}</span></li>)}</ol>
        </div>
      </section>
      <Others lang={lang} current={page} />
    </>
  );
}
