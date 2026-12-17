# Mustaka: Brief Landing Page (EN/ID)

> **Versi:** 2026-12-15 (revisi dari rapat redesign) · **Status produk:** closed-source, siap dipakai · **Kontak:** [info@sekeco.id](mailto:info@sekeco.id)
> **Sumber kebenaran:** ADR `docs/adr/0001–0024`, `GLOSSARY.md`, `PRODUCT.md`, preset Sekolah & Kepegawaian. Keputusan desain dan struktur ada di `REDESIGN.md`.
> **Cara pakai brief:** dokumen ini adalah sumber konten. Naskah di bagian 3 dan 5 siap dipindahkan ke halaman. Bagian 4 adalah katalog fitur (fakta produk): boleh diringkas, tidak boleh dikarang.

---

## 1. Ringkasan Brief

**Produk.** Mustaka adalah aplikasi untuk mengelola data dan pekerjaan dalam satu tempat: tabel data, formulir, persetujuan, tugas, laporan, dan Asisten AI. Semua bisa diatur sendiri lewat browser. Data tetap milik pengguna, di server sendiri atau di Mustaka Cloud.

**Kategori yang ingin ditempel di kepala pembaca.** Aplikasi produktivitas dan pengelolaan data yang umum, mudah, dan menjaga privasi. Bukan sekadar database, bukan alat otomasi untuk teknisi, bukan aplikasi khusus sekolah.

**Status komersial.** Closed-source. Dua cara pakai: Mustaka Cloud (masuk di `cloud.mustaka.id`; tidak ada pendaftaran mandiri, akses lewat demo) dan pasang sendiri (self-host). Demo dan penawaran lewat [info@sekeco.id](mailto:info@sekeco.id).

**Audiens**

| Prioritas | Siapa                                                  | Yang dia pedulikan                                    |
| --------- | ------------------------------------------------------ | ----------------------------------------------------- |
| 1         | Pemilik usaha, pimpinan tim atau organisasi            | Data rapi, keputusan cepat, data milik sendiri        |
| 2         | Staf operasional, admin, profesional, individu         | Mudah dipakai, cepat, aman salah pencet               |
| 3         | Tim IT atau konsultan                                  | Privasi, kontrol akses, pasang sendiri, cadangan      |

**Tujuan halaman**

1. Dalam 10 detik: paham ini apa dan apa manfaatnya.
2. Dalam 60 detik: percaya produknya nyata dan lengkap (lewat tampilan produk, bukan klaim).
3. Dalam 3 menit: meminta demo.

**CTA utama:** `Minta demo` / `Request a demo` → [info@sekeco.id](mailto:info@sekeco.id). Tidak ada `Mulai sekarang` / daftar: produk closed-source, akses lewat demo.
**Masuk:** `Masuk` / `Log in` → `https://cloud.mustaka.id/sign-in`
**Docs:** `/docs` di situs ini (`/en/docs` untuk English)

---

## 2. Pesan Inti

### 2.1 Satu kalimat positioning

**ID:** Kelola data dan pekerjaan Anda di satu tempat, dan data tetap milik Anda.
**EN:** Run your data and your work in one place, and keep your data yours.

### 2.2 Elevator pitch 30 detik

**ID:** Mustaka menyatukan yang biasanya tercecer: data di spreadsheet, persetujuan di chat, dan laporan yang dibuat ulang tiap akhir bulan. Buat tabel dan formulir sendiri, atur siapa boleh melihat apa, biarkan persetujuan berjalan otomatis, lalu lihat angkanya kapan saja. Asisten AI siap membantu kalau Anda mau. Data tetap milik Anda.

**EN:** Mustaka brings together what usually ends up scattered: data in spreadsheets, approvals in chat, and reports rebuilt every month. Make your own tables and forms, decide who sees what, let approvals run on their own, and check the numbers whenever you like. An AI assistant is there when you want it. Your data stays yours.

### 2.3 Tiga pilar manfaat

| Pilar                       | Janji                                         | Bukti fitur                                                       |
| --------------------------- | --------------------------------------------- | ----------------------------------------------------------------- |
| **Atur sesuai cara kerja**  | Bentuk aplikasinya mengikuti Anda             | Tabel dan kolom sendiri, formulir, alur persetujuan, dasbor       |
| **Kerja harian lebih cepat** | Semua orang bisa langsung bekerja             | Tabel ala spreadsheet, kotak masuk Tugas, realtime, impor/ekspor  |
| **Privasi sejak awal**      | Data milik Anda, akses Anda yang tentukan     | Server sendiri atau cloud, akses per orang, log, cadangan harian  |

### 2.4 Apa yang bukan Mustaka

- Bukan aplikasi kaku. Semua bisa diubah.
- Bukan sekadar spreadsheet atau database. Ada formulir, persetujuan, tugas, laporan, dan akses per orang.
- Bukan alat khusus teknisi. Tidak perlu menulis kode.
- Bukan open source.

### 2.5 Aturan bahasa (wajib)

- Bahasa awam. Pembaca bukan orang teknis. Jangan pakai istilah seperti low-code, no-code, RLS, SQL, AES, API, node, migrasi, entity di Beranda, Harga, dan Tanya jawab.
- Pakai kata sehari-hari: "data", "tabel", "kolom", "baris", "alur persetujuan". Nama modul tetap: Dasbor, Workflow, Tugas, Orang, Log, Asisten.
- Istilah teknis hanya boleh di katalog fitur (bagian 4) dan bila wajib di halaman Privasi atau Legal.
- Jangan pakai tanda pisah panjang atau pendek, juga `--`. Pakai titik, koma, atau titik dua.
- Jangan menonjolkan dunia pendidikan. Sekolah hanya salah satu contoh preset.
- Jangan pakai kata "gratis", angka harga, jumlah pelanggan, atau persentase penghematan.
- Kalimat pendek, berorientasi manfaat. Satu gagasan per kalimat.

---

## 3. Struktur Halaman & Naskah

Situs punya tiga halaman utama ditambah dua halaman utilitas:

| Halaman     | URL (ID / EN)                     | Isi                                                                 |
| ----------- | --------------------------------- | ------------------------------------------------------------------- |
| Beranda     | `/` · `/en/`                      | Hero, penjelasan, bento, Asisten, Privasi, Harga, Tanya jawab, CTA |
| Fitur       | `/features/` · `/en/features/`    | Tiap modul: manfaat, cara kerja, tampilan, preset, docs; katalog    |
| Integrasi   | `/integrations/` · `/en/integrations/` | Layanan bawaan dan layanan yang bisa dihubungkan              |
| Privasi     | `/privacy/` · `/en/privacy/`      | Kebijakan Privasi                                                   |
| Legal       | `/legal/` · `/en/legal/`          | Ketentuan Layanan, lisensi, kebijakan Asisten                       |

### Beranda 1: Hero

**ID:** Data dan pekerjaan Anda, rapi di satu tempat.
**EN:** Your data and your work, neatly in one place.

**Sub (ID):** Catat, atur, dan pakai data Anda sendiri: tabel, formulir, persetujuan, tugas, dan laporan dalam satu aplikasi. Anda yang memegang datanya, Anda yang menentukan siapa boleh melihat.
**Sub (EN):** Record, organise, and use your own data: tables, forms, approvals, tasks, and reports in one app. You hold the data, and you decide who gets to see it.

**CTA:** `Minta demo` · `Semua fitur`
**Visual:** tampilan aplikasi di dalam laptop.

### Beranda 2: Penjelasan lanjutan

**ID:** Satu aplikasi untuk semua yang biasanya tercecer.
**EN:** One app for everything that usually ends up scattered.

**ID:** Data di spreadsheet, persetujuan di chat, laporan dibuat ulang tiap bulan. Mustaka menyatukannya, dan Anda bisa mengubah bentuknya sendiri kapan pun.
**EN:** Data in spreadsheets, approvals in chat, reports rebuilt every month. Mustaka brings it together, and you can reshape it yourself whenever you need.

1. **Atur sesuai cara kerja Anda** / **Shaped around how you work**: Buat tabel, formulir, dan alur persetujuan sendiri, tanpa menunggu siapa pun. / Make your own tables, forms, and approval flows without waiting on anyone.
2. **Kerja harian lebih cepat** / **Faster everyday work**: Ubah data seperti di spreadsheet, semua permintaan masuk ke satu kotak, angka terbaru selalu siap. / Edit like a spreadsheet, every request lands in one inbox, and the latest numbers are always ready.
3. **Privasi sejak awal** / **Private from the start**: Pasang di server sendiri atau pakai Mustaka Cloud. Data tetap milik Anda. / Run it on your own server or use Mustaka Cloud. Your data stays yours.

### Beranda 3: Bento kemampuan (judul dan keterangan di bawah tiap kartu, tanpa judul section)

| # | Judul (ID / EN) | Keterangan (ID / EN) |
| - | --------------- | -------------------- |
| 1 | Tabel yang terasa seperti spreadsheet / Tables that feel like a spreadsheet | Tempel dari Excel, ubah langsung di sel, tersimpan otomatis. / Paste from Excel, edit right in the cell, saved as you go. |
| 2 | Persetujuan yang berjalan sendiri / Approvals that run themselves | Atur siapa menyetujui dan apa yang terjadi sesudahnya. / Set who approves and what happens next. |
| 3 | Angka yang selalu terbaru / Numbers that stay current | Grafik dan ringkasan tanpa rumus rumit. / Charts and summaries without complex formulas. |
| 4 | Asisten AI yang menunggu persetujuan Anda / An AI assistant that waits for your OK | Minta dibuatkan formulir atau alur. Tidak ada yang berubah sebelum Anda setuju. / Ask for a form or a flow. Nothing changes until you agree. |
| 5 | Satu kotak masuk untuk semua permintaan / One inbox for every request | Lengkap dengan tenggat, komentar, dan riwayat. / With due dates, comments, and history. |
| 6 | Formulir dengan tautan dan QR / Forms with a link and a QR code | Jawaban langsung masuk ke tabel Anda. / Answers land straight in your table. |
| 7 | Setiap orang melihat bagiannya saja / Everyone sees only their part | Atur akses sampai ke kolom tertentu. / Set access down to a single column. |
| 8 | Semua perubahan tercatat / Every change on record | Siapa mengubah apa dan kapan, bisa dicari kapan saja. / Who changed what and when, searchable any time. |

### Beranda 4: Asisten AI

**ID:** Asisten yang membantu, bukan mengambil alih.
**EN:** An assistant that helps, not one that takes over.

- **Tanya dan diantar** / **Ask and be shown**: Tanyakan di mana sesuatu berada, Asisten membawa Anda ke sana. / Ask where something is and the assistant takes you there.
- **Minta disiapkan** / **Ask for a draft**: Minta tabel, formulir, atau alur baru. Asisten menyiapkan drafnya. / Ask for a new table, form, or flow. The assistant prepares the draft.
- **Anda yang memutuskan** / **You decide**: Tidak ada yang berubah sebelum Anda setuju. Asisten tidak bisa menghapus, mengirim, atau menerbitkan. / Nothing changes until you agree. It cannot delete, send, or publish.
- **Opsional** / **Optional**: Mustaka berjalan penuh tanpa AI, dan admin bisa mematikannya. / Mustaka works fully without AI, and admins can switch it off.

### Beranda 5: Privasi

**ID:** Data Anda, aturan Anda.
**EN:** Your data, your rules.

- **Pilih tempatnya** / **Choose where it lives**: Di server sendiri atau di Mustaka Cloud. / On your own server or on Mustaka Cloud.
- **Anda yang memberi akses** / **You hand out access**: Setiap orang hanya melihat yang menjadi bagiannya. / Each person sees only what is theirs to see.
- **Rahasia tetap terkunci** / **Secrets stay locked**: Kata sandi layanan disimpan terenkripsi dan tidak pernah ditampilkan lagi. / Service passwords are stored encrypted and never shown again.
- **Selalu ada jejaknya** / **Always a trail**: Setiap perubahan tercatat. / Every change is recorded.
- **Cadangan setiap hari** / **Backed up daily**: Data dicadangkan otomatis dan bisa dipulihkan. / Data is backed up automatically and can be restored.
- **Akun terlindungi** / **Protected accounts**: Verifikasi dua langkah dan kendali perangkat yang masuk. / Two-step verification and control over signed-in devices.

### Beranda 6: Harga (tanpa angka)

| Paket | Untuk | CTA |
| ----- | ----- | --- |
| **Cloud** (disorot) | Mulai tanpa memasang apa pun. Kami urus server, pembaruan, dan cadangan. | Minta demo |
| **Self-host** | Pasang di server sendiri. Data tidak pernah keluar dari server Anda. | Minta penawaran |
| **Enterprise** | Banyak unit dalam satu sistem dan kebutuhan khusus. | Hubungi kami |

Catatan di bawah: Harga menyesuaikan kebutuhan. Hubungi info@sekeco.id untuk penawaran.

### Beranda 7: Tanya jawab (dropdown besar selebar halaman, satu terbuka sekaligus; jawaban boleh panjang dan bergambar)

Kelompok: Mulai, Data dan privasi, Asisten, Harga. Naskah final ada di komponen `components/home/Questions.tsx`; isinya harus mengikuti bagian 4 dan 6.

### Beranda 8: CTA penutup

**ID:** Mulai rapikan data Anda hari ini. / Minta demo untuk kebutuhan Anda, di Mustaka Cloud atau server sendiri.
**EN:** Start organising your data today. / Request a demo for your needs, on Mustaka Cloud or your own server.

### Footer

Sitemap: Produk (modul di halaman Fitur), Platform (Integrasi, Preset, Privasi dan keamanan, Harga), Sumber daya (Docs, Masuk), Perusahaan (Kontak, Kebijakan Privasi, Ketentuan Layanan). Pilihan bahasa hanya di navbar.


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

| EN                                              | ID                                                   |
| ----------------------------------------------- | ---------------------------------------------------- |
| Your data and your work, neatly in one place.   | Data dan pekerjaan Anda, rapi di satu tempat.        |
| Your data, your rules.                          | Data Anda, aturan Anda.                              |
| From scattered spreadsheets to one tidy app.    | Dari spreadsheet yang tercecer ke satu aplikasi rapi. |
| Approvals, data, and reports in one place.      | Persetujuan, data, dan laporan di satu tempat.       |

### 5.2 CTA

| EN              | ID              | Kapan dipakai                    |
| --------------- | --------------- | -------------------------------- |
| Request a demo  | Minta demo      | Utama: navbar, hero, harga, CTA  |
| Log in          | Masuk           | Navbar                           |
| Read the docs   | Baca di Docs    | Halaman Fitur dan Integrasi      |
| Contact us      | Hubungi kami    | Paket Enterprise, Tanya jawab    |

### 5.3 Microcopy

| Tempat          | EN                                                        | ID                                                          |
| --------------- | --------------------------------------------------------- | ----------------------------------------------------------- |
| Dekat CTA       | Closed-source. Demo and quotes through info@sekeco.id.    | Closed-source. Demo dan penawaran lewat info@sekeco.id.     |
| Di bawah katalog | Some items are on the roadmap; they are marked as such.  | Sebagian fitur masih dalam rencana dan ditandai demikian.   |
| Dekat AI        | AI is optional. Mustaka works fully without it.           | AI opsional. Mustaka berjalan penuh tanpa AI.               |

---

## 6. Klaim & Batasan

**Boleh diklaim:** semua baris berstatus `Tersedia` di bagian 4; closed-source; pasang sendiri atau Mustaka Cloud; preset Sekolah dan Kepegawaian; realtime, log lengkap, akses per orang, verifikasi dua langkah, cadangan harian, pembaruan yang kembali ke versi lama bila gagal.

**Jangan diklaim:**

- Fitur berstatus `Menyusul` sebagai fitur hari ini.
- Angka pelanggan, harga, ROI, persentase penghematan.
- "Open source", "gratis", "tanpa batas pengguna".
- "AI otomatis mengubah data". Asisten hanya mengusulkan dan menunggu persetujuan.
- Lokasi server cloud, sertifikasi, atau enkripsi saat disimpan di cloud, sampai ada fakta resmi.
- Integrasi bawaan selain Email (SMTP, Resend), HTTP Request, dan Webhook. Layanan lain ditulis "terhubung lewat HTTP atau Webhook".

---

## 7. SEO & Metadata

**Title**

- EN: Mustaka: your data and your work in one place
- ID: Mustaka: data dan pekerjaan Anda di satu tempat

**Meta description**

- EN: Tables, forms, approvals, tasks, and reports in one app, with an optional AI assistant. Your data stays yours, on your server or Mustaka Cloud.
- ID: Tabel, formulir, persetujuan, tugas, dan laporan dalam satu aplikasi, dengan Asisten AI opsional. Data tetap milik Anda, di server sendiri atau Mustaka Cloud.

**Kata kunci alami:** aplikasi pengelolaan data, aplikasi persetujuan, aplikasi produktivitas tim, dasbor bisnis, aplikasi data privat, self-host.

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
