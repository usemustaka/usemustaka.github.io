# CLAUDE.md

Lihat [AGENTS.md](AGENTS.md) dan folder `docs/` (`docs/PLAN.md`, `docs/DESIGN-SYSTEM.md`, `docs/MUSTAKA-FEATURES.md`, `docs/OPENCODE-HANDOFF.md`) untuk seluruh aturan kerja, kontrak data bersama, dan pembagian tugas paralel Antigravity + OpenCode.

Ringkasnya:
- Stack: Bun + Vite + Tailwind CSS v4 + GSAP + Three.js + Lenis.
- Import data faktual Mustaka dari `src/shared/mustaka-data.ts`, helper motion dari `src/shared/motion.ts`, dan modal demo dari `src/shared/demo-modal.ts`.
- Patuhi Anti-Slop Hard Gates: nol em dash (`—`), nol angka/testimoni palsu, nol emoji dekoratif, semua kontrol berfungsi, mobile 390px rapi, Three.js memakai `THREE.Timer` + DPR cap `<= 2`.
- Verifikasi selalu dengan `bun run typecheck` dan `bun run build`.
