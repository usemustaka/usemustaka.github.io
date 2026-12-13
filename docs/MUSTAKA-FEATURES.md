# Inventaris Fitur Faktual Mustaka

Sumber kebenaran: repositori `c:\KAIRAV\mustaka` (`README.md`, `GLOSSARY.md`, `apps/web/PRODUCT.md`, `apps/web/DESIGN.md`, `docs/adr/0001`, `docs/adr/0002`, dan `prototype/`).

Dokumen ini memastikan semua copy di landing page 100% jujur dan tidak mengarang fitur, angka, atau testimoni.

---

## 1. Ringkasan Produk

- **Apa itu Mustaka**: Sistem informasi akademik modular dan hackable (source-available) yang dijalankan dalam satu Instance untuk banyak Lembaga (Pesantren, Sekolah, Bootcamp, Kampus).
- **Audiens Ganda**:
  - **Utama**: Pimpinan yayasan, kepala sekolah, pengurus pesantren, tata usaha, guru/ustadz, serta pengelola bootcamp dan kampus.
  - **Sekunder**: Tim IT lembaga dan developer yang ingin self-host, merancang otomasi Workflow, dan membangun Ekstensi.
- **Prinsip Utama**:
  - Satu data inti yang cukup untuk menjalankan proses belajar hingga menghasilkan **Hasil Akhir**.
  - **Inti (Core)** tetap ringkas; fitur spesifik lembaga hadir sebagai **Ekstensi** yang dipasang per lembaga oleh adminnya sendiri.
  - Hak akses menyembunyikan tombol yang tidak dimiliki pengguna (bukan tombol nonaktif yang membingungkan).

---

## 2. Pilar Fitur Inti (Core)

1. **Dynamic Vocabulary (Kosakata Mengikuti Lembaga)**:
   - Mengubah istilah antarmuka otomatis sesuai jenis lembaga tanpa mengubah skema data:
     - **Pesantren**: Santri, Halaqah, Kitab, Ustadz & Staf
     - **Sekolah**: Siswa, Rombel, Mata Pelajaran, Guru & Staf
     - **Bootcamp**: Peserta, Batch, Modul, Mentor & Staf
     - **Kampus**: Mahasiswa, Kelas, Mata Kuliah, Dosen & Staf
   - Admin lembaga juga dapat menyesuaikan kosakata sendiri di Preferensi.
2. **Satu Identitas Global (Global Person) + Multi-Lembaga Terisolasi**:
   - Satu manusia memiliki satu identitas global (`Person`) lintas lembaga, namun tiap lembaga hanya dapat membaca profil orang yang memang terdaftar di lembaganya (`Person Profile`).
   - Isolasi data tingkat baris (row-level isolation per lembaga) dijaga langsung di lapisan kebijakan data.
   - Mendukung relasi orang tua/wali (`Parentship`), status siswa/pegawai, serta kartu QR.
3. **Tahun Pelajaran, Periode & Period Rollover**:
   - Mendukung berbagai pembagian periode (semester, caturwulan, batch).
   - Periode yang sudah dikunci menjadi arsip baca-saja agar histori akademik aman.
   - **Lanjut ke Periode Berikutnya (Period Rollover)**: menyalin rombel/halaqah dan penugasan mengajar ke periode baru tanpa memaksakan aturan kenaikan kelas yang kaku.
4. **Rombel, Unit Belajar, Penugasan Mengajar & Hasil Akhir**:
   - Menata anggota rombel, mata pelajaran/kitab, pengajar per rombel, dan hasil akhir per periode (skor akhir + status ketuntasan) dengan snapshot nama/kode unit agar histori tetap utuh walau kurikulum berubah.
5. **Kontrol Akses Dinamis (RBAC), 2FA & Keamanan**:
   - Peran bawaan Owner dan Admin, ditambah peran dinamis yang bebas dirakit oleh admin lembaga lewat matriks izin (`baca` / `tulis` per sumber daya).
   - Akses berbasis relasi otomatis: pengajar melihat rombel yang diajar, wali melihat anak asuhnya, siswa melihat datanya sendiri.
   - Autentikasi dua langkah (2FA) dan undangan akun terkendali (pendaftaran publik tertutup setelah admin awal).
6. **Custom Fields (ACF), Berkas, Riwayat & Pencarian Cepat**:
   - **Custom Fields**: tambah atribut khusus per lembaga (misal nomor kamar asrama, jalur beasiswa, NISN) yang bisa ditandai wajib, sensitif, atau dibatasi untuk peran tertentu.
   - **Berkas (Storage)**: pengelolaan folder dan dokumen langsung di ruang penyimpanan terpisah per lembaga.
   - **Riwayat (Logs)**: pembacaan log operasional harian dari file untuk Super Admin tanpa tabel audit yang membebani basis data.
   - **Pencarian Cepat (`Cmd+K`)**: navigasi keyboard instan lintas modul dan data.

---

## 3. Otomasi Visual Workflow

- Kanvas grafis berbasis langkah (**Pemicu -> Kondisi -> Aksi**) yang dapat disusun sebagai draf lalu diterbitkan menjadi versi tetap.
- Setiap eksekusi tersimpan langkah demi langkah dan bisa dilanjutkan ulang.
- **4 Skenario Nyata dari Prototype**:
  1. **Sambut Siswa/Santri Baru**: Pemicu data baru -> Undang orang tua/wali -> Catat ke Google Sheets -> Kirim notifikasi aplikasi ke wali kelas.
  2. **Peringatan Nilai Rendah**: Pemicu hasil diinput -> Kondisi skor < 70 -> Kirim pesan WhatsApp ke wali murid -> Catat di Rekap Nilai Sheets.
  3. **Pengingat Setoran Tahfidz**: Pemicu jadwal setiap hari 07:00 -> Kirim notifikasi ke musyrif dan admin.
  4. **Rekap Presensi Mingguan**: Pemicu jadwal setiap Senin 07:00 -> Kirim ringkasan presensi ke wali kelas.

---

## 4. Ekosistem Ekstensi & Integrasi

Semua ekstensi wajib diberi label jelas **Ekstensi** (terpisah dari **Inti**):

### Modul Ekstensi (8 Modul)
1. **Presensi** (Resmi, Gratis): Absensi harian siswa/santri & pegawai dengan QR, rekap otomatis, dan pemicu workflow.
2. **Buku Nilai & Rapor** (Resmi, Gratis): Input komponen nilai, bobot penilaian, dan cetak rapor PDF sesuai kurikulum.
3. **Keuangan & SPP** (Resmi, Pro): Tagihan SPP, pembayaran virtual account, dan laporan kas per periode.
4. **Setoran Tahfidz** (Komunitas, Gratis, khusus Pesantren): Catat ziyadah, murojaah, penilaian tajwid, dan capaian juz.
5. **PPDB Online** (Resmi, Pro): Gelombang pendaftaran, verifikasi berkas, dan konversi pendaftar menjadi siswa/santri.
6. **Perpustakaan** (Komunitas, Gratis): Katalog buku, peminjaman barcode kartu, dan denda keterlambatan.
7. **Sinkron Dapodik** (Resmi, Gratis, khusus Sekolah): Sinkronisasi dua arah data siswa, GTK, dan rombel dengan Dapodik.
8. **Ujian CBT** (Komunitas, Pro): Bank soal, ujian berbasis komputer, koreksi otomatis yang menulis ke Buku Nilai.

### Integrasi Eksternal (9 Integrasi)
Telegram, Google Sheets, Google Calendar, Gmail, Google Drive, Google Forms, WhatsApp Business, Slack, Notion.

---

## 5. Tiga Jalur Deploy & Lisensi

| Jalur | Label | Ringkasan | CTA |
| :--- | :--- | :--- | :--- |
| **Self-Host (Source-Available)** | Gratis (PolyForm Noncommercial 1.0.0) | Unduh, jalankan di VPS/server lembaga via Docker Compose, dan modifikasi bebas untuk penggunaan non-komersial termasuk lembaga pendidikan. Tidak boleh dijual kembali atau di-hosting berbayar oleh pihak ketiga. | Lihat Repositori GitHub |
| **Managed Cloud** | Mulai Uji Coba | Hosting terkelola oleh tim Mustaka (shared Instance atau VPS khusus per lembaga) dengan pembaruan rutin dan pencadangan terjadwal. | Mulai Uji Coba Cloud |
| **On-Premise & Kustom** | Hubungi Tim | Instalasi di infrastruktur internal yayasan/kampus plus pengembangan ekstensi dan integrasi khusus bersama tim pengembang Mustaka. | Diskusikan Kebutuhan |

*Catatan Lisensi*: Untuk lembaga pendidikan komersial yang membutuhkan kepastian lisensi tertulis, tim Mustaka menyediakan lisensi komersial terpisah.
