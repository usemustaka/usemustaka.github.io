import type { CSSProperties } from 'react';
import { Icon, type IconName } from '@/components/Icon';
import { L, type Lang } from '@/lib/i18n';
import { LINKS, type Tone } from '@/lib/site';
import s from './Cta.module.css';
import h from './Hero.module.css';

// the product's icons floating round the edge of the stage, each with a spot, a tilt and its own beat
const TILES: { icon: IconName; tone: Tone; x: string; y: string; r: string }[] = [
  { icon: 'solar:database-bold-duotone', tone: 'blue', x: '7%', y: '16%', r: '-10deg' },
  { icon: 'solar:check-circle-bold', tone: 'green', x: '15%', y: '62%', r: '8deg' },
  { icon: 'solar:clock-circle-bold-duotone', tone: 'amber', x: '4%', y: '82%', r: '-4deg' },
  { icon: 'solar:magic-stick-3-bold-duotone', tone: 'indigo', x: '86%', y: '12%', r: '9deg' },
  { icon: 'solar:pie-chart-2-bold-duotone', tone: 'pink', x: '92%', y: '52%', r: '-8deg' },
  { icon: 'solar:shield-keyhole-bold-duotone', tone: 'teal', x: '80%', y: '80%', r: '5deg' },
];

/** The closing call to action of the home page, in the hero's dotted stage and type. */
export function Cta({ lang }: { lang: Lang }) {
  return (
    <section className={`section ${s.wrap}`} aria-labelledby="cta-title">
      <div className="container">
        <div className={s.stage} data-tone="violet">
          <div className={s.tiles} aria-hidden="true">
            {TILES.map((t, i) => (
              <span key={t.icon} className={s.tile} data-tone={t.tone} style={{ '--x': t.x, '--y': t.y, '--r': t.r, '--d': `${i * -1.3}s` } as CSSProperties}>
                <Icon name={t.icon} size={34} />
              </span>
            ))}
          </div>

          <div className={s.center}>
            <span className={h.badge}>
              <Icon name="solar:shield-keyhole-bold-duotone" size={16} />
              {L(lang, 'Cloud atau server sendiri', 'Cloud or your own server')}
            </span>
            <h2 id="cta-title" className={`${h.title} ${s.title}`}>
              {L(lang, 'Mulai rapikan', 'Start organising')}
              <span className={h.line}>
                <span className={h.pill} aria-hidden="true">
                  <span className={h.chevrons}>
                    <Icon name="solar:alt-arrow-right-bold" size={40} />
                    <Icon name="solar:alt-arrow-right-bold" size={40} />
                    <Icon name="solar:alt-arrow-right-bold" size={40} />
                  </span>
                  <span className={h.knob}>
                    <span className={h.lockOpen}><Icon name="solar:lock-keyhole-minimalistic-unlocked-bold" size={40} /></span>
                    <span className={h.lockShut}><Icon name="solar:lock-keyhole-minimalistic-bold" size={40} /></span>
                  </span>
                </span>
                {L(lang, ' data Anda hari ini.', ' your data today.')}
              </span>
            </h2>
            <p className={h.sub}>
              {L(lang, 'Daftar ke ', 'Sign up for ')}
              <mark className={h.markSoft}>Mustaka Cloud</mark>
              {L(lang, ', atau ', ', or ')}
              <mark className={h.markDark}>{L(lang, 'minta demo', 'request a demo')}</mark>
              {L(lang, ' untuk kebutuhan Anda. Datanya tetap milik Anda.', ' for your needs. The data stays yours.')}
            </p>
            <div className={`btn-row ${s.ctas}`}>
              <a className="btn btn--primary btn--lg btn--icon" href={LINKS.register}>
                {L(lang, 'Mulai sekarang', 'Get started')}
                <span className="btn__icon"><Icon name="solar:arrow-right-up-linear" size={18} /></span>
              </a>
              <a className="btn btn--secondary btn--lg" href={L(lang, LINKS.demo.id, LINKS.demo.en)}>{L(lang, 'Minta demo', 'Request a demo')}</a>
            </div>
            <p className={s.note}>{L(lang, `Demo dan penawaran lewat ${LINKS.email}.`, `Demos and quotes through ${LINKS.email}.`)}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
