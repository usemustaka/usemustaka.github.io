import { L, href, type Lang } from '@/lib/i18n';

export function Footer({ lang }: { lang: Lang }) {
  return (
    <footer className="footer closing footer--board" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta">
          <div className="grid grid--top board-top">
            <div className="span-6 stack-5">
              <a className="nav__logo" href="#top">
                <svg className="brand-mark" viewBox="0 0 364.51 202.79" fill="currentColor" aria-hidden="true">
                  <path d="M272.4,101.79l-88.69,94.6c-12.46,13.3-34.78,4.48-34.78-13.75V101L237.62,6.4C250.09-6.9,272.4,1.92,272.4,20.15Z" />
                  <path d="M334.14,121.42V86c0-18.23-22.31-27-34.78-13.75L272.4,101v81.64c0,18.23,22.32,27.05,34.78,13.75L320.66,182l13.48-14.38,28.8-30.72a5.78,5.78,0,0,0-4.21-9.73H339.92A5.77,5.77,0,0,1,334.14,121.42Z" />
                  <path d="M114.15,6.4h0L25.46,101h0L1.57,126.48a5.78,5.78,0,0,0,4.22,9.73H19.68A5.78,5.78,0,0,1,25.46,142v40.65c0,18.23,22.31,27.05,34.78,13.75l88.69-94.6v-81C148.93,2.65,127-6.44,114.15,6.4Z" />
                </svg>
                Mustaka
              </a>
              <h2 id="close-h">{L(lang, "Lihat proses Anda berjalan di Mustaka", "See your own process running in Mustaka")}</h2>
              <p>
                {L(lang, "Ceritakan cara kerja lembaga Anda hari ini. Kami tunjukkan proses yang sama sebagai entity, persetujuan, dan dasbor, langsung.", "Tell us how your institution works today. We will show you the same process as entities, approvals, and dashboards, live.")}
              </p>
              <div className="btn-row">
                <a className="btn btn--primary" href={L(lang, "mailto:info@sekeco.id?subject=Minta%20demo%20Mustaka", "mailto:info@sekeco.id?subject=Mustaka%20demo%20request")}>
                  {L(lang, "Minta demo", "Request a demo")}
                  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path className="m-arrow__stem" d="M1 6h8" /><path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" /></svg>
                </a>
              </div>
              <p className="t-small muted">
                {L(lang, "Closed-source. Demo dan akses lewat info@sekeco.id.", "Closed-source. Demo and access through info@sekeco.id.")}
              </p>
            </div>
            <div className="span-5 start-8 board-side">
              <nav aria-label={L(lang, "Tautan footer", "Footer links")}>
                <ul className="board-links">
                  <li>
                    <a href={href(lang, "index", "#produk")}>
                      <svg className="board-links__ar" viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M1 6h9M6.5 2.5 10 6l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {L(lang, "Modul", "Modules")}
                    </a>
                  </li>
                  <li>
                    <a href={href(lang, "docs/getting-started")}>
                      <svg className="board-links__ar" viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M1 6h9M6.5 2.5 10 6l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {L(lang, "Dokumentasi", "Documentation")}
                    </a>
                  </li>
                  <li>
                    <a href={href(lang, "fitur")}>
                      <svg className="board-links__ar" viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M1 6h9M6.5 2.5 10 6l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {L(lang, "Katalog fitur", "Feature catalogue")}
                    </a>
                  </li>
                  <li>
                    <a href={href(lang, "index", "#cara-kerja")}>
                      <svg className="board-links__ar" viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M1 6h9M6.5 2.5 10 6l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {L(lang, "Cara kerja", "How it works")}
                    </a>
                  </li>
                  <li>
                    <a href={href(lang, "index", "#integrasi")}>
                      <svg className="board-links__ar" viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M1 6h9M6.5 2.5 10 6l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {L(lang, "Integrasi", "Integrations")}
                    </a>
                  </li>
                  <li>
                    <a href={href(lang, "keamanan")}>
                      <svg className="board-links__ar" viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M1 6h9M6.5 2.5 10 6l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {L(lang, "Keamanan", "Security")}
                    </a>
                  </li>
                  <li>
                    <a href={href(lang, "index", "#banding")}>
                      <svg className="board-links__ar" viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M1 6h9M6.5 2.5 10 6l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {L(lang, "Perbandingan", "Comparison")}
                    </a>
                  </li>
                  <li>
                    <a href={href(lang, "preset-sekolah")}>
                      <svg className="board-links__ar" viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M1 6h9M6.5 2.5 10 6l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {L(lang, "Preset Sekolah", "School preset")}
                    </a>
                  </li>
                  <li>
                    <a href={href(lang, "preset-kepegawaian")}>
                      <svg className="board-links__ar" viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M1 6h9M6.5 2.5 10 6l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {L(lang, "Preset Kepegawaian", "HR preset")}
                    </a>
                  </li>
                  <li>
                    <a href={href(lang, "untuk-pesantren")}>
                      <svg className="board-links__ar" viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M1 6h9M6.5 2.5 10 6l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {L(lang, "Untuk pesantren", "For pesantren")}
                    </a>
                  </li>
                  <li>
                    <a href={href(lang, "untuk-yayasan")}>
                      <svg className="board-links__ar" viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M1 6h9M6.5 2.5 10 6l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {L(lang, "Untuk yayasan dan NGO", "For foundations and NGOs")}
                    </a>
                  </li>
                  <li>
                    <a href={href(lang, "index", "#pemasangan")}>
                      <svg className="board-links__ar" viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M1 6h9M6.5 2.5 10 6l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {L(lang, "Pemasangan", "Installation")}
                    </a>
                  </li>
                  <li>
                    <a href={href(lang, "index", "#faq")}>
                      <svg className="board-links__ar" viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M1 6h9M6.5 2.5 10 6l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      FAQ
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
          <div className="board-tiles" aria-hidden="true" data-pop="">
            <span className="btile" style={{ "--x": "13%", "--y": "6%", "--r": "-12deg" }}><b className="btile__time">02.00</b></span>
            {' '}
            <span className="btile" style={{ "--x": "1%", "--y": "40%", "--r": "-6deg" }}>
              <svg viewBox="0 0 40 40">
                <path d="M8 11a5 5 0 0 1 5-5h14a5 5 0 0 1 5 5v11a5 5 0 0 1-5 5h-8l-6 5v-5h0a5 5 0 0 1-5-5z" fill="#eef0f3" stroke="#d6d9df" />
                <circle cx="15" cy="16.5" r="1.6" fill="#3a3d44" />
                <circle cx="20" cy="16.5" r="1.6" fill="#3a3d44" />
                <circle cx="25" cy="16.5" r="1.6" fill="#3a3d44" />
              </svg>
            </span>
            {' '}
            <span className="btile" style={{ "--x": "11%", "--y": "66%", "--r": "12deg" }}>
              <svg viewBox="0 0 40 40">
                <rect x="8" y="8" width="24" height="24" rx="7" fill="#1f2de6" />
                <path d="m14 20.5 4 4 8-8.6" fill="none" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            {' '}
            <span className="btile" style={{ "--x": "29%", "--y": "46%", "--r": "6deg" }}>
              <svg viewBox="0 0 40 40">
                <rect x="6" y="6" width="28" height="28" rx="8" fill="#16181d" />
                <circle cx="20" cy="20" r="9.5" fill="none" stroke="#fff" strokeOpacity=".25" />
                <path d="M20 13v7l5 3" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
                <g fill="#fff">
                  <circle cx="20" cy="10.5" r="1" />
                  <circle cx="29.5" cy="20" r="1" />
                  <circle cx="20" cy="29.5" r="1" />
                  <circle cx="10.5" cy="20" r="1" />
                </g>
              </svg>
            </span>
            {' '}
            <span className="btile" style={{ "--x": "41%", "--y": "10%", "--r": "0deg" }}>
              <svg viewBox="0 0 40 40">
                <path d="M20 6 31 10v8.5c0 7.2-4.6 12.6-11 15.5-6.4-2.9-11-8.3-11-15.5V10z" fill="#1f2de6" />
                <path d="M20 6 31 10v8.5c0 7.2-4.6 12.6-11 15.5z" fill="#4b5bff" />
                <path d="m15 20 3.6 3.6L25.5 16" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            {' '}
            <span className="btile" style={{ "--x": "51%", "--y": "68%", "--r": "-8deg" }}>
              <svg viewBox="0 0 40 40">
                <path d="M12 7h16M12 33h16" stroke="#8a919c" strokeWidth="2.6" strokeLinecap="round" />
                <path d="M14 8c0 7 12 7 12 12s-12 5-12 12h12c0-7-12-7-12-12S26 15 26 8z" fill="#e8f6f8" stroke="#b8c5cc" />
                <path d="M15.5 31c1-3.5 8-3.5 9 0z" fill="#16a3b8" />
                <path d="M17 12.5h6c-.6 2-5.4 2-6 0z" fill="#16a3b8" />
              </svg>
            </span>
            {' '}
            <span className="btile" style={{ "--x": "61%", "--y": "6%", "--r": "-6deg" }}>
              <svg viewBox="0 0 40 40">
                <rect x="7" y="8" width="26" height="25" rx="5" fill="#f3f4f6" stroke="#d6d9df" />
                <path d="M7 14h26" stroke="#d6d9df" />
                <g fill="#9aa1ab">
                  <circle cx="12.5" cy="19" r="1.1" />
                  <circle cx="17.5" cy="19" r="1.1" />
                  <circle cx="22.5" cy="19" r="1.1" />
                  <circle cx="27.5" cy="19" r="1.1" />
                  <circle cx="12.5" cy="23.5" r="1.1" />
                  <circle cx="22.5" cy="23.5" r="1.1" />
                  <circle cx="27.5" cy="23.5" r="1.1" />
                  <circle cx="12.5" cy="28" r="1.1" />
                  <circle cx="17.5" cy="28" r="1.1" />
                  <circle cx="22.5" cy="28" r="1.1" />
                </g>
                <circle cx="17.5" cy="23.5" r="1.7" fill="#1f2de6" />
              </svg>
            </span>
            {' '}
            <span className="btile" style={{ "--x": "67%", "--y": "56%", "--r": "6deg" }}>
              <svg viewBox="0 0 40 40">
                <ellipse cx="20" cy="11" rx="10" ry="4" fill="#4b5bff" />
                <path d="M10 11v18c0 2.2 4.5 4 10 4s10-1.8 10-4V11c0 2.2-4.5 4-10 4s-10-1.8-10-4z" fill="#1f2de6" />
                <path d="M10 17.5c0 2.2 4.5 4 10 4s10-1.8 10-4M10 23.5c0 2.2 4.5 4 10 4s10-1.8 10-4" fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="1.3" />
              </svg>
            </span>
            {' '}
            <span className="btile" style={{ "--x": "81%", "--y": "14%", "--r": "10deg" }}>
              <svg viewBox="0 0 40 40">
                <path d="M20 6a9 9 0 0 0-5.4 16.2c1.3 1 2 2.2 2 3.6h6.8c0-1.4.7-2.6 2-3.6A9 9 0 0 0 20 6z" fill="#f5a623" />
                <path d="M20 6a9 9 0 0 1 5.4 16.2c-1.3 1-2 2.2-2 3.6H20z" fill="#e8901a" />
                <path d="M16.6 28.5h6.8M17.4 31.5h5.2" stroke="#8a919c" strokeWidth="2.2" strokeLinecap="round" />
                <path d="M17 12.5a4 4 0 0 1 3-2" stroke="#fff" strokeOpacity=".7" strokeWidth="1.6" strokeLinecap="round" fill="none" />
              </svg>
            </span>
            {' '}
            <span className="btile" style={{ "--x": "88%", "--y": "60%", "--r": "0deg" }}>
              <svg viewBox="0 0 40 40">
                <path d="M9 11.5 17.5 20 9 28.5" fill="none" stroke="#4b5bff" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M20 11.5 28.5 20 20 28.5" fill="none" stroke="#1f2de6" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </div>
        </div>
        <div className="closing__links">
          <div className="footer__legal">
            <span>
              {L(lang, "© 2026 Mustaka. Nama dan tanda Mustaka adalah milik pemegang hak.", "© 2026 Mustaka. The Mustaka name and mark belong to their owner.")}
            </span>
            {' '}
            <span>
              {L(lang, "Platform low-code untuk sistem administrasi. Closed-source, siap dipakai.", "The low-code platform for administrative systems. Closed-source, ready to use.")}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
