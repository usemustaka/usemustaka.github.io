import type { CSSProperties } from 'react';
import { L, href, type Lang } from '@/lib/i18n';
import { LINKS, type Tone } from '@/lib/site';
import s from './Footer.module.css';
import { Icon, type IconName } from './Icon';
import { LogoMark } from './Logo';

// the product's own icons scattered across the board, each with a spot and a tilt
const TILES: { icon?: IconName; tone?: Tone; text?: string; x: string; y: string; r: string }[] = [
  { text: '02.00', x: '12%', y: '4%', r: '-12deg' },
  { icon: 'solar:chat-round-dots-bold-duotone', tone: 'indigo', x: '1%', y: '42%', r: '-6deg' },
  { icon: 'solar:check-circle-bold', tone: 'green', x: '11%', y: '70%', r: '12deg' },
  { icon: 'solar:clock-circle-bold-duotone', tone: 'amber', x: '27%', y: '40%', r: '6deg' },
  { icon: 'solar:shield-keyhole-bold-duotone', tone: 'teal', x: '40%', y: '8%', r: '0deg' },
  { icon: 'solar:pie-chart-2-bold-duotone', tone: 'pink', x: '50%', y: '62%', r: '-8deg' },
  { icon: 'solar:calendar-bold-duotone', tone: 'orange', x: '61%', y: '6%', r: '-6deg' },
  { icon: 'solar:magic-stick-3-bold-duotone', tone: 'violet', x: '70%', y: '48%', r: '9deg' },
  { icon: 'solar:qr-code-bold-duotone', tone: 'slate', x: '82%', y: '10%', r: '5deg' },
  { icon: 'solar:database-bold-duotone', tone: 'blue', x: '90%', y: '58%', r: '-10deg' },
];

export function Footer({ lang, page }: { lang: Lang; page: string }) {
  const home = page === 'index';
  // real pages only: the modules live on the features page, and demo, contact and log in already sit in the buttons and the header
  const columns: { title: string; links: { label: string; url: string }[] }[] = [
    {
      title: L(lang, 'Produk', 'Product'),
      links: [
        { label: L(lang, 'Fitur', 'Features'), url: href(lang, 'features') },
        { label: L(lang, 'Privasi dan keamanan', 'Privacy and security'), url: href(lang, 'privacy') },
        { label: L(lang, 'Harga', 'Pricing'), url: href(lang, 'index', '#pricing') },
        { label: 'Docs', url: href(lang, 'docs/getting-started') },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: L(lang, 'Kebijakan Privasi', 'Privacy Policy'), url: href(lang, 'privacy-policy') },
        { label: L(lang, 'Ketentuan Layanan', 'Terms of Service'), url: href(lang, 'legal') },
      ],
    },
  ];

  return (
    <footer className={s.footer} aria-label={L(lang, 'Kaki halaman', 'Footer')}>
      <div className={s.board} data-tone="indigo">
        <div className={`container ${s.top}`}>
          <div className={s.cta}>
            <a className={s.logo} href={href(lang, 'index')}>
              <LogoMark className={s.mark} />
              Mustaka
            </a>
            {/* the home page closes with its own call to action right above, so the board does not repeat it there */}
            {home ? (
              <p className={`lead ${s.tagline}`}>{L(lang, 'Kelola data dan pekerjaan Anda di satu tempat, dan data tetap milik Anda.', 'Run your data and your work in one place, and keep your data yours.')}</p>
            ) : (
              <>
                <h2 className="h-section">{L(lang, 'Mulai rapikan data Anda hari ini.', 'Start organising your data today.')}</h2>
                <p className="lead">{L(lang, 'Minta demo untuk kebutuhan Anda, di Mustaka Cloud atau server sendiri.', 'Request a demo for your needs, on Mustaka Cloud or your own server.')}</p>
                <div className="btn-row">
                  <a className="btn btn--primary btn--lg btn--icon" href={LINKS.demo}>
                    {L(lang, 'Minta demo', 'Request a demo')}
                    <span className="btn__icon"><Icon name="solar:arrow-right-up-linear" size={18} /></span>
                  </a>
                  <a className="btn btn--secondary btn--lg" href={`mailto:${LINKS.email}`}>{L(lang, 'Hubungi kami', 'Contact us')}</a>
                </div>
              </>
            )}
            <p className={s.note}>{L(lang, `Closed-source. Demo dan penawaran lewat ${LINKS.email}.`, `Closed-source. Demo and quotes through ${LINKS.email}.`)}</p>
          </div>
          <nav className={s.links} aria-label={L(lang, 'Peta situs', 'Sitemap')}>
            {columns.map((c) => (
              <div key={c.title}>
                <p className={s.title}>{c.title}</p>
                <ul>
                  {c.links.map((l) => (
                    <li key={l.url + l.label}>
                      <a href={l.url}>{l.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className={`container ${s.tiles}`} aria-hidden="true" data-stagger>
          {TILES.map((t, i) => (
            <span key={i} className={s.tile} data-tone={t.tone} style={{ '--x': t.x, '--y': t.y, '--r': t.r } as CSSProperties}>
              {t.icon ? <Icon name={t.icon} size={40} /> : <b>{t.text}</b>}
            </span>
          ))}
        </div>

        <div className={`container ${s.base}`}>
          <p>© {new Date().getFullYear()} Mustaka. {L(lang, 'Produk closed-source.', 'Closed-source product.')}</p>
          <a className={s.mail} href={`mailto:${LINKS.email}`}><Icon name="solar:letter-bold-duotone" size={18} />{LINKS.email}</a>
        </div>
      </div>
    </footer>
  );
}
