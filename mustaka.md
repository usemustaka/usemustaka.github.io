# Mustaka — Brief Landing Page (EN/ID)

> **Versi:** 2026-12-13 · **Status produk:** closed-source, siap dipakai (production-ready) · **Kontak:** [info@sekeco.id](mailto:info@sekeco.id)
> **Sumber kebenaran:** ADR `docs/adr/0001–0024`, `GLOSSARY.md`, `PRODUCT.md`, preset Sekolah & Kepegawaian.
> **Cara pakai brief:** dokumen ini adalah sumber konten, bukan aturan desain. Semua naskah di sini siap dipindahkan ke halaman; bagian 4 adalah katalog fitur yang harus muncul (boleh diringkas di halaman, tidak boleh dikarang).

---

## 1. Ringkasan Brief

**Produk.** Mustaka adalah platform low-code untuk sistem administrasi. Semuanya berupa data yang dirakit di browser: entity, field, formulir, workflow, peran, dan dasbor. Tidak ada Extension, tidak ada kode kustom, tidak ada langkah "tunggu vendor". Sistem informasi sekolah dikirim sebagai Preset yang bisa dipasang, lalu dilepas dan diubah bebas.

**Kategori yang ingin ditempel di kepala pembaca.** Bukan ERP jadi, bukan spreadsheet, bukan framework untuk developer. Ini **alat buat bikin sistem administrasi sendiri** — untuk sekolah, yayasan, klinik, toko, perusahaan, dan instansi apa pun yang punya proses administratif.

**Status komersial.** Closed-source. Distribusi, demo, dan kerja sama lewat **[info@sekeco.id](mailto:info@sekeco.id)**. Produk sudah siap dipakai, bukan prototipe.

**Audiens utama**

| Prioritas | Siapa                                                      | Yang dia pedulikan                                            |
| --------- | ---------------------------------------------------------- | ------------------------------------------------------------- |
| 1         | Pimpinan lembaga (kepala sekolah, direktur, ketua yayasan) | Biaya, kecepatan, data milik sendiri, tidak tergantung vendor |
| 2         | Admin / TU / operasional                                   | Bisa mengubah sendiri tanpa coding, aman salah pencet         |
| 3         | IT internal / konsultan                                    | Keamanan, audit, on-premise, backup, kontrol akses            |

**Tujuan halaman**

1. Dalam 10 detik: paham ini apa dan untuk siapa.
2. Dalam 60 detik: percaya bahwa sistemnya benar-benar lengkap (bukan formulir online biasa).
3. Dalam 3 menit: menghubungi [info@sekeco.id](mailto:info@sekeco.id) untuk demo.

**CTA utama:** `Minta demo` / `Request a demo` → [info@sekeco.id](mailto:info@sekeco.id)
**CTA sekunder:** `Lihat semua fitur` / `See all capabilities` (anchor ke katalog fitur)

---

## 2. Pesan Inti

### 2.1 Satu kalimat positioning

**ID:** Platform low-code untuk sistem administrasi: rakit, jalankan, dan ubah sendiri — tanpa koding.
**EN:** The low-code platform for administrative systems you build, run, and change yourself — no code required.

### 2.2 Elevator pitch 30 detik

**ID:** Mustaka memberi lembaga Anda sistem administrasi yang mengikuti cara kerja Anda, bukan sebaliknya. Tentukan datanya, atur siapa boleh melihat apa, susun persetujuan dan otomasinya di kanvas, lalu baca hasilnya di dasbor. Semua di browser, tanpa coding. Data tetap di server Anda. Sistem sekolah sudah tersedia sebagai Preset siap pakai, dan lembaga lain tinggal merakit miliknya sendiri.

**EN:** Mustaka gives your institution an admin system that follows the way you work — not the other way around. Define your data, decide who sees what, assemble approvals and automation on a canvas, then read the results on a dashboard. All in the browser, no code. Your data stays on your server. A complete school system ships as a ready-to-use Preset; every other institution assembles its own.

### 2.3 Tiga pilar manfaat

| Pilar                         | Janji                                           | Bukti fitur                                                                  |
| ----------------------------- | ----------------------------------------------- | ---------------------------------------------------------------------------- |
| **Rakit sendiri**             | Perubahan proses tidak lagi menunggu vendor     | Mode Developer, entity & field, Draf + Terbitkan, workflow, formulir, dasbor |
| **Jalankan sehari-hari**      | Staf non-IT bisa kerja cepat dan aman           | Tabel ala spreadsheet, ubah di tempat, Tugas, realtime, impor/ekspor         |
| **Tumbuh tanpa ganti sistem** | Satu instance untuk banyak unit, bertahun-tahun | Pohon organisasi + RLS, Orang tunggal, Bagikan, Log, backup & update         |

### 2.4 Apa yang **bukan** Mustaka (biar jelas sejak awal)

- Bukan aplikasi jadi yang prosesnya dikunci. Semua yang dirakit bisa diubah.
- Bukan spreadsheet. Ada relasi, izin per baris dan per field, audit, dan alur persetujuan.
- Bukan platform untuk developer. Tidak ada node kode, tidak ada script di UI.
- Bukan open source. Akses lewat [info@sekeco.id](mailto:info@sekeco.id).

---

## 3. Struktur Halaman & Naskah

### Section 1 — Hero

**Tujuan:** menyatakan kategori + pembeda + CTA, tanpa jargon.

**Headline opsi (EN)**

1. Your admin system, built by you — not by a vendor.
2. Software that follows your process, not the other way around.
3. The admin platform you can change yourself.

**Headline opsi (ID)**

1. Sistem administrasi lembaga Anda, dirakit sendiri — bukan oleh vendor.
2. Aplikasi yang mengikuti cara kerja Anda, bukan sebaliknya.
3. Platform administrasi yang bisa Anda ubah sendiri.

**Subheadline (EN)**
Assemble entities, forms, approvals, automation, and dashboards in the browser. No code, no extensions, no waiting for a developer. One person's record, one organization tree, one audit trail — across every unit you run.

**Subheadline (ID)**
Rakit data, formulir, persetujuan, otomasi, dan dasbor langsung di browser. Tanpa koding, tanpa Extension, tanpa menunggu developer. Satu data orang, satu pohon organisasi, satu jejak audit — untuk semua unit yang Anda kelola.

**Bullet pendek di bawah hero (EN/ID)**

- Ready for any institution — school, foundation, clinic, retail, company. / Siap untuk lembaga apa pun — sekolah, yayasan, klinik, toko, perusahaan.
- School system included as a Preset. / Sistem sekolah sudah termasuk sebagai Preset.
- Closed-source, deployed on your server. / Closed-source, dipasang di server Anda.

**CTA:** `Minta demo` / `Request a demo` · `Jelajahi fitur` / `Explore capabilities`
**Catatan kecil:** "Untuk akses dan demo: [info@sekeco.id](mailto:info@sekeco.id)"

---

### Section 2 — Masalah

**Tujuan:** membuat pembaca mengenali rasa sakitnya.

**EN — headline:** Your institution already runs on software. It just isn't yours.
**ID — headline:** Lembaga Anda sudah pakai aplikasi. Masalahnya, bukan milik Anda.

**Isi (EN)**

- Your real process lives in spreadsheets, WhatsApp groups, and one heroic admin's memory.
- Vendor apps are rigid: every new form, field, or approval becomes a ticket, a quote, and a quarter.
- Custom software is expensive to build and even more expensive to change.
- Everyone has a login, but nobody can explain who may see which rows or which fields.
- When something changes, there is no record of who did it, when, or why.

**Isi (ID)**

- Proses asli lembaga hidup di spreadsheet, grup WhatsApp, dan ingatan satu staf yang jadi pahlawan.
- Aplikasi vendor kaku: tiap formulir, field, atau persetujuan baru jadi tiket, penawaran, dan satu kuartal.
- Software custom mahal dibuat, lebih mahal lagi diubah.
- Semua punya akun, tapi tidak ada yang bisa menjelaskan siapa boleh melihat baris dan field mana.
- Saat data berubah, tidak ada catatan siapa, kapan, dan kenapa.

---

### Section 3 — Cara Kerja (4 langkah)

**Tujuan:** menunjukkan bahwa produknya punya alur yang jelas, bukan kumpulan fitur.

| Langkah | EN           | ID              | Yang terlihat oleh pembaca                                             |
| ------- | ------------ | --------------- | ---------------------------------------------------------------------- |
| 1       | **Model**    | **Rakit**       | Entity, field, relasi, aturan wajib, rumus — dirakit di Mode Developer |
| 2       | **Automate** | **Otomatiskan** | Workflow: pemicu, aksi, persetujuan, webhook, jadwal                   |
| 3       | **Operate**  | **Jalankan**    | Tabel, formulir publik, Tugas, notifikasi, realtime                    |
| 4       | **Measure**  | **Ukur**        | Dasbor tanpa SQL: angka, grafik, tabel silang, filter, drill           |

**Penutup (ID):** Perubahan struktur masuk ke satu Draf bersama, ditinjau dampaknya, lalu diterbitkan dengan migrasi yang tercatat. Tidak ada perubahan diam-diam ke data yang sedang dipakai.

**Penutup (EN):** Structure changes go into one shared draft, are reviewed for impact, then published with a recorded migration. Nothing silently changes the data people are using.

---

### Section 4 — Delapan Modul

**Tujuan:** memperlihatkan kelengkapan produk dalam satu pandangan.

| #   | Modul            | EN           | ID           | Isi utama                                      |
| --- | ---------------- | ------------ | ------------ | ---------------------------------------------- |
| 1   | **Dasbor**       | Dashboards   | Dasbor       | Banyak dasbor, widget, filter, drill, bagikan  |
| 2   | **Entity**       | Data         | Entity       | Semua data: tabel, daftar, papan, impor/ekspor |
| 3   | **Workflow**     | Workflow     | Workflow     | Otomasi & persetujuan di kanvas, formulir      |
| 4   | **Tugas**        | Tasks        | Tugas        | Satu wadah untuk semua yang butuh manusia      |
| 5   | **Orang**        | People       | Orang        | Satu orang, satu catatan, seluruh instance     |
| 6   | **Integrations** | Integrations | Integrations | Kredensial terenkripsi, email, HTTP            |
| 7   | **Log**          | Log          | Log          | Semua peristiwa, satu tabel, bisa dicari       |
| 8   | **Pengaturan**   | Settings     | Pengaturan   | Organisasi, keamanan, retensi, preset, backup  |

**Copy modul (EN)**

- **Dashboards** — Ask a question, get a number. No SQL, no dataset setup. Widgets, periods, targets, cross-filters, and drill-down to the rows behind every figure.
- **Data** — Every entity you assemble, with relations, formulas, validation, a spreadsheet-grade grid, saved views, bulk edits, and CSV in and out.
- **Workflow** — Triggers, record actions, logic, approvals, email, and HTTP requests on a canvas. Versioned, testable, and safe by default.
- **Tasks** — Approvals, delegations, help tickets, and data fixes in one inbox, with queues, deadlines, comments, and history.
- **People** — One person is one record for the whole instance, with a flexible identity key, family relations, duplicate merging, and change proposals.
- **Integrations** — Encrypted credentials for email and HTTP. Secrets never return to the browser and never appear in workflow data.
- **Log** — One append-only event table with nine categories, retention policies, faceted search, and monthly archives.
- **Settings** — The organization tree, security policy, retention, presets, health, and backups — with per-section rights.

**Copy modul (ID)**

- **Dasbor** — Tanya, langsung dapat angka. Tanpa SQL, tanpa menyiapkan dataset. Widget, periode, target, filter silang, dan drill sampai baris di balik setiap angka.
- **Entity** — Setiap entity yang Anda rakit, dengan relasi, rumus, validasi, tabel ala spreadsheet, tampilan tersimpan, ubah massal, serta impor dan ekspor CSV.
- **Workflow** — Pemicu, aksi pada data, logika, persetujuan, email, dan HTTP request di kanvas. Berversi, bisa diuji, dan aman secara bawaan.
- **Tugas** — Persetujuan, delegasi, tiket bantuan, dan perbaikan data dalam satu kotak masuk, dengan antrean, tenggat, komentar, dan riwayat.
- **Orang** — Satu orang adalah satu catatan untuk seluruh instance, dengan kunci identitas fleksibel, hubungan keluarga, penggabungan duplikat, dan usulan perubahan.
- **Integrations** — Kredensial terenkripsi untuk email dan HTTP. Rahasia tidak pernah kembali ke browser dan tidak pernah masuk ke data workflow.
- **Log** — Satu tabel peristiwa yang hanya bisa ditambah, dengan sembilan kategori, kebijakan retensi, pencarian berfacet, dan arsip bulanan.
- **Pengaturan** — Pohon organisasi, kebijakan keamanan, retensi, preset, kesehatan, dan cadangan — dengan hak per bagian.

---

### Section 5 — Kemampuan Platform (kelompok)

**Tujuan:** menjawab "benar-benar lengkap?" tanpa harus membaca 80 baris fitur.

**Struktur & perubahan aman (EN/ID)**

- Draft together, publish once, with recorded migrations and an impact review. / Draf bersama, terbitkan sekali, dengan migrasi tercatat dan tinjauan dampak.
- Archive instead of delete; permanent deletion only by Super Admin, after 30 days. / Arsip, bukan hapus; hapus permanen hanya oleh Super Admin, setelah 30 hari.
- Field and entity rules checked in the browser and on the server. / Aturan field dan entity diperiksa di browser dan di server.
- Excel-like formulas; no scripts, no code nodes. / Rumus mirip Excel; tanpa script, tanpa node kode.

**Data & pekerjaan harian (EN/ID)**

- Spreadsheet grid with range selection, paste from Excel, and one-cell autosave with undo. / Tabel ala spreadsheet dengan pilih rentang, tempel dari Excel, dan simpan otomatis per sel dengan Urungkan.
- Saved views, nested filters, column layouts, board view, and CSV import with templates. / Tampilan tersimpan, filter bersarang, susunan kolom, papan, dan impor CSV dengan templat.
- A record panel that keeps the list visible while you edit, with history and related records. / Panel data yang menjaga daftar tetap terlihat saat mengubah, dengan riwayat dan data terkait.

**Akses yang mengikuti kenyataan (EN/ID)**

- Roles, row scopes, and field permissions enforced by PostgreSQL row-level security. / Peran, cakupan baris, dan izin field ditegakkan row-level security PostgreSQL.
- Named scopes through relation paths: "classes I teach", "my family". / Cakupan bernama lewat jalur relasi: "kelas yang saya ajar", "keluarga saya".
- Menus follow permissions; nothing appears that you cannot open. / Menu mengikuti hak akses; tidak ada yang tampil kalau tidak boleh dibuka.
- "View as" and "Check access" explain exactly where a permission comes from. / "Lihat sebagai" dan "Periksa akses" menjelaskan persis dari mana sebuah izin berasal.

**Otomasi & formulir (EN/ID)**

- About 30 node types across triggers, records, logic, humans, and outbound calls. / Sekitar 30 jenis node: pemicu, data, logika, manusia, dan panggilan keluar.
- Public forms with their own link and QR, password, deadline, quota, and respondent identity. / Formulir publik dengan tautan dan QR sendiri, sandi, batas waktu, kuota, dan identitas penjawab.
- Every run is logged, retriable, and readable per node. / Setiap eksekusi tercatat, bisa diulang, dan bisa dibaca per node.

**Angka & keputusan (EN/ID)**

- Dashboards with periods, fiscal year, targets, cross-filtering, and drill-to-data. / Dasbor dengan periode, tahun buku, target, filter silang, dan drill ke data.
- Numbers are computed for the reader, so two people can see different totals on the same dashboard. / Angka dihitung untuk pembacanya, jadi dua orang bisa melihat total berbeda di dasbor yang sama.
- Share a dashboard read-only, and sharing never opens the underlying data. / Bagikan dasbor hanya-baca, dan berbagi tidak pernah membuka datanya.

**Kepercayaan & kepemilikan (EN/ID)**

- One audit table, nine categories, append-only, with retention and archives. / Satu tabel audit, sembilan kategori, hanya bisa ditambah, dengan retensi dan arsip.
- Encrypted credentials, blocked private network calls, and no secrets in workflow logs. / Kredensial terenkripsi, panggilan ke jaringan privat diblokir, dan tidak ada rahasia di log workflow.
- Two-factor authentication, per-device sessions, and invitations. / Verifikasi dua langkah, sesi per perangkat, dan undangan.
- Daily backups with a tested restore, and updates that roll back on failure. / Cadangan harian dengan pemulihan teruji, dan pembaruan yang kembali ke versi lama bila gagal.

---

### Section 6 — Preset Siap Pakai

**Tujuan:** memperlihatkan bahwa "siap dipakai" itu konkret, bukan klaim.

**EN**
Start from a working system, not an empty screen. Presets bring entities, roles, permissions, menus, example workflows, forms, dashboards, and settings — checked in full before anything is written, installable twice without duplicates, and fully editable afterwards.

- **School** — Students, employees, classes, enrollments, subjects, teaching assignments, school settings, student leave. Roles from principal to guardian. Seven example workflows, three forms, two dashboards. Academic year starts in July.
- **HR** — Employees, leave requests, attendance. Roles for HR, managers, and staff. Three example workflows, a leave form, and a workforce dashboard.
- Presets compose: install HR on top of School, and shared entities gain fields and permissions instead of being overwritten.

**ID**
Mulai dari sistem yang sudah jalan, bukan layar kosong. Preset membawa entity, peran, izin, menu, contoh workflow, formulir, dasbor, dan setelan — diperiksa penuh sebelum ada yang ditulis, aman dipasang dua kali, dan bebas diubah setelahnya.

- **Sekolah** — Siswa, Pegawai, Kelas, Penempatan, Mapel, Penugasan mengajar, Pengaturan sekolah, Izin siswa. Peran dari kepala sekolah sampai wali murid. Tujuh contoh workflow, tiga formulir, dua dasbor. Tahun ajaran mulai Juli.
- **Kepegawaian** — Pegawai, Pengajuan cuti, Absensi. Peran Admin Kepegawaian, Atasan, dan Karyawan. Tiga contoh workflow, formulir cuti, dan dasbor kepegawaian.
- Preset bisa digabung: pasang Kepegawaian di atas Sekolah, dan entity bersama bertambah field serta izin — tidak pernah ditimpa.

**Kalimat penutup:** Setelah dipasang, semuanya jadi rakitan biasa milik Anda. / Once installed, everything becomes your own assembly.

---

### Section 7 — Untuk Siapa

**Tujuan:** semua orang merasa "ini bisa dipakai di tempat gue".

| Sektor                       | Contoh nyata yang bisa langsung dirakit                                     |
| ---------------------------- | --------------------------------------------------------------------------- |
| **Sekolah & yayasan**        | PPDB, penempatan kelas, izin siswa, data wali, kepegawaian, dasbor per unit |
| **Pesantren**                | Santri, halaqah, ustadz, perizinan pulang, keuangan santri                  |
| **Klinik & praktik**         | Pendaftaran pasien, kunjungan per poli, stok obat, jadwal dokter            |
| **Toko & retail**            | Kasir, transaksi per cabang, stok gudang, target harian                     |
| **Perusahaan & HR**          | Data pegawai, cuti, absensi, kontrak, aset                                  |
| **Yayasan & NGO**            | Penerima manfaat, program, donasi, relawan, laporan donor                   |
| **Pemerintahan & komunitas** | Pendataan warga, layanan surat, pengaduan, jadwal kegiatan                  |

**Kalimat penutup (ID):** Kalau prosesnya bisa ditulis di kertas, kemungkinan besar bisa dirakit di Mustaka.
**EN:** If you can sketch the process on paper, you can probably assemble it in Mustaka.

---

### Section 8 — Manfaat (versi "dahsyat")

**Tujuan:** menjual hasil, bukan fitur. Satu kalimat hasil + satu kalimat penjelas.

1. **Dari ide ke aplikasi dalam hitungan jam, bukan bulan.** / From idea to working app in hours, not months.
   Tidak ada tiket, tidak ada tunggu vendor: perubahan langsung dirakit dan diterbitkan.
2. **Proses Anda jadi sistem, bukan kerja rodi di spreadsheet.** / Your process becomes a system, not spreadsheet overtime.
   Relasi, validasi, izin, dan persetujuan menggantikan file yang dikirim bolak-balik.
3. **Satu orang, satu catatan, di seluruh lembaga.** / One person, one record, across the whole institution.
   Siswa yang juga wali murid dan pegawai tidak lagi tercatat tiga kali.
4. **Tidak ada lagi persetujuan hilang di chat.** / No more approvals lost in chat.
   Setiap permintaan jadi Tugas dengan antrean, tenggat, komentar, dan jejak keputusan.
5. **Keputusan dari angka hidup, bukan rekap akhir bulan.** / Decisions from live numbers, not last month's recap.
   Dasbor tanpa SQL, dihitung untuk pembacanya, dengan drill sampai barisnya.
6. **Data tetap milik Anda.** / Your data stays yours.
   Server sendiri atau cloud terkelola, database Anda, cadangan harian, dan pemulihan yang pernah diuji.
7. **Akses sesuai kenyataan organisasi.** / Access that matches how your organization really works.
   Per unit, per peran, per field, bahkan per hubungan — bukan sekadar "admin" dan "user".
8. **Aman untuk diubah.** / Safe to change.
   Arsitektur berlapis: draf, tinjauan dampak, arsip bukan hapus, riwayat, dan Urungkan.
9. **Satu instance untuk banyak unit.** / One instance, many units.
   Pohon organisasi dengan isolasi data, peran yang turun ke anak, dan orang yang tetap satu.
10. **Bertahun-tahun tanpa ganti sistem.** / Years of growth without replacing the system.
    Tambah entity, field, workflow, dan unit kapan pun; tidak ada migrasi ke aplikasi lain.

---

### Section 9 — Keamanan & Kendali

**EN — headline:** Secure by structure, not by promise.
**ID — headline:** Aman karena strukturnya, bukan karena janji.

| Klaim                        | Dasar                                                                   |
| ---------------------------- | ----------------------------------------------------------------------- |
| Data terpisah per organisasi | Setiap baris membawa organisasi; PostgreSQL RLS menegakkan batasnya     |
| Izin sampai level field      | Sembunyikan / hanya baca, dihitung di API; baris di database            |
| Rahasia tidak pernah bocor   | Kredensial AES-256-GCM, tidak pernah dikirim balik, tidak masuk log     |
| Panggilan keluar dibatasi    | Jaringan privat, loopback, dan alamat metadata cloud ditolak            |
| Semua perubahan tercatat     | Satu tabel Log, tulis-saja, retensi per kategori, arsip bulanan         |
| Akun terlindungi             | 2FA TOTP, kode pemulihan, perangkat tepercaya, sesi per perangkat       |
| Bisa diaudit                 | Riwayat per data, per orang, per pengaturan — nilai sebelum dan sesudah |

**Kalimat penutup (ID):** Anda bisa menjelaskan ke auditor siapa mengubah apa, kapan, dan dari mana.
**EN:** You can tell an auditor who changed what, when, and from where.

---

### Section 10 — Operasional & Kepemilikan

**EN**

- Runs on your own server or as a managed cloud instance.
- One folder, one compose file, one `.env`; an installer that asks for your domain and admin account.
- HTTPS automatic; your own domain if you want it.
- Daily backups at 02:00 with 7 daily, 4 weekly, and 6 monthly copies; restores are tested.
- One update script: maintenance mode, backup, pull, migrate, health check, back online — with rollback.
- A live health panel: storage, workers, queue, backups, certificate, version, assistant usage.

**ID**

- Jalan di server Anda sendiri atau sebagai cloud terkelola.
- Satu folder, satu compose, satu `.env`; installer yang menanyakan domain dan akun admin.
- HTTPS otomatis; domain sendiri kalau mau.
- Cadangan harian pukul 02:00 dengan 7 harian, 4 mingguan, dan 6 bulanan; pemulihannya diuji.
- Satu skrip pembaruan: mode pemeliharaan, cadangan, tarik versi, migrasi, cek kesehatan, online lagi — dengan rollback.
- Panel kesehatan langsung: penyimpanan, worker, antrean, cadangan, sertifikat, versi, pemakaian Asisten.

---

### Section 11 — Kenapa Beda (perbandingan)

| Kebutuhan                     | Spreadsheet           | Aplikasi vendor | Software custom    | **Mustaka** |
| ----------------------------- | --------------------- | --------------- | ------------------ | ----------- |
| Mengikuti proses sendiri      | Ya, sampai data besar | Tidak           | Ya, sampai berubah | **Ya**      |
| Ubah tanpa coding             | Ya                    | Tidak           | Tidak              | **Ya**      |
| Izin per baris & per field    | Tidak                 | Sebagian        | Ya, mahal          | **Ya**      |
| Persetujuan & otomasi         | Tidak                 | Terbatas        | Ya, mahal          | **Ya**      |
| Laporan tanpa SQL             | Manual                | Terbatas        | Ya, mahal          | **Ya**      |
| Audit lengkap                 | Tidak                 | Sebagian        | Ya, mahal          | **Ya**      |
| Data di server sendiri        | Kadang                | Jarang          | Ya                 | **Ya**      |
| Banyak unit dalam satu sistem | Tidak                 | Kadang          | Ya                 | **Ya**      |

**Catatan copy:** tabel ini kualitatif. Jangan menulis angka harga, jumlah pelanggan, atau persentase penghematan yang belum diukur.

---

### Section 12 — FAQ

**Apakah perlu coding?**
Tidak. Semua dirakit di browser: entity, field, relasi, rumus, workflow, formulir, dan dasbor. Tidak ada Extension, tidak ada script.

**Apakah ini ERP?**
Bukan ERP siap pakai. Ini platform untuk merakit sistem administrasi Anda sendiri. Kalau butuh titik awal, pasang Preset Sekolah atau Kepegawaian lalu ubah.

**Bisa untuk lembaga selain sekolah?**
Bisa. Sekolah hanya Preset pertama. Klinik, toko, perusahaan, yayasan, dan instansi lain memakai mesin yang sama.

**Di mana data disimpan?**
Di database PostgreSQL dan folder penyimpanan pada server Anda, atau pada instance cloud terkelola. Cadangan harian disimpan di server yang sama; salinan keluar server adalah langkah tambahan yang disarankan.

**Apakah open source?**
Tidak. Mustaka closed-source. Untuk akses, demo, dan penawaran: [info@sekeco.id](mailto:info@sekeco.id).

**Bisa impor data lama?**
Bisa. Impor CSV/TSV/TXT per entity dengan templat yang bisa diunduh, pemetaan kolom, dan laporan baris yang gagal.

**Bisa ubah struktur nanti?**
Bisa. Perubahan masuk ke Draf, ditinjau dampaknya, lalu diterbitkan dengan migrasi tercatat. "Hapus" berarti arsip; hapus permanen hanya oleh Super Admin.

**Bagaimana keamanan aksesnya?**
Peran × entity × aksi, izin field, cakupan baris lewat jalur relasi, semuanya ditegakkan di database dengan row-level security. Ada 2FA, kontrol perangkat, dan Log.

**Apakah wajib pakai AI?**
Tidak. Sistem berjalan penuh tanpa AI. Asisten hanya pembantu: ia menuntun, menyorot, dan mengusulkan; perubahan tetap menunggu persetujuan manusia.

**Apakah jalan di ponsel?**
Ya. Antarmuka menyesuaikan layar kecil, dan tabel berubah menjadi daftar gaya kotak masuk.

**Berapa lama pemasangan?**
Satu installer dan satu halaman setup. Dengan Preset Sekolah, instance langsung punya data, peran, formulir, dan dasbor.

**Bagaimana dukungan?**
Lewat [info@sekeco.id](mailto:info@sekeco.id).

---

### Section 13 — CTA Penutup

**EN — headline:** See your own process running in Mustaka.
**EN — body:** Tell us how your institution works today. We will show you the same process as entities, approvals, and dashboards — live.
**EN — button:** Request a demo → [info@sekeco.id](mailto:info@sekeco.id)

**ID — headline:** Lihat proses Anda sendiri berjalan di Mustaka.
**ID — body:** Ceritakan cara kerja lembaga Anda hari ini. Kami tunjukkan proses yang sama sebagai entity, persetujuan, dan dasbor — langsung.
**ID — button:** Minta demo → [info@sekeco.id](mailto:info@sekeco.id)

**Catatan:** satu CTA. Jangan tambah "hubungi sales", "unduh brosur", dan "isi survei" sekaligus.

---

### Section 14 — Footer

- Produk: Dasbor · Entity · Workflow · Tugas · Orang · Integrations · Log · Pengaturan
- Sumber daya: Katalog fitur · Preset Sekolah · Preset Kepegawaian · FAQ
- Kontak: [info@sekeco.id](mailto:info@sekeco.id)
- Status: Closed-source. Siap dipakai.
- Baris kecil: "Mustaka adalah platform low-code untuk sistem administrasi. Nama dan tanda Mustaka adalah milik pemegang hak."

---

## 4. Katalog Fitur Lengkap

> Kolom **Status**: `Tersedia` = ada di produk hari ini. `Menyusul` = direncanakan; boleh disebut sebagai arah, **jangan** dijanjikan sebagai fitur sekarang.

### 4.1 Merakit Struktur

| Fitur (ID)                                                                                                                                                      | Feature (EN)                               | Status   |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ | -------- |
| Mode Developer sebagai saklar global                                                                                                                            | Global Developer Mode                      | Tersedia |
| Entity & field baru tanpa koding                                                                                                                                | Assemble entities and fields without code  | Tersedia |
| 15 tipe field: Text, Long Text, Number, Rating, Date, DateTime, Boolean, Single Select, Multi Select, Relation, Berkas, Orang, Child Table, Autonumber, Formula | 15 field types                             | Tersedia |
| Lookup ke entity lain dan atribut Orang                                                                                                                         | Lookup fields (entity and person)          | Tersedia |
| Rollup (jumlah, rata-rata, hitung)                                                                                                                              | Rollup fields                              | Menyusul |
| Relasi many-to-one dan many-to-many                                                                                                                             | Many-to-one and many-to-many relations     | Tersedia |
| Tabel anak (riwayat di dalam satu record)                                                                                                                       | Child tables                               | Tersedia |
| Entity tunggal (pengaturan per organisasi)                                                                                                                      | Single/instance entities                   | Tersedia |
| Field sistem (dibuat/diubah pada & oleh)                                                                                                                        | System fields                              | Tersedia |
| Validasi: Required, Required bila, Unique, format siap pakai, regex                                                                                             | Validation rules                           | Tersedia |
| Nilai bawaan per field                                                                                                                                          | Default values                             | Tersedia |
| Rumus ala Excel (IF, CONCAT, TEXTJOIN, TODAY, SETTING, …)                                                                                                       | Excel-like formulas                        | Tersedia |
| Draf bersama + Tinjau Draf (dampak & peringatan)                                                                                                                | Shared draft with impact review            | Tersedia |
| Terbitkan dengan migrasi tercatat (up/down SQL, pembuat, waktu)                                                                                                 | Publish with recorded migrations           | Tersedia |
| Ajukan penerbitan untuk pemegang hak Terbitkan                                                                                                                  | Publish requests                           | Tersedia |
| Riwayat struktur dan riwayat migrasi                                                                                                                            | Structure and migration history            | Tersedia |
| Arsip entity/field dengan pengaman pemakaian                                                                                                                    | Archive guards for entities and fields     | Tersedia |
| Hapus permanen khusus Super Admin (≥30 hari, pratinjau SQL)                                                                                                     | Permanent purge (Super Admin only)         | Tersedia |
| Batasi entity/field per organisasi                                                                                                                              | Per-organization entity/field availability | Tersedia |
| Menu: entity, folder, tautan; ikon Solar                                                                                                                        | Menus with entities, folders, links, icons | Tersedia |
| Ekspor struktur ke SQL                                                                                                                                          | Structure SQL export                       | Tersedia |
| Pindah organisasi induk dengan pratinjau dampak                                                                                                                 | Move organization with impact preview      | Tersedia |

### 4.2 Data & Tabel

| Fitur (ID)                                                       | Feature (EN)                                       | Status   |
| ---------------------------------------------------------------- | -------------------------------------------------- | -------- |
| Tampilan Daftar, Tabel, Papan                                    | List, table, and board views                       | Tersedia |
| Tampilan Kalender & Galeri                                       | Calendar and gallery views                         | Menyusul |
| Tampilan tersimpan (tab) dengan jumlah dan status belum disimpan | Saved views with counts                            | Tersedia |
| Ganti nama, duplikat, urutkan, hapus tampilan + Urungkan         | Rename, duplicate, reorder, delete with undo       | Tersedia |
| Bagikan tampilan ke peran                                        | Share saved views to roles                         | Tersedia |
| Tabel ala spreadsheet: virtualisasi, pilih sel & rentang         | Spreadsheet-grade grid with range selection        | Tersedia |
| Tempel dari Excel, ⌘D isi ke bawah, Enter/F2 ubah, Esc batal     | Paste from Excel, fill down, cell editing          | Tersedia |
| Simpan otomatis per sel dengan toast Urungkan                    | Per-cell autosave with undo                        | Tersedia |
| Cari, filter bersarang (DAN/ATAU/BUKAN), urutkan, atur kolom     | Search, nested filters, sort, column layout        | Tersedia |
| Ringkasan kolom dihitung atas semua data yang cocok              | Server-side column summaries                       | Tersedia |
| Pilih banyak + ubah massal, arsip, ekspor, buat tugas            | Bulk select, bulk edit, archive, export, tasks     | Tersedia |
| Panel data: Ringkasan, Terkait, Riwayat, Sebelumnya/Berikutnya   | Record panel with related and history              | Tersedia |
| Ubah di tempat tanpa tombol Simpan                               | Inline editing without a save button               | Tersedia |
| Record baru hanya meminta field wajib dan judul                  | Quick create with required fields only             | Tersedia |
| Riwayat per data dari Log                                        | Per-record history                                 | Tersedia |
| Arsip & pulihkan record                                          | Archive and restore                                | Tersedia |
| Impor CSV/TSV/TXT dengan templat dan laporan galat               | CSV import with templates and error report         | Tersedia |
| Ekspor CSV (kolom terpilih, delimiter, filter)                   | CSV export                                         | Tersedia |
| Unggah berkas dengan pratinjau dan izin mengikuti record         | File upload with preview and inherited permissions | Tersedia |
| Pencarian global ⌘K                                              | Global ⌘K search                                   | Tersedia |
| Tampilan daftar gaya kotak masuk di layar kecil                  | Mobile-friendly list view                          | Tersedia |

### 4.3 Akses, Peran, Organisasi

| Fitur (ID)                                                                         | Feature (EN)                                      | Status   |
| ---------------------------------------------------------------------------------- | ------------------------------------------------- | -------- |
| Peran milik instance, turun ke organisasi anak                                     | Instance roles inherited by child organizations   | Tersedia |
| Izin peran × entity × aksi (Lihat, Tambah, Ubah, Arsip)                            | Role × entity × action permissions                | Tersedia |
| Izin field: Sembunyikan atau Hanya baca                                            | Field-level permissions                           | Tersedia |
| Cakupan baris: Organisasi, Buatan saya, Diri saya, Keluarga saya                   | Row scopes                                        | Tersedia |
| Cakupan bernama lewat jalur relasi (≤4 langkah)                                    | Named scopes through relation paths               | Tersedia |
| Row-level security di PostgreSQL                                                   | Database-enforced RLS                             | Tersedia |
| Kemampuan di luar data (build, publish, workflow, audit, Asisten, settings, purge) | Capabilities beyond data access                   | Tersedia |
| Menu mengikuti hak akses                                                           | Permission-aware navigation                       | Tersedia |
| "Lihat sebagai" (hanya baca, tercatat)                                             | View as (read-only, audited)                      | Tersedia |
| "Periksa akses" menjelaskan asal izin                                              | Check access                                      | Tersedia |
| Super Admin yang terakhir tidak bisa dihapus/diturunkan                            | Last Super Admin protection                       | Tersedia |
| Undangan lewat email atau tautan                                                   | Invitations                                       | Tersedia |
| Pendaftaran mandiri opsional dengan peran bawaan                                   | Optional self-registration                        | Tersedia |
| Suspend/resume akun dan tautan reset                                               | Suspend, resume, reset link                       | Tersedia |
| Pohon organisasi kedalaman bebas                                                   | Unlimited organization tree                       | Tersedia |
| Organization Switcher dan logo per organisasi                                      | Organization switcher and logos                   | Tersedia |
| Isolasi data per organisasi dengan akses induk ke anak                             | Per-organization isolation with parent visibility | Tersedia |
| Favorit per akun                                                                   | Personal favorites                                | Tersedia |

### 4.4 Workflow

| Fitur (ID)                                                                                           | Feature (EN)                                                                               | Status   |
| ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | -------- |
| Kanvas drag-and-drop dengan ~29 node                                                                 | Visual canvas with ~29 nodes                                                               | Tersedia |
| Pemicu: manual, record berubah, jadwal, tanggal di field, webhook, formulir, tugas berubah, galat    | Triggers: manual, record changed, schedule, date field, webhook, form, task changed, error | Tersedia |
| Node data: Cari/Buat/Ubah/Arsipkan Record, Ubah Angka, Cek identitas                                 | Data nodes including atomic number adjust and identity check                               | Tersedia |
| Node logika: If, Switch, Merge, Filter, Urutkan, Batasi, Hapus duplikat, Edit field, Agregat, Tunggu | Logic nodes                                                                                | Tersedia |
| Node manusia: Minta persetujuan, Buat tugas, Ubah tugas                                              | Human nodes                                                                                | Tersedia |
| Node keluar: Email, HTTP Request, Beri tahu                                                          | Outbound nodes                                                                             | Tersedia |
| Ekspresi `{{ }}` dengan rumus Mustaka                                                                | Expressions using Mustaka formulas                                                         | Tersedia |
| Versi workflow dengan pulihkan                                                                       | Versioned workflows with restore                                                           | Tersedia |
| Impor/ekspor JSON                                                                                    | JSON import/export                                                                         | Tersedia |
| Aktif/nonaktif                                                                                       | Activate and deactivate                                                                    | Tersedia |
| Uji aman: tampilkan apa yang akan terjadi sebelum menulis                                            | Safe test mode                                                                             | Tersedia |
| Jalankan sebagai peran dengan RLS tetap berlaku                                                      | Run as a role, RLS enforced                                                                | Tersedia |
| Riwayat eksekusi dengan data per node (30 hari, bisa diatur)                                         | Execution history per node                                                                 | Tersedia |
| Retry, On Error, Timeout, Error Trigger, notifikasi                                                  | Retry, error handling, timeout, error trigger                                              | Tersedia |
| Webhook Test URL & Production URL dengan token                                                       | Test and production webhooks with tokens                                                   | Tersedia |
| Jadwal dan tombol manual di halaman data                                                             | Schedules and manual record buttons                                                        | Tersedia |
| Anti-loop: perubahan workflow tidak memicu workflow lain kecuali dicentang                           | Loop protection                                                                            | Tersedia |
| Jaringan keluar menolak IP privat, loopback, metadata cloud                                          | Outbound network guard                                                                     | Tersedia |
| Loop dan sub-workflow                                                                                | Loop and sub-workflow nodes                                                                | Menyusul |

### 4.5 Formulir Publik

| Fitur (ID)                                          | Feature (EN)                                   | Status   |
| --------------------------------------------------- | ---------------------------------------------- | -------- |
| Builder pertanyaan dari field entity                | Question builder from entity fields            | Tersedia |
| Formulir dari entity atau dari nol                  | Forms from an entity or from scratch           | Tersedia |
| Tautan publik + QR yang bisa diunduh                | Public link and downloadable QR                | Tersedia |
| Sandi formulir                                      | Form password                                  | Tersedia |
| Batas waktu dan batas jumlah jawaban                | Deadline and response quota                    | Tersedia |
| Identitas penjawab: anonim, OTP email, login        | Respondent identity                            | Tersedia |
| Jawaban menjadi Record, Tugas, atau entity baru     | Answers become records, tasks, or a new entity | Tersedia |
| Lampiran berkas di pertanyaan                       | File uploads in questions                      | Tersedia |
| Batas laju per IP                                   | Per-IP rate limits                             | Tersedia |
| Ekspor jawaban ke CSV                               | Answer export                                  | Tersedia |
| Formulir hanya menerima jawaban saat workflow aktif | Forms accept answers only while active         | Tersedia |

### 4.6 Tugas & Persetujuan

| Fitur (ID)                                                                    | Feature (EN)                                      | Status   |
| ----------------------------------------------------------------------------- | ------------------------------------------------- | -------- |
| Kotak masuk tunggal: Untuk saya, Saya ajukan, Antrean peran, Semua, per Jenis | Single inbox with all task views                  | Tersedia |
| Jenis tugas dirakit sebagai data                                              | Task kinds assembled as data                      | Tersedia |
| Persetujuan: Setujui, Tolak, Minta perbaikan                                  | Approve, reject, request changes                  | Tersedia |
| Jawaban pertama menang; pemohon tidak bisa menjawab sendiri                   | First-answer-wins, no self-approval               | Tersedia |
| Ambil/lepas dari antrean peran                                                | Claim and release from role queues                | Tersedia |
| Tenggat, prioritas, pengingat, eskalasi                                       | Due dates, priority, reminders, escalation        | Tersedia |
| Komentar, berkas, catatan internal                                            | Comments, files, internal notes                   | Tersedia |
| Data terkait dan salinan data tersamar                                        | Linked records and masked snapshots               | Tersedia |
| Riwayat tugas                                                                 | Task history                                      | Tersedia |
| Lencana jumlah tugas di navigasi                                              | Task badge in navigation                          | Tersedia |
| Tugas dari formulir publik (pemohon luar)                                     | Tasks from public forms                           | Tersedia |
| Cek identitas dan Usulan perubahan sebagai Jenis tugas                        | Identity check and change proposals as task kinds | Tersedia |
| Mention @nama di komentar                                                     | @mentions in comments                             | Menyusul |

### 4.7 Dasbor & Analitik

| Fitur (ID)                                                                                                             | Feature (EN)                                    | Status   |
| ---------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- | -------- |
| Banyak dasbor per pengguna                                                                                             | Multiple dashboards per user                    | Tersedia |
| Milik saya, Dibagikan kepada saya, Bawaan organisasi                                                                   | My, shared, and organization default dashboards | Tersedia |
| Bagikan Baca/Tulis dan serah terima kepemilikan                                                                        | Read/write sharing and ownership handover       | Tersedia |
| Widget: Angka (+target), Batang, Garis/Area, Donat, Tabel ringkasan, Tabel silang, Persentase, Daftar, Aktivitas, Teks | Full widget set                                 | Tersedia |
| Ukuran: jumlah, jumlah unik, jumlah nilai, rata-rata, terkecil, terbesar, persen dari total                            | Measures without SQL                            | Tersedia |
| Kelompok + rincian, butir waktu, jalur relasi ≤2 lompatan                                                              | Grouping, time grains, relation paths           | Tersedia |
| Filter dasbor dan Periode relatif                                                                                      | Dashboard filters and periods                   | Tersedia |
| Tahun buku dengan bulan awal yang diatur                                                                               | Fiscal year with configurable start             | Tersedia |
| Filter silang dari klik grafik                                                                                         | Cross-filtering                                 | Tersedia |
| Drill ke data dengan pencarian, urut, CSV                                                                              | Drill to underlying rows                        | Tersedia |
| Layar penuh, segarkan otomatis, unduh CSV                                                                              | Fullscreen, auto-refresh, CSV download          | Tersedia |
| Versi dasbor dengan deteksi konflik simpan                                                                             | Dashboard versioning                            | Tersedia |
| Angka dihitung untuk pembaca; widget tanpa akses tampil "Tidak ada akses"                                              | Access-aware analytics                          | Tersedia |
| Histogram, sebar, dan peta                                                                                             | Histogram, scatter, and maps                    | Menyusul |
| Laporan dasbor terjadwal lewat email                                                                                   | Scheduled dashboard reports                     | Menyusul |

### 4.8 Orang

| Fitur (ID)                                                       | Feature (EN)                                | Status   |
| ---------------------------------------------------------------- | ------------------------------------------- | -------- |
| Satu Orang per instance, dipakai lintas organisasi               | One person record per instance              | Tersedia |
| Field Orang sebagai field biasa yang bisa ditambah               | Person fields are normal fields             | Tersedia |
| Kunci Orang dengan label bebas dan bentuk yang diatur            | Flexible person key                         | Tersedia |
| Wajib kunci pada field Orang                                     | Required key on person fields               | Tersedia |
| Berbagi Orang per organisasi dengan field "Dibagikan"            | Person sharing with shared fields           | Tersedia |
| Jenis hubungan sebagai data (nama, kebalikan, generasi)          | Relationship kinds as data                  | Tersedia |
| Deteksi duplikat, tandai "bukan orang yang sama", gabung         | Duplicates and merging                      | Tersedia |
| Usulan perubahan dari pembaca, impor, dan formulir               | Change proposals                            | Tersedia |
| Cek identitas untuk kunci yang sudah dipakai                     | Identity check                              | Tersedia |
| Tautkan akun ke Orang (satu Orang, satu akun)                    | Account linking                             | Tersedia |
| Foto profil per Orang                                            | Person photo                                | Tersedia |
| "Data saya" untuk melihat dan mengusulkan perubahan data sendiri | My data                                     | Tersedia |
| Profil Orang: data terkait, keluarga, riwayat, visibilitas       | Person profile, family, history, visibility | Tersedia |

### 4.9 Berbagi, Realtime, Asisten

| Fitur (ID)                                                                   | Feature (EN)                                                        | Status   |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------- | -------- |
| Bagikan ala Google untuk Workflow, Folder workflow, Kredensial, Dasbor       | Google-like sharing for workflows, folders, credentials, dashboards | Tersedia |
| Penerima akun, peran, atau organisasi; level Baca/Tulis                      | Share with accounts, roles, or organizations                        | Tersedia |
| Folder workflow mewariskan akses                                             | Inherited folder access                                             | Tersedia |
| Akses hanya berlaku selama penerima masih anggota                            | Membership-bound access                                             | Tersedia |
| Realtime tanpa polling (SSE per tab)                                         | Real-time updates over SSE                                          | Tersedia |
| Topik: notifikasi, tugas, eksekusi, log, draf, pengaturan, webhook           | Realtime topics                                                     | Tersedia |
| Asisten sebagai penuntun & pengusul (navigasi, sorot, atur filter, isi form) | Assistant that guides and proposes                                  | Tersedia |
| Usulan struktur, workflow, formulir, ubah massal — menunggu persetujuan      | Assisted proposals with human approval                              | Tersedia |
| Asisten tidak pernah ekspor/impor/hapus/terbit/aktif/kirim                   | No destructive or outbound assistant actions                        | Tersedia |
| Sesi Asisten tersimpan dan bisa dilanjutkan                                  | Assistant sessions                                                  | Tersedia |
| Model AI kurasi dengan harga per token, diatur admin                         | Curated AI models with admin control                                | Tersedia |
| Sistem tetap berjalan penuh tanpa AI                                         | Fully functional without AI                                         | Tersedia |

### 4.10 Log, Akun, Pengaturan, Integrations, Operasional

| Fitur (ID)                                                                                     | Feature (EN)                                          | Status   |
| ---------------------------------------------------------------------------------------------- | ----------------------------------------------------- | -------- |
| Sembilan kategori Log: data, orang, akses, struktur, workflow, dokumen, masuk, Asisten, sistem | Nine audit categories                                 | Tersedia |
| Log tulis-saja, retensi per kategori, arsip JSONL bulanan                                      | Append-only log with retention and archives           | Tersedia |
| Modul Log: facet, histogram waktu, pencarian tersimpan, ekspor, detail peristiwa               | Log search, facets, histogram, saved searches, export | Tersedia |
| Preferensi notifikasi per sumber (lonceng/email)                                               | Notification preferences                              | Tersedia |
| Keamanan akun: sandi, 2FA TOTP, kode pemulihan, perangkat tepercaya                            | Account security                                      | Tersedia |
| Daftar sesi/perangkat dan keluarkan satu atau semua                                            | Device and session management                         | Tersedia |
| Aktivitas akun dan tindakan "Bukan saya?"                                                      | Account activity and "not me"                         | Tersedia |
| Permintaan salinan data pribadi                                                                | Personal data export request                          | Tersedia |
| Passkey                                                                                        | Passkeys                                              | Menyusul |
| Pengaturan per bagian: Umum, Keamanan, Email, Organisasi, Log, Asisten, Preset, Cadangan       | Sectioned system settings                             | Tersedia |
| Pratinjau dampak untuk perubahan berisiko                                                      | Impact preview for risky settings                     | Tersedia |
| Kesehatan server: penyimpanan, worker, antrean, cadangan, sertifikat, versi                    | Server health panel                                   | Tersedia |
| Mode pemeliharaan                                                                              | Maintenance mode                                      | Tersedia |
| Kredensial terenkripsi: bearer, header, basic, SMTP, Resend                                    | Encrypted credential vault                            | Tersedia |
| Uji koneksi, tag, aktif/nonaktif, duplikat akun                                                | Credential testing and management                     | Tersedia |
| Pemasangan satu perintah dengan installer interaktif                                           | One-command installation                              | Tersedia |
| HTTPS otomatis dan domain sendiri                                                              | Automatic HTTPS and bring-your-own domain             | Tersedia |
| Cadangan harian 7/4/6 dengan pemulihan teruji                                                  | Daily backups with tested restore                     | Tersedia |
| Pembaruan satu skrip dengan rollback                                                           | One-script updates with rollback                      | Tersedia |
| Preset Sekolah dan Kepegawaian, bisa digabung                                                  | School and HR presets, composable                     | Tersedia |
| Simpan rakitan sebagai Preset baru                                                             | Save your assembly as a preset                        | Menyusul |
| Label per organisasi (Kamus)                                                                   | Per-organization dictionary labels                    | Menyusul |
| Antarmuka multi-bahasa                                                                         | Multi-language interface                              | Menyusul |

---

## 5. Bank Copy

### 5.1 Headline

| EN                                                               | ID                                                     |
| ---------------------------------------------------------------- | ------------------------------------------------------ |
| Your admin system, built by you.                                 | Sistem administrasi Anda, dirakit sendiri.             |
| Software that follows your process.                              | Aplikasi yang mengikuti cara kerja Anda.               |
| Build the system. Skip the vendor.                               | Bangun sistemnya. Lewati vendornya.                    |
| One platform. Every process. Your data.                          | Satu platform. Semua proses. Data Anda.                |
| From spreadsheet chaos to one source of truth.                   | Dari spreadsheet berantakan ke satu sumber kebenaran.  |
| Approvals, data, and dashboards — without a single line of code. | Persetujuan, data, dan dasbor — tanpa satu baris kode. |

### 5.2 Subheadline

| EN                                                                                                      | ID                                                                                                         |
| ------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Assemble entities, forms, approvals, and dashboards in the browser. No code, no extensions, no waiting. | Rakit entity, formulir, persetujuan, dan dasbor di browser. Tanpa koding, tanpa Extension, tanpa menunggu. |
| Start from a working school or HR system, then make it yours.                                           | Mulai dari sistem sekolah atau kepegawaian yang sudah jalan, lalu jadikan milik Anda.                      |
| One person, one record, one audit trail — across every unit.                                            | Satu orang, satu catatan, satu jejak audit — untuk semua unit.                                             |

### 5.3 CTA

| EN                   | ID                | Kapan dipakai              |
| -------------------- | ----------------- | -------------------------- |
| Request a demo       | Minta demo        | Utama, di hero dan penutup |
| Explore capabilities | Jelajahi fitur    | Sekunder, di hero          |
| Talk to us           | Diskusi kebutuhan | Setelah use case           |
| See the presets      | Lihat preset      | Setelah section Preset     |

### 5.4 Bullet manfaat (pendek, untuk kartu)

**EN:** No code · Own your data · Any institution · One person, one record · Approvals that don't get lost · Numbers without SQL · Safe to change · On your server · Audit everything · Grows with your units

**ID:** Tanpa koding · Data milik Anda · Untuk lembaga apa pun · Satu orang, satu catatan · Persetujuan tak hilang · Angka tanpa SQL · Aman diubah · Di server Anda · Semua tercatat · Tumbuh bersama unit Anda

### 5.5 Microcopy penting

| Tempat                 | EN                                                                              | ID                                                                           |
| ---------------------- | ------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Dekat CTA              | Closed-source. Demo and access through [info@sekeco.id](mailto:info@sekeco.id). | Closed-source. Demo dan akses lewat [info@sekeco.id](mailto:info@sekeco.id). |
| Di bawah katalog fitur | Some items are on the roadmap; they are marked as such.                         | Sebagian fitur masih dalam rencana dan ditandai demikian.                    |
| Dekat AI               | AI is optional. The platform works fully without it.                            | AI opsional. Platform berjalan penuh tanpa AI.                               |
| Dekat keamanan         | Data stays on your server. Backups and restores are part of the product.        | Data tetap di server Anda. Cadangan dan pemulihan bagian dari produk.        |

---

## 6. Klaim & Batasan

**Boleh diklaim (sudah ada di produk):**

- Semua baris berstatus `Tersedia` di bagian 4.
- Closed-source, siap dipakai, dipasang di server sendiri atau cloud terkelola.
- Preset Sekolah dan Kepegawaian lengkap dengan workflow, formulir, dan dasbor.
- Realtime tanpa polling, audit lengkap, RLS, 2FA, backup harian, update dengan rollback.

**Jangan diklaim (belum ada):**

- Rollup field, loop/sub-workflow, tampilan kalender & galeri, passkey, laporan dasbor terjadwal, histogram/sebar/peta, UI multi-bahasa, label per organisasi (Kamus), simpan sebagai preset, PWA.
- Angka pelanggan, harga, ROI, atau persentase penghematan yang belum diukur.
- "Open source", "gratis", atau "tanpa batas pengguna" — belum ada dasar.
- "AI otomatis mengubah data" — Asisten hanya mengusulkan dan menunggu konfirmasi.
- "Data disinkronkan ke cloud" — default-nya data tetap di server Anda.

**Aturan bahasa**

- Nama modul dan istilah produk memakai istilah baku: Entity, Record, Field, Workflow, Tugas, Orang, Dasbor, Preset, Mode Developer, Bagikan, Log. Jangan diterjemahkan jadi "tabel", "dokumen", "alur", "dashboard", "template".
- Istilah teknis yang sudah dikenal pengguna akhir (Workflow, Entity, Field, CSV, PDF) tetap bahasa Inggris.

---

## 7. SEO & Metadata

**Title**

- EN: Mustaka — Low-code platform for administrative systems
- ID: Mustaka — Platform low-code untuk sistem administrasi

**Meta description**

- EN (≤155): Build, run, and change your institution's admin system in the browser. Entities, approvals, workflows, dashboards, audit. Closed-source, on your server.
- ID (≤155): Rakit, jalankan, dan ubah sistem administrasi lembaga Anda di browser. Entity, persetujuan, workflow, dasbor, audit. Closed-source, di server Anda.

**Open Graph**

- OG title: Mustaka — your admin system, built by you
- OG description: Low-code platform for administrative systems. School system included as a Preset. Any institution, no code.
- OG image: tangkapan layar tabel data + dasbor dalam satu komposisi

**Kata kunci alami (jangan dijejalkan):** low-code administrasi, sistem informasi sekolah, aplikasi administrasi lembaga, workflow persetujuan, dasbor tanpa SQL, platform administrasi on-premise.

---

## 8. Bukti yang Perlu Disiapkan (konten, bukan desain)

Agar klaim tidak kosong, siapkan tangkapan layar atau rekaman pendek untuk:

1. Tabel data ala spreadsheet dengan panel record terbuka.
2. Mode Developer: menambah field, Tinjau Draf, Terbitkan.
3. Kanvas workflow dengan node persetujuan dan eksekusi yang berhasil.
4. Formulir publik di ponsel dengan QR.
5. Dasbor dengan filter, target, dan drill ke data.
6. Modul Tugas dengan antrean peran dan jawaban persetujuan.
7. Log dengan facet dan detail peristiwa.
8. Pengaturan: pohon organisasi, keamanan, panel kesehatan.
9. Profil Orang dengan hubungan keluarga dan usulan perubahan.
10. Alur pemasangan: installer dan halaman setup.

Setiap gambar diberi keterangan singkat yang menyebut modul dan manfaatnya, bukan nama tombol.

---

**Penutup brief.** Halaman ini hanya boleh berisi hal yang bisa ditunjukkan di produk. Kalau sebuah fitur belum ada, sebut sebagai rencana — atau jangan sebut sama sekali. Yang menjual Mustaka bukan daftar fitur, tapi kalimat ini: **lembaga Anda bisa punya sistem yang benar-benar mengikuti cara kerjanya, dan Anda bisa mengubahnya sendiri.**

Untuk akses, demo, dan kerja sama: **[info@sekeco.id](mailto:info@sekeco.id)**.
