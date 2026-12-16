import type { CSSProperties } from 'react';
import { L, href, type Lang } from '@/lib/i18n';
import { searchIndex } from '@/lib/search';
import { CONNECTED, LINKS, MODULES } from '@/lib/site';
import s from './Header.module.css';
import { Icon } from './Icon';
import { LangSwitch } from './LangSwitch';
import { LogoMark } from './Logo';
import { Search } from './Search';
import { ThemeToggle } from './Theme';

export function Header({ lang, page }: { lang: Lang; page: string }) {
  const features = href(lang, 'features');
  const productMenu = (
    <>
      <ul className={s.modules}>
        {MODULES.map((m, i) => (
          <li key={m.slug} style={{ '--i': i } as CSSProperties}>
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
        <a className="link" href={features}>{L(lang, 'Semua fitur', 'All features')} <Icon name="solar:arrow-right-linear" size={16} /></a>
        <a className="link" href={`${features}#presets`}>{L(lang, 'Preset siap pakai', 'Ready-made presets')} <Icon name="solar:arrow-right-linear" size={16} /></a>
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
        ...MODULES.map((m) => ({ tone: m.tone, icon: <Icon name={m.icon} size={24} /> })),
        { tone: 'amber', icon: <Icon name="solar:sun-2-bold-duotone" size={24} /> },
        { tone: 'indigo', icon: <Icon name="solar:moon-stars-bold-duotone" size={24} /> },
      ]}
    />
  );

  const hits = searchIndex(lang);
  // one copy of each icon the results use, so the index stays plain text
  const icons = Object.fromEntries([...new Set(hits.map((h) => h.icon))].map((n) => [n, <Icon key={n} name={n} size={18} />]));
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
          <a className={s.link} href={href(lang, 'docs/getting-started')}>Docs</a>
        </nav>

        <div className={s.actions}>
          <button type="button" className={s.searchBtn} data-search-open aria-label={L(lang, 'Cari di situs (Ctrl K)', 'Search the site (Ctrl K)')}>
            <Icon name="solar:magnifier-linear" size={18} />
            <span>{searchLabel}</span>
            <kbd>Ctrl K</kbd>
          </button>
          <LangSwitch lang={lang} page={page} />
          {toggle}
          <a className="btn btn--ghost btn--sm" href={LINKS.login}>{L(lang, 'Masuk', 'Log in')}</a>
          <a className="btn btn--primary btn--sm" href={LINKS.demo}>{L(lang, 'Minta demo', 'Request a demo')}</a>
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
                <div className={s.sheetLang}>
                  {L(lang, 'Bahasa', 'Language')}
                  <LangSwitch lang={lang} page={page} />
                </div>
                {/* the same pair as the page's calls to action: the demo first, log in under it */}
                <a className="btn btn--primary btn--lg btn--icon" href={LINKS.demo}>
                  {L(lang, 'Minta demo', 'Request a demo')}
                  <span className="btn__icon"><Icon name="solar:arrow-right-up-linear" size={18} /></span>
                </a>
                <a className="btn btn--secondary btn--lg" href={LINKS.login}>{L(lang, 'Masuk', 'Log in')}</a>
              </div>
            </div>
          </details>
        </div>
      </div>
      <Search
        hits={hits}
        icons={icons}
        text={{
          label: L(lang, 'Pencarian situs', 'Site search'),
          placeholder: L(lang, 'Cari fitur, preset, integrasi, pertanyaan...', 'Search features, presets, integrations, questions...'),
          empty: L(lang, 'Tidak ada yang cocok. Coba kata lain.', 'Nothing matches. Try another word.'),
          hint: L(lang, '↑ ↓ untuk memilih, Enter untuk membuka, Esc untuk menutup', '↑ ↓ to move, Enter to open, Esc to close'),
          close: 'Esc',
        }}
      />
    </header>
  );
}
