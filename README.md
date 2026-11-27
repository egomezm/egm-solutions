# EGM Solutions website

Bilingual (EN/ES) personal site for Eduardo Gomez / EGM Solutions. Vite + React + TypeScript, fully static. See [Docs/egm-plan.md](Docs/egm-plan.md).

## Requirements

Node 22 (`.nvmrc`) and npm.

## Run

```bash
npm install
npm run dev        # dev server
npm run lint       # ESLint
npm run format     # Prettier
npm test           # Vitest (single run)
npm run build      # type-check + static build into dist/
npm run preview    # serve dist/
```

## Configuration

- Copy `.env.example` to `.env` and set `VITE_CONTACT_ENDPOINT` (a URL accepting a JSON POST). If empty, the contact form shows a clear "not configured" message.
- `src/data/config.ts` — availability status/month and the intro-call calendar link.
- `src/i18n/en.ts`, `es.ts` — all copy (keep both in sync; a test checks parity).
- Placeholders like `[X%]` are intentional until real figures are available.
- Replace the placeholder domain `https://egmsolutions.example` in `index.html`.

## Deploy (GitHub Pages)

1. Push to GitHub and set Pages source to **GitHub Actions** (Settings → Pages).
2. `.github/workflows/ci-deploy.yml` runs lint, test, build on every push/PR and deploys `dist/` on `main`.
3. For a custom domain, add `public/CNAME` with the domain and configure DNS. The site uses base `/` and HashRouter, so no rewrite rules are needed.

## Versioning

Major.Minor.Patch in `package.json`; shown in the footer.
