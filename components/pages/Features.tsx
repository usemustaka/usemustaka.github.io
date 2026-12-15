import type { ReactNode } from 'react';
import { Icon } from '@/components/Icon';
import { AccessMock, AssistantMock, ChartMock, FlowMock, FormMock, InboxMock, LogMock, PeopleMock, TableMock } from '@/components/mocks/Mocks';
import { catalogue } from '@/lib/catalogue';
import { L, type Lang } from '@/lib/i18n';
import { LINKS, MODULES } from '@/lib/site';
import s from './Features.module.css';
import { Hub } from './Hub';

type Preset = 'hr' | 'school';
type Detail = { benefit: string; steps: string[]; mock: ReactNode; presets: Preset[] };

function details(lang: Lang): Record<string, Detail> {
  return {
    data: {
      benefit: L(lang, 'Semua data Anda dalam tabel yang mudah diubah.', 'All your data in tables that are easy to change.'),
      steps: [
        L(lang, 'Buat tabel dan kolom sesuai kebutuhan, atau impor dari Excel.', 'Make tables and columns to fit, or import from Excel.'),
        L(lang, 'Ubah langsung di sel, saring, dan simpan tampilan favorit.', 'Edit in the cell, filter, and save your favourite views.'),
        L(lang, 'Buka satu baris untuk melihat detail, data terkait, dan riwayatnya.', 'Open a row to see its details, related data, and history.'),
      ],
      mock: <TableMock lang={lang} />,
      presets: ['hr', 'school'],
    },
    workflow: {
      benefit: L(lang, 'Persetujuan dan pekerjaan rutin berjalan sendiri.', 'Approvals and routine work run on their own.'),
      steps: [
        L(lang, 'Pilih pemicunya: data baru, jadwal, atau formulir yang masuk.', 'Pick what starts it: new data, a schedule, or a form coming in.'),
        L(lang, 'Susun langkahnya di kanvas: minta persetujuan, kirim email, ubah data.', 'Lay out the steps on a canvas: ask for approval, send an email, update data.'),
        L(lang, 'Coba dulu dengan aman, lalu aktifkan. Setiap jalannya tercatat.', 'Try it safely first, then switch it on. Every run is recorded.'),
      ],
      mock: <FlowMock lang={lang} />,
      presets: ['hr', 'school'],
    },
    forms: {
      benefit: L(lang, 'Kumpulkan isian dari siapa pun, langsung ke tabel Anda.', 'Collect answers from anyone, straight into your tables.'),
      steps: [
        L(lang, 'Buat pertanyaan dari kolom tabel atau dari nol.', 'Build questions from table columns or from scratch.'),
        L(lang, 'Bagikan lewat tautan atau QR, dengan sandi, batas waktu, atau kuota bila perlu.', 'Share by link or QR, with a password, deadline, or limit if you need one.'),
        L(lang, 'Jawaban masuk sebagai data baru atau sebagai tugas untuk ditinjau.', 'Answers arrive as new data or as tasks to review.'),
      ],
      mock: <FormMock lang={lang} />,
      presets: ['hr', 'school'],
    },
    tasks: {
      benefit: L(lang, 'Semua yang butuh tindakan orang, di satu kotak masuk.', 'Everything that needs a person, in one inbox.'),
      steps: [
        L(lang, 'Persetujuan, permintaan, dan perbaikan data masuk ke satu tempat.', 'Approvals, requests, and data fixes land in one place.'),
        L(lang, 'Setujui, tolak, atau minta perbaikan, dengan komentar dan lampiran.', 'Approve, reject, or ask for changes, with comments and files.'),
        L(lang, 'Tenggat, pengingat, dan riwayat menjaga tidak ada yang terlewat.', 'Due dates, reminders, and history keep anything from slipping.'),
      ],
      mock: <InboxMock lang={lang} />,
      presets: ['hr'],
    },
    dashboards: {
      benefit: L(lang, 'Lihat angka penting tanpa membuat laporan manual.', 'See the numbers that matter without building reports by hand.'),
      steps: [
        L(lang, 'Pilih data dan jenis grafik: angka, batang, garis, atau tabel.', 'Pick the data and a chart: number, bar, line, or table.'),
        L(lang, 'Saring per periode dan klik grafik untuk mempersempit.', 'Filter by period and click a chart to narrow it down.'),
        L(lang, 'Klik angka untuk melihat baris di baliknya, lalu bagikan dasbornya.', 'Click a number to see the rows behind it, then share the dashboard.'),
      ],
      mock: <ChartMock lang={lang} />,
      presets: ['hr', 'school'],
    },
    assistant: {
      benefit: L(lang, 'Bantuan saat Anda butuh, keputusan tetap di tangan Anda.', 'Help when you want it, decisions stay with you.'),
      steps: [
        L(lang, 'Tanya apa saja tentang data Anda atau cara memakai Mustaka.', 'Ask anything about your data or how to use Mustaka.'),
        L(lang, 'Minta disiapkan tabel, formulir, alur, atau perubahan banyak data sekaligus.', 'Ask it to prepare a table, form, flow, or a change to many rows at once.'),
        L(lang, 'Tinjau usulannya. Tidak ada yang berubah sebelum Anda setuju.', 'Review the proposal. Nothing changes until you agree.'),
      ],
      mock: <AssistantMock lang={lang} />,
      presets: [],
    },
    people: {
      benefit: L(lang, 'Satu orang, satu catatan, di seluruh organisasi.', 'One person, one record, across the whole organisation.'),
      steps: [
        L(lang, 'Setiap orang tercatat sekali, walau perannya banyak.', 'Each person is recorded once, whatever their roles.'),
        L(lang, 'Mustaka menemukan data ganda dan membantu menggabungkannya.', 'Mustaka spots duplicates and helps you merge them.'),
        L(lang, 'Setiap orang bisa melihat datanya sendiri dan mengusulkan perbaikan.', 'People can see their own data and suggest corrections.'),
      ],
      mock: <PeopleMock lang={lang} />,
      presets: ['hr', 'school'],
    },
    access: {
      benefit: L(lang, 'Setiap orang hanya melihat yang menjadi bagiannya.', 'Everyone sees only what is theirs to see.'),
      steps: [
        L(lang, 'Buat peran seperti Admin, Atasan, atau Staf.', 'Create roles like Admin, Manager, or Staff.'),
        L(lang, 'Tentukan baris dan kolom yang boleh dilihat atau diubah setiap peran.', 'Decide which rows and columns each role may see or change.'),
        L(lang, 'Cek kapan saja apa yang dilihat seseorang dan dari mana aksesnya.', 'Check any time what someone can see and where that access comes from.'),
      ],
      mock: <AccessMock lang={lang} />,
      presets: [],
    },
    log: {
      benefit: L(lang, 'Setiap perubahan tercatat dan bisa dicari.', 'Every change is recorded and searchable.'),
      steps: [
        L(lang, 'Perubahan data, akses, dan pengaturan tercatat otomatis.', 'Changes to data, access, and settings are recorded automatically.'),
        L(lang, 'Cari dan saring berdasarkan orang, waktu, atau jenis.', 'Search and filter by person, time, or type.'),
        L(lang, 'Atur berapa lama catatan disimpan.', 'Set how long records are kept.'),
      ],
      mock: <LogMock lang={lang} />,
      presets: [],
    },
  };
}

export function Features({ lang }: { lang: Lang }) {
  const d = details(lang);
  const presetName = { hr: L(lang, 'Preset Kepegawaian', 'HR preset'), school: L(lang, 'Preset Sekolah', 'School preset') };
  const groups = catalogue();

  return (
    <>
      <section className={s.hero}>
        <div className="container">
          <div className="head">
            <span className="eyebrow">{L(lang, 'Fitur', 'Features')}</span>
            <h1 className="h-page">{L(lang, 'Semua yang Anda butuhkan untuk mengelola data dan pekerjaan.', 'Everything you need to run your data and your work.')}</h1>
            <p className="lead">{L(lang, 'Setiap bagian Mustaka, cara kerjanya, dan contoh siap pakai untuk memulai.', 'Every part of Mustaka, how it works, and ready-made examples to start from.')}</p>
          </div>
          <nav className={s.jump} data-stagger aria-label={L(lang, 'Lompat ke fitur', 'Jump to a feature')}>
            {MODULES.map((m) => (
              <a key={m.slug} href={`#${m.slug}`} data-tone={m.tone}><Icon name={m.icon} size={18} />{L(lang, m.name.id, m.name.en)}</a>
            ))}
          </nav>
        </div>
      </section>

      {MODULES.map((m, i) => {
        const x = d[m.slug];
        return (
          <section key={m.slug} id={m.slug} className={`${s.feature} ${i % 2 ? 'section--soft' : ''}`}>
            <div className={`container ${s.row}`} data-flip={i % 2 || undefined}>
              <div className={s.text}>
                <span className={s.name}><span className={s.nameIcon} data-tone={m.tone}><Icon name={m.icon} size={20} /></span>{L(lang, m.name.id, m.name.en)}</span>
                <h2>{x.benefit}</h2>
                <ol className={s.steps}>
                  {x.steps.map((step, n) => (
                    <li key={step}><span>{n + 1}</span>{step}</li>
                  ))}
                </ol>
                <div className={s.meta}>
                  {x.presets.map((p) => (
                    <a key={p} className={s.chip} href="#presets" data-tone={p === 'hr' ? 'orange' : 'blue'}><Icon name="solar:widget-add-bold-duotone" size={16} />{presetName[p]}</a>
                  ))}
                  <a className="link" href={LINKS.docs}>{L(lang, 'Baca di Docs', 'Read the docs')} <Icon name="solar:arrow-right-up-linear" size={16} /></a>
                </div>
              </div>
              <div className={s.visual} data-tone={m.tone}>{x.mock}</div>
            </div>
          </section>
        );
      })}

      <section className="section" id="presets">
        <div className="container">
          <div className="head">
            <span className="eyebrow">{L(lang, 'Preset', 'Presets')}</span>
            <h2 className="h-section">{L(lang, 'Mulai dari contoh yang sudah jalan.', 'Start from an example that already works.')}</h2>
            <p className="lead">{L(lang, 'Preset membawa tabel, peran, alur, formulir, dan dasbor sekaligus. Setelah dipasang, semuanya bebas Anda ubah, dan preset bisa digabung.', 'A preset brings tables, roles, flows, forms, and dashboards in one go. Once installed, you can change everything, and presets can be combined.')}</p>
          </div>
          <Hub lang={lang} />
          <div className={s.presets} data-stagger>
            <article className={s.preset} data-tone="orange">
              <Icon name="solar:case-round-bold-duotone" size={32} className={s.presetIcon} />
              <h3>{presetName.hr}</h3>
              <p className="muted">{L(lang, 'Data karyawan, pengajuan cuti, dan absensi. Lengkap dengan peran Admin, Atasan, dan Karyawan, tiga alur contoh, formulir cuti, dan dasbor.', 'Employee records, leave requests, and attendance. Comes with Admin, Manager, and Employee roles, three example flows, a leave form, and a dashboard.')}</p>
            </article>
            <article className={s.preset} data-tone="blue">
              <Icon name="solar:square-academic-cap-bold-duotone" size={32} className={s.presetIcon} />
              <h3>{presetName.school}</h3>
              <p className="muted">{L(lang, 'Data siswa, pegawai, kelas, dan perizinan. Lengkap dengan peran, tujuh alur contoh, tiga formulir, dan dua dasbor.', 'Students, staff, classes, and permissions. Comes with roles, seven example flows, three forms, and two dashboards.')}</p>
            </article>
            <article className={`${s.preset} ${s.presetOwn}`} data-tone="violet">
              <Icon name="solar:widget-add-bold-duotone" size={32} className={s.presetIcon} />
              <h3>{L(lang, 'Susun sendiri', 'Build your own')}</h3>
              <p className="muted">{L(lang, 'Mulai dari kosong untuk kebutuhan apa pun: penjualan, stok, layanan pelanggan, kegiatan, dan lainnya.', 'Start from scratch for anything: sales, stock, customer service, events, and more.')}</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--soft" id="catalogue">
        <div className="container">
          <div className="head">
            <span className="eyebrow">{L(lang, 'Katalog', 'Catalogue')}</span>
            <h2 className="h-section">{L(lang, 'Katalog fitur lengkap.', 'The full feature catalogue.')}</h2>
            <p className="lead">{L(lang, 'Sebagian fitur masih dalam rencana dan ditandai demikian.', 'Some items are on the roadmap; they are marked as such.')}</p>
          </div>
          <div className={s.catalogue} data-stagger>
            {groups.map((g) => (
              <details key={g.gid} className={s.group} data-tone={g.tone}>
                <summary>
                  <Icon name={g.icon} size={22} className={s.groupIcon} />
                  <span>{L(lang, g.id, g.en)}</span>
                  <small>{g.rows.length}</small>
                  <Icon name="solar:alt-arrow-down-linear" size={18} className={s.groupChev} />
                </summary>
                <ul>
                  {g.rows.map((r) => (
                    <li key={r.id}>
                      <span>{L(lang, r.id, r.en)}</span>
                      {r.status === 'Menyusul' && <em>{L(lang, 'Menyusul', 'Planned')}</em>}
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
