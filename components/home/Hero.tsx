import { L, href, type Lang } from '@/lib/i18n';

export function Hero({ lang }: { lang: Lang }) {
  return (
    <section className="hero hero--stage" aria-labelledby="hero-h">
      <div className="stage-card">
        <div className="deco deco--tl" aria-hidden="true">
          <span className="sheet" />
          <div className="note">
            <svg className="pin" viewBox="0 0 18 30">
              <path d="M9 14v15" stroke="#8a8f98" strokeWidth="1.6" strokeLinecap="round" />
              <circle cx="9" cy="8" r="7" fill="#e5484d" />
              <circle cx="6.6" cy="5.6" r="2.2" fill="#fff" opacity=".55" />
            </svg>
            <p>
              {L(lang, "Kalau prosesnya bisa ditulis di kertas, kemungkinan besar bisa dirakit di Mustaka.", "If you can sketch the process on paper, you can probably assemble it in Mustaka.")}
            </p>
          </div>
          <span className="htile htile--check">
            <svg viewBox="0 0 24 24">
              <rect x="3" y="3" width="18" height="18" rx="5" fill="var(--action)" />
              <path d="m7.5 12.3 3 3 6-6.4" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
        <div className="deco deco--tr" aria-hidden="true">
          <span className="htile htile--clock">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><circle cx="12" cy="13.5" r="7.5" /><path d="M12 9.5v4l2.6 1.6M10 3h4M12 3v3" /></svg>
          </span>
          <div className="dcard dcard--tab-r">
            <p className="dcard__title">{L(lang, "Persetujuan", "Approvals")}</p>
            <div className="dcard__row">
              <b>{L(lang, "Izin siswa", "Student leave")}</b>
              <span>{L(lang, "Aisyah Nur, kelas 7A", "Aisyah Nur, class 7A")}</span>
              <span className="chip">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><circle cx="8" cy="8" r="5.5" /><path d="M8 5v3l2 1.4" /></svg>
                {L(lang, "Tenggat hari ini, 12.00", "Due today, 12:00")}
              </span>
            </div>
          </div>
        </div>
        <div className="deco deco--bl" aria-hidden="true">
          <div className="dcard dcard--wide">
            <p className="dcard__title">{L(lang, "Tugas hari ini", "Today’s tasks")}</p>
            <div className="dtask">
              <span className="dtask__n" style={{ "--c": "#e5484d" }}>3</span>
              <b>{L(lang, "Tinjau Draf: Siswa", "Review draft: Students")}</b>
              <span className="avs"><i style={{ "--a": "#f3c98b" }}>RW</i><i style={{ "--a": "#a9c4f0" }}>DK</i></span>
              <small>{L(lang, "14 Des", "Dec 14")}</small>
              <span className="dtask__bar"><i style={{ "--k": ".6" }} /></span>
              <em>60%</em>
            </div>
            <div className="dtask">
              <span className="dtask__n" style={{ "--c": "#30a46c" }}>5</span>
              <b>{L(lang, "Terbitkan Draf: Kelas", "Publish draft: Classes")}</b>
              <span className="avs"><i style={{ "--a": "#9fd3b5" }}>YS</i><i style={{ "--a": "#f3c98b" }}>RW</i></span>
              <small>{L(lang, "12 Des", "Dec 12")}</small>
              <span className="dtask__bar dtask__bar--late"><i style={{ "--k": "1" }} /></span>
              <em className="is-late">{L(lang, "+1 hari", "+1 day")}</em>
            </div>
          </div>
        </div>
        <div className="deco deco--br" aria-hidden="true">
          <div className="dcard dcard--wide">
            <p className="dcard__title">{L(lang, "Integrasi", "Integrations")}</p>
            <div className="icons">
              <span className="itile"><img data-icon="ui:mail" src="/assets/icons/ui-mail.svg" alt="" /></span>
              {' '}
              <span className="itile"><img data-icon="resend" src="/assets/icons/resend.svg" alt="" /></span>
              {' '}
              <span className="itile"><img data-icon="ui:globe" src="/assets/icons/ui-globe.svg" alt="" /></span>
              {' '}
              <span className="itile"><img data-icon="ui:webhook" src="/assets/icons/ui-webhook.svg" alt="" /></span>
            </div>
          </div>
        </div>
        <div className="hero-center">
          <span className="app-icon" aria-hidden="true">
            <svg className="app-icon__mark" viewBox="0 0 364.51 202.79" fill="currentColor" aria-hidden="true">
              <path d="M272.4,101.79l-88.69,94.6c-12.46,13.3-34.78,4.48-34.78-13.75V101L237.62,6.4C250.09-6.9,272.4,1.92,272.4,20.15Z" />
              <path d="M334.14,121.42V86c0-18.23-22.31-27-34.78-13.75L272.4,101v81.64c0,18.23,22.32,27.05,34.78,13.75L320.66,182l13.48-14.38,28.8-30.72a5.78,5.78,0,0,0-4.21-9.73H339.92A5.77,5.77,0,0,1,334.14,121.42Z" />
              <path d="M114.15,6.4h0L25.46,101h0L1.57,126.48a5.78,5.78,0,0,0,4.22,9.73H19.68A5.78,5.78,0,0,1,25.46,142v40.65c0,18.23,22.31,27.05,34.78,13.75l88.69-94.6v-81C148.93,2.65,127-6.44,114.15,6.4Z" />
            </svg>
          </span>
          <h1 id="hero-h">
            <span className="sr-only">{L(lang, "Rakit, jalankan, dan ubah sistem administrasi Anda", "Build, run, and change your admin system")}</span>
            <span className="type" aria-hidden="true">
              <span className="type__line" data-type="">{L(lang, "Rakit, jalankan, dan ubah", "Build, run, and change")}</span>
              {' '}
              <span className="type__line type__line--muted" data-type="">{L(lang, "sistem administrasi Anda", "your admin system")}</span>
            </span>
          </h1>
          <p className="hero-sub">
            {L(lang, "Platform low-code untuk sekolah, yayasan, klinik, dan lembaga lain. Tanpa koding, data tetap di server Anda.", "The low-code platform for schools, foundations, clinics, and every other institution. No code, and your data stays on your server.")}
          </p>
          <div className="btn-row">
            <a className="btn btn--primary" href={L(lang, "mailto:info@sekeco.id?subject=Minta%20demo%20Mustaka", "mailto:info@sekeco.id?subject=Mustaka%20demo%20request")}>
              {L(lang, "Minta demo", "Request a demo")}
              <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path className="m-arrow__stem" d="M1 6h8" /><path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" /></svg>
            </a>
            <a className="btn btn--secondary" href={href(lang, "fitur")}>{L(lang, "Jelajahi fitur", "Explore capabilities")}</a>
          </div>
          <ul className="hero-points">
            <li>{L(lang, "Untuk lembaga apa pun", "Ready for any institution")}</li>
            <li>{L(lang, "Sistem sekolah termasuk sebagai Preset", "School system included as a Preset")}</li>
            <li>{L(lang, "Closed-source, dipasang di server Anda", "Closed-source, deployed on your server")}</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
