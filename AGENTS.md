# AGENTS.md (Mustaka Landing Page Exploration)

Workspace eksplorasi 4 variasi landing page modern untuk **Mustaka** (sistem informasi akademik modular & source-available).

## Baca Dokumen Ini Sebelum Bekerja

1. `docs/PLAN.md` : Rencana implementasi, arsitektur workspace, dan batas lock file antar agen.
2. `docs/MUSTAKA-FEATURES.md` : Inventaris fitur faktual Mustaka (Inti vs Ekstensi, Vocabulary, Workflow, 3 Jalur Deploy).
3. `docs/DESIGN-SYSTEM.md` : Spesifikasi 4 tema, aturan Anti-Slop Hard Gate, dan standar GSAP + Three.js.
4. `docs/OPENCODE-HANDOFF.md` : Kontrak tugas khusus OpenCode (Phase 1B: `theme_3` & `theme_4`).

## Aturan Keras (Non-Negotiable)

1. **Single Source of Truth Data**: Semua teks fitur, kosakata 4 tipe lembaga, skenario workflow, katalog ekstensi, brand SVG, dan tautan MUST import dari `src/shared/mustaka-data.ts`. Jangan mengarang statistik, testimoni, atau klaim kepatuhan fiktif.
2. **Batas Kepemilikan File (Parallel Lock)**:
   - Antigravity mengerjakan `src/shared/**`, `src/gallery/**`, `.scratch/theme_1/**`, `.scratch/theme_2/**`.
   - OpenCode mengerjakan `.scratch/theme_3/**`, `.scratch/theme_4/**`.
   - Saat bekerja di tema masing-masing, JANGAN mengubah `package.json`, `vite.config.ts`, `src/shared/**`, atau folder tema milik agen lain.
3. **Bahasa & Copywriting (R-02, R-15, R-16)**:
   - Bahasa Indonesia modern semi-casual ("kamu" / "lembagamu"), jernih, tanpa buzzword klise ("Revolusioner", "Next Generation", "AI Powered", "Seamless").
   - **DILARANG** memakai karakter em dash (`—`) di teks UI. Gunakan koma, titik, titik dua, atau tanda kurung.
   - **DILARANG** emoji dekoratif pada heading, tombol, atau daftar fitur.
   - **DILARANG** badge kapsul eyebrow di atas H1 yang mengulang headline.
4. **Kejujuran Produk (R-17, R-18, R-36, R-38)**:
   - Nol angka palsu ("10.000+ sekolah", "99.9% uptime"), nol testimoni fiktif, nol logo bar "Dipercaya Oleh" palsu, nol nominal harga Rupiah.
   - Semua pratinjau data (Vocabulary Switcher, Workflow Simulator, Extension Toggle) wajib berlabel jelas sebagai pratinjau/simulasi interaktif.
5. **Aksesibilitas & Mobile (R-03, R-24, R-25, R-26, R-32, R-39)**:
   - Responsif sempurna di mobile `390px` tanpa overflow horizontal (`overflow-x: clip`), tap target minimal `44px`.
   - Setiap tautan, tombol, tab, filter, dan modal wajib berfungsi nyata.
   - Keyboard navigation penuh (`Tab`, `Enter`/`Space`, `Escape`), focus ring kontras tinggi, `cursor: pointer` pada elemen interaktif.
   - Kontras WCAG AA minimal `4.5:1` teks normal dan `3:1` teks besar.
   - Wajib menyediakan tombol **Jeda Gerak (Pause Motion)** dan mematuhi `prefers-reduced-motion: reduce`.
6. **Three.js r186+ & GSAP Performance**:
   - Gunakan `new THREE.Timer()` (bukan `THREE.Clock()`), `renderer.setAnimationLoop(...)`, DPR cap `Math.min(window.devicePixelRatio, 2)`.
   - Hentikan render loop saat tab tidak aktif, saat kanvas di luar viewport, saat user mengaktifkan jeda gerak, atau saat `prefers-reduced-motion: reduce`.
   - Animasi GSAP hanya pada properti compositor (`x`, `y`, `scale`, `rotation`, `opacity`, `clipPath`), gunakan `gsap.quickTo()` untuk respons kursor dan `gsap.matchMedia()` untuk responsivitas.

## Perintah Penting

```bash
bun install
bun run dev        # http://localhost:4173 (/, /theme_1 .. /theme_4)
bun run typecheck  # tsc --noEmit
bun run build      # bundle galeri + 4 tema sekaligus
```
