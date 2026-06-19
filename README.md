# Ola Olabinjo Family Office — Public Website

Institutional public website for the Ola Olabinjo Family Office (OOFO). Presents the family office's purpose, governance, wealth stewardship philosophy, philanthropy, and professional engagement channels — not an operational portal.

**Production domain:** [olaolabinjo.com](https://olaolabinjo.com)

## Stack

- Vue 3 + TypeScript + Vite 8
- Tailwind CSS v4
- Vue Router
- GSAP + Lenis (motion and smooth scroll)
- Playwright (smoke and accessibility tests)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) (or the port Vite prints).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Local development server |
| `npm run build` | Production build (generates OG image, TypeScript check, Vite build) |
| `npm run build:static` | Build + prerender key routes for static hosting |
| `npm run preview` | Preview production build locally |
| `npm run check:deploy` | Pre-deploy environment checklist |
| `npm run test` | Run all Playwright tests |
| `npm run test:smoke` | Core route smoke tests |
| `npm run test:a11y` | Accessibility tests (axe-core) |

## Environment variables

Copy `.env.production.example` to your hosting provider (Vercel / Netlify) or a local `.env` file. Never commit secrets.

Key variables:

- `VITE_SITE_URL` — canonical site URL
- `VITE_FORMSPREE_FORM_ID` — contact form (recommended for production)
- `VITE_CONTACT_EMAIL` — displayed contact address
- `VITE_PORTAL_URL` — external Family Office portal link (when live)
- `VITE_PLAUSIBLE_DOMAIN` — optional analytics
- `VITE_GSC_VERIFICATION` — Google Search Console verification

## Deployment

Build output is in `dist/`. Configurations are included for Vercel (`vercel.json`) and Netlify (`netlify.toml`).

```bash
npm run check:deploy
npm run build
```

For prerendered HTML on key routes:

```bash
npm run build:static
```

## Project structure

```
src/
  components/   # UI and page sections
  composables/  # SEO, i18n, motion, forms
  data/         # Approved institutional content
  views/        # Route-level pages
  router/       # Vue Router config
public/         # Static assets, robots.txt, sitemap
tests/          # Playwright smoke and a11y specs
```

## Licence

Private — © Ola Olabinjo Family Office. All rights reserved.
