// Page copy for the preset, sector, and security pages (mustaka.md sections 6, 7, 9, 10).
// The sector pages are not presets: the brief lists only School and HR. Each item maps a sector example to
// capabilities marked Available in section 4, linked to its group in the catalogue (g1 to g10).

type Fact = [string, string];
type PresetCopy = { name: string; lead: string; entities: string[]; roles: string; facts: Fact[]; other: string };
type SectorCopy = { pill: string; name: string; center: string; title: string; lead: string; items: [string, string, string][] };

export const PRESETS: Record<string, { id: PresetCopy; en: PresetCopy; icons: string[]; other: string }> = {
  'preset-sekolah': {
    other: 'preset-kepegawaian',
    icons: ['ui:users', 'ui:briefcase', 'ui:graduation-cap', 'ui:calendar', 'ui:file-text', 'ui:user', 'ui:database', 'ui:check'],
    id: {
      name: 'Preset Sekolah', lead: 'Mulai dari sistem sekolah yang sudah jalan, bukan layar kosong. Setelah dipasang, semuanya jadi rakitan biasa milik Anda.',
      entities: ['Siswa', 'Pegawai', 'Kelas', 'Penempatan', 'Mapel', 'Penugasan mengajar', 'Pengaturan sekolah', 'Izin siswa'],
      roles: 'Dari kepala sekolah sampai wali murid',
      facts: [['Contoh workflow', '7'], ['Formulir', '3'], ['Dasbor', '2'], ['Tahun ajaran', 'Mulai Juli']],
      other: 'Lihat Preset Kepegawaian',
    },
    en: {
      name: 'School preset', lead: 'Start from a working school system, not an empty screen. Once installed, everything becomes your own assembly.',
      entities: ['Students', 'Employees', 'Classes', 'Enrollments', 'Subjects', 'Teaching assignments', 'School settings', 'Student leave'],
      roles: 'From principal to guardian',
      facts: [['Example workflows', '7'], ['Forms', '3'], ['Dashboards', '2'], ['Academic year', 'Starts in July']],
      other: 'See the HR preset',
    },
  },
  'preset-kepegawaian': {
    other: 'preset-sekolah',
    icons: ['ui:briefcase', 'ui:calendar', 'ui:clock'],
    id: {
      name: 'Preset Kepegawaian', lead: 'Data pegawai, pengajuan cuti, dan absensi yang sudah jalan sejak dipasang. Bisa berdiri sendiri atau dipasang di atas Preset Sekolah.',
      entities: ['Pegawai', 'Pengajuan cuti', 'Absensi'],
      roles: 'Admin Kepegawaian, Atasan, dan Karyawan',
      facts: [['Contoh workflow', '3'], ['Formulir', 'Formulir cuti'], ['Dasbor', 'Dasbor kepegawaian']],
      other: 'Lihat Preset Sekolah',
    },
    en: {
      name: 'HR preset', lead: 'Employees, leave requests, and attendance, working from the moment it is installed. It stands alone or installs on top of the School preset.',
      entities: ['Employees', 'Leave requests', 'Attendance'],
      roles: 'HR, managers, and staff',
      facts: [['Example workflows', '3'], ['Forms', 'A leave form'], ['Dashboards', 'A workforce dashboard']],
      other: 'See the School preset',
    },
  },
};

export const SECTORS: Record<string, { id: SectorCopy; en: SectorCopy; icons: string[] }> = {
  'untuk-pesantren': {
    icons: ['ui:users', 'ui:graduation-cap', 'ui:user', 'ui:file-text', 'ui:banknote'],
    id: {
      pill: 'Untuk pesantren', name: 'Mustaka untuk pesantren', center: 'Pesantren',
      title: 'Mustaka untuk pesantren: santri sampai laporan, dirakit tanpa kode',
      lead: 'Santri, halaqah, ustadz, perizinan pulang, dan keuangan santri, dirakit di browser dengan mesin yang sama. Kalau prosesnya bisa ditulis di kertas, kemungkinan besar bisa dirakit di Mustaka.',
      items: [
        ['Santri', 'Data santri dengan relasi ke wali dan halaqah. Satu orang satu catatan, jadi tidak ada santri yang tercatat dua kali di unit lain.', 'g8'],
        ['Halaqah', 'Kelompok halaqah dan pengampunya sebagai entity, dengan relasi many-to-many ke santri.', 'g1'],
        ['Ustadz', 'Data ustadz tertaut ke akun. Cakupan bernama seperti "halaqah yang saya ampu" membatasi data yang ia lihat.', 'g3'],
        ['Perizinan pulang', 'Wali mengisi formulir publik, pengasuh menyetujui dari kotak masuk Tugas, lengkap dengan tenggat dan riwayat keputusan.', 'g6'],
        ['Keuangan santri', 'Tagihan dan pembayaran sebagai entity, impor dari CSV, dan dasbor tanpa SQL yang bisa di-drill sampai barisnya.', 'g7'],
      ],
    },
    en: {
      pill: 'For pesantren', name: 'Mustaka for pesantren', center: 'Pesantren',
      title: 'Mustaka for pesantren: assembled without code',
      lead: 'Students, halaqah groups, teachers, home-leave permits, and student finances, assembled in the browser on the same engine. If you can sketch the process on paper, you can probably assemble it in Mustaka.',
      items: [
        ['Students', 'Student records related to guardians and halaqah groups. One person is one record, so nobody is entered twice in another unit.', 'g8'],
        ['Halaqah groups', 'Study groups and their teachers as entities, with many-to-many relations to students.', 'g1'],
        ['Teachers', 'Teacher records linked to accounts. A named scope such as "the groups I teach" limits what each one sees.', 'g3'],
        ['Home-leave permits', 'Guardians fill in a public form, caretakers approve from the Tasks inbox, with deadlines and a decision history.', 'g6'],
        ['Student finances', 'Invoices and payments as entities, imported from CSV, with SQL-free dashboards that drill down to the rows.', 'g7'],
      ],
    },
  },
  'untuk-yayasan': {
    icons: ['ui:users', 'ui:briefcase', 'ui:banknote', 'ui:heart-handshake', 'ui:file-text'],
    id: {
      pill: 'Untuk yayasan dan NGO', name: 'Mustaka untuk yayasan dan NGO', center: 'Yayasan',
      title: 'Mustaka untuk yayasan dan NGO: program sampai laporan donor, tanpa kode',
      lead: 'Penerima manfaat, program, donasi, relawan, dan laporan donor dalam satu instance, untuk semua unit yang Anda kelola.',
      items: [
        ['Penerima manfaat', 'Satu catatan per orang dengan deteksi duplikat, penggabungan, dan usulan perubahan data.', 'g8'],
        ['Program', 'Program per unit di pohon organisasi, dengan data terpisah per unit dan akses induk ke anak.', 'g3'],
        ['Donasi', 'Catatan donasi dengan impor CSV, rumus ala Excel, dan dasbor dengan target serta periode.', 'g7'],
        ['Relawan', 'Pendaftaran relawan lewat formulir publik dengan tautan dan QR, langsung menjadi record atau Tugas.', 'g5'],
        ['Laporan donor', 'Dasbor dibagikan hanya-baca ke akun pengurus atau donor; berbagi tidak pernah membuka data di baliknya.', 'g7'],
      ],
    },
    en: {
      pill: 'For foundations and NGOs', name: 'Mustaka for foundations and NGOs', center: 'Foundation',
      title: 'Mustaka for foundations and NGOs: assembled without code',
      lead: 'Beneficiaries, programmes, donations, volunteers, and donor reports in one instance, across every unit you run.',
      items: [
        ['Beneficiaries', 'One record per person, with duplicate detection, merging, and change proposals.', 'g8'],
        ['Programmes', 'Programmes per unit in the organisation tree, with data separated per unit and parent access to children.', 'g3'],
        ['Donations', 'Donation records with CSV import, Excel-like formulas, and dashboards with targets and periods.', 'g7'],
        ['Volunteers', 'Volunteer sign-up through a public form with its own link and QR, turned straight into a record or a Task.', 'g5'],
        ['Donor reports', 'Dashboards shared read-only with board or donor accounts; sharing never opens the data behind them.', 'g7'],
      ],
    },
  },
};

export const LANDS = [
  { page: 'preset-sekolah', id: { title: 'Preset Sekolah', text: 'Siap dipasang: siswa, kelas, mapel, izin siswa.' }, en: { title: 'School preset', text: 'Ready to install: students, classes, subjects, leave.' } },
  { page: 'preset-kepegawaian', id: { title: 'Preset Kepegawaian', text: 'Siap dipasang: pegawai, cuti, absensi.' }, en: { title: 'HR preset', text: 'Ready to install: employees, leave, attendance.' } },
  { page: 'untuk-pesantren', id: { title: 'Untuk pesantren', text: 'Santri, halaqah, ustadz, perizinan pulang.' }, en: { title: 'For pesantren', text: 'Students, halaqah, teachers, home-leave permits.' } },
  { page: 'untuk-yayasan', id: { title: 'Untuk yayasan dan NGO', text: 'Penerima manfaat, program, donasi, relawan.' }, en: { title: 'For foundations and NGOs', text: 'Beneficiaries, programmes, donations, volunteers.' } },
];

export const SECURITY = {
  id: {
    claims: [
      ['Data terpisah per organisasi', 'Setiap baris membawa organisasi; PostgreSQL RLS menegakkan batasnya.'],
      ['Izin sampai level field', 'Sembunyikan atau hanya baca, dihitung di API; baris di database.'],
      ['Rahasia tidak pernah bocor', 'Kredensial AES-256-GCM, tidak pernah dikirim balik, tidak masuk log.'],
      ['Panggilan keluar dibatasi', 'Jaringan privat, loopback, dan alamat metadata cloud ditolak.'],
      ['Semua perubahan tercatat', 'Satu tabel Log, tulis-saja, retensi per kategori, arsip bulanan.'],
      ['Akun terlindungi', '2FA TOTP, kode pemulihan, perangkat tepercaya, sesi per perangkat.'],
      ['Bisa diaudit', 'Riwayat per data, per orang, per pengaturan: nilai sebelum dan sesudah.'],
    ],
    ops: [
      'Jalan di server Anda sendiri atau sebagai cloud terkelola.',
      'Satu folder, satu compose, satu .env; installer yang menanyakan domain dan akun admin.',
      'HTTPS otomatis; domain sendiri kalau mau.',
      'Cadangan harian pukul 02.00 dengan 7 harian, 4 mingguan, dan 6 bulanan; pemulihannya diuji.',
      'Panel kesehatan langsung: penyimpanan, worker, antrean, cadangan, sertifikat, versi, pemakaian Asisten.',
    ],
    pipe: ['Mode pemeliharaan', 'Cadangan', 'Tarik versi', 'Migrasi', 'Cek kesehatan', 'Online lagi'],
  },
  en: {
    claims: [
      ['Data separated per organisation', 'Every row carries its organisation; PostgreSQL RLS enforces the boundary.'],
      ['Permissions down to the field', 'Hide or read-only, computed in the API; rows in the database.'],
      ['Secrets never leak', 'AES-256-GCM credentials, never sent back, never written to logs.'],
      ['Outbound calls restricted', 'Private networks, loopback, and cloud metadata addresses are refused.'],
      ['Every change recorded', 'One append-only Log table, retention per category, monthly archives.'],
      ['Accounts protected', 'TOTP 2FA, recovery codes, trusted devices, per-device sessions.'],
      ['Auditable', 'History per record, per person, per setting: the value before and after.'],
    ],
    ops: [
      'Runs on your own server or as a managed cloud instance.',
      'One folder, one compose file, one .env; an installer that asks for your domain and admin account.',
      'HTTPS automatic; your own domain if you want it.',
      'Daily backups at 02:00 with 7 daily, 4 weekly, and 6 monthly copies; restores are tested.',
      'A live health panel: storage, workers, queue, backups, certificate, version, assistant usage.',
    ],
    pipe: ['Maintenance mode', 'Backup', 'Pull', 'Migrate', 'Health check', 'Back online'],
  },
};
