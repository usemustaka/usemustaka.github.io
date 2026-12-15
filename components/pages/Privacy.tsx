import type { CSSProperties } from 'react';
import { privacyPoints } from '@/components/home/Home';
import c from '@/components/home/Cta.module.css';
import h from '@/components/home/Hero.module.css';
import { Icon } from '@/components/Icon';
import { L, type Lang } from '@/lib/i18n';
import { privacy } from '@/lib/legal';
import { LegalPage } from './LegalPage';
import s from './Privacy.module.css';

/** The privacy page: the promises up top, each pointing into the full policy below. */
export function Privacy({ lang }: { lang: Lang }) {
  const d = privacy[lang];
  const points = privacyPoints(lang);
  const heading = (id: string) => d.sections.find((x) => x.id === id)?.heading ?? '';

  const head = (
    <>
      <header className={`${c.stage} ${s.stage}`} data-tone="teal">
        <div className={c.tiles} aria-hidden="true">
          {points.map((p, i) => (
            <span key={p.t} className={c.tile} data-tone={p.tone} style={{ '--x': ['7%', '14%', '5%', '88%', '93%', '84%'][i], '--y': ['18%', '58%', '84%', '14%', '50%', '82%'][i], '--r': ['-10deg', '8deg', '-4deg', '9deg', '-8deg', '5deg'][i], '--d': `${i * -1.3}s` } as CSSProperties}>
              <Icon name={p.icon} size={34} />
            </span>
          ))}
        </div>
        <div className={`${c.center} ${s.center}`}>
          <span className={h.badge}>
            <Icon name="solar:shield-keyhole-bold-duotone" size={16} />
            {d.title}
          </span>
          <h1 className={`${h.title} ${c.title}`}>{L(lang, 'Data Anda, aturan Anda.', 'Your data, your rules.')}</h1>
          <p className={`lead ${s.intro}`}>{d.intro}</p>
          <p className={c.note}>{L(lang, 'Berlaku sejak', 'Effective')} {d.updated}</p>
        </div>
      </header>

      <ul className={s.points} data-stagger>
        {points.map((p) => (
          <li key={p.t} data-tone={p.tone}>
            <a href={`#${p.to}`}>
              <Icon name={p.icon} size={28} className={s.icon} />
              <h2>{p.t}</h2>
              <p className="muted">{p.d}</p>
              <span className={s.to}>{heading(p.to)} <Icon name="solar:arrow-down-linear" size={16} /></span>
            </a>
          </li>
        ))}
      </ul>

      <h2 id="policy" className={`h-section ${s.policy}`}>{d.title}</h2>
    </>
  );

  return <LegalPage lang={lang} doc="privacy" head={head} />;
}
