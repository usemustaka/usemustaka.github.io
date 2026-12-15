import type { CSSProperties } from 'react';
import { L, href, type Lang } from '@/lib/i18n';
import { LINKS, MODULES, type Tone } from '@/lib/site';
import s from './Footer.module.css';
import { Icon, type IconName } from './Icon';
import { LangSwitch } from './LangSwitch';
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
  const features = href(lang, 'features');
  const columns = [
    {
      title: L(lang, 'Produk', 'Product'),
      links: MODULES.map((m) => ({ label: L(lang, m.name.id, m.name.en), url: `${features}#${m.slug}` })),
    },
    {
      title: 'Platform',
      links: [
        { label: L(lang, 'Semua fitur', 'All features'), url: features },
        { label: L(lang, 'Preset siap pakai', 'Ready-made presets'), url: `${features}#presets` },
        { label: L(lang, 'Katalog fitur', 'Feature catalogue'), url: `${features}#catalogue` },
        { label: L(lang, 'Integrasi', 'Integrations'), url: href(lang, 'integrations') },
        { label: L(lang, 'Privasi dan keamanan', 'Privacy and security'), url: href(lang, 'privacy') },
        { label: L(lang, 'Harga', 'Pricing'), url: href(lang, 'index', '#pricing') },
      ],
    },
    {
      title: L(lang, 'Sumber daya', 'Resources'),
      links: [
        { label: 'Docs', url: LINKS.docs },
        { label: L(lang, 'Masuk', 'Log in'), url: LINKS.login },
        { label: L(lang, 'Daftar', 'Sign up'), url: LINKS.register },
        { label: L(lang, 'Tanya jawab', 'Questions'), url: href(lang, 'index', '#questions') },
      ],
    },
    {
      title: L(lang, 'Perusahaan', 'Company'),
      links: [
        { label: L(lang, 'Kontak', 'Contact'), url: `mailto:${LINKS.email}` },
        { label: L(lang, 'Minta demo', 'Request a demo'), url: LINKS.demo },
        { label: L(lang, 'Kebijakan Privasi', 'Privacy Policy'), url: href(lang, 'privacy', '#policy') },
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
                <p className="lead">{L(lang, 'Daftar ke Mustaka Cloud, atau minta demo untuk kebutuhan Anda.', 'Sign up for Mustaka Cloud, or request a demo for your needs.')}</p>
                <div className="btn-row">
                  <a className="btn btn--primary btn--lg btn--icon" href={LINKS.register}>
                    {L(lang, 'Mulai sekarang', 'Get started')}
                    <span className="btn__icon"><Icon name="solar:arrow-right-up-linear" size={18} /></span>
                  </a>
                  <a className="btn btn--secondary btn--lg" href={LINKS.demo}>{L(lang, 'Minta demo', 'Request a demo')}</a>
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
                      <a href={l.url}><Icon name="solar:arrow-right-linear" size={14} className={s.arrow} />{l.label}</a>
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
          <LangSwitch lang={lang} page={page} />
          <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
        </div>
      </div>
    </footer>
  );
}
