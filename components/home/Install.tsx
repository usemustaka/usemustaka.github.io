import { L, href, type Lang } from '@/lib/i18n';

export function Install({ lang }: { lang: Lang }) {
  return (
    <section className="section sec-auto" id="pemasangan" aria-labelledby="pemasangan-h">
      <div className="wrap">
        <div className="center-head">
          <span className="pill-label">{L(lang, "Pemasangan", "Installation")}</span>
          <h2 id="pemasangan-h">{L(lang, "Pilih cara menjalankan Mustaka", "Choose how to run Mustaka")}</h2>
          <p>
            {L(lang, "Akses dan penawaran lewat demo. Data tetap di server Anda; cadangan dan pemulihan bagian dari produk.", "Access and quotes come through a demo. Data stays on your server; backups and restores are part of the product.")}
          </p>
        </div>
        <div className="plans">
          <article className="plan">
            <h3>{L(lang, "Server sendiri", "Your own server")}</h3>
            <p className="plan__sub">{L(lang, "Dipasang di server lembaga Anda.", "Installed on your institution’s server.")}</p>
            <a className="btn btn--primary" href={L(lang, "mailto:info@sekeco.id?subject=Penawaran%20Mustaka%20server%20sendiri", "mailto:info@sekeco.id?subject=Mustaka%20quote%3A%20own%20server")}>{L(lang, "Minta penawaran", "Request a quote")}</a>
            <ul>
              <li>
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="m3.5 8.4 2.8 2.8 6.2-6.4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {L(lang, "Satu folder, satu compose, satu .env", "One folder, one compose file, one .env")}
              </li>
              <li>
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="m3.5 8.4 2.8 2.8 6.2-6.4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {L(lang, "Installer menanyakan domain dan akun admin", "An installer that asks for your domain and admin account")}
              </li>
              <li>
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="m3.5 8.4 2.8 2.8 6.2-6.4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {L(lang, "HTTPS otomatis, domain sendiri kalau mau", "Automatic HTTPS, your own domain if you want it")}
              </li>
              <li>
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="m3.5 8.4 2.8 2.8 6.2-6.4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {L(lang, "Cadangan harian 02.00: 7 harian, 4 mingguan, 6 bulanan", "Daily backups at 02:00: 7 daily, 4 weekly, 6 monthly")}
              </li>
              <li>
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="m3.5 8.4 2.8 2.8 6.2-6.4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {L(lang, "Satu skrip pembaruan dengan rollback", "One update script with rollback")}
              </li>
            </ul>
          </article>
          <article className="plan plan--hi">
            <span className="htile plan__tile" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7 18.5h10.5a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7.4 9.1 4.75 4.75 0 0 0 7 18.5z" fill="#4b8bff" />
                <path d="M7 18.5h10.5a4 4 0 0 0 .6-7.95" fill="none" stroke="#1f2de6" strokeWidth="1.4" />
              </svg>
            </span>
            <h3>{L(lang, "Cloud terkelola", "Managed cloud")}</h3>
            <p className="plan__sub">{L(lang, "Instance Mustaka yang kami kelola.", "A Mustaka instance we manage.")}</p>
            <a className="btn btn--secondary" href={L(lang, "mailto:info@sekeco.id?subject=Penawaran%20Mustaka%20cloud%20terkelola", "mailto:info@sekeco.id?subject=Mustaka%20quote%3A%20managed%20cloud")}>{L(lang, "Minta penawaran", "Request a quote")}</a>
            <ul>
              <li>
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="m3.5 8.4 2.8 2.8 6.2-6.4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {L(lang, "Mesin dan modul yang sama dengan server sendiri", "The same engine and modules as on your own server")}
              </li>
              <li>
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="m3.5 8.4 2.8 2.8 6.2-6.4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {L(lang, "Tidak perlu menyiapkan server", "No server to set up")}
              </li>
              <li>
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="m3.5 8.4 2.8 2.8 6.2-6.4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {L(lang, "Cadangan harian dengan pemulihan teruji", "Daily backups with tested restores")}
              </li>
              <li>
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="m3.5 8.4 2.8 2.8 6.2-6.4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {L(lang, "Panel kesehatan: penyimpanan, antrean, cadangan, versi", "Health panel: storage, queue, backups, version")}
              </li>
            </ul>
          </article>
          <article className="plan">
            <h3>{L(lang, "Preset siap pakai", "Ready-made presets")}</h3>
            <p className="plan__sub">{L(lang, "Mulai dari sistem yang sudah jalan.", "Start from a working system.")}</p>
            <a className="btn btn--primary" href={href(lang, "preset-sekolah")}>{L(lang, "Lihat Preset Sekolah", "See the School preset")}</a>
            <ul>
              <li>
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="m3.5 8.4 2.8 2.8 6.2-6.4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {L(lang, "Preset Sekolah: 7 contoh workflow, 3 formulir, 2 dasbor", "School preset: 7 example workflows, 3 forms, 2 dashboards")}
              </li>
              <li>
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="m3.5 8.4 2.8 2.8 6.2-6.4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {L(lang, "Preset Kepegawaian: 3 workflow, formulir cuti, dasbor", "HR preset: 3 workflows, a leave form, a dashboard")}
              </li>
              <li>
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="m3.5 8.4 2.8 2.8 6.2-6.4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {L(lang, "Bisa digabung, entity bersama tidak ditimpa", "Presets compose; shared entities are never overwritten")}
              </li>
              <li>
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="m3.5 8.4 2.8 2.8 6.2-6.4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {L(lang, "Bebas diubah setelah dipasang", "Fully editable after install")}
              </li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
