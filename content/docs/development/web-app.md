---
title: "Aplikasi web"
description: "Menjalankan, skrip, dan komponen aplikasi web."
source: "apps/web/README.md"
---

Antarmuka web Mustaka: SPA statis Next.js (`output: export`) dengan shadcn (base-nova, Base UI), DiceUI, React Flow, dan ikon Solar. Semua data lewat API (`apps/api`) di `/api`.

## Menjalankan

Dari root repository, setelah database dan `.env` siap:

```bash
bun run dev        # API, worker, dan web sekaligus
bun run dev:web    # web saja, http://localhost:3000
```

`API_URL` (bawaan `http://localhost:8000`) menentukan ke mana `/api` diteruskan.

## Skrip

| Skrip | Kegunaan |
|---|---|
| `bun run dev` | Server pengembangan di port 3000 |
| `bun run build` | Ekspor statis ke `out/` |
| `bun run serve` | Menyajikan `out/` seperti server produksi (port 3001, `/api` diteruskan ke API) |
| `bun run icons` | Membuat ulang daftar ikon (otomatis sebelum `dev` dan `build`) |
| `bun run lint` / `typecheck` | ESLint (`eslint-config-next`) dan TypeScript |

## Komponen

Hanya komponen dari registry shadcn dan DiceUI (lihat `components.json` dan `PRODUCT.md`). Menambah komponen:

```bash
bunx shadcn@latest add button
```
