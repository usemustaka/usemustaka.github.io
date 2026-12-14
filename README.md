# Mustaka landing page

Next.js (App Router) on Bun, exported as static files for GitHub Pages.

```sh
bun install
bun run dev       # http://localhost:3000
bun run build     # static site in out/
bun run content   # regenerate content/ from mustaka.md (needs Python)
```

- `content/index.html` is the hand-written home page; `tools/build.py` writes every other page (ID and `en/`) from it and from `mustaka.md`.
- `app/` renders each page of `content/` at build time (`lib/page.ts`); `public/assets/` holds the CSS, JS and icons.
- GitHub Pages cannot run a server, so pages are rendered at build time (`output: 'export'`), not per request.
- `.github/workflows/deploy.yml` builds and publishes on every push to `main`. Set Settings → Pages → Source to **GitHub Actions** once.
