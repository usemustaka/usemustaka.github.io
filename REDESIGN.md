# Mustaka redesign (December 2026)

Decisions from the redesign meeting and the follow-up Q&A. Content lives in `mustaka.md`; this file records the design and structure rules.

## Direction

Mustaka is a general productivity and data app: easy for anyone, private by default, with a strong modern look. Not a school app, not "just a database", not an automation tool for technicians.

## Hard rules

- **Icons:** every UI icon comes from Iconify **Solar** (`@iconify-json/solar`). Brand logos come from Iconify **logos** (`@iconify-json/logos`). Solar has no brand logos. Icons render as inline SVG at build time (`components/Icon.tsx`), never fetched at runtime.
- **Integrations are shown honestly:** built in = Email (SMTP, Resend), HTTP Request, Webhook. Everything else is labelled "connects through HTTP or Webhook".
- **Copy:** plain language for non-technical readers. No low-code, no-code, RLS, SQL, AES, API, node, entity on Home, Pricing, or Questions. No em dash, en dash, or `--` in any copy. No "free", no prices, no customer counts.
- **Not education-first:** schools appear only as one preset example; mock data is generic (customers, leave requests, inventory).
- **Code is English:** identifiers, comments, file names, CSS classes, URL slugs, commits.

## Visual system

- Fonts via `next/font/google`: **Bricolage Grotesque** for headings, **Figtree** for body, navigation, and UI.
- **No bold:** headings and everything else stop at semibold (`font-weight: 600`). Never 700 or above.
- **No blue.** Both themes take their colours from the logo: its dark ink `#0b0c0e` (a near-black, not pure black) and its light `#eef0f3`. Light mode: dark buttons, links, and accents on white. Dark mode: the same pair inverted. Green and amber appear only as status colours inside the product mocks.
- **Icons are bright, text is not.** Each module has one tone (Data blue, Workflow violet, Forms amber, Tasks green, Dashboards pink, AI Assistant indigo, People orange, Access teal, Log slate), set with `data-tone` and used wherever that module appears; other icons take tones from the same palette. Text, buttons, and lines keep the logo's colours. The product mocks and hero cards follow their own rules in **Product mocks** below: icons in the app's emerald, colour otherwise only where it carries meaning.
- **Buttons with an icon:** the icon sits in a contrasting circle at the end (`btn btn--primary btn--icon` + `btn__icon`). Secondary buttons carry no icon.
- **Hero:** the headline holds an inline locked capsule (lock + running chevrons); the subtext highlights two words with chips (one pastel, one in the logo ink).
- **Scroll reveal:** blocks start blurred and slightly low, then sharpen into place once, the first time they come into view (`components/Reveal.tsx`); groups marked `data-stagger` reveal their children one after another.
- **Mega menu:** a full-width panel under the bar with every module (tone icons) on the left and an integrations card with a moving logo strip on the right; the page dims while it is open.
- Light and dark themes with `next-themes` (follows the system by default, toggle in the navbar, no flash). Switching rains module icons down the screen and they carry the new theme: its edge follows each icon, and each icon trails a glow in its own tone (View Transitions, `components/Theme.tsx`); browsers without view transitions, and reduced motion, switch instantly.
- Hover is soft: a card or chip that links somewhere takes a faint ink tint, lifts 2 px (with `transform`, since the scroll reveal owns `translate`) and casts a soft shadow, never a hard outline; a press scales it down a little. Text links (`.link`) draw their underline from left to right and let it go left to right. The bento slide-in runs once on scroll and is off under reduced motion.
- Styling: `app/globals.css` for tokens and base elements, CSS Modules per component. No Tailwind, no scripts in `public/`.
- No logo in the hero (it is already in the navbar). No folder imagery.
- Real product screenshots replace the HTML mocks when they arrive; until then the mocks in `components/mocks/` stand in.

## Product mocks

Every decorative component that pictures the product follows the laptop screen in the hero (`AppWindow` in `components/mocks/Mocks.tsx`), the most faithful of them. This covers `components/mocks/`, the hero's corner cards, the art in Questions, the bento cards, and the Features and Privacy illustrations.

- **Buttons are squared, in the logo's colours.** Rounded rectangles with a 0.45em radius, never pills. The main action is filled with the logo ink (`--ink` fill, `--bg` text); the other is the surface with a 1px `--line` border. No button takes a module tone. Inside `Mocks` use the laptop's own classes, `.btn` and `.btnDark`.
- **Icons wear the app's emerald.** Every icon that stands for a thing in a mock (a step, a plan, a file, a setting, an item in a tile, a card's heading) takes the product's own default accent, `--app` (`#059669` light, `#34d399` dark), never a module tone. Tiles behind them are neutral (surface, 1px `--line` border), not tinted. Three exceptions: the laptop screen keeps its ink icons (that is its chrome), the QR code is drawn in the ink, and status marks keep their status colours (the green check, the shield, the warning). Charts, avatars, chat bubbles, and brand logos keep their own colours. Status chips (Active, Review, Due today) are labels, not buttons: they stay pills. Icons outside the app's own frame, such as the white tiles hanging off the hero cards' corners, are decoration around the product, not part of it, and keep their tones.
- **One way to highlight a block:** the dotted paper on a tint of its tone (`var(--dots), var(--glow), var(--tone-bg)`), with the page's normal text colours. The assistant's bento card, the featured plan, and the closing call to action all use it; no inverted dark or light panels. Cards set on the tint (plan icon, the three ways) take the plain surface.
- **Toasts are one shape.** A dark chip in the logo ink, corners at 0.6em (not a pill), a green check, one plain line of text at medium weight, no shadow and no action link: the laptop's "Proposal approved" (`.appToast`) is the model, and `.toast` matches it.
- **One click is one beat.** A pointer that clicks presses the button with it (same moment, same depth), shows one ripple, and the result crossfades in as the button comes back up; no halo that lingers, no second pulse.
- **No coloured corner glow.** Cards and stages take `--glow`, a faint gradient of the theme's own ink, so it reads grey on light and soft white on dark. `[data-tone]` no longer tints it, and no surface adds a radial gradient or a shadow in a module tone. Dark panels build the same gradient from their local `--ink`.

## Structure

| Page | Route (ID / EN) |
| --- | --- |
| Home | `/` · `/en/` |
| Features | `/features/` · `/en/features/` |
| Privacy and security | `/privacy/` · `/en/privacy/` |
| Privacy Policy | `/privacy-policy/` · `/en/privacy-policy/` |
| Legal (Terms) | `/legal/` · `/en/legal/` |

Indonesian stays at `/`, English at `/en/` (switch in `lib/i18n.ts` if that changes).

**Navbar:** left: Product (dropdown with every module and an integrations card linking to the Features section), Privacy. Docs (plain text link). Pricing lives on Home and in the footer only. Right: search, language, theme toggle, Log in, Request a demo. Closed-source: there is no sign-up anywhere; every primary call to action is Request a demo.
**Footer:** sitemap with Product, Platform, Resources, Company columns and the language switch.

**Home order:** Hero (headline, CTAs, laptop mockup drawn after the real app: the AI Assistant proposes a leave table, form and approval flow and waits for approval; approved changes land in the draft, never a sales or POS screen) → explanation with three benefits → compact bento (8 cards, caption under each card, no section heading, order-first) → AI Assistant → Privacy → Pricing (Cloud featured, no numbers) → Questions (large drop-downs across the page, native `<details>`, one open at a time; an answer can run to several paragraphs and has an illustration below it, from `components/mocks/Mocks.tsx`) → CTA (an inverted panel: the ask on the left, Cloud, Self-host and Enterprise as ways in on the right, read from `components/home/plans.ts` like the pricing cards) → footer. No comparison section, no integrations on Home.

**Privacy and security:** explains security, not the legal text. Hero stage with the lock capsule; "who sees what" (one table seen by Admin, Finance, Staff in turn, columns and rows locking, driven by one animated `--step` custom property); Cloud, Self-host, Enterprise as one section each (text beside a large moving visual, alternating sides); the six privacy promises; the update steps from the docs (back up, get the new version, pull the image and start, check; if it fails the old version keeps running, with no automatic rollback); links to the Privacy Policy and Terms. Motion runs only without `prefers-reduced-motion`. The footer's Platform column links it as "Privacy and security"; the Company column links the Privacy Policy page.

**Features:** each module has a benefit line, three "how it works" steps, a mock, related presets, and a "Read the docs" link; then the integrations section (`#integrations`: built in, connects through HTTP or Webhook, how to connect); then the presets. No separate Integrations page and no feature catalogue section.

## SEO

- Titles, descriptions, and the share-image text of every page live in one table, `lib/meta.ts` (`PAGES`); it also sets canonical, hreflang (id, en, x-default), Open Graph, and the large Twitter card.
- Share images: `app/og/[lang]/[file]/route.tsx` draws `/og/<lang>/<page>.png` (1200 × 630) at build time; its fonts come from Google Fonts during the build. The docs draw their own under `/og/docs/`.
- `app/sitemap.ts` lists every product and docs page with its other language; `app/robots.ts` points to it. The home page carries JSON-LD (Organization, WebSite, SoftwareApplication) from `components/Shell.tsx`.

## Links

- Docs: `/docs/getting-started/` on this site (`/en/docs/...` in English)
- Log in: `https://cloud.mustaka.id/sign-in`
- Demo and quotes: `info@sekeco.id`

## Open items

- Real screenshots (data table with record panel, dashboard, workflow canvas, Tasks inbox, Assistant, public form on a phone), light and dark.
- Privacy and Legal placeholders marked `[TBD]`: legal entity, address, cloud server location, encryption at rest, effective date. Both drafts follow Indonesia's PDP Law (UU No. 27/2022) for now; the audience is international, so a GDPR review is a follow-up.
