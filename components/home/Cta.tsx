import { Icon } from '@/components/Icon';
import { L, type Lang } from '@/lib/i18n';
import { LINKS } from '@/lib/site';
import s from './Cta.module.css';
import { getPlans } from './plans';

/** The closing call to action of the home page: an inverted panel, the ask on the left and the three ways to run
    Mustaka on the right, each one a way in. Closed-source, so there is no sign-up: every way in is a conversation. */
export function Cta({ lang }: { lang: Lang }) {
  return (
    <section className={`section ${s.wrap}`} aria-labelledby="cta-title">
      <div className="container">
        <div className={s.panel} data-tone="violet">
          <div className={s.copy}>
            <span className={s.badge}>
              <Icon name="solar:shield-keyhole-bold-duotone" size={16} />
              {L(lang, 'Cloud atau server sendiri', 'Cloud or your own server')}
            </span>
            <h2 id="cta-title" className={s.title}>{L(lang, 'Mulai rapikan data Anda hari ini.', 'Start organising your data today.')}</h2>
            <p className={s.lead}>{L(lang, 'Minta demo untuk kebutuhan Anda, di Mustaka Cloud atau server sendiri.', 'Request a demo for your needs, on Mustaka Cloud or your own server.')}</p>
            <div className="btn-row">
              <a className="btn btn--primary btn--lg btn--icon" href={LINKS.demo}>
                {L(lang, 'Minta demo', 'Request a demo')}
                <span className="btn__icon"><Icon name="solar:arrow-right-up-linear" size={18} /></span>
              </a>
              <a className="btn btn--secondary btn--lg" href={`mailto:${LINKS.email}`}>{L(lang, 'Hubungi kami', 'Contact us')}</a>
            </div>
            <p className={s.note}>{L(lang, `Closed-source. Demo dan penawaran lewat ${LINKS.email}.`, `Closed-source. Demo and quotes through ${LINKS.email}.`)}</p>
          </div>

          <ul className={s.ways} data-stagger>
            {getPlans(lang).map((p) => (
              <li key={p.name}>
                <a className={s.way} href={p.cta.url} data-tone={p.tone}>
                  <span className={s.wayIcon}><Icon name={p.icon} size={24} /></span>
                  <span className={s.wayText}>
                    <b>{p.name}</b>
                    <small>{p.d}</small>
                  </span>
                  <span className={s.wayCta}>
                    {p.cta.label}
                    <Icon name="solar:arrow-right-up-linear" size={16} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
