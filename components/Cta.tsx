import { L, type Lang } from '@/lib/i18n';
import { LINKS } from '@/lib/site';
import s from './Cta.module.css';
import { Icon } from './Icon';

/** The call to action that closes a page, right above the footer. */
export function Cta({ lang }: { lang: Lang }) {
  return (
    <section className={s.wrap}>
      <div className="container">
        <div className={s.card}>
          <h2 className="h-section">{L(lang, 'Mulai rapikan data Anda hari ini.', 'Start organising your data today.')}</h2>
          <p>{L(lang, 'Daftar ke Mustaka Cloud, atau minta demo untuk kebutuhan Anda.', 'Sign up for Mustaka Cloud, or request a demo for your needs.')}</p>
          <div className={`btn-row ${s.buttons}`}>
            <a className={`btn btn--lg ${s.primary}`} href={LINKS.register}>
              {L(lang, 'Mulai sekarang', 'Get started')} <Icon name="solar:arrow-right-linear" size={18} />
            </a>
            <a className={`btn btn--lg ${s.secondary}`} href={L(lang, LINKS.demo.id, LINKS.demo.en)}>{L(lang, 'Minta demo', 'Request a demo')}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
