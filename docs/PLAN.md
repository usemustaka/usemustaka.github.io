# Plan Implementasi: Mustaka Landing Page (4 Theme Explorations)

Dokumen ini menjadi kontrak kerja bersama antara **Antigravity** dan **OpenCode** di repositori `c:\KAIRAV\mustaka_lp`.

---

## 1. Tujuan Proyek

Membangun 4 variasi landing page modern untuk **Mustaka** (sistem informasi akademik modular dan source-available) di dalam `.scratch/theme_1` sampai `.scratch/theme_4`, dilengkapi galeri pembanding di root (`/`).

Setiap variasi menyajikan seluruh fitur faktual Mustaka (Inti, Dynamic Vocabulary, Visual Workflow, Ekstensi & Integrasi, Keamanan/RBAC, serta 3 Jalur Deploy) dengan identitas visual, palet, tipografi, adegan 3D WebGL (Three.js), dan koreografi GSAP ScrollTrigger yang kontras satu sama lain.

---

## 2. Arsitektur Workspace

```text
c:/KAIRAV/mustaka_lp/
├── AGENTS.md                       # Aturan utama agen & Anti-Slop Hard Gates
├── CLAUDE.md                       # Ringkasan singkat & pointer ke AGENTS.md + docs/
├── docs/
│   ├── PLAN.md                     # Dokumen rencana induk & pembagian fase (file ini)
│   ├── MUSTAKA-FEATURES.md         # Inventaris fitur faktual dari repo KAIRAV/mustaka
│   ├── DESIGN-SYSTEM.md            # Spesifikasi 4 tema, dials, dose caps, GSAP/Three.js
│   └── OPENCODE-HANDOFF.md         # Kontrak tugas & prompt siap pakai untuk OpenCode
├── package.json                    # Bun + Vite + Tailwind v4 + GSAP + Three.js + Lenis
├── vite.config.ts                  # Multi-entry build + clean alias /theme_1 .. /theme_4
├── tsconfig.json                   # Strict TypeScript
├── index.html                      # Root gallery switcher (/)
├── src/
│   ├── gallery/                    # Halaman pembanding 4 tema
│   └── shared/                     # Single Source of Truth (READ-ONLY saat Phase 1)
│       ├── mustaka-data.ts         # Data faktual Mustaka, brand SVG, kosakata, workflow, ekstensi
│       ├── motion.ts               # Lenis + GSAP ScrollTrigger + WebGL visibility/pause controller
│       └── demo-modal.ts           # Modal demo & konsultasi reusable (validasi + Escape)
└── .scratch/
    ├── theme_1/                    # [Track A: Antigravity] Obsidian Core
    ├── theme_2/                    # [Track A: Antigravity] Lumina Kinetic
    ├── theme_3/                    # [Track B: OpenCode]    Solstice Horizon
    └── theme_4/                    # [Track B: OpenCode]    Aether Blueprint
```

---

## 3. Pembagian Tugas & Fase Eksekusi

### Phase 0: Foundation & Shared Contract (Owner: Antigravity)
Status: Dikerjakan pertama hingga `bun run typecheck` dan `bun run build` hijau.
- [x] Setup Bun + Vite + Tailwind CSS v4 + GSAP + Three.js + Lenis.
- [x] Setup dokumentasi lengkap di `AGENTS.md`, `CLAUDE.md`, dan `docs/*`.
- [ ] Bangun `src/shared/mustaka-data.ts`, `src/shared/motion.ts`, dan `src/shared/demo-modal.ts`.
- [ ] Bangun root gallery `/` (`index.html` + `src/gallery/*`) dan skeleton `.scratch/theme_2..4`.

### Phase 1A: Track Antigravity
- [ ] `.scratch/theme_1/` (**Obsidian Core**): Dark Spatial Precision + Emerald + Three.js Crystalline Orbital Global Person -> Multi-Org Core + Pinned GSAP Narrative. *(Diprioritaskan langsung setelah Phase 0).*
- [ ] `.scratch/theme_2/` (**Lumina Kinetic**): Light Porcelain Editorial Futurism + Cobalt/Vermilion + Three.js Refractive Glass Terrain + GSAP Flip Vocabulary Morph.

### Phase 1B: Track OpenCode (Paralel setelah Phase 0 selesai)
- [ ] `.scratch/theme_3/` (**Solstice Horizon**): Nocturnal Atmospheric Warmth + Amber/Copper + Three.js Custom GLSL Aurora/Topographic Wave Shader + Live Workflow Signal Pipeline.
- [ ] `.scratch/theme_4/` (**Aether Blueprint**): Hybrid Titanium Dark & Ice-Slate Light + Deep Teal/Acid-Lime + Three.js Isometric 3D Modular Cube Assembly + Coordinate HUD.

### Phase 2: Integrasi & QA Lintas Tema (Owner: Antigravity)
- [ ] Verifikasi `bun run typecheck` dan `bun run build` untuk kelima entrypoint (`/`, `theme_1`..`theme_4`).
- [ ] Click-through browser QA pada Desktop (`1440px`) dan Mobile (`390px`) untuk setiap tema.
- [ ] Audit Delivery Gate Anti-Slop: nol em dash (`—`), nol statistik/testimoni palsu, nol console/WebGL error, nol overflow horizontal di 390px, kontras WCAG AA, keyboard Tab + Escape + Pause Motion berfungsi.

---

## 4. Aturan Lock File (Zero Conflict)

| Track | Boleh Dimodifikasi | Dilarang Dimodifikasi |
| :--- | :--- | :--- |
| **Phase 1A (Antigravity)** | `.scratch/theme_1/**`, `.scratch/theme_2/**` | `package.json`, `vite.config.ts`, `src/shared/**`, `.scratch/theme_3/**`, `.scratch/theme_4/**` |
| **Phase 1B (OpenCode)** | `.scratch/theme_3/**`, `.scratch/theme_4/**` | `package.json`, `vite.config.ts`, `src/shared/**`, `.scratch/theme_1/**`, `.scratch/theme_2/**` |

Jika sebuah tema butuh tambahan utilitas visual/shader, letakkan langsung di dalam folder `.scratch/theme_X/` miliknya sendiri agar tidak menyentuh `src/shared/`.
