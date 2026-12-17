# Memasang Mustaka dengan Docker

Satu berkas `docker-compose.yml` dan image siap pakai `ghcr.io/usemustaka/mustaka`. Tidak ada kode yang perlu diunduh dan tidak ada build di server.

## Kebutuhan

Mesin amd64 atau arm64 (Linux, atau Mac Apple Silicon untuk mencoba) dengan Docker dan Docker Compose v2, RAM 2 GB, port 80 dan 443 terbuka. Untuk HTTPS otomatis, arahkan record A domain ke IP server.

## Memasang

```bash
mkdir mustaka && cd mustaka
wget https://raw.githubusercontent.com/usemustaka/usemustaka.github.io/main/docker/docker-compose.yml
wget -O .env https://raw.githubusercontent.com/usemustaka/usemustaka.github.io/main/docker/.env.example
```

Ubah `APP_URL` di `.env` menjadi alamat yang akan dibuka orang, lalu nyalakan:

```bash
docker compose up -d
```

Buka alamat itu di browser dan selesaikan halaman **Siapkan Mustaka** segera, sebelum orang lain membukanya. Salin folder `storage/secrets/` ke tempat aman di luar server; folder ini tidak ikut cadangan harian.

## Sehari-hari

```bash
docker compose ps                              # status
docker compose logs -f api                     # log
docker compose exec worker mustaka backup      # cadangan sekarang, hasilnya di storage/backups/
```

## Memperbarui dan mengembalikan

Cadangkan dulu, lalu isi versi baru di `.env` dan tarik:

```bash
docker compose exec worker mustaka backup
# .env: MUSTAKA_TAG=0.2.0
docker compose pull
docker compose up -d
```

Untuk kembali, isi `MUSTAKA_TAG` dengan versi lama dan jalankan dua perintah terakhir lagi. Migrasi database hanya menambah.

## Di belakang proxy HTTPS lain

Nginx Proxy Manager atau Cloudflare Tunnel yang mengurus HTTPS: isi `.env` seperti ini, lalu arahkan proxy ke `http://<IP server>:80`.

```bash
APP_URL=https://sekolah.example.id
CADDY_URL=:80
TRUSTED_PROXIES=192.168.104.0/24
```

## Lisensi

Functional Source License 1.1 dengan lisensi masa depan Apache 2.0 ([LICENSE](./LICENSE)): bebas dipakai untuk keperluan sendiri, dan tiap versi menjadi Apache 2.0 dua tahun setelah dirilis. Menjual layanan yang bersaing dengan Mustaka tidak diizinkan. Lisensi komponen pihak ketiga ada di `/usr/share/licenses/mustaka/` di dalam image.

## Selengkapnya

Dokumentasi lengkap (konfigurasi, cadangan dan pemulihan, beberapa klien dalam satu server): https://mustaka.id/docs/getting-started/self-host/install
