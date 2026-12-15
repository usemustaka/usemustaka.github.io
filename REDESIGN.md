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
- Light and dark themes with `next-themes` (follows the system by default, toggle in the navbar, no flash).
- Minimal hover effects: colour and border changes only. The bento slide-in runs once on scroll and is off under reduced motion.
- Styling: `app/globals.css` for tokens and base elements, CSS Modules per component. No Tailwind, no scripts in `public/`.
- No logo in the hero (it is already in the navbar). No folder imagery.
- Real product screenshots replace the HTML mocks when they arrive; until then the mocks in `components/mocks/` stand in.

## Structure

| Page | Route (ID / EN) |
| --- | --- |
| Home | `/` · `/en/` |
| Features | `/features/` · `/en/features/` |
| Integrations | `/integrations/` · `/en/integrations/` |
| Privacy Policy | `/privacy/` · `/en/privacy/` |
| Legal (Terms) | `/legal/` · `/en/legal/` |

Indonesian stays at `/`, English at `/en/` (switch in `lib/i18n.ts` if that changes).

**Navbar:** left: Product (dropdown with every module), Integrations, Pricing. Right: Docs, language, theme toggle, Log in, Get started.
**Footer:** sitemap with Product, Platform, Resources, Company columns and the language switch.

**Home order:** Hero (headline, CTAs, laptop mockup) → explanation with three benefits → compact bento (8 cards, caption under each card, no section heading, order-first) → AI Assistant → Privacy → Pricing (Cloud featured, no numbers) → Questions (two-column card grid, every answer visible) → CTA → footer. No comparison section, no integrations on Home.

**Features:** each module has a benefit line, three "how it works" steps, a mock, related presets, and a "Read the docs" link; two preset cards; the full catalogue (from `mustaka.md` section 4) at the bottom.

## Links

- Docs: `https://app.mustaka.id/docs`
- Log in: `https://app.mustaka.id/login`
- Sign up: `https://app.mustaka.id/register`
- Demo and quotes: `info@sekeco.id`

## Open items

- Real screenshots (data table with record panel, dashboard, workflow canvas, Tasks inbox, Assistant, public form on a phone), light and dark.
- Privacy and Legal placeholders marked `[TBD]`: legal entity, address, cloud server location, encryption at rest, effective date. Both drafts follow Indonesia's PDP Law (UU No. 27/2022) for now; the audience is international, so a GDPR review is a follow-up.
- Confirm the login and sign-up URLs (the domain did not resolve from the build machine).
