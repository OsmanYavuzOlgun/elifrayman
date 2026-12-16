# Dt. Elif Rayman — Dentistry & Dental Tourism

Bilingual (EN/TR) Next.js 15 site for Dt. Elif Rayman, dentist in İstanbul (Vividenta Dental Clinic, Suadiye).

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run lint
npm run lint:fix
npm run typecheck
npm run check:architecture
```

## Structure

- `src/app/[locale]/` — every page; `layout.tsx` is the root layout (renders `<html lang>` per locale).
- `src/middleware.ts` — paths without a locale redirect to `/tr` or `/en` (saved `lang` cookie, then Accept-Language).
- `src/components/home/HomeSections.tsx` — homepage composition; individual sections live beside it.
- `src/components/shared/` — shared typography, portraits, page heroes and the tooth icon.
- `src/components/results/`, `enquiry/`, `metadata/` — focused result, form-field and social-card renderers.
- `src/lib/content.ts` — server-side localised copy; `copy.ts` — EN/TR source copy; `treatments.ts` and `legal.ts` — domain content.
- `src/config/` — image metadata, enquiry schema, gallery entries, fonts, theme initialization and contact configuration.
- `src/hooks/` — comparison interaction, reduced motion, smooth scrolling and shared theme state.
- `src/types/` — shared domain contracts; component-specific small prop types remain beside their implementation.
- `src/lib/seo.ts`, `pageMeta.ts` — per-page titles/descriptions, canonical + hreflang, JSON-LD (Person, Dentist, Breadcrumb, FAQ, MedicalWebPage).
- `src/app/[locale]/opengraph-image.tsx`, `src/app/icon.tsx` — share card and icons rendered with the brand fonts in `src/assets/fonts`.
- `src/components/EnquiryForm.tsx` — multi-step enquiry that opens WhatsApp with a structured message (nothing is stored server-side).
- `src/components/MapEmbed.tsx` — click-to-load Google Map (no Google request until the visitor asks).
- `public/images/doctor/cutout/` — background-removed portraits (2x, generated locally from the supplied photos).

## Content notes

- Contact details live in `src/config/contact.ts` and remain available from `src/config/site.ts`.
- Treatment facts (visit counts, healing ranges) are general and hedged; adjust in `src/lib/treatments.ts` if Dt. Rayman’s practice differs.
- Legal texts reflect how the site actually works (no analytics, `lang` cookie, `theme` localStorage, WhatsApp/email hand-off, click-to-load map, Vercel hosting). Update `src/lib/legal.ts` if any of that changes.

## Architecture and quality

ESLint uses the flat configuration in `eslint.config.mjs`, including the official Next.js Core Web Vitals and TypeScript configurations. Lint commands fail on warnings. Generated output is excluded; application source is checked.

`npm run check:architecture` checks runtime import cycles, unresolved local imports and accidental imports of server dictionaries or server helpers into client components. Use direct component imports to preserve bundle isolation. Keep data and pure rules in configuration or domain libraries; browser lifecycle logic belongs in hooks.

See [the initial audit](docs/architecture-audit.md) and [the refactoring report](docs/refactoring-report.md) for the extraction inventory and verification results.
