# Mustaka site and documentation

The product site and the documentation (`/docs`, built with [Fumadocs](https://fumadocs.dev)): Next.js (App Router, TypeScript) on Bun, exported as static files for GitHub Pages.

```sh
bun install
bun run dev       # http://localhost:3000, docs at /docs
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

## Documentation

- `content/docs/`: the pages, `page.mdx` in Indonesian and `page.en.mdx` in English. How to write them: `content/docs/getting-started/writing-docs.mdx` (served at `/docs/getting-started/writing-docs/`).
- `app/(docs)` and `app/(docs-en)`: one root layout per language, apart from the product pages (Tailwind and the Fumadocs styles stay on the docs); the routes are `/docs/...` and `/en/docs/...`.
- `components/docs/`, `lib/docs/`: the layout, page, MDX components, the Fumadocs source and its i18n.
- `app/api/search`, `app/llms*`, `app/og`: the search index, the Markdown copies and the Open Graph images, all written at build time.
- The Operations, Development and Reference sections are copied from the private `mustaka` repository by `bun run docs:sync` (a checkout at `../mustaka`, or `MUSTAKA_DIR`) and committed; change the originals there.
- `bun run docs:screenshots` retakes the Guide images in `public/images/guide/` from a running Mustaka with the demo data.

## Deploy

GitHub Pages cannot run a server, so every page is rendered at build time (`output: 'export'`).
`.github/workflows/deploy.yml` builds and publishes on every push to `main`. Set Settings → Pages → Source to **GitHub Actions** once.
