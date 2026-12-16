import type { Metadata } from 'next';
import { clinicConfig, contactConfig } from '@/config/site';
import { locales, localeInfo, type Locale } from '@/i18n/config';

export const siteUrl = 'https://www.elifrayman.com';
export const siteName = 'Dt. Elif Rayman';

/** Absolute URL for a locale + path ('' for the home page, '/about' etc.). */
export const url = (locale: Locale, path = '') => `${siteUrl}/${locale}${path}`;

/** hreflang map for every language + x-default (English). */
export const hreflang = (path = '') => ({
  ...Object.fromEntries(locales.map((l) => [l, url(l, path)])),
  'x-default': url('en', path),
});

/**
 * Per-page metadata: unique title + description, canonical, hreflang pair (en/tr + x-default),
 * Open Graph and Twitter. The share image comes from app/[locale]/opengraph-image.tsx.
 */
export function pageMetadata({
  locale,
  path = '',
  title,
  description,
  type = 'website',
  absoluteTitle = false,
}: {
  locale: Locale;
  path?: string;
  title: string;
  description: string;
  type?: 'website' | 'article';
  absoluteTitle?: boolean;
}): Metadata {
  const canonical = url(locale, path);
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical,
      languages: hreflang(path),
    },
    openGraph: {
      type,
      url: canonical,
      siteName,
      title,
      description,
      locale: localeInfo[locale].og,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => localeInfo[l].og),
    },
    twitter: { card: 'summary_large_image', title, description },
  };
}

/* ---------------- structured data ---------------- */

const personId = `${siteUrl}/#elif-rayman`;
const clinicId = `${siteUrl}/#vividenta`;
const websiteId = `${siteUrl}/#website`;

/** Site-wide graph: the website, Dt. Elif Rayman (Person) and the clinic (Dentist). */
export function siteGraph(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: siteUrl,
        name: siteName,
        inLanguage: [...locales],
        publisher: { '@id': personId },
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: 'Elif Rayman',
        honorificPrefix: 'Dt.',
        jobTitle: locale === 'tr' ? 'Diş Hekimi' : 'Dentist',
        url: url(locale),
        image: `${siteUrl}/images/doctor/elif-rayman-clinical-treatment-02.jpg`,
        email: `mailto:${contactConfig.email}`,
        telephone: contactConfig.phone,
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: 'Kırıkkale Üniversitesi Diş Hekimliği Fakültesi',
        },
        knowsLanguage: ['tr', 'en'],
        worksFor: { '@id': clinicId },
        sameAs: [contactConfig.linkedin, contactConfig.professionalProfile],
      },
      {
        '@type': 'Dentist',
        '@id': clinicId,
        name: clinicConfig.name,
        url: clinicConfig.website,
        telephone: clinicConfig.phone,
        email: clinicConfig.email,
        foundingDate: String(clinicConfig.foundedYear),
        image: `${siteUrl}/images/clinic/vividenta-clinic-reception.webp`,
        hasMap: clinicConfig.mapUrl,
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Suadiye Mahallesi, Bağdat Caddesi 404, Mehmet Dural Apt. No:5',
          addressLocality: 'Kadıköy',
          addressRegion: 'İstanbul',
          postalCode: '34740',
          addressCountry: 'TR',
        },
        sameAs: [clinicConfig.linkedin],
        employee: { '@id': personId },
      },
    ],
  };
}

export function breadcrumbs(locale: Locale, items: { name: string; path: string }[]) {
  const home = locale === 'tr' ? 'Ana Sayfa' : 'Home';
  const all = [{ name: home, path: '' }, ...items];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: all.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: url(locale, it.path),
    })),
  };
}

export function faqPage(items: readonly { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.a },
    })),
  };
}

export function medicalPage(locale: Locale, path: string, name: string, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    url: url(locale, path),
    name,
    description,
    inLanguage: locale,
    lastReviewed: '2026-11-28',
    reviewedBy: { '@id': personId },
    about: { '@type': 'MedicalProcedure', name },
    audience: {
      '@type': 'PeopleAudience',
      audienceType: locale === 'tr' ? 'Hastalar' : 'Patients',
    },
  };
}
