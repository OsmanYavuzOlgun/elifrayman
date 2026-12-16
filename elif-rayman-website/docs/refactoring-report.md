# Architecture and code-quality refactoring

## Audit and scope

The [initial audit](architecture-audit.md) was recorded before application changes and includes file paths, proposed extractions, reasons and regression risks. The working tree was clean at the start. The audit covered every route, component, library, hook candidate, configuration, script, stylesheet structure and localisation dictionary shape.

The main problems were an overloaded section module, independent result components in one file, an enquiry form combining declarative data and domain rules with JSX, duplicated social-card implementations, UI-to-UI imports for event constants, embedded theme/motion lifecycle logic, parallel treatment/craft arrays, unused declarations, dynamic CommonJS dictionary imports and lint suppression comments.

Large treatment/legal content stores remain intact because their length reflects cohesive content rather than unrelated responsibilities. Small page-specific contact/clinic lists, different button variants and different card/header layouts remain local where extraction would add wrappers without meaningful reuse. CSS, images, localisation content and website behavior were preserved.

## Extraction inventory

Paths below are relative to `src/` unless otherwise noted.

| Original file | Extracted component/function | New file | Reason |
| --- | --- | --- | --- |
| `components/SiteSections.tsx` | `HomeSections` | `components/home/HomeSections.tsx` | Compose sections only, in the original order |
| Same | `Hero` | `components/home/Hero.tsx` | Isolate hero rendering |
| Same | `InfoStrip` | `components/home/InfoStrip.tsx` | Isolate information-strip rendering |
| Same | `AboutSection` | `components/home/AboutSection.tsx` | Isolate homepage biography |
| Same | `TreatmentsSection` | `components/home/TreatmentsSection.tsx` | Isolate treatment-summary rendering |
| Same | `ResultsSection` | `components/home/ResultsSection.tsx` | Isolate the server-rendered showcase section |
| Same | `ApproachSection` | `components/home/ApproachSection.tsx` | Isolate clinical-approach rendering |
| Same | `TourismSection` | `components/home/TourismSection.tsx` | Isolate tourism rendering |
| Same | `JourneySection` | `components/home/JourneySection.tsx` | Isolate journey rendering |
| Same | `ClinicSection` | `components/home/ClinicSection.tsx` | Isolate clinic rendering |
| Same | `SupportSection` | `components/home/SupportSection.tsx` | Isolate support rendering |
| Same | `EducationSection` | `components/home/EducationSection.tsx` | Isolate education rendering |
| Same | `FAQSection` | `components/home/FAQSection.tsx` | Isolate FAQ rendering |
| Same | `CTASection` | `components/home/CTASection.tsx` | Reuse the existing CTA directly across pages |
| Same | `Title`, `Kicker`, `Portrait`, `PageHero` | `components/shared/Title.tsx`, `Kicker.tsx`, `Portrait.tsx`, `PageHero.tsx` | Shared UI without importing all homepage sections |
| Same | Portrait paths and intrinsic dimensions | Existing `config/images.config.ts` | Centralise unchanged image metadata |
| `components/PatientsSection.tsx` | `PatientsSection` | `components/home/PatientsSection.tsx` | Keep homepage composition together; retain the server-side approval filter |
| `components/PatientsCarousel.tsx` | `loopPhotos`, motion subscription | `lib/patients.ts`, `hooks/useReducedMotion.ts` | Separate pure sequence preparation from browser lifecycle and JSX |
| `components/Results.tsx` | `ResultsShowcase`, `ResultsGallery`, `ResultCard`, `Meta` | `components/results/ResultsShowcase.tsx`, `ResultsGallery.tsx`, `ResultCard.tsx`, `ResultMeta.tsx` | Independent client components with shared case metadata |
| Same | Case lookup | Existing `lib/results.ts` | Keep data queries beside clinical case data |
| `components/BeforeAfter.tsx` | Animation, pointer and keyboard interaction | `hooks/useBeforeAfter.ts`, `types/beforeAfter.ts` | Keep the existing component DOM and public props while isolating the interaction lifecycle |
| `components/EnquiryForm.tsx` | Topics, fields, translations and shared types | `config/enquiry.ts`, `types/enquiry.ts` | Declarative schema can be consumed without importing UI |
| Same | Answer access, topic lookup, conditional fields, validation, language option and message builder | `lib/enquiry.ts` | Pure domain rules, without memo suppressions or hidden closure dependencies |
| Same | Question field and text field | `components/enquiry/EnquiryField.tsx`, `EnquiryTextField.tsx` | Reuse field rendering while the parent owns multi-step state |
| `components/ThemeToggle.tsx` | Shared theme state, segmented switch | `hooks/useTheme.ts`, `components/ThemeSwitch.tsx` | Separate browser synchronization and the two controls |
| `components/MobileBar.tsx` | Tooth icon | `components/shared/ToothIcon.tsx` | Keep navigation focused; preserve the exact SVG |
| `Header.tsx`, `MobileBar.tsx`, `ContactWidget.tsx` | Event constants | `lib/events.ts` | Remove UI module coupling |
| `components/Motion.tsx` | Smooth-scroll lifecycle, reveal/hero setup, window contract | `hooks/useSmoothScroll.ts`, `lib/motion.ts`, `types/browser.d.ts` | Preserve effect order and cleanup while isolating browser concerns |
| `components/LegalPage.tsx` | Heading cleanup and anchor generation | `lib/legalHeadings.ts` | Preserve existing anchor URLs as pure functions |
| `config/site.ts`, `ContactWidget.tsx`, `EnquiryForm.tsx` | WhatsApp defaults, topic text and encoded URL construction | `lib/whatsapp.ts`, `config/contact.ts` | Remove duplicate formatting and avoid a configuration/helper cycle; existing `site.ts` exports remain available |
| `app/[locale]/{opengraph-image,twitter-image}.tsx` | Social-card rendering and ImageResponse construction | `components/metadata/SocialImage.tsx`, `lib/socialImage.tsx` | Share one server implementation, retaining route metadata and output |
| `app/[locale]/layout.tsx` | Font configuration and prepaint theme script | `config/fonts.ts`, `config/theme.ts` | Keep layout focused on the shell/providers; reuse existing homepage metadata |
| About/blog pages | Timeline/post data factories | `lib/about.ts`, `lib/blog.ts` | Separate static content while retaining the existing server localisation calls |
| Results page | Craft image metadata and caption mapping | Existing `config/images.config.ts` | Replace the parallel caption array with explicit indices on image entries |
| Treatment section/index and `lib/treatments.ts` | Treatment identifiers and route guard | `lib/treatmentIds.ts` | Lightweight identifiers, stable summary IDs and validated route indexing |
| `lib/treatments.ts`, `lib/legal.ts`, `lib/results.ts`, `config/patients.ts` | Shared domain contracts | `types/treatments.ts`, `legal.ts`, `results.ts`, `patients.ts` | Reuse contracts without importing runtime content; compatibility type exports retained |
| `lib/content.tsx`, `lib/copy.tsx` | Pure TypeScript modules and shared structural copy type | `lib/content.ts`, `lib/copy.ts`, `types/copy.ts` | Accurate extensions; remove double assertions without weakening TypeScript |
| `i18n/server.ts` | Typed dictionary imports | `i18n/dictionaries.ts` | Predictable server loading without CommonJS imports or empty catches |
| `scripts/extract-i18n.ts` | Data-source imports and source discovery | Updated in place | Consume enquiry configuration, find moved server text and avoid treating stable IDs as translations |

Every in-project consumer now imports its specific component directly. No component barrel was added. App Router pages and sections remain Server Components; interactive components and stateful hooks retain their client boundaries.

## Final structure

```text
src/
  app/                         Existing routes, layouts and metadata entry points
  components/
    home/                      15 focused sections/composition modules
    shared/                    Title, Kicker, Portrait, PageHero, ToothIcon
    results/                   Showcase, gallery, card and metadata
    enquiry/                   Reusable field renderers
    metadata/                  SocialImage
    *.tsx                      Existing shell and interactive feature components
  config/                      Declarative site, image, gallery, enquiry, font and theme data
  hooks/                       useBeforeAfter, useReducedMotion, useSmoothScroll, useTheme
  i18n/                        Existing locale/provider architecture and typed dictionary imports
  lib/                         Domain content, pure rules, URL/anchor helpers and motion setup
  types/                       Shared domain and browser contracts
scripts/
  check-architecture.mjs        Runtime import and client/server boundary checks
```

`SiteSections.tsx`, `Results.tsx` and the old `PatientsSection.tsx` location were removed after migrating consumers. `content.tsx` and `copy.tsx` were renamed to `.ts`. The complete created/modified/deleted file manifest is recorded below after verification.

## ESLint integration

Added compatible development dependencies:

| Dependency | Installed version |
| --- | --- |
| `eslint` | 9.39.5 |
| `eslint-config-next` | 15.5.29 |
| `@eslint/js` | 9.39.5 |
| `@eslint/eslintrc` | 3.3.7 |
| `globals` | 16.5.0 |

The flat configuration uses the official Next.js Core Web Vitals and TypeScript presets through `FlatCompat`, ESLint's recommended JavaScript rules and the existing bundled JSX accessibility plugin's recommended rules. Duplicate imports, unreachable code, hook dependencies, unused TypeScript declarations and consistent type imports are enforced. No recommended rules were disabled, no source files were excluded and no lint/TypeScript suppression directives were added. All four existing suppression comments were removed by resolving their underlying concerns.

Generated directories and `next-env.d.ts` are ignored; authored declaration files and all application/scripts source remain checked. Framework/runtime dependencies did not change versions: Next.js 15.5.29, React/React DOM 19.3.1, TypeScript 5.9.3 and Swiper 14.5.0.

Scripts:

```text
lint                 eslint . --max-warnings=0
lint:fix             eslint . --fix --max-warnings=0
typecheck            tsc --noEmit
check:architecture   node scripts/check-architecture.mjs
```

All other existing scripts are preserved. Prettier was used temporarily to expand compressed code, without adding a project dependency or formatting CSS/translation JSON. Rendering comparisons caught text-node spacing changes from formatting; the original separator boundaries were restored before final verification.

The initial configured lint run had **27 errors, 2 warnings and 4 suppressed findings**. Automated fixes merged duplicate imports (two initial diagnostics); manual work removed unused declarations and dead form helpers, replaced CommonJS dictionary loading, separated memo-dependent message/field calculations into pure functions and eliminated image-rendering suppressions. The configuration's anonymous-export warning and the unused asset-script helper were also resolved. Final counts are recorded with the final command results below.

Compatibility note: npm labels ESLint 9 deprecated. The installed Next.js 15.5.29 configuration declares support for ESLint 7, 8 and 9, so the compatible 9.x version was retained instead of forcing a framework or unsupported major-version upgrade.

## Final verification

| Check | Actual result |
| --- | --- |
| `npm run lint:fix` | Passed |
| `npm run lint` | Passed; **0 errors, 0 warnings** |
| `npm run typecheck` | Passed; **0 TypeScript errors** |
| `npm run build` | Passed; **229 static pages generated** |
| `npm run check:architecture` | Passed; **110 modules, 22 client roots**, no runtime import cycles, unresolved local imports or server dictionary/helper leaks |
| Existing translation checker | Passed for all 11 dictionary languages; no missing/extra keys or lost names |
| Pure enquiry regression comparisons | **108** original/new message scenarios and **432** validation comparisons passed, covering all topics, three locale choices, travel branches and empty/populated answers |
| Gallery sequence tests | Empty input and sizes **1–40** passed; complete order preserved and no blank grouping entries |
| Asset/content preservation | SHA-256 checks passed for **105** protected files, including all public assets, source fonts/portrait, translation JSON and global CSS |
| Portrait configuration | Original/new path and dimension objects matched exactly |
| English/Turkish site copy | Matched the baseline, apart from added stable treatment identifiers |
| Core browser/DOM checks | **72** combinations passed: home, About, treatment index, veneers detail, results and contact; TR/EN; 1440/820/390px; light/dark |
| Full-page visual regression | **72/72 before/after screenshot pairs byte-identical** after the text-node correction; 22 pairs were repeated in fresh contexts to eliminate reused-page capture rounding. Exact element bounds were compared during that investigation. |
| Additional routes/SEO/localisation | **24** comparisons passed: remaining TR/EN routes, other treatment details, title/description/canonical/hreflang/footer, plus German and Arabic/RTL smoke checks |
| Open Graph and Twitter | All four TR/EN endpoints returned HTTP 200 and **byte-identical PNG output** to the baseline |
| Form and shell interactions | Required fields, travel-dependent questions, consent gate, exact final WhatsApp URL, menu/composer coordination, Escape, theme switching and comparison-slider keyboard/case selection passed against baseline and refactored builds |
| Patients responsiveness and loop | TR/EN × light/dark × three widths; previous/next and **780 loop advances** passed without blank visible cards or loop warnings |
| Patients input and motion | Autoplay, hover pause, pause/resume, keyboard group advances, mouse drag, mobile touch and reduced motion passed |
| Browser failures | **No console errors, hydration errors, broken image requests or horizontal overflow** in the checks above |
| `git diff --check` | Passed |

The existing development server held `.next/trace`, and sandboxed Next.js worker creation was blocked. Both the baseline and final production builds therefore ran outside the sandbox using temporary isolated build directories. Those directories and temporary configuration overrides were removed afterwards; the original Next.js and TypeScript configuration was restored. The user's existing development server was not stopped. Verification screenshots and machine-readable results remain under `%TEMP%/elif-architecture-browser`; test tooling was not added as a runtime dependency.

No messages were sent, no image-processing scripts were run and nothing was deployed. Patients placeholders retain their development-only publication filter.

Measured production First Load JS totals also decreased after replacing broad component imports:

| Route | Before | After |
| --- | --- | --- |
| Homepage | 156 kB | 155 kB |
| About | 155 kB | 112 kB |
| Treatments | 156 kB | 106 kB |
| Results | 155 kB | 124 kB |
| Contact | 163 kB | 119 kB |

No unresolved implementation or verification failures remain. The ESLint compatibility/deprecation constraint noted above is retained deliberately under the requirement not to upgrade the existing framework.


## Complete file manifest

### Created (61)

- `docs/architecture-audit.md`
- `docs/refactoring-report.md`
- `eslint.config.mjs`
- `scripts/check-architecture.mjs`
- `src/components/ThemeSwitch.tsx`
- `src/components/enquiry/EnquiryField.tsx`
- `src/components/enquiry/EnquiryTextField.tsx`
- `src/components/home/AboutSection.tsx`
- `src/components/home/ApproachSection.tsx`
- `src/components/home/CTASection.tsx`
- `src/components/home/ClinicSection.tsx`
- `src/components/home/EducationSection.tsx`
- `src/components/home/FAQSection.tsx`
- `src/components/home/Hero.tsx`
- `src/components/home/HomeSections.tsx`
- `src/components/home/InfoStrip.tsx`
- `src/components/home/JourneySection.tsx`
- `src/components/home/PatientsSection.tsx`
- `src/components/home/ResultsSection.tsx`
- `src/components/home/SupportSection.tsx`
- `src/components/home/TourismSection.tsx`
- `src/components/home/TreatmentsSection.tsx`
- `src/components/metadata/SocialImage.tsx`
- `src/components/results/ResultCard.tsx`
- `src/components/results/ResultMeta.tsx`
- `src/components/results/ResultsGallery.tsx`
- `src/components/results/ResultsShowcase.tsx`
- `src/components/shared/Kicker.tsx`
- `src/components/shared/PageHero.tsx`
- `src/components/shared/Portrait.tsx`
- `src/components/shared/Title.tsx`
- `src/components/shared/ToothIcon.tsx`
- `src/config/contact.ts`
- `src/config/enquiry.ts`
- `src/config/fonts.ts`
- `src/config/theme.ts`
- `src/hooks/useBeforeAfter.ts`
- `src/hooks/useReducedMotion.ts`
- `src/hooks/useSmoothScroll.ts`
- `src/hooks/useTheme.ts`
- `src/i18n/dictionaries.ts`
- `src/lib/about.ts`
- `src/lib/blog.ts`
- `src/lib/content.ts`
- `src/lib/copy.ts`
- `src/lib/enquiry.ts`
- `src/lib/events.ts`
- `src/lib/legalHeadings.ts`
- `src/lib/motion.ts`
- `src/lib/patients.ts`
- `src/lib/socialImage.tsx`
- `src/lib/treatmentIds.ts`
- `src/lib/whatsapp.ts`
- `src/types/beforeAfter.ts`
- `src/types/browser.d.ts`
- `src/types/copy.ts`
- `src/types/enquiry.ts`
- `src/types/legal.ts`
- `src/types/patients.ts`
- `src/types/results.ts`
- `src/types/treatments.ts`

### Modified (59)

- `README.md`
- `package-lock.json`
- `package.json`
- `scripts/check-i18n.mjs`
- `scripts/download-image-assets.mjs`
- `scripts/extract-i18n.ts`
- `scripts/generate-brand-assets.mjs`
- `src/app/[locale]/[...rest]/page.tsx`
- `src/app/[locale]/about/page.tsx`
- `src/app/[locale]/blog/page.tsx`
- `src/app/[locale]/clinic/page.tsx`
- `src/app/[locale]/contact/page.tsx`
- `src/app/[locale]/cookie-policy/page.tsx`
- `src/app/[locale]/dental-tourism/page.tsx`
- `src/app/[locale]/faq/page.tsx`
- `src/app/[locale]/layout.tsx`
- `src/app/[locale]/not-found.tsx`
- `src/app/[locale]/opengraph-image.tsx`
- `src/app/[locale]/page.tsx`
- `src/app/[locale]/patient-information/page.tsx`
- `src/app/[locale]/patient-journey/page.tsx`
- `src/app/[locale]/privacy-policy/page.tsx`
- `src/app/[locale]/results/page.tsx`
- `src/app/[locale]/treatments/[slug]/page.tsx`
- `src/app/[locale]/treatments/page.tsx`
- `src/app/[locale]/twitter-image.tsx`
- `src/app/apple-icon.tsx`
- `src/app/icon.tsx`
- `src/app/robots.ts`
- `src/app/sitemap.ts`
- `src/components/BeforeAfter.tsx`
- `src/components/ContactWidget.tsx`
- `src/components/EnquiryForm.tsx`
- `src/components/Footer.tsx`
- `src/components/Header.tsx`
- `src/components/JsonLd.tsx`
- `src/components/LangPicker.tsx`
- `src/components/LegalPage.tsx`
- `src/components/MapEmbed.tsx`
- `src/components/MobileBar.tsx`
- `src/components/Motion.tsx`
- `src/components/PatientsCarousel.tsx`
- `src/components/ThemeToggle.tsx`
- `src/config/images.config.ts`
- `src/config/patients.ts`
- `src/config/site.ts`
- `src/i18n/client.tsx`
- `src/i18n/config.ts`
- `src/i18n/server.ts`
- `src/lib/biography.ts`
- `src/lib/legal.ts`
- `src/lib/ogFonts.ts`
- `src/lib/pageMeta.ts`
- `src/lib/properNames.tsx`
- `src/lib/results.ts`
- `src/lib/seo.ts`
- `src/lib/treatmentLabels.ts`
- `src/lib/treatments.ts`
- `src/middleware.ts`

### Removed or renamed from (5)

- `src/components/PatientsSection.tsx`
- `src/components/Results.tsx`
- `src/components/SiteSections.tsx`
- `src/lib/content.tsx`
- `src/lib/copy.tsx`
