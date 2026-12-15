import { L, type Lang } from '@/lib/i18n';

export function HowItWorks({ lang }: { lang: Lang }) {
  return (
    <section className="section g2" id="cara-kerja" aria-labelledby="cara-kerja-h">
      <div className="wrap">
        <div className="group">
          <div className="section-head">
            <h2 id="cara-kerja-h">
              {L(lang, "Empat langkah dari ide ke sistem. ", "Four steps from idea to system. ")}
              <span className="muted">{L(lang, "Semua di browser, tanpa koding.", "All in the browser, no code.")}</span>
            </h2>
            <p>
              {L(lang, "Perubahan struktur masuk ke satu Draf bersama, ditinjau dampaknya, lalu diterbitkan dengan migrasi yang tercatat. Tidak ada perubahan diam-diam ke data yang sedang dipakai.", "Structure changes go into one shared draft, are reviewed for impact, then published with a recorded migration. Nothing silently changes the data people are using.")}
            </p>
          </div>
          <div className="grid">
            <article className="card card--row card--open span-6 m-nolift">
              <h3>{L(lang, "Rakit entity dan field", "Model entities and fields")}</h3>
              <p>
                {L(lang, "Tambah field, relasi, dan aturan wajib di Mode Developer. Semua masuk Draf, ditinjau dampaknya, lalu diterbitkan.", "Add fields, relations, and required rules in Developer Mode. Everything goes into a Draft, is reviewed for impact, then published.")}
              </p>
              <div className="panel panel--dots">
                <div className="stage stage--fade-b">
                  <div className="at-rise fit" style={{ "--fit-max": "340px", "--ax": "max(24px, 50% - 170px)", "--ay": "40px", "--ay-sm": "24px" }}>
                    <div className="ui ui-panel ui-checks" data-ui="checklist" data-ui-still="">
                      <div className="ui-checks__head">
                        <div className="ui-title">Tinjau Draf: Siswa</div>
                        <span className="ui-spacer" />
                        <div className="ui-meta" data-checks-count="">2 dari 5</div>
                      </div>
                      <div className="ui-checks__bar"><i data-checks-bar="" style={{ "--k": "0.4" }} /></div>
                      <ul className="ui-checks__list">
                        <li className="ui-check is-done">
                          <span className="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5" /></svg></span>
                          <span className="ui-check__label">Field baru NISN, unik</span>
                        </li>
                        <li className="ui-check is-done">
                          <span className="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5" /></svg></span>
                          <span className="ui-check__label">Relasi Kelas ke Wali kelas</span>
                        </li>
                        <li className="ui-check">
                          <span className="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5" /></svg></span>
                          <span className="ui-check__label">Tanggal lahir wajib diisi</span>
                        </li>
                        <li className="ui-check">
                          <span className="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5" /></svg></span>
                          <span className="ui-check__label">Migrasi tercatat</span>
                        </li>
                        <li className="ui-check">
                          <span className="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5" /></svg></span>
                          <span className="ui-check__label">Terbitkan</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </article>
            <article className="card card--row card--open span-6 m-nolift">
              <h3>{L(lang, "Otomatiskan persetujuan", "Automate approvals")}</h3>
              <p>
                {L(lang, "Susun pemicu, persetujuan, email, dan HTTP request di kanvas. Setiap eksekusi tercatat dan bisa diulang.", "Arrange triggers, approvals, email, and HTTP requests on a canvas. Every run is logged and can be retried.")}
              </p>
              <div className="panel panel--dots">
                <div className="dg" data-dg-still="" data-diagram={L(lang, "{\"layout\":\"free\",\"alt\":\"Formulir izin siswa masuk ke wali kelas lalu disetujui; cabang ditolak tidak terpakai.\",\"nodes\":[{\"id\":\"req\",\"label\":\"Formulir izin\",\"icon\":\"ui:file-text\",\"meta\":\"2 hari\",\"at\":[0.17,0.5],\"atCompact\":[0.5,0.14]},{\"id\":\"mgr\",\"label\":\"Wali kelas\",\"icon\":\"ui:user\",\"at\":[0.47,0.5],\"atCompact\":[0.5,0.42]},{\"id\":\"ok\",\"label\":\"Disetujui\",\"icon\":\"ui:check\",\"done\":true,\"at\":[0.8,0.29],\"atCompact\":[0.27,0.74]},{\"id\":\"no\",\"label\":\"Ditolak\",\"icon\":\"ui:x\",\"at\":[0.8,0.71],\"atCompact\":[0.73,0.74]}],\"edges\":[{\"from\":\"req\",\"to\":\"mgr\"},{\"from\":\"mgr\",\"to\":\"ok\",\"curve\":\"elbow\"},{\"from\":\"mgr\",\"to\":\"no\",\"curve\":\"elbow\",\"idle\":true}]}", "{\"layout\":\"free\",\"alt\":\"A student leave form goes to the homeroom teacher and is approved; the rejected branch stays unused.\",\"nodes\":[{\"id\":\"req\",\"label\":\"Leave form\",\"icon\":\"ui:file-text\",\"meta\":\"2 days\",\"at\":[0.17,0.5],\"atCompact\":[0.5,0.14]},{\"id\":\"mgr\",\"label\":\"Homeroom\",\"icon\":\"ui:user\",\"at\":[0.47,0.5],\"atCompact\":[0.5,0.42]},{\"id\":\"ok\",\"label\":\"Approved\",\"icon\":\"ui:check\",\"done\":true,\"at\":[0.8,0.29],\"atCompact\":[0.27,0.74]},{\"id\":\"no\",\"label\":\"Rejected\",\"icon\":\"ui:x\",\"at\":[0.8,0.71],\"atCompact\":[0.73,0.74]}],\"edges\":[{\"from\":\"req\",\"to\":\"mgr\"},{\"from\":\"mgr\",\"to\":\"ok\",\"curve\":\"elbow\"},{\"from\":\"mgr\",\"to\":\"no\",\"curve\":\"elbow\",\"idle\":true}]}")} />
              </div>
            </article>
          </div>
        </div>
        <div className="grid">
          <article className="card card--row card--open span-6 m-nolift">
            <h3>{L(lang, "Jalankan pekerjaan harian", "Run the daily work")}</h3>
            <p>
              {L(lang, "Staf bekerja di tabel ala spreadsheet dan satu kotak masuk Tugas, dengan pembaruan langsung tanpa memuat ulang.", "Staff work in a spreadsheet-grade grid and one Tasks inbox, with live updates and no reloads.")}
            </p>
            <div className="panel panel--dots">
              <div className="stage stage--fade-b">
                <div className="at-rise fit" style={{ "--fit-max": "380px", "--ax": "max(24px, 50% - 190px)", "--ay": "56px", "--ay-sm": "24px" }}>
                  <div className="ui ui-notify" data-ui="notify" data-ui-still="">
                    <ul className="ui-notify__list" data-notify-list="">
                      <li className="ui-note">
                        <span className="ui-agent ui-note__av" aria-hidden="true" />
                        <span className="ui-note__text">
                          <span className="ui-note__title">Tugas baru: izin siswa<time>baru</time></span>
                          <span className="ui-note__body">Aisyah Nur, 7A, menunggu wali kelas</span>
                        </span>
                        <span className="ui-btn ui-btn--sm ui-note__btn">Buka</span>
                      </li>
                      <li className="ui-note">
                        <span className="ui-avatar ui-note__av" data-tone="5">RW</span>
                        <span className="ui-note__text">
                          <span className="ui-note__title">Rina menyetujui cuti<time>4m</time></span>
                          <span className="ui-note__body">Dewi Sartika, 3 hari, Kepegawaian</span>
                        </span>
                      </li>
                      <li className="ui-note">
                        <span className="ui-avatar ui-note__av" data-tone="2">IM</span>
                        <span className="ui-note__text">
                          <span className="ui-note__title">Impor Siswa.csv selesai<time>12m</time></span>
                          <span className="ui-note__body">412 baris masuk, 3 baris dilaporkan gagal</span>
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </article>
          <article className="card card--row card--open span-6 m-nolift">
            <h3>{L(lang, "Ukur hasilnya tanpa SQL", "Measure results without SQL")}</h3>
            <p>
              {L(lang, "Pilih entity dan ukurannya, dasbor menghitung angka untuk tiap pembaca, lalu drill sampai ke barisnya.", "Pick an entity and a measure; the dashboard computes the number for each reader and drills down to the rows.")}
            </p>
            <div className="panel panel--dots">
              <div className="stage stage--fade-b">
                <div className="at-rise fit to-edge" style={{ "--fit-max": "420px", "--ax": "max(24px, 50% - 210px)", "--ay": "48px", "--ay-sm": "24px" }}>
                  <div className="ui ui-panel ui-stat" data-ui="stat" data-ui-still="" data-ui-opts={"{\"fill\":true}"} data-from="94" data-to="96" data-suffix="%">
                    <div className="ui-stat__head">
                      <div className="ui-stat__top">
                        <span className="ui-stat__label">Kehadiran siswa, semua kelas</span>
                        <span className="ui-stat__range">30 hari terakhir</span>
                      </div>
                      <div className="ui-stat__line">
                        <span className="ui-stat__num" data-stat-num="">96%</span>
                        <span className="ui-chip ui-chip--plain ui-stat__delta">2 poin</span>
                        <span className="ui-stat__sub">dari bulan lalu</span>
                      </div>
                    </div>
                    <div className="ui-stat__chart">
                      <svg className="ui-stat__svg" viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true">
                        <path className="ui-stat__grid" d="M0 30.5H400M0 60.5H400M0 90.5H400" />
                        <path className="ui-stat__cover" fillRule="evenodd" d="" />
                        <g className="ui-stat__bars">
                          <rect rx="3" x="0.00" y="34" width="21.14" height="86" />
                          <rect rx="3" x="29.14" y="30" width="21.14" height="90" />
                          <rect rx="3" x="58.29" y="38" width="21.14" height="82" />
                          <rect rx="3" x="87.43" y="28" width="21.14" height="92" />
                          <rect rx="3" x="116.57" y="31" width="21.14" height="89" />
                          <rect rx="3" x="145.71" y="26" width="21.14" height="94" />
                          <rect rx="3" x="174.86" y="29" width="21.14" height="91" />
                          <rect rx="3" x="204.00" y="24" width="21.14" height="96" />
                          <rect rx="3" x="233.14" y="27" width="21.14" height="93" />
                          <rect rx="3" x="262.29" y="22" width="21.14" height="98" />
                          <rect rx="3" x="291.43" y="25" width="21.14" height="95" />
                          <rect rx="3" x="320.57" y="20" width="21.14" height="100" />
                          <rect rx="3" x="349.71" y="23" width="21.14" height="97" />
                          <rect rx="3" x="378.86" y="18" width="21.14" height="102" />
                        </g>
                      </svg>
                      <div className="ui-stat__axis" aria-hidden="true"><span>Nov</span><span>Des</span><span>Hari ini</span></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
