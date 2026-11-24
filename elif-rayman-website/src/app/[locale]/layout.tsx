import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ContactWidget } from '@/components/ContactWidget';
import { locales, type Locale } from '@/lib/content';

const siteUrl = 'https://www.elifrayman.com';
const siteName = 'Elif Rayman | Dentistry & Dental Tourism';
const localizedSeo = {
  en: {
    title: 'Elif Rayman | Dentist & Dental Tourism in \u0130stanbul, T\u00fcrkiye',
    description: 'Discover Elif Rayman\u2019s dental care approach, treatment information, international patient guidance, and clinic details in \u0130stanbul, T\u00fcrkiye.',
    ogTitle: 'Elif Rayman | Dentist & Dental Tourism in \u0130stanbul',
    ogDescription: 'Professional dental care information, international patient guidance, and clinic details in \u0130stanbul, T\u00fcrkiye.',
    locale: 'en_GB',
  },
  tr: {
    title: 'Dt. Elif Rayman | \u0130stanbul Di\u015f Hekimli\u011fi ve Sa\u011fl\u0131k Turizmi',
    description: 'Dt. Elif Rayman ile a\u011f\u0131z ve di\u015f sa\u011fl\u0131\u011f\u0131, tedavi s\u00fcre\u00e7leri, sa\u011fl\u0131k turizmi ve \u0130stanbul\u2019daki klinik bilgilerini ke\u015ffedin.',
    ogTitle: 'Dt. Elif Rayman | \u0130stanbul Di\u015f Hekimli\u011fi ve Sa\u011fl\u0131k Turizmi',
    ogDescription: 'A\u011f\u0131z ve di\u015f sa\u011fl\u0131\u011f\u0131, uluslararas\u0131 hasta bilgilendirmesi ve \u0130stanbul\u2019daki klinik detaylar\u0131.',
    locale: 'tr_TR',
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const content = locale === 'tr' ? localizedSeo.tr : localizedSeo.en;
  const url = `${siteUrl}/${locale}`;
  return {
    title: content.title,
    description: content.description,
    alternates: { canonical: url, languages: { en: `${siteUrl}/en`, tr: `${siteUrl}/tr`, 'x-default': `${siteUrl}/en` } },
    openGraph: { type: 'website', siteName, locale: content.locale, title: content.ogTitle, description: content.ogDescription, url, images: [{ url: `${siteUrl}/og-image.png`, width: 1200, height: 630, alt: content.ogTitle }] },
    twitter: { card: 'summary_large_image', title: content.ogTitle, description: content.ogDescription, images: [`${siteUrl}/twitter-image.png`] },
  };
}

export function generateStaticParams() { return locales.map(locale => ({ locale })); }

export default async function LocaleLayout({ children, params }: Readonly<{ children: React.ReactNode; params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  return <><a className="skip" href="#main">Skip to content</a><Header locale={locale as Locale} /><main id="main">{children}</main><ContactWidget locale={locale as Locale} /><Footer locale={locale as Locale} /></>;
}
