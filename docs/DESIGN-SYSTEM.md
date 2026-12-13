# Design System & Engineering Standards (4 Variasi Tema)

Dokumen ini mengunci arah visual, dials liveliness, aturan Anti-Slop, serta standar teknis Three.js dan GSAP untuk keempat tema di `.scratch/theme_1` s.d. `.scratch/theme_4`.

---

## 1. Dials Bersama

Semua variasi landing page menggunakan target dial:
- **ENERGY: 3 (Bold)** : Pertama dibuka langsung terasa berkarakter, spasial, dan modern.
- **RHYTHM: 3 (Asymmetric & Varied)** : Setiap section punya komposisi berbeda mengikuti narasi konten; tidak ada pengulangan pola "judul tengah + 3 kartu identik".
- **MOTION: 3 (Choreographed 3D + Scroll)** : Parallax nyata, scroll-scrubbed 3D camera/shader/assembly, dan animasi terarah (bukan semua elemen fade-up seragam).

---

## 2. Identitas 4 Variasi Tema

### Theme 1: `Obsidian Core` (Owner: Antigravity)
- **Arah**: Dark Spatial Precision (presisi arsitektural gelap dengan cahaya zamrud yang terukur).
- **Alasan Warna (R-31)**: Obsidian `#060A09` memberi kontras tinggi untuk cahaya 3D orbital tanpa kelelahan mata; Emerald `#10B981` menjaga gema identitas asli Mustaka sebagai satu-satunya aksen utama; Warm Bone `#F2F4F1` menjaga keterbacaan teks panjang tetap hangat dan tinggi (>15:1).
- **Palet**: `#060A09` (base), `#0D1513` (surface), `#F2F4F1` (ink), `#10B981` (accent).
- **Tipografi**: `Bricolage Grotesque` (display karakter organik-modern) + `Figtree` (body jernih) + `JetBrains Mono` (label data/kode key).
- **3D Scene (`scene.ts`)**: Crystalline orbital node-core: kristal pusat mewakili 1 *Global Person* dikelilingi 4 cincin/satelit *Organization* terisolasi dan partikel ruang lembut. Kamera mengorbit mengikuti progres scroll dan bereaksi halus terhadap pointer.
- **GSAP Choreography**: Pinned spatial narrative untuk Core -> Multi-Lembaga -> Rollover, horizontal parallax layers, magnetic CTA dengan `gsap.quickTo`.

### Theme 2: `Lumina Kinetic` (Owner: Antigravity)
- **Arah**: Light Porcelain Editorial Futurism (cerah, editorial kontras tinggi, jernih bagi pimpinan yayasan & sekolah).
- **Alasan Warna (R-31)**: Porcelain `#F7F6F2` terasa ramah seperti buku/kertas akademik modern namun tajam; Ink `#0D1117` memaksimalkan kontras tipografi editorial; Electric Cobalt `#2563EB` memandu aksi utama dan Vermilion `#E5482E` menandai status aktif/ekstensi.
- **Palet**: `#F7F6F2` (base), `#ECEAE2` (surface), `#0D1117` (ink), `#2563EB` (primary accent), `#E5482E` (secondary signal).
- **Tipografi**: `Instrument Serif` (display editorial berwibawa) + `Plus Jakarta Sans` (UI/body tajam untuk Bahasa Indonesia).
- **3D Scene (`scene.ts`)**: Refractive translucent wireframe/glass topographic terrain di latar terang yang beriak lembut mengikuti posisi pointer dan kedalaman scroll.
- **GSAP Choreography**: `clip-path` typographic mask reveals, **GSAP `Flip`** saat berpindah tipe lembaga di Vocabulary Switcher, scroll-linked horizontal extension gallery.

### Theme 3: `Solstice Horizon` (Owner: OpenCode)
- **Arah**: Nocturnal Atmospheric Warmth (futuristik hangat yang berkelas untuk pesantren modern maupun universitas, bebas klise neon ungu).
- **Alasan Warna (R-31)**: Deep Carbon `#0C0A09` dengan sentuhan hangat menghindari nuansa dingin generik; Burnished Amber/Copper `#EA580C` / `#F59E0B` menghadirkan wibawa dan kehangatan komunitas pendidikan; Alabaster `#FAF7F2` menjaga kontras bacaan.
- **Palet**: `#0C0A09` (base), `#171311` (surface), `#FAF7F2` (ink), `#EA580C` / `#F59E0B` (accent).
- **Tipografi**: `Fraunces` (display hangat & tegas) + `DM Sans` (body bersih dan seimbang).
- **3D Scene (`scene.ts`)**: Custom GLSL `ShaderMaterial` flowing atmospheric aurora/topographic wave field pada plane beresolusi tinggi dengan uniform `uTime`, `uScrollVelocity`, `uPointer` yang bereaksi halus terhadap kecepatan scroll.
- **GSAP Choreography**: Scroll-velocity subtle skew/parallax, **Live SVG Signal Pulse** berjalan dari pemicu -> kondisi -> aksi pada Visual Workflow Simulator.

### Theme 4: `Aether Blueprint` (Owner: OpenCode)
- **Arah**: Hybrid Titanium Spatial HUD (kontras ganda section gelap titanium dan section terang ice-slate untuk menonjolkan arsitektur modular).
- **Alasan Warna (R-31)**: Kontras ganda Titanium `#090D12` dan Ice-Slate `#EDF2F7` memisahkan lapisan *Inti Teknis* dan *Operasional Harian*; Deep Teal `#0F766E` menopang struktur; Acid-Lime `#84CC16` (pada surface gelap) dipakai hemat hanya pada titik aksi kunci dan blok ekstensi aktif.
- **Palet**: `#090D12` (dark base), `#EDF2F7` (light base), `#0F766E` (structural), `#84CC16` (key accent on dark).
- **Tipografi**: `Space Grotesk` (display geometris presisi untuk tema blueprint arsitektural) + `IBM Plex Mono` (koordinat, key namespace, dan telemetry).
- **3D Scene (`scene.ts`)**: Isometric 3D **Modular Cube Assembly** (`OrthographicCamera` atau FOV sempit): satu blok **Inti** di pusat, sementara 6–8 blok **Ekstensi** mengambang terpisah di Hero lalu bergerak menempel magnetis ke blok Inti seiring progres scroll!
- **GSAP Choreography**: Scrubbed scroll-linked 3D snapping timeline, split-plane parallax strata saat transisi dark -> light, interactive modular Extension Dock.

---

## 3. Anti-Slop Delivery Gate (Wajib Lulus Semua Tema)

- [ ] **R-01 / R-29**: Tidak ada gradien biru-ungu/ungu-pink generik; palet dibatasi maks 3 core + 1 aksen utama.
- [ ] **R-02**: **Nol karakter em dash (`—`)** di seluruh copy UI.
- [ ] **R-03**: Responsif rapi di `390px` (nol horizontal overflow, tap target `>= 44px`).
- [ ] **R-04 / R-09**: Nol emoji dekoratif; nol badge kapsul eyebrow di atas H1 yang mengulang headline; badge hanya untuk label status nyata (`Inti`, `Ekstensi`, `Gratis`, `Pro`, `Pratinjau Interaktif`).
- [ ] **R-05 / R-14**: Tidak ada 3-card uniform feature grid, tidak ada fake terminal window, tidak ada 4-column template footer, tidak ada badge "Most Popular" di tengah pricing.
- [ ] **R-10 / R-13**: Glassmorphism maksimal 1–2 elemen fokus; glow maksimal 1–2 elemen fokus.
- [ ] **R-15 / R-16**: CTA spesifik Bahasa Indonesia; nol buzzword AI ("Revolusioner", "Next Generation", "AI Powered", "Seamless").
- [ ] **R-17 / R-18 / R-36 / R-38**: Nol angka/statistik palsu, nol testimoni fiktif, nol logo bar palsu, nol klaim SOC 2 / ISO palsu.
- [ ] **R-24 / R-25 / R-26 / R-32 / R-39**: Semua nav & tombol berfungsi nyata; WCAG AA contrast; keyboard `Tab` + focus ring + `Escape` modal; `cursor: pointer`; tombol **Jeda Gerak** + dukungan `prefers-reduced-motion`.

---

## 4. Standar Kode Three.js & GSAP

1. **Three.js r186+**:
   - Gunakan `const timer = new THREE.Timer(); timer.connect(document);` dan panggil `timer.update()` tiap frame (JANGAN pakai `THREE.Clock` yang deprecated).
   - Gunakan `renderer.setAnimationLoop(renderFrame)` (JANGAN `requestAnimationFrame` manual).
   - `renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))`.
   - Wajib hormati `motionController.isPaused()` (berhenti animasi saat tab hidden, canvas offscreen, tombol Pause Motion aktif, atau `prefers-reduced-motion`).
   - Wajib sediakan fungsi `dispose()` yang melepaskan geometri, material, dan renderer.
2. **GSAP + Lenis**:
   - Inisialisasi via `createMotionSystem()` dari `src/shared/motion.ts`.
   - Animasi hanya pada `x`, `y`, `scale`, `rotation`, `opacity`, `clipPath` (hindari animasi `width`, `height`, `top`, `left`, `margin`).
   - Gunakan `gsap.quickTo()` untuk efek pointer/magnetic.
   - Bungkus animasi kompleks dengan `gsap.matchMedia()` agar mobile & `prefers-reduced-motion` tetap ringan dan aman.
