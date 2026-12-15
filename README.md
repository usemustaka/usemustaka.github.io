# Mustaka landing page

Next.js (App Router, TypeScript) on Bun, exported as static files for GitHub Pages.

```sh
bun install
bun run dev       # http://localhost:3000
bun run build     # static site in out/
```

## Where things live

- `app/(id)` and `app/(en)`: one root layout per language; the routes are `/`, `/<page>/`, `/en/`, `/en/<page>/`.
- `components/home/`: one component per section of the home page (Hero, Problem, HowItWorks, Integrations, Comparison, Access, Presets, Install, Faq).
- `components/pages/`: the feature catalogue, preset, sector, and security pages, plus the page registry (`index.tsx`).
- `components/Header.tsx`, `Footer.tsx`, `LangSwitch.tsx`, `Shell.tsx`: shared on every page.
- `lib/i18n.ts`: `L(lang, id, en)` picks the copy for a language; `href(lang, page, hash)` builds a link.
- `lib/content.ts`: copy for the preset, sector, and security pages. `lib/catalogue.ts` reads the feature catalogue from section 4 of `mustaka.md` at build time.
- `public/assets/`: the design system CSS and the plain scripts for nav, motion, diagrams, and the hero; `components/Behaviours.tsx` loads them after React hydrates.

## Deploy

GitHub Pages cannot run a server, so every page is rendered at build time (`output: 'export'`).
`.github/workflows/deploy.yml` builds and publishes on every push to `main`. Set Settings → Pages → Source to **GitHub Actions** once.
