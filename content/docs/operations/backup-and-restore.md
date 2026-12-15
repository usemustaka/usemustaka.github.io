---
title: "Cadangan dan pemulihan"
description: "Cadangan harian, pemulihan penuh di mesin kosong, uji pulih, dan daftar periksa kuartalan."
source: "docs/operasi/cadangan-dan-pemulihan.md"
---

Untuk Rasyid sebagai operator satu instance per klien ([ADR 0017](https://github.com/usemustaka/mustaka/blob/main/docs/adr/0017-pemasangan-dan-cadangan.md)). Jalankan perintah dari folder repo di server (tempat `docker-compose.yml` dan `storage/` berada).

Cadangan di server yang sama tidak melindungi dari kegagalan disk atau server. Salinan keluar server tetap tugas Rasyid (bagian "Salinan keluar server").

## Yang terjadi tiap hari

Worker membuat cadangan pukul 02:00 menurut zona waktu instance (Pengaturan > Umum). Jika worker mati pada jam itu, cadangan dibuat begitu worker hidup lagi. Cadangan yang gagal tidak diulang sampai 02:00 berikutnya, dan tidak menghapus cadangan lama.

Isi satu cadangan, satu berkas `storage/backups/daily/mustaka-<tanggal UTC>.tar.zst` (atau `.tar.gz` bila `zstd` tidak ada):

- `database.dump`: salinan database (`pg_dump`, format custom),
- `files/`, `people/`, `logs/`: berkas unggahan, foto Person, dan arsip Log,
- `manifest.json`: waktu, versi, dan jumlah baris tabel kunci saat dicadangkan.

`storage/secrets/` dan `.env` tidak ikut; simpan salinan `storage/secrets/` sendiri (pengelola kata sandi atau penyimpanan terenkripsi).

Yang disimpan, menurut zona waktu instance:

- 7 harian,
- 4 mingguan (cadangan terbaru tiap minggu ISO),
- 6 bulanan (cadangan terbaru tiap bulan).

Berkas mingguan dan bulanan adalah tautan keras ke berkas harian, jadi tidak memakan ruang dua kali. Bila ada dua cadangan di hari yang sama (misalnya cadangan cepat sebelum pembaruan), hanya yang terbaru hari itu yang disimpan.

Hasilnya tampil di Pengaturan > Cadangan dan versi (waktu, ukuran, tujuh terakhir) dan di Log (`Cadangan selesai`, `Cadangan gagal`). Sumbernya `storage/status/backup.json`.

## Cadangan sekarang

```
docker compose exec worker bun --env-file=/storage/secrets/env apps/api/scripts/backup.ts
```

Di mesin pengembangan: `bun run backup`.

## Salinan keluar server

Jalankan di komputer lain (atau jadwalkan), misalnya:

```
rsync -a server:/path/mustaka/storage/backups/ ./salinan-klien/
rsync -a server:/path/mustaka/storage/secrets/ ./rahasia-klien/
```

Cadangan berisi data pribadi: simpan di tempat terenkripsi.

- Kredensial di dalam database terenkripsi dengan `APP_SECRET`, jadi cadangan tanpa `APP_SECRET` tidak bisa membuka Kredensial. Simpan `storage/secrets/` (terutama `app_secret`) di tempat terpisah dari cadangan.
- Jangan memakai `--delete` pada rsync: cadangan yang kosong di server akan menghapus salinan luar.

## Memulihkan penuh di mesin kosong

Bahan: server dengan Docker, repo ini (`git clone`), berkas cadangan (`.tar.zst`), dan salinan `storage/secrets/` yang lama. `app_secret` harus sama dengan yang lama.

1. Letakkan folder `secrets` lama di `storage/secrets/`, dan berkas cadangan di `storage/backups/` (buat folder bila belum ada), misalnya `storage/backups/daily/mustaka-20261209T190012Z.tar.zst`.
2. Bangun image API (mesin kosong belum punya) dan nyalakan database saja; `--wait` menunggu sampai sehat:
   ```
   docker compose build api
   docker compose up -d --wait db
   ```
3. Pulihkan. Perintah berjalan di layanan `prepare` (satu-satunya yang memegang akses superuser database lewat `storage/secrets/env`):
   ```
   docker compose run --rm --no-deps prepare \
     bun --env-file=/storage/secrets/env apps/api/scripts/restore.ts /storage/backups/daily/<nama-cadangan>.tar.zst
   ```
   Skrip:

   - membuat role dan database,
   - memuat dump dalam satu transaksi (gagal berarti tidak ada yang berubah),
   - memindahkan `files`, `people`, dan `logs` ke `storage/` (dimiliki pengguna layanan, uid 1000),
   - memeriksa hasilnya: migrasi dikenal versi ini, tabel kunci terbaca dan tidak kosong, satu Kredensial terbuka dengan `APP_SECRET`, jumlah berkas sama dengan cadangan.

   Semua baris harus `ok`.

   - Skrip menolak menimpa database yang sudah berisi tabel atau folder yang tidak kosong. Untuk sengaja menimpa (memulihkan di instance yang berjalan), tambahkan `--replace` setelah nama berkas dan hentikan `api` dan `worker` dulu.
   - Versi kode (`git checkout`) sebaiknya sama atau lebih baru dari versi yang mencadangkan (`manifest.json` mencatat versinya). Migrasi yang belum ada di cadangan berjalan otomatis di langkah 4.
4. Nyalakan semuanya; `prepare` menerapkan migrasi yang tertinggal:
   ```
   docker compose up -d
   ```
5. Periksa: `curl -fsS https://<domain>/api/health` menjawab `"status":"ok"`, masuk sebagai Super Admin, buka Pengaturan > Cadangan dan versi, dan buka satu berkas dan satu Kredensial. Arahkan DNS ke server baru bila perlu (sertifikat HTTPS diterbitkan ulang Caddy setelah DNS mengarah).
6. Cadangan tidak membawa `storage/caddy` (sertifikat; Caddy menerbitkannya lagi) dan `storage/secrets` (langkah 1).

Bila skrip gagal di tengah, database yang setengah jadi tidak ada (satu transaksi), tetapi folder yang sudah dipindahkan tetap di tempat. Ulangi dengan `--replace` setelah penyebabnya diperbaiki.

## Uji pulih

Menjalankan cadangan terbaru ke database sementara (`<nama database>_restoretest`), memeriksanya seperti pemulihan penuh, membuang database sementara, dan menulis hasilnya ke `storage/status/backup.json` (Ringkasan berhenti memperingatkan setelah uji yang berhasil, dan memperingatkan lagi setelah 30 hari). Instance yang berjalan tidak tersentuh.

```
docker compose run --rm --no-deps prepare \
  bun --env-file=/storage/secrets/env apps/api/scripts/restore-test.ts
```

Di mesin pengembangan: `bun run restore:test`. Hasilnya `passed` atau `FAILED` dengan baris `ok`/`FAIL` per pemeriksaan. Uji yang gagal tertulis gagal di Pengaturan dengan alasan singkat.

### Daftar periksa uji kuartalan

Ulangi tiap tiga bulan (ADR 0017: cadangan baru dianggap berfungsi bila pernah dipulihkan):

1. Jalankan `restore-test.ts` di server klien. Semua pemeriksaan `ok`.
2. Pengaturan > Cadangan dan versi menampilkan uji pulih terbaru berhasil; Ringkasan tanpa peringatan cadangan.
3. Sekali setahun (dan setelah perubahan besar versi), lakukan pemulihan penuh yang sebenarnya di mesin lain dari salinan keluar server, bukan dari server itu sendiri, lalu langkah 5 di atas. Uji otomatis tidak menguji salinan keluar server atau `.env`.
4. Pastikan salinan keluar server berjalan: berkas terbaru di sana berumur kurang dari dua hari.
5. Pastikan salinan `storage/secrets/` di luar server sama dengan yang di server (uji pulih gagal di pemeriksaan "credential" bila `app_secret` berbeda).
6. Catat tanggal dan hasilnya di catatan operasi klien.

## Bila ada yang gagal

| Gejala | Arti dan tindakan |
| --- | --- |
| "Disk penuh" di Pengaturan | Kosongkan ruang (`docker system df`, cadangan lama, log), lalu jalankan cadangan sekarang. |
| "Salinan database gagal dibuat" | Database tidak terjangkau atau role `mustaka_backup` belum ada (jalankan `docker compose up -d` agar `prepare` membuatnya). Lihat `docker compose logs worker`. |
| Uji pulih: `credential FAIL` | `app_secret` di `storage/secrets/` berbeda dari yang dipakai saat Kredensial dibuat. Cari yang benar di salinan luar server; tanpa itu Kredensial tidak bisa dibuka dan harus dibuat ulang. |
| Uji pulih: `migrations FAIL` | Cadangan berasal dari versi lebih baru dari image yang dipakai. Pakai versi kode (`git checkout`) yang sama atau lebih baru. |
| `Another backup is running` | Cadangan lain sedang berjalan (kunci database). Coba lagi setelah selesai. |

## Catatan teknis

- `pg_dump` berjalan lewat koneksi `mustaka_owner` yang beralih ke role `mustaka_backup` (`--role`): tanpa login, hanya membaca, dan melewati RLS karena dump butuh semua baris (sebagian tabel memakai FORCE ROW LEVEL SECURITY, yang juga mengikat pemilik). Role dibuat `prepare` setiap `up`. Kata sandi database tidak pernah muncul di argumen perintah atau di log.
- Hanya satu cadangan berjalan sekaligus (kunci penasihat PostgreSQL), baik dari worker maupun dari perintah manual.
