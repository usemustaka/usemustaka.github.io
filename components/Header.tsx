import { L, href, type Lang } from '@/lib/i18n';
import { LangSwitch } from './LangSwitch';

export function Header({ lang, page }: { lang: Lang; page: string }) {
  return (
    <header className="nav">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">{L(lang, "Langsung ke konten", "Skip to content")}</a>
        {' '}
        <a className="nav__logo" href="#top">
          <svg className="brand-mark" viewBox="0 0 364.51 202.79" fill="currentColor" aria-hidden="true">
            <path d="M272.4,101.79l-88.69,94.6c-12.46,13.3-34.78,4.48-34.78-13.75V101L237.62,6.4C250.09-6.9,272.4,1.92,272.4,20.15Z" />
            <path d="M334.14,121.42V86c0-18.23-22.31-27-34.78-13.75L272.4,101v81.64c0,18.23,22.32,27.05,34.78,13.75L320.66,182l13.48-14.38,28.8-30.72a5.78,5.78,0,0,0-4.21-9.73H339.92A5.77,5.77,0,0,1,334.14,121.42Z" />
            <path d="M114.15,6.4h0L25.46,101h0L1.57,126.48a5.78,5.78,0,0,0,4.22,9.73H19.68A5.78,5.78,0,0,1,25.46,142v40.65c0,18.23,22.31,27.05,34.78,13.75l88.69-94.6v-81C148.93,2.65,127-6.44,114.15,6.4Z" />
          </svg>
          Mustaka
        </a>
        <nav className="nav__links" aria-label={L(lang, "Utama", "Main")}>
          <div className="nav__item">
            <a className="nav__link" href={href(lang, "index", "#produk")}>
              {L(lang, "Produk ", "Product ")}
              <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
                <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <div className="nav__menu">
              <div className="wrap grid">
                <div className="menu-col span-3">
                  <p className="t-label">{L(lang, "Merakit", "Build")}</p>
                  <a href={href(lang, "index", "#cara-kerja")}>Entity<span>{L(lang, "Data dengan relasi dan rumus", "Data with relations and formulas")}</span></a>
                  {' '}
                  <a href={href(lang, "index", "#cara-kerja")}>Workflow<span>{L(lang, "Persetujuan di kanvas", "Approvals on a canvas")}</span></a>
                  {' '}
                  <a href={href(lang, "index", "#cara-kerja")}>{L(lang, "Dasbor", "Dashboards")}<span>{L(lang, "Angka tanpa SQL", "Numbers without SQL")}</span></a>
                </div>
                <div className="menu-col span-3">
                  <p className="t-label">{L(lang, "Menjalankan", "Run")}</p>
                  <a href={href(lang, "index", "#produk")}>{L(lang, "Tugas", "Tasks")}<span>{L(lang, "Satu kotak masuk persetujuan", "One inbox for approvals")}</span></a>
                  {' '}
                  <a href={href(lang, "index", "#akses")}>{L(lang, "Orang", "People")}<span>{L(lang, "Satu orang, satu catatan", "One person, one record")}</span></a>
                  {' '}
                  <a href={href(lang, "index", "#akses")}>Log<span>{L(lang, "Semua perubahan tercatat", "Every change recorded")}</span></a>
                  {' '}
                  <a href={href(lang, "fitur")}>
                    {L(lang, "Katalog fitur", "Feature catalogue")}
                    <span>{L(lang, "Semua fitur dan statusnya", "Every feature and its status")}</span>
                  </a>
                </div>
                <div className="menu-col span-3">
                  <p className="t-label">{L(lang, "Untuk lembaga", "By institution")}</p>
                  <a href={href(lang, "preset-sekolah")}>
                    {L(lang, "Preset Sekolah", "School preset")}
                    <span>{L(lang, "Siswa, kelas, izin siswa", "Students, classes, leave")}</span>
                  </a>
                  {' '}
                  <a href={href(lang, "preset-kepegawaian")}>
                    {L(lang, "Preset Kepegawaian", "HR preset")}
                    <span>{L(lang, "Pegawai, cuti, absensi", "Employees, leave, attendance")}</span>
                  </a>
                  {' '}
                  <a href={href(lang, "untuk-pesantren")}>
                    {L(lang, "Untuk pesantren", "For pesantren")}
                    <span>{L(lang, "Santri, halaqah, perizinan", "Students, halaqah, permits")}</span>
                  </a>
                  {' '}
                  <a href={href(lang, "untuk-yayasan")}>
                    {L(lang, "Untuk yayasan dan NGO", "For foundations and NGOs")}
                    <span>{L(lang, "Program, donasi, relawan", "Programmes, donations, volunteers")}</span>
                  </a>
                </div>
                <a className="menu-card span-3 start-10" href={href(lang, "preset-sekolah")}>
                  <div className="panel">
                    <div className="stage stage--fade-br">
                      <div className="at-corner" style={{ "--ax": "24px", "--ay": "24px" }}>
                        <div className="ui ui-notify" data-ui="notify" data-ui-still="">
                          <ul className="ui-notify__list" data-notify-list="">
                            <li className="ui-note">
                              <span className="ui-agent ui-note__av" aria-hidden="true" />
                              <span className="ui-note__text">
                                <span className="ui-note__title">{L(lang, "Preset Sekolah terpasang", "School preset terpasang")}<time>baru</time></span>
                                <span className="ui-note__body">Siswa, Pegawai, Kelas, Mapel, Izin siswa</span>
                              </span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                  <span className="t-card">{L(lang, "Preset Sekolah", "School preset")}</span>
                  {' '}
                  <span className="t-small muted">{L(lang, "Siap dipasang, bebas diubah", "Ready to install, free to change")}</span>
                </a>
              </div>
            </div>
          </div>
          <div className="nav__item"><a className="nav__link" href={href(lang, "fitur")}>{L(lang, "Fitur", "Features")}</a></div>
          <div className="nav__item"><a className="nav__link" href={href(lang, "keamanan")}>{L(lang, "Keamanan", "Security")}</a></div>
          <div className="nav__item"><a className="nav__link" href={href(lang, "preset-sekolah")}>{L(lang, "Preset", "Presets")}</a></div>
          <div className="nav__item"><a className="nav__link" href={href(lang, "index", "#faq")}>FAQ</a></div>
          <div className="nav__item"><a className="nav__link" href={href(lang, "docs/getting-started")}>{L(lang, "Dokumentasi", "Docs")}</a></div>
        </nav>
        <div className="nav__actions">
          <LangSwitch lang={lang} page={page} />
          <a className="btn btn--secondary btn--nav" href={L(lang, "mailto:info@sekeco.id?subject=Minta%20demo%20Mustaka", "mailto:info@sekeco.id?subject=Mustaka%20demo%20request")}>{L(lang, "Minta demo", "Request a demo")}</a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
        </button>
      </div>
    </header>
  );
}
