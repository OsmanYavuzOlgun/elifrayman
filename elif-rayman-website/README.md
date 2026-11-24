# Elif Rayman — Dentistry & Dental Tourism

Premium bilingual Next.js website for Elif Rayman, dentist in İstanbul, with a distinct presentation of Vividenta Dental Clinic in Suadiye.

## Run locally

```bash
npm install
npm run dev
```

Production checks:

```bash
npm run typecheck
npm run build
npm start
```

## Architecture

- `src/app/[locale]` contains the English and Turkish locale-aware routes.
- `src/components` contains shared layout, contact and section components.
- `src/config/site.ts` is the single source of truth for contact, clinic and image configuration.
- `src/lib/content.ts` contains localized content and shared content models.
- `public/images/doctor` contains the original source photographs plus descriptive copies used by the application.
- `public/images/clinic/vividenta-clinic-reception.webp` is the supplied genuine clinic photograph.
- `scripts/download-image-assets.mjs` downloads, validates, converts and records approved illustrative Pexels assets. Re-run with `npm run assets:download`; valid existing WebP files are skipped.
- `docs/image-sources.json` records the source page, download URL, license reference, dimensions and intended section for each illustrative asset.

## Important configuration

The supplied email `elifrayman@xxx.com` is a development configuration value. Confirm it before launch. Confirm WhatsApp account availability, the professional relationship with Vividenta, treatment list, authorization certificate, operational travel support and legal copy before production publication.

The contact form intentionally uses a `mailto:` fallback and is not presented as a secure healthcare submission backend. Replace it with a server-side, privacy-reviewed provider before enabling production submissions.

The 360-degree virtual tour is intentionally not implemented. This follows the final project update and avoids exposing a nonfunctional or fabricated tour.

The supplied Elif Rayman photographs remain preserved in `public/images/doctor`, but are now restricted to hero/about identity sections. Supporting dental, tourism, education, journey and blog sections use dedicated illustrative stock assets instead.

## Design and compliance notes

The visual system uses semantic CSS tokens, Cormorant Garamond + Manrope, light/dark themes, responsive editorial layouts and real supplied photography. The site avoids testimonials, reviews, treatment guarantees, fake qualifications, before/after claims, unverified social accounts and fabricated clinic details.

Before launch, review the legal pages for KVKK/GDPR, healthcare communication and international health tourism requirements. Run manual keyboard checks, axe-core/Playwright scans and Lighthouse against the final deployment.
