---
title: "Standar kode"
description: "Aturan kode yang dinilai saat review, di luar yang dijaga alat."
source: "CODING_STANDARDS.md"
---

Dibaca saat review (`/code-review`), bukan saat implementasi. Hanya penilaian yang tidak bisa dijaga alat; yang mekanis dijaga `bun run ci` dan `bun run i18n:check`.

## Teks untuk pengguna

Semua kalimat yang dibaca pengguna ada di `packages/i18n`, bukan di kode.

- **Layar:** `packages/i18n/src/id/<namespace>.json`, dipakai lewat `useTranslations`. Sub-bagian baru dari namespace besar menjadi berkas baru di folder namespace itu; sesudahnya jalankan `bun run i18n:build`.
- **API:** teks yang ditulis server sendiri (email, notifikasi, pesan workflow) ada di `packages/i18n/src/id/server.json` dan dipanggil lewat `message()` di `apps/api/src/messages.ts`. API tidak menulis kalimat Indonesia di dalam fungsi.
- **Kunci yang disusun saat berjalan** (`mail.${kind}.subject`, `impact.${key}`) boleh bila awalannya tetap dan setiap kunci yang mungkin ada di katalog. `bun run i18n:check` membuktikannya: ia membaca tipe (union, konstanta, tabel kunci, `t` yang dioper ke fungsi pembantu) dan, untuk nilai dari registri atau API, mencocokkannya dengan daftar di `packages/i18n/scripts/domains.ts`. Kunci baru yang nilainya hanya diketahui saat berjalan perlu satu baris di sana.

## Koneksi pemilik

Membaca dengan koneksi `mustaka_owner` melewati RLS. Pakai hanya bila:

1. hasilnya **agregat** (hitungan, ukuran, status), bukan baris milik orang lain;
2. hak pembacanya diperiksa **lebih dulu** lewat `withContext`;
3. alasannya satu kalimat di komentar di atas pemanggilan, misalnya "RLS menyembunyikan akun lain; hanya angka yang keluar".

**Penulisan pengaturan instance** boleh lewat koneksi pemilik (struktur, kunci Orang, jenis hubungan, pemasangan Preset) karena itu bukan data milik seseorang, asal hak mengubahnya diperiksa lebih dulu dan alasannya satu kalimat di komentar (Rasyid, 2026-12-13).

Tulis lewat `changeInstance` di `apps/api/src/instance-config.ts`. Ia memeriksa hak bagian setelan (`general`, dst.), menulis di koneksi pemilik dalam satu transaksi, lalu mencatat peristiwa `system.settings_changed` dan baris Riwayat.

- Jangan menyusun `logEvent` atau INSERT `settings_history` sendiri.
- Penulis baris jenis hubungan dan jenis tugas (`insertRelationKind`, `insertTaskKind`) ada di berkas itu juga, dipakai bersama oleh layar admin dan pemasang Preset.

Peristiwa Log dibaca lewat `withContext` kecuali untuk agregat yang memenuhi tiga syarat di atas (statistik keamanan, dampak retensi).

## Berkas baru untuk fitur baru

Fitur menambah berkas sendiri (`apps/api/src/<fitur>.ts`, `apps/web/components/<modul>/<bagian>.tsx`, berkas pesan sendiri) dan menyentuh berkas bersama (`app.ts`, `system.ts`, hook di `lib/api/*`) sesedikit mungkin: satu impor dan satu blok rute. Berkas bersama yang tumbuh dari tiap fitur adalah titik konflik antar pekerja paralel.

**Rute API fitur baru** ada di `apps/api/src/<fitur>-routes.ts`, bukan di `app.ts`. Contoh: `person-routes.ts`, `preset-routes.ts`.

- Berkasnya mengekspor `(acting: Acting) => <App extends Authed>(app: App) => app.get(...)...` (`Acting` dan `Authed` dari `viewer.ts`); `app.ts` memasangnya dengan satu baris `.use(<fitur>Routes(acting))` di dalam grup `/api`.
- Penanda `user` datang dari grup itu. Bertindak sebagai penonton lewat `Acting`: `ctx`, `run`, `people` (transaksi penonton), `builder`, `drafter`, `purger` (kemampuan), `db` dan `owner` (koneksi). Jangan membuat `withContext` atau pemeriksaan kemampuan sendiri.
- **Menulis lewat koneksi pemilik** hanya lewat `write(user, (trx, owner) => ...)` atau `ownerFor(user)`; keduanya menolak penonton yang hanya melihat (Lihat sebagai) dengan 403 `forbidden` yang sama. Jangan menulis `if (user.readOnly) throw ...` sendiri. Tulisan tanpa koneksi pemilik (berkas, panggilan keluar) memakai `assertWritable(user)`.
- Skema permintaan yang dipakai lebih dari satu berkas rute ada di `route-schemas.ts`; yang hanya dipakai satu fitur tetap di berkas fitur itu.
- Uji lewat antarmuka yang sama: `createActing` untuk gerbangnya, `app.handle` untuk rutenya (lihat `test/viewer.test.ts`).
