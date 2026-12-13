# OpenCode Handoff Guide (Phase 1B: Theme 3 & Theme 4)

Dokumen ini berisi panduan eksekusi langsung untuk **OpenCode** agar bisa bekerja paralel bersama Antigravity tanpa konflik file.

---

## 1. Prasyarat Sebelum Menjalankan OpenCode

Pastikan **Phase 0** sudah selesai di `c:\KAIRAV\mustaka_lp`:
- `bun install` sukses
- `src/shared/mustaka-data.ts`, `src/shared/motion.ts`, `src/shared/demo-modal.ts` sudah tersedia
- `bun run typecheck` dan `bun run build` hijau

---

## 2. Scope & Batas Keras OpenCode

- **Dikerjakan OpenCode**:
  1. `.scratch/theme_3/` (**Solstice Horizon**): `index.html`, `style.css`, `scene.ts`, `main.ts` (boleh tambah modul helper lokal di dalam `.scratch/theme_3/`).
  2. `.scratch/theme_4/` (**Aether Blueprint**): `index.html`, `style.css`, `scene.ts`, `main.ts` (boleh tambah modul helper lokal di dalam `.scratch/theme_4/`).
- **DILARANG diubah oleh OpenCode**:
  - `package.json`, `bun.lock`, `vite.config.ts`, `tsconfig.json`
  - `index.html` (root gallery), `src/gallery/**`
  - `src/shared/**` (hanya boleh `import` secara read-only)
  - `.scratch/theme_1/**` dan `.scratch/theme_2/**`

---

## 3. Checklist Wajib Tiap Tema (Theme 3 & Theme 4)

Setiap tema harus berisi seluruh bagian fungsional berikut (data diambil dari `../../src/shared/mustaka-data.ts`):
1. **Header/Navigasi** dengan Brand SVG (`BRAND_SVG`), tautan section nyata, tombol **Jeda Gerak**, link kembali ke Galeri (`/`), dan CTA pembuka modal demo (`openDemoModal`).
2. **Hero 3D Interaktif** dengan WebGL canvas full-bleed/framed (`scene.ts`), headline tajam tanpa eyebrow kapsul, dan 2 CTA spesifik (Demo/Cloud + Prototype/GitHub).
3. **Live Dynamic Vocabulary Switcher**: 4 tab (`Pesantren`, `Sekolah`, `Bootcamp`, `Kampus`) yang mengubah istilah + pratinjau tabel akademik secara langsung.
4. **Arsitektur Inti**: Global Person lintas lembaga terisolasi + Tahun/Periode & Period Rollover.
5. **Visual Workflow Simulator**: 4 skenario dari `WORKFLOW_SCENARIOS` dengan tombol **"Jalankan Simulasi"** yang menganimasikan langkah demi langkah (tampilkan status berhasil, gagal, dan dilewati).
6. **Katalog Ekstensi & Integrasi Interaktif**: filter kategori (`Semua`, `Modul`, `Integrasi`), filter lembaga, simulasi pasang/lepas ekstensi dengan penghitung terpasang, serta empty state bila pencarian/filter kosong.
7. **Keamanan & Tata Kelola**: RBAC Dinamis (interaktif pilih peran `Owner`, `Admin`, `Wali Kelas`, `Ustadz/Guru` untuk melihat izin & aksi yang tampil/tersembunyi), 2FA, Custom Fields (ACF), Berkas & Riwayat.
8. **3 Jalur Deploy**: Self-Host (`Gratis, PolyForm Noncommercial 1.0.0`), Managed Cloud (`Mulai Uji Coba`), On-Premise (`Hubungi Tim`) tanpa nominal Rupiah.
9. **Footer ringkas** (bukan 4 kolom template) dengan link nyata + kembali ke `/`.

---

## 4. Prompt Siap Copy-Paste untuk OpenCode

Salin dan tempel prompt di bawah ini ke sesi OpenCode di folder `c:\KAIRAV\mustaka_lp`:

```text
Baca AGENTS.md, docs/PLAN.md, docs/MUSTAKA-FEATURES.md, docs/DESIGN-SYSTEM.md, dan docs/OPENCODE-HANDOFF.md. Lalu pelajari API yang diekspor oleh src/shared/mustaka-data.ts, src/shared/motion.ts, dan src/shared/demo-modal.ts.

Kerjakan Phase 1B secara penuh di dua folder berikut:
1. `.scratch/theme_3/` — Solstice Horizon (Nocturnal Atmospheric Warmth: Carbon #0C0A09, Surface #171311, Alabaster #FAF7F2, Burnished Amber/Copper #EA580C/#F59E0B, tipografi Fraunces + DM Sans, Three.js custom GLSL ShaderMaterial flowing aurora/topographic wave yang merespons kecepatan scroll dan kursor, serta simulasi sinyal live pada Visual Workflow).
2. `.scratch/theme_4/` — Aether Blueprint (Hybrid Titanium Spatial HUD: kontras ganda Titanium Dark #090D12 dan Ice-Slate Light #EDF2F7, Deep Teal #0F766E + Acid-Lime #84CC16 hanya untuk aksi kunci, tipografi Space Grotesk + IBM Plex Mono, Three.js isometric 3D Modular Cube Assembly di mana blok Ekstensi melayang terpisah lalu menempel magnetis ke blok Inti saat di-scroll, serta parallax strata dan coordinate HUD).

Batas keras:
- JANGAN ubah package.json, vite.config.ts, tsconfig.json, index.html, src/shared/**, src/gallery/**, .scratch/theme_1/**, atau .scratch/theme_2/**.
- Import semua data faktual Mustaka dari ../../src/shared/mustaka-data.ts, sistem motion dari ../../src/shared/motion.ts, dan modal demo dari ../../src/shared/demo-modal.ts.
- Patuhi semua Anti-Slop Hard Gates di AGENTS.md: NOL em dash (—) di teks UI, NOL emoji dekoratif, NOL statistik/testimoni/harga Rupiah palsu, semua kontrol berfungsi nyata, mobile 390px tanpa horizontal overflow, tombol Jeda Gerak + prefers-reduced-motion aktif, dan Three.js memakai THREE.Timer + renderer.setAnimationLoop + DPR cap <= 2.
- Setelah selesai, jalankan `bun run typecheck` dan `bun run build` lalu laporkan hasilnya.
```
