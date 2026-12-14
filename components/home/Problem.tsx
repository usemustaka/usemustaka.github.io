import { L, type Lang } from '@/lib/i18n';

export function Problem({ lang }: { lang: Lang }) {
  return (
    <section className="section sec-auto" id="produk" aria-labelledby="produk-h">
      <div className="wrap">
        <div className="center-head" data-moment="liquid-type">
          <span className="pill-label">{L(lang, "Kenapa Mustaka", "Why Mustaka")}</span>
          <h2 id="produk-h" className="mo-lt__type">{L(lang, "Aplikasinya ada, tapi bukan milik Anda", "You run on software. It just isn’t yours")}</h2>
        </div>
        <ul className="probs">
          <li>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 7h16v12H4z" /><path d="M9 7V5h6v2" /><path d="M9 12h6" /></svg>
            <p>
              <b>{L(lang, "Aplikasi vendor kaku.", "Vendor apps are rigid.")}</b>
              {L(lang, " Tiap formulir atau persetujuan baru jadi tiket, penawaran harga, dan satu kuartal menunggu. Software custom mahal dibuat, lebih mahal lagi diubah.", " Every new form, field, or approval becomes a ticket, a quote, and a quarter. Custom software is expensive to build and even more expensive to change.")}
            </p>
          </li>
          <li>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="9" cy="9" r="3.2" />
              <path d="M3.5 19c.8-3 3-4.6 5.5-4.6s4.7 1.6 5.5 4.6" />
              <path d="M17 8.5v5M14.5 11h5" />
            </svg>
            <p>
              <b>{L(lang, "Akses tidak bisa dijelaskan.", "Nobody can explain access.")}</b>
              {L(lang, " Semua punya akun, tapi tidak ada yang tahu siapa boleh melihat baris dan field mana.", " Everyone has a login, but nobody can say who may see which rows or which fields.")}
            </p>
          </li>
          <li>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8" /><path d="M12 7.5V12l3 2" /><path d="M4 4l3 3" /></svg>
            <p>
              <b>{L(lang, "Perubahan tanpa jejak.", "Changes leave no trace.")}</b>
              {L(lang, " Saat data berubah, tidak ada catatan siapa, kapan, dan kenapa. Proses asli hidup di spreadsheet dan grup WhatsApp.", " When data changes, there is no record of who, when, or why. The real process lives in spreadsheets and WhatsApp groups.")}
            </p>
          </li>
        </ul>
        <div className="demo">
          <span className="htile demo__tile demo__tile--l" aria-hidden="true"><b>14</b></span>
          {' '}
          <span className="htile demo__tile demo__tile--r" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <rect x="3" y="3" width="18" height="18" rx="5" fill="#12b886" />
              <path d="m7.5 12.3 3 3 6-6.4" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <div className="demo__win">
            <div className="ui app" role="img" aria-label={L(lang, "Mustaka membuka entity Siswa: daftar siswa di kiri, record Aisyah Nur dengan field dan riwayat perubahan di kanan", "Mustaka with the Students entity open: the list on the left, one record with its fields and change history on the right")}>
              <div className="app__pane app__pane--list">
                <div className="ui ui-panel ui-win" data-ui="window" data-ui-still="" data-open="Baru" data-work="Diperiksa" data-done="Aktif">
                  <div className="ui-win__bar">
                    <span className="ui-dots" aria-hidden="true"><i /><i /><i /></span>
                    {' '}
                    <span className="ui-win__crumb">
                      <svg className="ui-brand" aria-hidden="true" viewBox="0 0 364.51 202.79" fill="currentColor">
                        <path d="M272.4,101.79l-88.69,94.6c-12.46,13.3-34.78,4.48-34.78-13.75V101L237.62,6.4C250.09-6.9,272.4,1.92,272.4,20.15Z" />
                        <path d="M334.14,121.42V86c0-18.23-22.31-27-34.78-13.75L272.4,101v81.64c0,18.23,22.32,27.05,34.78,13.75L320.66,182l13.48-14.38,28.8-30.72a5.78,5.78,0,0,0-4.21-9.73H339.92A5.77,5.77,0,0,1,334.14,121.42Z" />
                        <path d="M114.15,6.4h0L25.46,101h0L1.57,126.48a5.78,5.78,0,0,0,4.22,9.73H19.68A5.78,5.78,0,0,1,25.46,142v40.65c0,18.23,22.31,27.05,34.78,13.75l88.69-94.6v-81C148.93,2.65,127-6.44,114.15,6.4Z" />
                      </svg>
                      Entity{' '}
                      <i>/</i>
                      {' '}
                      <b>Siswa</b>
                    </span>
                    {' '}
                    <span className="ui-spacer" />
                  </div>
                  <div className="ui-win__body">
                    <nav className="ui-win__side" aria-hidden="true">
                      <span className="ui-win__nav">{L(lang, "Dasbor", "Dashboards")}</span>
                      {' '}
                      <span className="ui-win__nav is-on">Entity</span>
                      {' '}
                      <span className="ui-win__nav">Workflow</span>
                      {' '}
                      <span className="ui-win__nav">{L(lang, "Tugas", "Tasks")}<em>5</em></span>
                      {' '}
                      <span className="ui-win__nav">{L(lang, "Orang", "People")}</span>
                      {' '}
                      <span className="ui-win__nav">Integrations</span>
                      {' '}
                      <span className="ui-win__nav">Log</span>
                      {' '}
                      <span className="ui-win__nav">Pengaturan</span>
                    </nav>
                    <div className="ui-win__main">
                      <div className="ui-win__cols" aria-hidden="true"><span>Siswa</span><span>Kelas</span><span>Status</span><span>Diubah</span></div>
                      <ul className="ui-win__rows">
                        <li className="ui-win__row" data-row="">
                          <span className="ui-avatar" data-tone="1">AN</span>
                          <span className="ui-win__who">Aisyah Nur</span>
                          <span className="ui-win__sub">7A · Wali kelas Bu Rina</span>
                          <span className="ui-win__st is-you" data-st="">Izin</span>
                          <span className="ui-win__age">2m</span>
                        </li>
                        <li className="ui-win__row" data-row="">
                          <span className="ui-avatar" data-tone="2">AR</span>
                          <span className="ui-win__who">Arif Rahman</span>
                          <span className="ui-win__sub">7A · Wali kelas Bu Rina</span>
                          <span className="ui-win__st is-done" data-st="">Aktif</span>
                          <span className="ui-win__age">1j</span>
                        </li>
                        <li className="ui-win__row" data-row="">
                          <span className="ui-avatar" data-tone="3">BP</span>
                          <span className="ui-win__who">Bagas Prasetyo</span>
                          <span className="ui-win__sub">7B · Wali kelas Pak Dedi</span>
                          <span className="ui-win__st is-done" data-st="">Aktif</span>
                          <span className="ui-win__age">3j</span>
                        </li>
                        <li className="ui-win__row" data-row="">
                          <span className="ui-avatar" data-tone="4">CL</span>
                          <span className="ui-win__who">Citra Lestari</span>
                          <span className="ui-win__sub">7B · Wali kelas Pak Dedi</span>
                          <span className="ui-win__st is-done" data-st="">Aktif</span>
                          <span className="ui-win__age">5j</span>
                        </li>
                        <li className="ui-win__row" data-row="">
                          <span className="ui-avatar" data-tone="5">DA</span>
                          <span className="ui-win__who">Dimas Ardiansyah</span>
                          <span className="ui-win__sub">8A · Wali kelas Bu Lina</span>
                          <span className="ui-win__st" data-st="">Baru</span>
                          <span className="ui-win__age">1h</span>
                        </li>
                        <li className="ui-win__row" data-row="">
                          <span className="ui-avatar" data-tone="1">FN</span>
                          <span className="ui-win__who">Fitri Nurhaliza</span>
                          <span className="ui-win__sub">8A · Wali kelas Bu Lina</span>
                          <span className="ui-win__st is-done" data-st="">Aktif</span>
                          <span className="ui-win__age">1h</span>
                        </li>
                        <li className="ui-win__row" data-row="">
                          <span className="ui-avatar" data-tone="2">GS</span>
                          <span className="ui-win__who">Galih Saputra</span>
                          <span className="ui-win__sub">8B · Wali kelas Pak Yusuf</span>
                          <span className="ui-win__st is-done" data-st="">Aktif</span>
                          <span className="ui-win__age">2h</span>
                        </li>
                        <li className="ui-win__row" data-row="">
                          <span className="ui-avatar" data-tone="3">HK</span>
                          <span className="ui-win__who">Hana Kurnia</span>
                          <span className="ui-win__sub">9A · Wali kelas Bu Wati</span>
                          <span className="ui-win__st is-done" data-st="">Aktif</span>
                          <span className="ui-win__age">2h</span>
                        </li>
                        <li className="ui-win__row" data-row="">
                          <span className="ui-avatar" data-tone="4">IM</span>
                          <span className="ui-win__who">Ilham Maulana</span>
                          <span className="ui-win__sub">9A · Wali kelas Bu Wati</span>
                          <span className="ui-win__st is-done" data-st="">Aktif</span>
                          <span className="ui-win__age">3h</span>
                        </li>
                        <li className="ui-win__row" data-row="">
                          <span className="ui-avatar" data-tone="5">JP</span>
                          <span className="ui-win__who">Jihan Putri</span>
                          <span className="ui-win__sub">9B · Wali kelas Pak Anton</span>
                          <span className="ui-win__st is-done" data-st="">Aktif</span>
                          <span className="ui-win__age">4h</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              <div className="app__pane app__pane--open">
                <div className="ui ui-panel rec">
                  <div className="rec__head">
                    <span className="ui-avatar" data-tone="1">AN</span>
                    <span><b>Aisyah Nur</b><small>Siswa · 7A · NIS 2324-0117</small></span>
                    <span className="rec__tag">Izin hari ini</span>
                  </div>
                  <div className="rec__tabs"><span className="is-on">Ringkasan</span><span>Terkait</span><span>Riwayat</span></div>
                  <dl className="rec__fields">
                    <dt>NISN</dt>
                    <dd>0112345678</dd>
                    <dt>Kelas</dt>
                    <dd className="is-edit">7A</dd>
                    <dt>Wali kelas</dt>
                    <dd>Rina Wulandari</dd>
                    <dt>Wali murid</dt>
                    <dd>Hendra Saputra, ayah</dd>
                    <dt>Tanggal lahir</dt>
                    <dd>3 Mei 2012</dd>
                    <dt>Status</dt>
                    <dd>Aktif</dd>
                    <dt>Ekstrakurikuler</dt>
                    <dd>Pramuka, Paduan suara</dd>
                  </dl>
                  <ul className="rec__log">
                    <li>Kelas diubah dari 6B ke 7A oleh Dedi Kurniawan<time>14 Jul 07.30</time></li>
                    <li>Wali murid ditautkan ke Orang: Hendra Saputra<time>14 Jul 07.28</time></li>
                    <li>Record dibuat lewat impor CSV<time>10 Jul 09.12</time></li>
                    <li>Izin sakit 2 hari diajukan lewat formulir<time>hari ini 06.58</time></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
