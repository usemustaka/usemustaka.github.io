import { L, href, type Lang } from '@/lib/i18n';
import { LINKS, MODULES } from '@/lib/site';
import s from './Footer.module.css';
import { LangSwitch } from './LangSwitch';
import { LogoMark } from './Logo';

export function Footer({ lang, page }: { lang: Lang; page: string }) {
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
        { label: L(lang, 'Minta demo', 'Request a demo'), url: L(lang, LINKS.demo.id, LINKS.demo.en) },
        { label: L(lang, 'Kebijakan Privasi', 'Privacy Policy'), url: href(lang, 'privacy') },
        { label: L(lang, 'Ketentuan Layanan', 'Terms of Service'), url: href(lang, 'legal') },
      ],
    },
  ];

  return (
    <footer className={s.footer}>
      <div className={`container ${s.grid}`}>
        <div className={s.brand}>
          <a className={s.logo} href={href(lang, 'index')}>
            <LogoMark className={s.mark} />
            Mustaka
          </a>
          <p className="muted">
            {L(lang, 'Kelola data dan pekerjaan Anda di satu tempat, dan data tetap milik Anda.', 'Run your data and your work in one place, and keep your data yours.')}
          </p>
          <LangSwitch lang={lang} page={page} />
        </div>
        <nav className={s.cols} aria-label={L(lang, 'Peta situs', 'Sitemap')}>
          {columns.map((c) => (
            <div key={c.title}>
              <p className={s.title}>{c.title}</p>
              <ul>
                {c.links.map((l) => (
                  <li key={l.url + l.label}><a href={l.url}>{l.label}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className={`container ${s.base}`}>
        <p>© {new Date().getFullYear()} Mustaka. {L(lang, 'Produk closed-source.', 'Closed-source product.')}</p>
        <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
      </div>
    </footer>
  );
}
