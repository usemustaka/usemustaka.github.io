import { L, type Lang } from '@/lib/i18n';

export function Faq({ lang }: { lang: Lang }) {
  return (
    <section className="section sec-auto" id="faq" aria-labelledby="faq-h">
      <div className="wrap">
        <div className="grid grid--top faq-split">
          <div className="span-5 faq-side">
            <h2 id="faq-h">{L(lang, "Pertanyaan yang sering diajukan", "Frequently asked questions")}</h2>
            <p>
              {L(lang, "Tidak menemukan jawabannya? Tim kami membalas lewat email.", "Can’t find your answer? Our team replies by email.")}
            </p>
            <a className="link" href={L(lang, "mailto:info@sekeco.id?subject=Pertanyaan%20tentang%20Mustaka", "mailto:info@sekeco.id?subject=Question%20about%20Mustaka")}>{L(lang, "Kirim pertanyaan", "Send a question")}</a>
          </div>
          <div className="acc span-6 start-7">
            <details className="acc__item" name="faq" open>
              <summary>{L(lang, "Apakah perlu coding?", "Do I need to code?")}<span className="acc__ic" aria-hidden="true" /></summary>
              <div className="acc__body">
                <p>
                  {L(lang, "Tidak. Semua dirakit di browser: entity, field, relasi, rumus, workflow, formulir, dan dasbor. Tidak ada Extension, tidak ada script.", "No. Everything is assembled in the browser: entities, fields, relations, formulas, workflows, forms, and dashboards. No extensions, no scripts.")}
                </p>
              </div>
            </details>
            <details className="acc__item" name="faq">
              <summary>{L(lang, "Apakah ini ERP?", "Is this an ERP?")}<span className="acc__ic" aria-hidden="true" /></summary>
              <div className="acc__body">
                <p>
                  {L(lang, "Bukan ERP siap pakai. Ini platform untuk merakit sistem administrasi Anda sendiri. Kalau butuh titik awal, pasang Preset Sekolah atau Kepegawaian lalu ubah.", "Not a ready-made ERP. It is a platform for assembling your own admin system. For a starting point, install the School or HR preset and change it.")}
                </p>
              </div>
            </details>
            <details className="acc__item" name="faq">
              <summary>
                {L(lang, "Bisa untuk lembaga selain sekolah?", "Does it work beyond schools?")}
                <span className="acc__ic" aria-hidden="true" />
              </summary>
              <div className="acc__body">
                <p>
                  {L(lang, "Bisa. Sekolah hanya Preset pertama. Klinik, toko, perusahaan, yayasan, dan instansi lain memakai mesin yang sama.", "Yes. School is only the first preset. Clinics, shops, companies, foundations, and agencies use the same engine.")}
                </p>
              </div>
            </details>
            <details className="acc__item" name="faq">
              <summary>
                {L(lang, "Di mana data disimpan?", "Where is the data stored?")}
                <span className="acc__ic" aria-hidden="true" />
              </summary>
              <div className="acc__body">
                <p>
                  {L(lang, "Di database PostgreSQL dan folder penyimpanan pada server Anda, atau pada instance cloud terkelola. Cadangan harian disimpan di server yang sama; salinan keluar server adalah langkah tambahan yang disarankan.", "In a PostgreSQL database and a storage folder on your server, or on a managed cloud instance. Daily backups stay on the same server; an off-server copy is a recommended extra step.")}
                </p>
              </div>
            </details>
            <details className="acc__item" name="faq">
              <summary>{L(lang, "Apakah open source?", "Is it open source?")}<span className="acc__ic" aria-hidden="true" /></summary>
              <div className="acc__body">
                <p>
                  {L(lang, "Tidak. Mustaka closed-source. Untuk akses, demo, dan penawaran: ", "No. Mustaka is closed-source. For access, demos, and quotes: ")}
                  <a className="link" href="mailto:info@sekeco.id">info@sekeco.id</a>
                  .
                </p>
              </div>
            </details>
            <details className="acc__item" name="faq">
              <summary>
                {L(lang, "Bisa impor data lama?", "Can I import existing data?")}
                <span className="acc__ic" aria-hidden="true" />
              </summary>
              <div className="acc__body">
                <p>
                  {L(lang, "Bisa. Impor CSV/TSV/TXT per entity dengan templat yang bisa diunduh, pemetaan kolom, dan laporan baris yang gagal.", "Yes. Import CSV/TSV/TXT per entity with downloadable templates, column mapping, and a report of failed rows.")}
                </p>
              </div>
            </details>
            <details className="acc__item" name="faq">
              <summary>
                {L(lang, "Bisa ubah struktur nanti?", "Can I change the structure later?")}
                <span className="acc__ic" aria-hidden="true" />
              </summary>
              <div className="acc__body">
                <p>
                  {L(lang, "Bisa. Perubahan masuk ke Draf, ditinjau dampaknya, lalu diterbitkan dengan migrasi tercatat. \"Hapus\" berarti arsip; hapus permanen hanya oleh Super Admin.", "Yes. Changes go into a Draft, are reviewed for impact, then published with a recorded migration. \"Delete\" means archive; permanent deletion is for the Super Admin only.")}
                </p>
              </div>
            </details>
            <details className="acc__item" name="faq">
              <summary>
                {L(lang, "Bagaimana keamanan aksesnya?", "How is access secured?")}
                <span className="acc__ic" aria-hidden="true" />
              </summary>
              <div className="acc__body">
                <p>
                  {L(lang, "Peran × entity × aksi, izin field, cakupan baris lewat jalur relasi, semuanya ditegakkan di database dengan row-level security. Ada 2FA, kontrol perangkat, dan Log.", "Role × entity × action, field permissions, and row scopes through relation paths, all enforced in the database with row-level security. Plus 2FA, device control, and the Log.")}
                </p>
              </div>
            </details>
            <details className="acc__item" name="faq">
              <summary>{L(lang, "Apakah wajib pakai AI?", "Is AI required?")}<span className="acc__ic" aria-hidden="true" /></summary>
              <div className="acc__body">
                <p>
                  {L(lang, "Tidak. Sistem berjalan penuh tanpa AI. Asisten hanya pembantu: ia menuntun, menyorot, dan mengusulkan; perubahan tetap menunggu persetujuan manusia.", "No. The system works fully without AI. The Assistant only helps: it guides, highlights, and proposes; changes still wait for human approval.")}
                </p>
              </div>
            </details>
            <details className="acc__item" name="faq">
              <summary>
                {L(lang, "Apakah jalan di ponsel?", "Does it work on phones?")}
                <span className="acc__ic" aria-hidden="true" />
              </summary>
              <div className="acc__body">
                <p>
                  {L(lang, "Ya. Antarmuka menyesuaikan layar kecil, dan tabel berubah menjadi daftar gaya kotak masuk.", "Yes. The interface adapts to small screens, and tables turn into inbox-style lists.")}
                </p>
              </div>
            </details>
            <details className="acc__item" name="faq">
              <summary>
                {L(lang, "Berapa lama pemasangan?", "How long does installation take?")}
                <span className="acc__ic" aria-hidden="true" />
              </summary>
              <div className="acc__body">
                <p>
                  {L(lang, "Satu installer dan satu halaman setup. Dengan Preset Sekolah, instance langsung punya data, peran, formulir, dan dasbor.", "One installer and one setup page. With the School preset, the instance starts with data, roles, forms, and dashboards.")}
                </p>
              </div>
            </details>
            <details className="acc__item" name="faq">
              <summary>{L(lang, "Bagaimana dukungan?", "How does support work?")}<span className="acc__ic" aria-hidden="true" /></summary>
              <div className="acc__body"><p>{L(lang, "Lewat ", "Through ")}<a className="link" href="mailto:info@sekeco.id">info@sekeco.id</a>.</p></div>
            </details>
          </div>
        </div>
      </div>
    </section>
  );
}
