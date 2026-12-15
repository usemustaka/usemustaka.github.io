---
title: "Migrasi sistem"
description: "Cara membaca, menambah, dan mencari migrasi sistem."
source: "packages/db/MIGRATIONS.md"
---

Skema sistem dibangun oleh `SYSTEM_MIGRATIONS` ([ADR 0004](https://github.com/usemustaka/mustaka/blob/main/docs/adr/0004-database-schema-dan-role.md), pemasangan dan pembaruan di [ADR 0017](https://github.com/usemustaka/mustaka/blob/main/docs/adr/0017-pemasangan-dan-cadangan.md)). Berkas ini menjelaskan cara membacanya dan cara menambahinya.

## Riwayat dibekukan

Migrasi yang sudah berjalan tidak pernah diubah. `runner.ts` menolak instalasi yang checksumnya (sha256 dari teks SQL) berbeda (`was applied with another checksum`). Untuk migrasi yang sudah ada:

- jangan ubah SQL-nya (satu spasi pun),
- jangan ganti nama,
- jangan ubah urutan,
- jangan hapus.

`test/migrations-frozen.test.ts` menjaganya. Ia membandingkan nama, urutan, dan sha256 tiap entri (juga `BOOTSTRAP`) dengan `test/migrations.snapshot.json`; migrasi baru di ujung daftar boleh. Kalau tes ini merah, kembalikan teks aslinya; jangan perbarui snapshot untuk menutupinya (skripnya menolak bila entri lama berbeda).

## Di mana SQL-nya

- `src/system.ts`: hanya `BOOTSTRAP` dan daftar berurutan `{ name, sql }`.
- `src/migrations/<konsep>.ts`: SQL-nya sebagai konstanta, satu berkas per konsep (`person`, `access`, `log`, `tasks`, `workflow`, `core`, ...). Berkas samping lama (`access-v1..v6`, `person-*`, `sharing`) ada di folder yang sama; berkas konsep mengekspor ulang yang dipakai daftar.

Satu konsep tersebar di banyak migrasi karena fungsi dan kebijakan ditulis ulang tiap kali aturannya berubah (`CREATE OR REPLACE`). Definisi lama tidak dirapikan dan tidak akan dirapikan: menyentuhnya mengubah checksum.

## Menambah migrasi

1. Tulis SQL sebagai konstanta baru di berkas konsepnya di `src/migrations/` (berkas baru bila konsepnya baru).
2. Tambahkan satu entri di **ujung** `SYSTEM_MIGRATIONS` di `src/system.ts`, dengan nomor berikutnya (`{ name: '0560_nama', sql: konsep.NAMA_SQL }`).
3. Perbarui snapshot: `bun run --filter @mustaka/db migrations:snapshot`. Skrip hanya menambah entri baru dan menolak bila entri lama berubah.
4. Perbarui `src/types.ts` bila bentuk tabel berubah (masih ditulis tangan), lalu jalankan `bun run ci`.

## Mencari definisi yang berlaku

Definisi yang berlaku adalah migrasi **terakhir** yang membuat fungsi, pemicu, atau kebijakan itu (kecuali sesudahnya ada `DROP`). Skripnya mencetak semua migrasi yang menyentuh sebuah objek, urut, dengan yang berlaku ditandai:

```
bun run --filter @mustaka/db migrations:definitions app_person_match
bun run --filter @mustaka/db migrations:definitions --redefined   # hanya objek yang ditulis lebih dari sekali
```

Argumen tanpa `--` menyaring nama objek. Fungsi dengan jumlah parameter berbeda dihitung sebagai objek berbeda (`app_person_match(1 args)` dan `(3 args)`). Objek yang dibuat lewat `EXECUTE format(...)` di blok `DO` tidak terbaca skrip. Sesudah menemukan migrasinya, buka konstantanya di `src/migrations/`.
