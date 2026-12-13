export const BRAND_SVG_PATHS = `
  <path fill="currentColor" d="M272.4,101.79l-88.69,94.6c-12.46,13.3-34.78,4.48-34.78-13.75V101L237.62,6.4C250.09-6.9,272.4,1.92,272.4,20.15Z"></path>
  <path fill="currentColor" d="M334.14,121.42V86c0-18.23-22.31-27-34.78-13.75L272.4,101v81.64c0,18.23,22.32,27.05,34.78,13.75L320.66,182l13.48-14.38,28.8-30.72a5.78,5.78,0,0,0-4.21-9.73H339.92A5.77,5.77,0,0,1,334.14,121.42Z"></path>
  <path fill="currentColor" d="M114.15,6.4h0L25.46,101h0L1.57,126.48a5.78,5.78,0,0,0,4.22,9.73H19.68A5.78,5.78,0,0,1,25.46,142v40.65c0,18.23,22.31,27.05,34.78,13.75l88.69-94.6v-81C148.93,2.65,127-6.44,114.15,6.4Z"></path>
`

export function renderBrandSvg(className = 'w-7 h-4'): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 364.51 202.79" class="${className}" aria-hidden="true">${BRAND_SVG_PATHS}</svg>`
}

export const LINKS = {
  prototype: 'https://mustaka-prototype.sekeco.workers.dev/core',
  github: 'https://github.com/rasyidly/mustaka',
  licenseName: 'PolyForm Noncommercial 1.0.0',
  licenseUrl: 'https://polyformproject.org/licenses/noncommercial/1.0.0/'
} as const

export type OrgTypeId = 'PESANTREN' | 'SCHOOL' | 'BOOTCAMP' | 'UNIVERSITY'

export interface RosterRow {
  name: string
  unit: string
  score: number
  status: 'Tuntas' | 'Perbaikan' | 'Berjalan'
}

export interface VocabularyPreset {
  id: OrgTypeId
  label: string
  orgName: string
  yearLabel: string
  periodLabel: string
  groupSample: string
  terms: {
    student: string
    group: string
    unit: string
    employee: string
    finalResult: string
  }
  highlightNote: string
  roster: RosterRow[]
  recommendedExtensions: string[]
}

export const VOCABULARIES: VocabularyPreset[] = [
  {
    id: 'PESANTREN',
    label: 'Pesantren',
    orgName: 'Pesantren Nurul Ilmi',
    yearLabel: 'Tahun Pelajaran 2026/2027',
    periodLabel: 'Semester Gasal',
    groupSample: 'Halaqah Tahfidz 1',
    terms: {
      student: 'Santri',
      group: 'Halaqah',
      unit: 'Kitab',
      employee: 'Ustadz & Staf',
      finalResult: 'Hasil Akhir'
    },
    highlightNote: 'Istilah santri, halaqah, kitab, dan musyrif muncul seragam di seluruh layar tanpa mengubah skema data.',
    roster: [
      { name: 'Muhammad Farhan', unit: 'Tahfidz Juz 30', score: 94, status: 'Tuntas' },
      { name: 'Zaid Abdurrahman', unit: 'Fiqih Ibadah', score: 88, status: 'Tuntas' },
      { name: 'Hamzah Al-Ghifari', unit: 'Nahwu Dasar', score: 72, status: 'Perbaikan' },
      { name: 'Bilal Ramadhan', unit: 'Tahfidz Juz 29', score: 85, status: 'Berjalan' }
    ],
    recommendedExtensions: ['Setoran Tahfidz', 'Presensi', 'Keuangan & SPP']
  },
  {
    id: 'SCHOOL',
    label: 'Sekolah',
    orgName: 'SMP Al-Hikmah',
    yearLabel: 'Tahun Pelajaran 2026/2027',
    periodLabel: 'Semester Gasal',
    groupSample: 'Rombel 7A',
    terms: {
      student: 'Siswa',
      group: 'Rombel',
      unit: 'Mata Pelajaran',
      employee: 'Guru & Staf',
      finalResult: 'Hasil Akhir'
    },
    highlightNote: 'Rombel, mata pelajaran, penugasan wali kelas, hingga sinkronisasi Dapodik tersusun rapi per periode.',
    roster: [
      { name: 'Aisyah Nur Fadhilah', unit: 'Matematika', score: 92, status: 'Tuntas' },
      { name: 'Muhammad Rizky Hakim', unit: 'Bahasa Indonesia', score: 87, status: 'Tuntas' },
      { name: 'Salman Al-Farisi', unit: 'Ilmu Pengetahuan Alam', score: 74, status: 'Perbaikan' },
      { name: 'Nadia Putri Lestari', unit: 'Bahasa Inggris', score: 90, status: 'Tuntas' }
    ],
    recommendedExtensions: ['Presensi', 'Buku Nilai & Rapor', 'Sinkron Dapodik']
  },
  {
    id: 'BOOTCAMP',
    label: 'Bootcamp',
    orgName: 'Akademi Koding Nusantara',
    yearLabel: 'Angkatan 2026',
    periodLabel: 'Batch 14',
    groupSample: 'Batch Fullstack 14',
    terms: {
      student: 'Peserta',
      group: 'Batch',
      unit: 'Modul',
      employee: 'Mentor & Staf',
      finalResult: 'Hasil Akhir'
    },
    highlightNote: 'Kelola gelombang batch pendek, mentor kelas, capaian modul, dan otomasi notifikasi tanpa tabel rumit.',
    roster: [
      { name: 'Raka Pratama', unit: 'Fondasi TypeScript', score: 95, status: 'Tuntas' },
      { name: 'Dina Kusuma', unit: 'Arsitektur API', score: 89, status: 'Tuntas' },
      { name: 'Bagas Saputra', unit: 'Basis Data Relasional', score: 76, status: 'Perbaikan' },
      { name: 'Tania Wijaya', unit: 'Proyek Akhir', score: 91, status: 'Berjalan' }
    ],
    recommendedExtensions: ['Presensi', 'Ujian CBT', 'Google Sheets']
  },
  {
    id: 'UNIVERSITY',
    label: 'Kampus',
    orgName: 'Universitas Pelita Bangsa',
    yearLabel: 'Tahun Akademik 2026/2027',
    periodLabel: 'Semester Ganjil',
    groupSample: 'Kelas TI-3B',
    terms: {
      student: 'Mahasiswa',
      group: 'Kelas',
      unit: 'Mata Kuliah',
      employee: 'Dosen & Staf',
      finalResult: 'Hasil Akhir'
    },
    highlightNote: 'Satu identitas mahasiswa tetap utuh lintas fakultas, program studi, hingga unit pelatihan dalam satu Instance.',
    roster: [
      { name: 'Fajar Nugroho', unit: 'Rekayasa Perangkat Lunak', score: 91, status: 'Tuntas' },
      { name: 'Siti Rahmawati', unit: 'Struktur Data', score: 86, status: 'Tuntas' },
      { name: 'Hendra Wijaya', unit: 'Sistem Operasi', score: 71, status: 'Perbaikan' },
      { name: 'Laila Azzahra', unit: 'Interaksi Manusia Komputer', score: 93, status: 'Tuntas' }
    ],
    recommendedExtensions: ['Presensi', 'Buku Nilai & Rapor', 'Perpustakaan']
  }
]

export interface GlobalPersonOrgLink {
  orgName: string
  orgType: string
  roleInOrg: string
  visibleData: string
  isolatedBoundary: string
}

export const GLOBAL_PERSON_DEMO = {
  personName: 'Ahmad Fauzi',
  personCode: 'Identitas Global #01J9M8',
  caption: 'Pratinjau contoh: satu manusia hanya tercatat satu kali sebagai Person global, tetapi setiap lembaga memiliki Person Profile dan batas data sendiri.',
  memberships: [
    {
      orgName: 'SMP Al-Hikmah',
      orgType: 'Sekolah',
      roleInOrg: 'Orang Tua / Wali',
      visibleData: 'Hanya membaca hasil akhir dan presensi anaknya sendiri.',
      isolatedBoundary: 'Tidak bisa melihat profil atau jadwal dari lembaga lain.'
    },
    {
      orgName: 'Pesantren Nurul Ilmi',
      orgType: 'Pesantren',
      roleInOrg: 'Ustadz (Pengajar)',
      visibleData: 'Mengelola setoran kitab dan hasil akhir di Halaqah yang diampu.',
      isolatedBoundary: 'Data kontak dan catatan internal khusus Pesantren Nurul Ilmi.'
    },
    {
      orgName: 'Akademi Koding Nusantara',
      orgType: 'Bootcamp',
      roleInOrg: 'Peserta Batch',
      visibleData: 'Melihat progres modul dan hasil akhir miliknya sendiri.',
      isolatedBoundary: 'Terisolasi penuh pada tingkat baris (row-level policy).'
    }
  ] satisfies GlobalPersonOrgLink[]
}

export interface CorePillar {
  key: string
  badge: 'Inti'
  title: string
  summary: string
  detail: string
}

export const CORE_PILLARS: CorePillar[] = [
  {
    key: 'core.vocabulary',
    badge: 'Inti',
    title: 'Kosakata mengikuti lembaga',
    summary: 'Siswa atau santri, rombel atau halaqah, mata pelajaran atau kitab.',
    detail: 'Preferensi jenis lembaga menyesuaikan seluruh istilah antarmuka otomatis, dan admin tetap bebas menimpa istilah khusus tanpa mengubah struktur data.'
  },
  {
    key: 'core.global-person',
    badge: 'Inti',
    title: 'Satu identitas, banyak lembaga',
    summary: 'Satu Instance menjalankan banyak lembaga dengan isolasi data tingkat baris.',
    detail: 'Satu manusia hanya punya satu identitas global (Person). Lembaga baru hanya menautkan Person Profile lokal, sehingga data antar lembaga tidak pernah bercampur.'
  },
  {
    key: 'core.period-rollover',
    badge: 'Inti',
    title: 'Periode terkunci & Period Rollover',
    summary: 'Salin rombel dan penugasan mengajar ke periode baru dalam beberapa klik.',
    detail: 'Periode yang sudah selesai dapat dikunci menjadi arsip baca-saja. Snapshot kode dan nama unit menjaga histori hasil akhir tetap akurat walau kurikulum diperbarui.'
  },
  {
    key: 'core.final-result',
    badge: 'Inti',
    title: 'Fokus pada hasil akhir yang bersih',
    summary: 'Inti akademik tidak dibebani aturan rapor yang kaku.',
    detail: 'Core mencatat siapa belajar apa, di kelompok mana, dengan siapa, dan hasil akhirnya. Bobot nilai, kriteria lulus, dan cetak rapor hadir lewat Ekstensi.'
  },
  {
    key: 'core.rbac-2fa',
    badge: 'Inti',
    title: 'Peran dinamis, 2FA & akses berbasis relasi',
    summary: 'Sembunyikan tombol yang tidak berhak diakses, bukan menampilkannya nonaktif.',
    detail: 'Selain Owner dan Admin, lembaga bebas merakit peran khusus di matriks izin. Guru otomatis menjangkau kelas ajarnya, wali menjangkau anak asuhnya, dan akun dilindungi 2FA.'
  },
  {
    key: 'core.acf-storage-logs',
    badge: 'Inti',
    title: 'Custom Fields, Berkas & Riwayat ringan',
    summary: 'Tambah kolom khusus per lembaga tanpa merusak basis data inti.',
    detail: 'Custom Fields (ACF) mendukung tanda wajib dan sensitif per peran. Berkas membaca langsung folder terpisah per lembaga, dan Riwayat membaca log harian tanpa membebani tabel.'
  }
]

export type WorkflowNodeKind = 'pemicu' | 'kondisi' | 'aksi'

export interface WorkflowNode {
  id: string
  kind: WorkflowNodeKind
  key: string
  label: string
  detail: string
  simStatus: 'success' | 'failed' | 'skipped'
  simNote: string
}

export interface WorkflowScenario {
  id: string
  name: string
  orgContext: string
  description: string
  triggerLabel: string
  nodes: WorkflowNode[]
}

export const WORKFLOW_SCENARIOS: WorkflowScenario[] = [
  {
    id: 'welcome-student',
    name: 'Sambut siswa baru',
    orgContext: 'SMP Al-Hikmah',
    description: 'Saat data siswa baru dibuat, kirim undangan akun wali, catat ke Google Sheets, dan kabari wali kelas.',
    triggerLabel: 'Pemicu data: siswa dibuat',
    nodes: [
      {
        id: 'n1',
        kind: 'pemicu',
        key: 'core.student.created',
        label: 'Siswa dibuat',
        detail: 'Semua rombel aktif',
        simStatus: 'success',
        simNote: 'Aisyah Nur Fadhilah masuk Rombel 7A'
      },
      {
        id: 'n2',
        kind: 'aksi',
        key: 'core.parent.invite',
        label: 'Undang orang tua',
        detail: 'Kirim tautan aktivasi ke email wali',
        simStatus: 'success',
        simNote: 'Undangan dikirim ke wali terdaftar'
      },
      {
        id: 'n3',
        kind: 'aksi',
        key: 'gsheets.append',
        label: 'Tambah baris Sheets',
        detail: 'Sheet: Data Siswa Baru',
        simStatus: 'success',
        simNote: 'Baris baru tersimpan di spreadsheet'
      },
      {
        id: 'n4',
        kind: 'aksi',
        key: 'core.send-notification',
        label: 'Notifikasi di aplikasi',
        detail: 'Penerima: Wali kelas terkait',
        simStatus: 'success',
        simNote: 'Terkirim ke lonceng notifikasi wali kelas'
      }
    ]
  },
  {
    id: 'low-score-alert',
    name: 'Peringatan hasil di bawah batas',
    orgContext: 'SMP Al-Hikmah',
    description: 'Jika hasil akhir di bawah 70, kabari wali lewat WhatsApp dan catat rekap tindak lanjut.',
    triggerLabel: 'Pemicu data: hasil akhir diinput',
    nodes: [
      {
        id: 'l1',
        kind: 'pemicu',
        key: 'core.result.recorded',
        label: 'Hasil akhir diinput',
        detail: 'Semua mata pelajaran',
        simStatus: 'success',
        simNote: 'Salman Al-Farisi (Matematika: 64)'
      },
      {
        id: 'l2',
        kind: 'kondisi',
        key: 'core.condition',
        label: 'Cek kondisi skor',
        detail: 'Jika skor < 70',
        simStatus: 'success',
        simNote: 'Skor 64 memenuhi syarat (< 70)'
      },
      {
        id: 'l3',
        kind: 'aksi',
        key: 'whatsapp.send',
        label: 'Kirim pesan WhatsApp',
        detail: 'Integrasi WhatsApp Business',
        simStatus: 'failed',
        simNote: 'Gagal: integrasi WhatsApp belum dihubungkan (eksekusi bisa dilanjutkan ulang)'
      },
      {
        id: 'l4',
        kind: 'aksi',
        key: 'gsheets.append',
        label: 'Catat di Rekap Nilai',
        detail: 'Sheet: Tindak Lanjut 2026',
        simStatus: 'skipped',
        simNote: 'Dilewati karena langkah sebelumnya butuh sambungan ulang'
      }
    ]
  },
  {
    id: 'tahfidz-reminder',
    name: 'Pengingat setoran tahfidz',
    orgContext: 'Pesantren Nurul Ilmi',
    description: 'Setiap pagi pukul 07:00 kirim pengingat pencatatan setoran harian ke musyrif halaqah.',
    triggerLabel: 'Pemicu jadwal: harian 07:00',
    nodes: [
      {
        id: 't1',
        kind: 'pemicu',
        key: 'core.schedule.daily',
        label: 'Jadwal harian',
        detail: 'Setiap hari pukul 07:00 WIB',
        simStatus: 'success',
        simNote: 'Dipicu otomatis oleh worker latar belakang'
      },
      {
        id: 't2',
        kind: 'aksi',
        key: 'core.send-notification',
        label: 'Notifikasi ke musyrif',
        detail: 'Ingatkan catat ziyadah & murojaah',
        simStatus: 'success',
        simNote: 'Notifikasi terkirim ke musyrif halaqah aktif'
      },
      {
        id: 't3',
        kind: 'aksi',
        key: 'telegram.send-message',
        label: 'Siarkan via bot Telegram',
        detail: 'Grup pengampu tahfidz',
        simStatus: 'success',
        simNote: 'Ringkasan jadwal setoran masuk grup Telegram'
      }
    ]
  },
  {
    id: 'weekly-attendance',
    name: 'Rekap presensi mingguan',
    orgContext: 'Semua Lembaga',
    description: 'Setiap Senin pagi kumpulkan ringkasan kehadiran pekan lalu dan bagikan ke wali kelas.',
    triggerLabel: 'Pemicu jadwal: Senin 07:00',
    nodes: [
      {
        id: 'a1',
        kind: 'pemicu',
        key: 'core.schedule.weekly',
        label: 'Jadwal mingguan',
        detail: 'Setiap Senin pukul 07:00 WIB',
        simStatus: 'success',
        simNote: 'Jadwal mingguan aktif berjalan'
      },
      {
        id: 'a2',
        kind: 'aksi',
        key: 'attendance.summarize',
        label: 'Kumpulkan rekap presensi',
        detail: 'Ekstensi Presensi periode aktif',
        simStatus: 'success',
        simNote: 'Ringkasan hadir, izin, dan alpa siap'
      },
      {
        id: 'a3',
        kind: 'aksi',
        key: 'core.send-notification',
        label: 'Kirim ke wali kelas',
        detail: 'Tautan langsung ke halaman rekap',
        simStatus: 'success',
        simNote: 'Seluruh wali kelas menerima tautan rekap'
      }
    ]
  }
]

export interface ExtensionItem {
  id: string
  name: string
  author: string
  official: boolean
  kind: 'module' | 'integration'
  category: string
  plan: 'free' | 'pro'
  orgTypes?: OrgTypeId[]
  requires?: string
  description: string
  defaultInstalled?: boolean
}

export const EXTENSIONS_CATALOG: ExtensionItem[] = [
  {
    id: 'attendance',
    name: 'Presensi',
    author: 'Mustaka',
    official: true,
    kind: 'module',
    category: 'Akademik',
    plan: 'free',
    description: 'Absensi harian siswa/santri dan pegawai dengan QR sesi, rekap otomatis, serta pemicu workflow.',
    defaultInstalled: true
  },
  {
    id: 'gradebook',
    name: 'Buku Nilai & Rapor',
    author: 'Mustaka',
    official: true,
    kind: 'module',
    category: 'Akademik',
    plan: 'free',
    description: 'Input komponen nilai, bobot penilaian, dan cetak rapor PDF sesuai kurikulum lembaga.',
    defaultInstalled: true
  },
  {
    id: 'tahfidz',
    name: 'Setoran Tahfidz',
    author: 'Komunitas Tahfidz',
    official: false,
    kind: 'module',
    category: 'Pesantren',
    plan: 'free',
    orgTypes: ['PESANTREN'],
    description: 'Catat ziyadah, murojaah, penilaian tajwid, dan capaian juz per santri di halaqah.'
  },
  {
    id: 'billing',
    name: 'Keuangan & SPP',
    author: 'Mustaka',
    official: true,
    kind: 'module',
    category: 'Keuangan',
    plan: 'pro',
    description: 'Tagihan SPP berkala, pencatatan pembayaran virtual account, dan laporan kas per periode.'
  },
  {
    id: 'ppdb',
    name: 'PPDB Online',
    author: 'Mustaka',
    official: true,
    kind: 'module',
    category: 'Administrasi',
    plan: 'pro',
    description: 'Gelombang pendaftaran, verifikasi berkas calon peserta, dan konversi langsung ke data Inti.'
  },
  {
    id: 'dapodik',
    name: 'Sinkron Dapodik',
    author: 'Mustaka',
    official: true,
    kind: 'module',
    category: 'Administrasi',
    plan: 'free',
    orgTypes: ['SCHOOL'],
    description: 'Sinkronisasi dua arah data siswa, GTK, dan rombel khusus sekolah formal.'
  },
  {
    id: 'cbt',
    name: 'Ujian CBT',
    author: 'ExamKit',
    official: false,
    kind: 'module',
    category: 'Akademik',
    plan: 'pro',
    requires: 'Buku Nilai & Rapor',
    description: 'Bank soal, ujian berbasis komputer, dan koreksi otomatis yang menulis skor ke Buku Nilai.'
  },
  {
    id: 'library',
    name: 'Perpustakaan',
    author: 'Rumah Baca ID',
    official: false,
    kind: 'module',
    category: 'Fasilitas',
    plan: 'free',
    description: 'Katalog buku, peminjaman lewat pindai kartu QR siswa, dan pencatatan keterlambatan.'
  },
  {
    id: 'telegram',
    name: 'Telegram',
    author: 'Mustaka',
    official: true,
    kind: 'integration',
    category: 'Komunikasi',
    plan: 'free',
    description: 'Kirim pengumuman atau pengingat jadwal ke grup dan kanal Telegram lewat bot lembaga.',
    defaultInstalled: true
  },
  {
    id: 'gsheets',
    name: 'Google Sheets',
    author: 'Google',
    official: true,
    kind: 'integration',
    category: 'Produktivitas',
    plan: 'free',
    description: 'Sinkronkan baris siswa baru, rekap hasil akhir, dan presensi ke spreadsheet secara otomatis.'
  },
  {
    id: 'gcal',
    name: 'Google Calendar',
    author: 'Google',
    official: true,
    kind: 'integration',
    category: 'Produktivitas',
    plan: 'free',
    description: 'Buat jadwal ujian, rapat wali murid, dan agenda remedial otomatis dari langkah Workflow.'
  },
  {
    id: 'gmail',
    name: 'Gmail',
    author: 'Google',
    official: true,
    kind: 'integration',
    category: 'Komunikasi',
    plan: 'free',
    description: 'Kirim pengumuman, rapor, dan surat resmi memakai akun Gmail milik lembaga sendiri.'
  },
  {
    id: 'gdrive',
    name: 'Google Drive',
    author: 'Google',
    official: true,
    kind: 'integration',
    category: 'Penyimpanan',
    plan: 'free',
    description: 'Cadangkan rapor PDF dan dokumen penting ke folder Drive lembaga atau tarik ke Berkas.'
  },
  {
    id: 'gforms',
    name: 'Google Forms',
    author: 'Google',
    official: true,
    kind: 'integration',
    category: 'Produktivitas',
    plan: 'free',
    description: 'Picu workflow otomatis saat ada respons formulir pendaftaran atau izin kegiatan baru.'
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp Business',
    author: 'Notif.id',
    official: false,
    kind: 'integration',
    category: 'Komunikasi',
    plan: 'pro',
    description: 'Kirim notifikasi kehadiran, tagihan SPP, dan peringatan hasil belajar langsung ke wali murid.'
  },
  {
    id: 'slack',
    name: 'Slack',
    author: 'Slack',
    official: false,
    kind: 'integration',
    category: 'Komunikasi',
    plan: 'free',
    description: 'Kirim ringkasan operasional harian ke kanal tim tata usaha dan tim IT lembaga.'
  },
  {
    id: 'notion',
    name: 'Notion',
    author: 'Notion Labs',
    official: false,
    kind: 'integration',
    category: 'Produktivitas',
    plan: 'free',
    description: 'Catat notulen rapat, pembinaan santri, dan arsip konseling otomatis ke database Notion.'
  }
]

export interface RbacRolePreview {
  id: string
  name: string
  scope: string
  permissions: { resource: string; label: string; access: 'tulis' | 'baca' | 'relasi' | 'tersembunyi' }[]
  visibleActions: string[]
  hiddenActions: string[]
}

export const RBAC_ROLES: RbacRolePreview[] = [
  {
    id: 'owner',
    name: 'Owner',
    scope: 'Pembuat lembaga dengan seluruh izin dan kendali penuh pengaturan.',
    permissions: [
      { resource: 'core::students', label: 'Data Siswa / Santri', access: 'tulis' },
      { resource: 'core::groups', label: 'Rombel / Halaqah', access: 'tulis' },
      { resource: 'core::final-results', label: 'Hasil Akhir', access: 'tulis' },
      { resource: 'core::workflows', label: 'Visual Workflow', access: 'tulis' },
      { resource: 'core::storage', label: 'Berkas Lembaga', access: 'tulis' },
      { resource: 'core::settings', label: 'Peran & Preferensi', access: 'tulis' }
    ],
    visibleActions: ['Tambah & hapus anggota', 'Edit matriks peran', 'Kunci periode', 'Pasang ekstensi'],
    hiddenActions: ['Panel kontrol Instance (khusus Super Admin)']
  },
  {
    id: 'tu-admin',
    name: 'Tata Usaha (Peran Dinamis)',
    scope: 'Peran kustom yang dirakit admin lembaga untuk operasional harian.',
    permissions: [
      { resource: 'core::students', label: 'Data Siswa / Santri', access: 'tulis' },
      { resource: 'core::groups', label: 'Rombel / Halaqah', access: 'tulis' },
      { resource: 'core::final-results', label: 'Hasil Akhir', access: 'baca' },
      { resource: 'core::workflows', label: 'Visual Workflow', access: 'baca' },
      { resource: 'core::storage', label: 'Berkas Lembaga', access: 'tulis' },
      { resource: 'core::settings', label: 'Peran & Preferensi', access: 'tersembunyi' }
    ],
    visibleActions: ['Tambah siswa & undang wali', 'Atur anggota rombel', 'Kelola folder Berkas'],
    hiddenActions: ['Ubah matriks peran', 'Kunci periode', 'Hapus lembaga']
  },
  {
    id: 'teacher',
    name: 'Guru / Ustadz',
    scope: 'Akses otomatis berbasis relasi penugasan mengajar tanpa izin global.',
    permissions: [
      { resource: 'core::students', label: 'Data Siswa / Santri', access: 'relasi' },
      { resource: 'core::groups', label: 'Rombel / Halaqah', access: 'relasi' },
      { resource: 'core::final-results', label: 'Hasil Akhir', access: 'tulis' },
      { resource: 'core::workflows', label: 'Visual Workflow', access: 'tersembunyi' },
      { resource: 'core::storage', label: 'Berkas Lembaga', access: 'baca' },
      { resource: 'core::settings', label: 'Peran & Preferensi', access: 'tersembunyi' }
    ],
    visibleActions: ['Input hasil akhir kelas ajar', 'Lihat daftar anggota kelas ajar', 'Unduh berkas ajar'],
    hiddenActions: ['Data rombel lain', 'Pengaturan lembaga', 'Editor Workflow']
  },
  {
    id: 'parent',
    name: 'Orang Tua / Wali',
    scope: 'Menjangkau data anak asuh melalui relasi Parentship lintas periode.',
    permissions: [
      { resource: 'core::students', label: 'Data Siswa / Santri', access: 'relasi' },
      { resource: 'core::groups', label: 'Rombel / Halaqah', access: 'relasi' },
      { resource: 'core::final-results', label: 'Hasil Akhir', access: 'relasi' },
      { resource: 'core::workflows', label: 'Visual Workflow', access: 'tersembunyi' },
      { resource: 'core::storage', label: 'Berkas Lembaga', access: 'tersembunyi' },
      { resource: 'core::settings', label: 'Peran & Preferensi', access: 'tersembunyi' }
    ],
    visibleActions: ['Pantau hasil akhir anak', 'Lihat notifikasi dari lembaga', 'Kelola keamanan akun 2FA'],
    hiddenActions: ['Daftar siswa lain', 'Seluruh tombol edit data', 'Berkas internal lembaga']
  }
]

export interface DeployPath {
  id: 'self-host' | 'cloud' | 'on-premise'
  badge: string
  title: string
  subtitle: string
  highlights: string[]
  ctaLabel: string
  action: 'github' | 'modal-cloud' | 'modal-on-premise'
}

export const DEPLOY_PATHS: DeployPath[] = [
  {
    id: 'self-host',
    badge: 'Gratis (PolyForm Noncommercial 1.0.0)',
    title: 'Self-Host di Server Sendiri',
    subtitle: 'Unduh kode sumber, jalankan dengan Docker Compose dan Postgres, lalu modifikasi bebas untuk kebutuhan non-komersial termasuk lembaga pendidikan.',
    highlights: [
      'Satu Docker Compose berisi API, Worker, Web, dan Postgres',
      'Bebas menulis Ekstensi internal dan integrasi sesuai alur lembaga',
      'Data dan berkas tersimpan penuh di infrastruktur milikmu sendiri',
      'Tidak boleh dijual kembali atau di-hosting berbayar oleh pihak ketiga'
    ],
    ctaLabel: 'Buka Repositori GitHub',
    action: 'github'
  },
  {
    id: 'cloud',
    badge: 'Mulai Uji Coba',
    title: 'Managed Cloud oleh Tim Mustaka',
    subtitle: 'Fokus mengurus operasional akademik tanpa memelihara server. Pilih Instance bersama atau VPS khusus per lembaga.',
    highlights: [
      'Langsung siap dipakai dengan pembaruan rutin dan pencadangan terjadwal',
      'Isolasi data per lembaga dengan dukungan 2FA dan peran dinamis',
      'Pasang Ekstensi resmi dan integrasi langsung dari antarmuka',
      'Dukungan onboarding kosakata dan migrasi data awal lembaga'
    ],
    ctaLabel: 'Ajukan Uji Coba Cloud',
    action: 'modal-cloud'
  },
  {
    id: 'on-premise',
    badge: 'Hubungi Tim',
    title: 'On-Premise & Pengembangan Kustom',
    subtitle: 'Dirancang untuk yayasan multi-unit, jaringan pesantren, atau kampus yang membutuhkan instalasi lokal, ekstensi khusus, dan lisensi komersial tertulis.',
    highlights: [
      'Deployment di pusat data internal yayasan atau private cloud',
      'Pengembangan Ekstensi khusus dan integrasi sistem warisan lembaga',
      'Pendampingan arsitektur multi-lembaga dalam satu Instance',
      'Opsi lisensi komersial tertulis bagi penyelenggara pendidikan komersial'
    ],
    ctaLabel: 'Diskusikan Kebutuhan Tim',
    action: 'modal-on-premise'
  }
]

export interface ThemeMeta {
  id: 'theme_1' | 'theme_2' | 'theme_3' | 'theme_4'
  href: string
  name: string
  codename: string
  owner: 'Antigravity' | 'OpenCode'
  status: 'Siap Ditinjau' | 'Menunggu Phase 1A' | 'Siap Dikerjakan OpenCode (Phase 1B)'
  mode: string
  palette: string[]
  typography: string
  threeJsFeature: string
  gsapFeature: string
  summary: string
}

export function checkExtensionDependency(
  extId: string,
  installedIds: ReadonlySet<string>
): string | null {
  const ext = EXTENSIONS_CATALOG.find((item) => item.id === extId)
  if (!ext || installedIds.has(extId) || !ext.requires) return null
  const dep = EXTENSIONS_CATALOG.find((item) => item.name === ext.requires)
  if (dep && !installedIds.has(dep.id)) {
    return `Pasang "${dep.name}" terlebih dahulu sebelum mengaktifkan ${ext.name}.`
  }
  return null
}

export const THEME_SHOWCASE_META: ThemeMeta[] = [
  {
    id: 'theme_1',
    href: '/theme_1/',
    name: 'Theme 1: Obsidian Core',
    codename: 'Dark Spatial Precision',
    owner: 'Antigravity',
    status: 'Siap Ditinjau',
    mode: 'Dark Editorial Spatial',
    palette: ['#080B0A', '#0D1210', '#F5F1E8', '#10B981'],
    typography: 'Bricolage Grotesque + Figtree + JetBrains Mono',
    threeJsFeature: 'Crystalline Orbital Global Person & Multi-Org Core dengan respons kursor dan scroll',
    gsapFeature: 'Pita kaligrafi SVG tersinkron scroll, koreografi panggung editorial, magnetic CTA quickTo',
    summary: 'Kontras editorial gelap dan kertas hangat beraksen zamrud Mustaka yang memvisualisasikan satu identitas global lintas lembaga.'
  },
  {
    id: 'theme_2',
    href: '/theme_2/',
    name: 'Theme 2: Lumina Kinetic',
    codename: 'Light Porcelain Editorial',
    owner: 'OpenCode',
    status: 'Siap Ditinjau',
    mode: 'Light Modern Editorial',
    palette: ['#F7F6F2', '#ECEAE2', '#0D1117', '#2563EB', '#A62E19'],
    typography: 'Instrument Serif + Source Sans 3',
    threeJsFeature: 'Refractive translucent wireframe topographic terrain di kanvas porselen terang',
    gsapFeature: 'Clip-path typographic reveals, GSAP Flip Vocabulary Morph, transisi editorial halus',
    summary: 'Tipografi publikasi akademik cerah berwibawa untuk pimpinan yayasan dan sekolah dengan tabel garis rambut berpresisi tinggi.'
  },
  {
    id: 'theme_3',
    href: '/theme_3/',
    name: 'Theme 3: Volt Horizon',
    codename: 'Petrol-Volt Dealing Precision',
    owner: 'Antigravity',
    status: 'Siap Ditinjau',
    mode: 'Petrol-Slate & Electric Volt',
    palette: ['#061C20', '#0D2A30', '#F4FBF9', '#D0FF43'],
    typography: 'Montserrat + Public Sans + JetBrains Mono',
    threeJsFeature: 'GLSL Topographic Telemetry Wave + Spatial Multi-Org Constellation',
    gsapFeature: 'Sticky Scroll-Zoom Workstation, aksen garis vektor Volt, navigasi cerita sticky',
    summary: 'Presisi teknis berpalet petrol gelap dan volt elektrik dengan panggung workstation kosakata sticky serta simulasi alur langsung.'
  },
  {
    id: 'theme_4',
    href: '/theme_4/',
    name: 'Theme 4: Aether Blueprint',
    codename: 'Hybrid Titanium Spatial CAD',
    owner: 'Antigravity',
    status: 'Siap Ditinjau',
    mode: 'Hybrid Titanium & Ice-Aluminum',
    palette: ['#0A0D12', '#EAEEF3', '#FF5E1A', '#38BDF8'],
    typography: 'Space Grotesk + IBM Plex Sans + IBM Plex Mono',
    threeJsFeature: 'Orthographic Isometric 3D Modular Cube Assembly (8 blok Ekstensi mengunci magnetis ke kubus Inti)',
    gsapFeature: 'Scrubbed 3D assembly timeline, Vernier caliper ruler scrub, chamfered PCB workflow bus',
    summary: 'Presisi arsitektural dua kontras (Anodized Titanium gelap & Brushed Ice-Aluminum terang) dengan perakitan kubus isometrik 3D.'
  }
]
