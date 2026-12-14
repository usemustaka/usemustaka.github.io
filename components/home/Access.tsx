import { L, type Lang } from '@/lib/i18n';

export function Access({ lang }: { lang: Lang }) {
  return (
    <section className="section" id="akses" aria-labelledby="akses-h">
      <div className="wrap">
        <div className="grid grid--top fill">
          <div className="span-5 stack-5">
            <h2 id="akses-h">{L(lang, "Izin per peran, baris, dan field", "Permissions by role, row, and field")}</h2>
            <p className="t-lead">
              {L(lang, "Wali kelas hanya melihat siswa di kelas yang dia ajar, orang tua hanya melihat keluarganya. Batasnya ditegakkan row-level security PostgreSQL.", "Homeroom teachers see only the classes they teach; parents see only their family. PostgreSQL row-level security enforces the boundary.")}
            </p>
            <ul className="stack-4">
              <li>{L(lang, "Field bisa disembunyikan atau hanya-baca per peran", "Fields can be hidden or read-only per role")}</li>
              <li>{L(lang, "Setiap perubahan masuk Log yang hanya bisa ditambah", "Every change goes into an append-only Log")}</li>
              <li>
                {L(lang, "Verifikasi dua langkah dan sesi per perangkat", "Two-factor authentication and per-device sessions")}
              </li>
            </ul>
          </div>
          <div className="frame frame--split frame--dots span-6 start-7">
            <div className="stage stage--fade-b">
              <div className="at-rise fit to-edge" style={{ "--fit-max": "380px", "--ax": "max(24px, 50% - 190px)", "--ay": "56px", "--ay-sm": "24px" }}>
                <div className="ui ui-panel ui-toggles" data-ui="toggles">
                  <div className="ui-head">
                    <svg className="ui-icon ui-toggles__ico" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.8 13 4v3.6c0 3-2.1 5.4-5 6.6-2.9-1.2-5-3.6-5-6.6V4z" /><path d="m5.8 8 1.6 1.6 3-3.2" /></svg>
                    <div className="ui-title">Peran: Wali kelas</div>
                    <span className="ui-spacer" />
                    <div className="ui-meta" data-tg-count="">3 dari 5 aktif</div>
                  </div>
                  <ul className="ui-toggles__list">
                    <li className="ui-tg">
                      <span className="ui-tg__text">
                        <span className="ui-tg__label">Lihat Siswa</span>
                        <span className="ui-tg__sub">Cakupan: kelas yang saya ajar</span>
                      </span>
                      <button className="ui-switch is-on" type="button" role="switch" aria-checked="true" aria-label="Lihat Siswa"><i /></button>
                    </li>
                    <li className="ui-tg">
                      <span className="ui-tg__text">
                        <span className="ui-tg__label">Setujui Izin siswa</span>
                        <span className="ui-tg__sub">Lewat kotak masuk Tugas</span>
                      </span>
                      <button className="ui-switch is-on" type="button" role="switch" aria-checked="true" aria-label="Setujui Izin siswa"><i /></button>
                    </li>
                    <li className="ui-tg">
                      <span className="ui-tg__text"><span className="ui-tg__label">Field NIK siswa</span><span className="ui-tg__sub">Hanya baca</span></span>
                      <button className="ui-switch is-on" type="button" role="switch" aria-checked="true" aria-label="Field NIK siswa"><i /></button>
                    </li>
                    <li className="ui-tg">
                      <span className="ui-tg__text"><span className="ui-tg__label">Arsipkan record</span><span className="ui-tg__sub">Butuh Admin TU</span></span>
                      <button className="ui-switch" type="button" role="switch" aria-checked="false" aria-label="Arsipkan record"><i /></button>
                    </li>
                    <li className="ui-tg">
                      <span className="ui-tg__text">
                        <span className="ui-tg__label">Lihat Pengajuan cuti</span>
                        <span className="ui-tg__sub">{L(lang, "Preset Kepegawaian", "HR preset")}</span>
                      </span>
                      <button className="ui-switch" type="button" role="switch" aria-checked="false" aria-label="Lihat Pengajuan cuti"><i /></button>
                    </li>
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
