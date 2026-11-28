# Dt. Elif Rayman — Dentistry & Dental Tourism

Bilingual (EN/TR) Next.js 15 site for Dt. Elif Rayman, dentist in İstanbul (Vividenta Dental Clinic, Suadiye).

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Structure

- `src/app/[locale]/` — every page; `layout.tsx` is the root layout (renders `<html lang>` per locale).
- `src/middleware.ts` — paths without a locale redirect to `/tr` or `/en` (saved `lang` cookie, then Accept-Language).
- `src/lib/content.tsx` — shared EN/TR copy · `treatments.ts` — treatment pages · `legal.ts` — KVKK/privacy & cookie policy.
- `src/lib/seo.ts`, `pageMeta.ts` — per-page titles/descriptions, canonical + hreflang, JSON-LD (Person, Dentist, Breadcrumb, FAQ, MedicalWebPage).
- `src/app/[locale]/opengraph-image.tsx`, `src/app/icon.tsx` — share card and icons rendered with the brand fonts in `src/assets/fonts`.
- `src/components/EnquiryForm.tsx` — multi-step enquiry that opens WhatsApp with a structured message (nothing is stored server-side).
- `src/components/MapEmbed.tsx` — click-to-load Google Map (no Google request until the visitor asks).
- `public/images/doctor/cutout/` — background-removed portraits (2x, generated locally from the supplied photos).

## Content notes

- Contact details live in `src/config/site.ts`.
- Treatment facts (visit counts, healing ranges) are general and hedged; adjust in `src/lib/treatments.ts` if Dt. Rayman’s practice differs.
- Legal texts reflect how the site actually works (no analytics, `lang` cookie, `theme` localStorage, WhatsApp/email hand-off, click-to-load map, Vercel hosting). Update `src/lib/legal.ts` if any of that changes.
