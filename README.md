# Mustaka site and documentation

The product site and the documentation (`/docs`, built with [Fumadocs](https://fumadocs.dev)): Next.js (App Router, TypeScript) on Bun, exported as static files for GitHub Pages.

```sh
bun install
bun run dev       # http://localhost:3000, docs at /docs
bun run build     # static site in out/
```

## Where things live

- `app/(id)` and `app/(en)`: one root layout per language; the routes are `/`, `/<page>/`, `/en/`, `/en/<page>/` for the pages `features`, `integrations`, `privacy`, `legal`.
- `app/globals.css`: design tokens (light and dark), base elements, buttons. Every component has its own CSS Module.
- `components/Shell.tsx`: fonts (`next/font`), theme provider (`next-themes`), and the page frame. `Header`, `Footer` (with the closing call to action), and `LangSwitch` are shared.
- `components/Icon.tsx`: every icon, drawn at build time from Iconify Solar (interface) and Iconify logos (brands). Server components only.
- `components/home/`: the home page. `components/pages/`: features, integrations, and the legal pages, plus the page registry (`index.tsx`).
- `components/mocks/`: HTML stand-ins for product screenshots.
- `lib/i18n.ts`: `L(lang, id, en)` picks the copy for a language; `href(lang, page, hash)` builds a link.
- `lib/site.ts`: outside links (docs, log in, sign up, email) and the list of product modules.
- `lib/catalogue.ts` reads the feature catalogue from section 4 of `mustaka.md` at build time. `lib/legal.ts` holds the Privacy Policy and Terms of Service.

Content comes from `mustaka.md`; design and structure rules are in `REDESIGN.md`.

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
