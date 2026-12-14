import { L, href, type Lang } from '@/lib/i18n';

export function Comparison({ lang }: { lang: Lang }) {
  return (
    <section className="section" id="banding" aria-labelledby="banding-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="banding-h">{L(lang, "Mustaka dibanding cara yang biasa dipakai", "Mustaka against the usual ways")}</h2>
          <p>
            {L(lang, "Perbandingan kualitatif dari kebutuhan administrasi sehari-hari. ", "A qualitative comparison of everyday administrative needs. ")}
            <a className="link" href={href(lang, "fitur")}>{L(lang, "Lihat semua fitur", "See all capabilities")}</a>
          </p>
        </div>
        <div className="cmp" role="table" aria-label={L(lang, "Perbandingan Mustaka dengan spreadsheet, aplikasi vendor, dan software custom", "Mustaka compared with spreadsheets, vendor apps, and custom software")}>
          <div className="grid" role="row">
            <span className="span-4" role="columnheader">{L(lang, "Kebutuhan", "Need")}</span>
            <span className="span-2" role="columnheader">Spreadsheet</span>
            <span className="span-2" role="columnheader">{L(lang, "Aplikasi vendor", "Vendor app")}</span>
            <span className="span-2" role="columnheader">{L(lang, "Software custom", "Custom software")}</span>
            <span className="span-2 is-us" role="columnheader">Mustaka</span>
          </div>
          <div className="grid" role="row">
            <span className="span-4" role="cell">{L(lang, "Mengikuti proses sendiri", "Follows your own process")}</span>
            <span className="span-2" role="cell" data-col="Spreadsheet">{L(lang, "Sampai datanya besar", "Until data grows")}</span>
            <span className="span-2" role="cell" data-col="Vendor">{L(lang, "Tidak", "No")}</span>
            <span className="span-2" role="cell" data-col="Custom">{L(lang, "Sampai prosesnya berubah", "Until the process changes")}</span>
            <span className="span-2 is-us" role="cell" data-col="Mustaka">{L(lang, "Ya", "Yes")}<img className="cmp__ic" src="/assets/icons/ui-check.svg" alt="" /></span>
          </div>
          <div className="grid" role="row">
            <span className="span-4" role="cell">{L(lang, "Ubah tanpa coding", "Change without code")}</span>
            <span className="span-2" role="cell" data-col="Spreadsheet">{L(lang, "Ya", "Yes")}</span>
            <span className="span-2" role="cell" data-col="Vendor">{L(lang, "Tidak", "No")}</span>
            <span className="span-2" role="cell" data-col="Custom">{L(lang, "Tidak", "No")}</span>
            <span className="span-2 is-us" role="cell" data-col="Mustaka">{L(lang, "Ya", "Yes")}<img className="cmp__ic" src="/assets/icons/ui-check.svg" alt="" /></span>
          </div>
          <div className="grid" role="row">
            <span className="span-4" role="cell">{L(lang, "Izin per baris dan per field", "Row and field permissions")}</span>
            <span className="span-2" role="cell" data-col="Spreadsheet">{L(lang, "Tidak", "No")}</span>
            <span className="span-2" role="cell" data-col="Vendor">{L(lang, "Sebagian", "Partly")}</span>
            <span className="span-2" role="cell" data-col="Custom">{L(lang, "Ya, mahal", "Yes, costly")}</span>
            <span className="span-2 is-us" role="cell" data-col="Mustaka">{L(lang, "Ya", "Yes")}<img className="cmp__ic" src="/assets/icons/ui-check.svg" alt="" /></span>
          </div>
          <div className="grid" role="row">
            <span className="span-4" role="cell">{L(lang, "Persetujuan dan otomasi", "Approvals and automation")}</span>
            <span className="span-2" role="cell" data-col="Spreadsheet">{L(lang, "Tidak", "No")}</span>
            <span className="span-2" role="cell" data-col="Vendor">{L(lang, "Terbatas", "Limited")}</span>
            <span className="span-2" role="cell" data-col="Custom">{L(lang, "Ya, mahal", "Yes, costly")}</span>
            <span className="span-2 is-us" role="cell" data-col="Mustaka">{L(lang, "Ya", "Yes")}<img className="cmp__ic" src="/assets/icons/ui-check.svg" alt="" /></span>
          </div>
          <div className="grid" role="row">
            <span className="span-4" role="cell">{L(lang, "Laporan tanpa SQL", "Reports without SQL")}</span>
            <span className="span-2" role="cell" data-col="Spreadsheet">Manual</span>
            <span className="span-2" role="cell" data-col="Vendor">{L(lang, "Terbatas", "Limited")}</span>
            <span className="span-2" role="cell" data-col="Custom">{L(lang, "Ya, mahal", "Yes, costly")}</span>
            <span className="span-2 is-us" role="cell" data-col="Mustaka">{L(lang, "Ya", "Yes")}<img className="cmp__ic" src="/assets/icons/ui-check.svg" alt="" /></span>
          </div>
          <div className="grid" role="row">
            <span className="span-4" role="cell">{L(lang, "Audit lengkap", "Full audit")}</span>
            <span className="span-2" role="cell" data-col="Spreadsheet">{L(lang, "Tidak", "No")}</span>
            <span className="span-2" role="cell" data-col="Vendor">{L(lang, "Sebagian", "Partly")}</span>
            <span className="span-2" role="cell" data-col="Custom">{L(lang, "Ya, mahal", "Yes, costly")}</span>
            <span className="span-2 is-us" role="cell" data-col="Mustaka">{L(lang, "Ya", "Yes")}<img className="cmp__ic" src="/assets/icons/ui-check.svg" alt="" /></span>
          </div>
          <div className="grid" role="row">
            <span className="span-4" role="cell">{L(lang, "Data di server sendiri", "Data on your own server")}</span>
            <span className="span-2" role="cell" data-col="Spreadsheet">{L(lang, "Kadang", "Sometimes")}</span>
            <span className="span-2" role="cell" data-col="Vendor">{L(lang, "Jarang", "Rarely")}</span>
            <span className="span-2" role="cell" data-col="Custom">{L(lang, "Ya", "Yes")}</span>
            <span className="span-2 is-us" role="cell" data-col="Mustaka">{L(lang, "Ya", "Yes")}<img className="cmp__ic" src="/assets/icons/ui-check.svg" alt="" /></span>
          </div>
          <div className="grid" role="row">
            <span className="span-4" role="cell">{L(lang, "Banyak unit dalam satu sistem", "Many units in one system")}</span>
            <span className="span-2" role="cell" data-col="Spreadsheet">{L(lang, "Tidak", "No")}</span>
            <span className="span-2" role="cell" data-col="Vendor">{L(lang, "Kadang", "Sometimes")}</span>
            <span className="span-2" role="cell" data-col="Custom">{L(lang, "Ya", "Yes")}</span>
            <span className="span-2 is-us" role="cell" data-col="Mustaka">{L(lang, "Ya", "Yes")}<img className="cmp__ic" src="/assets/icons/ui-check.svg" alt="" /></span>
          </div>
        </div>
      </div>
    </section>
  );
}
