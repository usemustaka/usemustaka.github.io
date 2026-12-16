import { L, href, type Lang } from '@/lib/i18n';
import { searchIndex } from '@/lib/search';
import { CONNECTED, LINKS, MODULES } from '@/lib/site';
import s from './Header.module.css';
import { Icon } from './Icon';
import { LangSwitch } from './LangSwitch';
import { LogoMark } from './Logo';
import { Search, type Tile } from './Search';
import { ThemeToggle } from './Theme';

export function Header({ lang, page }: { lang: Lang; page: string }) {
  const features = href(lang, 'features');
  const productMenu = (
    <>
      <ul className={s.modules}>
        {MODULES.map((m) => (
          <li key={m.slug}>
            <a className={s.module} href={`${features}#${m.slug}`}>
              <span className={s.moduleIcon} data-tone={m.tone}><Icon name={m.icon} size={20} /></span>
              <span>
                <b>{L(lang, m.name.id, m.name.en)}</b>
                <small>{L(lang, m.short.id, m.short.en)}</small>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <div className={s.menuFoot}>
        <a href={features}>{L(lang, 'Semua fitur', 'All features')} <Icon name="solar:arrow-right-linear" size={16} /></a>
        <a href={`${features}#presets`}>{L(lang, 'Preset siap pakai', 'Ready-made presets')} <Icon name="solar:arrow-right-linear" size={16} /></a>
      </div>
    </>
  );
  const toggle = (
    <ThemeToggle
      className={s.iconBtn}
      label={L(lang, 'Ganti tema terang atau gelap', 'Switch light or dark theme')}
      sun={<Icon name="solar:sun-2-linear" size={20} />}
      moon={<Icon name="solar:moon-linear" size={20} />}
      rain={[
        ...MODULES.map((m) => <span key={m.slug} data-tone={m.tone}><Icon name={m.icon} size={24} /></span>),
        <span key="sun" data-tone="amber"><Icon name="solar:sun-2-bold-duotone" size={24} /></span>,
        <span key="moon" data-tone="indigo"><Icon name="solar:moon-stars-bold-duotone" size={24} /></span>,
      ]}
    />
  );

  const hits = searchIndex(lang);
  // the grid beside the results: every module, then the other places worth a visit
  const tiles: Tile[] = [
    ...MODULES.map((m) => ({ t: L(lang, m.name.id, m.name.en), s: L(lang, m.short.id, m.short.en), url: `${features}#${m.slug}`, icon: m.icon, tone: m.tone })),
    { t: L(lang, 'Integrasi', 'Integrations'), s: L(lang, 'Email, webhook, dan aplikasi lain', 'Email, webhooks, and other apps'), url: `${features}#integrations`, icon: 'solar:plug-circle-bold-duotone', tone: 'blue' },
    { t: 'Preset', s: L(lang, 'Mulai dari contoh yang sudah jalan', 'Start from a working example'), url: `${features}#presets`, icon: 'solar:widget-add-bold-duotone', tone: 'violet' },
    { t: L(lang, 'Privasi dan keamanan', 'Privacy and security'), s: L(lang, 'Siapa melihat apa', 'Who sees what'), url: href(lang, 'privacy'), icon: 'solar:shield-keyhole-bold-duotone', tone: 'teal' },
  ];
  // one copy of each icon the results and tiles use, so the index stays plain text
  const icons = Object.fromEntries([...new Set([...hits, ...tiles].map((h) => h.icon))].map((n) => [n, <Icon key={n} name={n} size={18} />]));
  icons.search = <Icon name="solar:magnifier-linear" size={20} />;
  const searchLabel = L(lang, 'Cari', 'Search');

  return (
    <header className={s.header}>
      <a className="skip-link" href="#main">{L(lang, 'Langsung ke konten', 'Skip to content')}</a>
      <div className={`container ${s.bar}`}>
        <a className={s.logo} href={href(lang, 'index')} aria-label={L(lang, 'Mustaka, beranda', 'Mustaka, home')}>
          <LogoMark className={s.mark} />
          Mustaka
        </a>

        <nav className={s.nav} aria-label={L(lang, 'Utama', 'Main')}>
          <div className={s.item}>
            <a className={s.link} href={features} aria-current={page === 'features' ? 'page' : undefined}>
              {L(lang, 'Produk', 'Product')}
              <Icon name="solar:alt-arrow-down-linear" size={16} className={s.chev} />
            </a>
            {/* full-width panel under the bar: every module on the left, integrations to discover on the right */}
            <div className={s.menu}>
              <div className={`container ${s.menuGrid}`}>
                <div>
                  <p className={s.menuLabel}>{L(lang, 'Fitur', 'Features')}</p>
                  {productMenu}
                </div>
                <div>
                  <p className={s.menuLabel}>{L(lang, 'Jelajahi', 'Discover')}</p>
                  <a className={s.discover} href={`${features}#integrations`} data-tone="blue">
                    <span className={s.strip} aria-hidden="true">
                      <span className={s.track}>
                        {[...CONNECTED, ...CONNECTED].map((c, i) => <Icon key={i} name={c.icon} size={30} />)}
                      </span>
                    </span>
                    <span className={s.discoverText}>
                      <b>{L(lang, 'Integrasi', 'Integrations')}</b>
                      <small>{L(lang, 'Hubungkan email, webhook, dan layanan yang Anda pakai', 'Connect email, webhooks, and the tools you use')}</small>
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <a className={s.link} href={href(lang, 'privacy')} aria-current={page === 'privacy' ? 'page' : undefined}>{L(lang, 'Privasi', 'Privacy')}</a>
        </nav>

        <div className={s.actions}>
          <button type="button" className={s.searchBtn} data-search-open aria-label={L(lang, 'Cari di situs (Ctrl K)', 'Search the site (Ctrl K)')}>
            <Icon name="solar:magnifier-linear" size={18} />
            <span>{searchLabel}</span>
            <kbd>Ctrl K</kbd>
          </button>
          <a className={s.link} href={href(lang, 'docs/getting-started')} data-tone="blue">
            <Icon name="solar:book-bookmark-bold-duotone" size={18} className={s.docsIcon} />
            Docs
          </a>
          <LangSwitch lang={lang} page={page} />
          {toggle}
          <a className="btn btn--ghost btn--sm" href={LINKS.login}>{L(lang, 'Masuk', 'Log in')}</a>
          <a className="btn btn--primary btn--sm" href={LINKS.register}>{L(lang, 'Mulai sekarang', 'Get started')}</a>
        </div>

        <div className={s.mobileBar}>
          <button type="button" className={s.iconBtn} data-search-open aria-label={L(lang, 'Cari di situs', 'Search the site')}>
            <Icon name="solar:magnifier-linear" size={20} />
          </button>
          {toggle}
          <details className={s.mobile}>
            <summary className={s.iconBtn} aria-label={L(lang, 'Buka menu', 'Open menu')}>
              <Icon name="solar:hamburger-menu-linear" size={22} className={s.open} />
              <Icon name="solar:close-linear" size={22} className={s.close} />
            </summary>
            <div className={s.sheet}>
              <div className={s.sheetLinks}>
                {/* closed at first, so every link of the sheet fits on one screen */}
                <details className={s.sheetGroup}>
                  <summary>
                    {L(lang, 'Produk', 'Product')}
                    <Icon name="solar:alt-arrow-down-linear" size={20} className={s.chev} />
                  </summary>
                  {productMenu}
                </details>
                <a href={href(lang, 'privacy')}>{L(lang, 'Privasi', 'Privacy')}</a>
                <a href={href(lang, 'docs/getting-started')}>Docs</a>
              </div>
              <div className={s.sheetFoot}>
                <LangSwitch lang={lang} page={page} />
                <a className="btn btn--secondary" href={LINKS.login}>{L(lang, 'Masuk', 'Log in')}</a>
                <a className="btn btn--primary" href={LINKS.register}>{L(lang, 'Mulai sekarang', 'Get started')}</a>
              </div>
            </div>
          </details>
        </div>
      </div>
      <Search
        hits={hits}
        tiles={tiles}
        icons={icons}
        text={{
          label: L(lang, 'Pencarian situs', 'Site search'),
          placeholder: L(lang, 'Cari fitur, preset, integrasi, pertanyaan...', 'Search features, presets, integrations, questions...'),
          empty: L(lang, 'Tidak ada yang cocok. Coba kata lain.', 'Nothing matches. Try another word.'),
          hint: L(lang, '↑ ↓ untuk memilih, Enter untuk membuka, Esc untuk menutup', '↑ ↓ to move, Enter to open, Esc to close'),
          close: 'Esc',
          explore: L(lang, 'Jelajahi Mustaka', 'Explore Mustaka'),
        }}
      />
    </header>
  );
}
