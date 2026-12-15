import { L, href, type Lang } from '@/lib/i18n';

export function Presets({ lang }: { lang: Lang }) {
  return (
    <section className="section" id="preset" aria-labelledby="preset-h">
      <div className="wrap">
        <div className="grid grid--top">
          <h2 id="preset-h" className="span-5">{L(lang, "Preset Sekolah dan Kepegawaian siap dipasang", "School and HR presets, ready to install")}</h2>
          <p className="span-6 start-7">
            {L(lang, "Preset membawa entity, peran, izin, menu, contoh workflow, formulir, dan dasbor. Setelah dipasang, semuanya jadi rakitan biasa milik Anda. Lembaga lain merakit miliknya dengan mesin yang sama: ", "Presets bring entities, roles, permissions, menus, example workflows, forms, and dashboards. Once installed, everything becomes your own assembly. Every other institution assembles its own on the same engine: ")}
            <a className="link" href={href(lang, "untuk-pesantren")}>pesantren</a>
            {L(lang, " dan ", " and ")}
            <a className="link" href={href(lang, "untuk-yayasan")}>{L(lang, "yayasan", "foundations")}</a>
            .
          </p>
        </div>
        <div className="frame frame--dots fill" data-visual="" style={{ marginTop: "var(--s-7)" }}>
          <div className="dg" data-dg-still="" data-diagram={L(lang, "{\"layout\":\"hub\",\"alt\":\"Mustaka di tengah dengan Preset Sekolah, Preset Kepegawaian, klinik, dan yayasan beserta entity masing-masing.\",\"center\":{\"label\":\"Mustaka\",\"icon\":\"ui:database\"},\"spokes\":[{\"label\":\"Sekolah\",\"icon\":\"ui:graduation-cap\",\"children\":[{\"label\":\"Siswa\",\"icon\":\"ui:users\"},{\"label\":\"Izin siswa\",\"icon\":\"ui:file-text\"}]},{\"label\":\"Kepegawaian\",\"icon\":\"ui:briefcase\",\"children\":[{\"label\":\"Cuti\",\"icon\":\"ui:calendar\"},{\"label\":\"Absensi\",\"icon\":\"ui:clock\"}]},{\"label\":\"Klinik\",\"icon\":\"ui:stethoscope\",\"children\":[{\"label\":\"Pasien\",\"icon\":\"ui:user\"},{\"label\":\"Stok obat\",\"icon\":\"ui:package\"}]},{\"label\":\"Yayasan\",\"icon\":\"ui:heart-handshake\",\"children\":[{\"label\":\"Donasi\",\"icon\":\"ui:banknote\"},{\"label\":\"Relawan\",\"icon\":\"ui:users\"}]}]}", "{\"layout\":\"hub\",\"alt\":\"Mustaka in the centre with the School and HR presets, a clinic, and a foundation, each with its entities.\",\"center\":{\"label\":\"Mustaka\",\"icon\":\"ui:database\"},\"spokes\":[{\"label\":\"School\",\"icon\":\"ui:graduation-cap\",\"children\":[{\"label\":\"Students\",\"icon\":\"ui:users\"},{\"label\":\"Student leave\",\"icon\":\"ui:file-text\"}]},{\"label\":\"HR\",\"icon\":\"ui:briefcase\",\"children\":[{\"label\":\"Leave\",\"icon\":\"ui:calendar\"},{\"label\":\"Attendance\",\"icon\":\"ui:clock\"}]},{\"label\":\"Clinic\",\"icon\":\"ui:stethoscope\",\"children\":[{\"label\":\"Patients\",\"icon\":\"ui:user\"},{\"label\":\"Medicine stock\",\"icon\":\"ui:package\"}]},{\"label\":\"Foundation\",\"icon\":\"ui:heart-handshake\",\"children\":[{\"label\":\"Donations\",\"icon\":\"ui:banknote\"},{\"label\":\"Volunteers\",\"icon\":\"ui:users\"}]}]}")} />
        </div>
      </div>
    </section>
  );
}
