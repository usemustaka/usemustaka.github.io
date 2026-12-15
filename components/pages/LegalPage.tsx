import type { ReactNode } from 'react';
import { L, href, type Lang } from '@/lib/i18n';
import { privacy, terms } from '@/lib/legal';
import s from './LegalPage.module.css';

/** The Privacy Policy or the Terms of Service: a table of contents beside the text. `head` replaces the plain title block. */
export function LegalPage({ lang, doc, head }: { lang: Lang; doc: 'privacy' | 'terms'; head?: ReactNode }) {
  const d = (doc === 'privacy' ? privacy : terms)[lang];
  const other = doc === 'privacy'
    ? { label: L(lang, 'Ketentuan Layanan', 'Terms of Service'), url: href(lang, 'legal') }
    : { label: L(lang, 'Kebijakan Privasi', 'Privacy Policy'), url: href(lang, 'privacy') };

  return (
    <div className={`container ${s.page}`}>
      {head ?? (
        <header className={s.head}>
          <span className="eyebrow">{L(lang, 'Legal', 'Legal')}</span>
          <h1 className="h-section">{d.title}</h1>
          <p className="muted">{L(lang, 'Berlaku sejak', 'Effective')} {d.updated}</p>
          <p className="lead">{d.intro}</p>
        </header>
      )}
      <div className={s.body}>
        <nav className={s.toc} aria-label={L(lang, 'Daftar isi', 'Contents')}>
          <p>{L(lang, 'Daftar isi', 'Contents')}</p>
          <ol>
            {d.sections.map((x) => <li key={x.id}><a href={`#${x.id}`}>{x.heading}</a></li>)}
          </ol>
          <a className={s.other} href={other.url}>{other.label}</a>
        </nav>
        <article className={s.text}>
          {d.sections.map((x) => (
            <section key={x.id} id={x.id}>
              <h2>{x.heading}</h2>
              {x.body.map((b, i) => typeof b === 'string'
                ? <p key={i}>{b}</p>
                : <ul key={i}>{b.list.map((li) => <li key={li}>{li}</li>)}</ul>)}
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}
