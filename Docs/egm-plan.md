# EGM Solutions website — plan

Personal website for Eduardo Gomez / EGM Solutions. Current version: **0.1.0** (Major.Minor.Patch, shown in the footer, sourced from `package.json`).

## Goals

- Convert qualified leads (15-minute intro call, contact form) for software engineering and business analytics services.
- Present credentials and anonymized case studies (outcomes only).
- Bilingual (EN/ES), accessible (WCAG 2.2 AA), fast, fully static.

## Stack

Vite + React + TypeScript, npm, Node 22 LTS. Static build to `dist/`, hosted on GitHub Pages at a custom-domain root (`base: '/'`). `HashRouter` so deep links work on static hosting without rewrites.

| Concern | Choice                                                 |
| ------- | ------------------------------------------------------ |
| Routing | react-router-dom (HashRouter)                          |
| State   | React Context only (theme, language)                   |
| Data    | Plain `fetch` through a small typed client (`src/api`) |
| Styling | CSS Modules + global CSS variable tokens               |
| Quality | ESLint, Prettier, Vitest + Testing Library             |
| CI/CD   | GitHub Actions: lint, test, build, deploy to Pages     |

## Dependencies and justification

Runtime

- `react`, `react-dom` — UI library.
- `react-router-dom` — client routing with HashRouter for static hosting.
- `@fontsource-variable/inter` (body), `space-grotesk` (display), `jetbrains-mono` (data labels) — self-hosted variable fonts; no third-party requests, unicode-range subsets keep payload small.

Dev

- `vite`, `@vitejs/plugin-react`, `typescript`, `@types/*` — build and typing.
- `eslint`, `@eslint/js`, `typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals`, `eslint-config-prettier` — linting.
- `prettier` — formatting.
- `vitest`, `jsdom`, `@testing-library/react`, `jest-dom`, `user-event` — unit/component tests.

No state, animation, CSS-in-JS, icon, or UI-kit libraries: everything is drawn with CSS/SVG/canvas.

## Information architecture

Pages: Home, Services (with engagement models table and best-fit / not-a-fit), Portfolio (+ `/portfolio/:id`), Credentials & Skills, About, Contact (availability, intro-call booking, form).

## Architecture

- `src/components` — reusable, props-documented components, each with a CSS Module.
- `src/pages` — route-level composition only.
- `src/i18n` — `en.ts` defines the `Dictionary` type; `es.ts` must match (enforced by test). All copy lives here.
- `src/data` — `config.ts` (availability status/month, calendar link), `stats.ts`, `skills.ts`.
- `src/api` — typed `postJson`; `submitContact` posts to `VITE_CONTACT_ENDPOINT` and reports `no-endpoint` clearly when unset.
- `src/context`, `src/hooks` — theme/language providers and helpers.
- `src/styles` — `tokens.css` (design tokens) and `global.css`.

## Design system

- Dark default, light toggle; persisted (`egm.theme`), falls back to `prefers-color-scheme` on first visit.
- Palette from the logo: green `#00A04A` and aqua as primary tones, cool grays for structure, orange `#F26522` only for emphasis (primary CTA, active nav, key metrics, one highlight per section).
- HUD feel: glass panels, thin glowing borders, subtle grid, animated counters, sparklines, status chips.
- Hero: `NeuralCanvas` — capped nodes by viewport (32/52/76), cursor attraction, scroll parallax, orange pulses on key paths, paused when offscreen/hidden, single static frame with `prefers-reduced-motion`.
- Fonts: Inter (body), Space Grotesk (headings), JetBrains Mono (labels/data).

## Content rules

- Case studies are anonymized: no employer or internal app names (Blendtec.com may be named).
- Unknown values use placeholders (`[X%]`, `[$ saved]`, `[N users]`, `[Month YYYY]`) until real figures are supplied.

## Accessibility / SEO

Semantic landmarks, skip control, visible focus, keyboard support, AA contrast with text-safe color variants, `<html lang>` synced with language, meta description and Open Graph tags (domain placeholder to replace).

## Versioning

Major.Minor.Patch in `package.json`; the footer displays it via a Vite define.

## Data

No database. If one is ever needed, tables use the `egm_` prefix (e.g. `egm_contact`).

## Open items

- Replace placeholder domain in `index.html`, calendar URL in `src/data/config.ts`, metrics, pricing, testimonials, headshot.
- Provide a contact endpoint and set `VITE_CONTACT_ENDPOINT`.
- Add `public/CNAME` when the custom domain is chosen.
