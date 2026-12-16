import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import '../globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ContactWidget } from '@/components/ContactWidget';
import { Motion } from '@/components/Motion';
import { MobileBar } from '@/components/MobileBar';
import { JsonLd } from '@/components/JsonLd';
import { locales, isLocale, localeInfo } from '@/i18n/config';
import { inLocale, txFor, uiDictFor } from '@/i18n/server';
import { I18nProvider } from '@/i18n/client';
import { siteGraph, siteName, siteUrl } from '@/lib/seo';
import { fontVars } from '@/config/fonts';
import { themeScript } from '@/config/theme';
import { META } from '@/lib/pageMeta';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const l = isLocale(locale) ? locale : 'en';
  return {
    metadataBase: new URL(siteUrl),
    title: { default: inLocale(META[''], l).t, template: `%s | ${siteName}` },
    description: inLocale(META[''], l).d,
    applicationName: siteName,
    authors: [{ name: 'Dt. Elif Rayman', url: `${siteUrl}/${l}/about` }],
    creator: 'Dt. Elif Rayman',
    category: 'health',
    formatDetection: { telephone: true, email: true, address: true },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
    },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#080706' },
    { media: '(prefers-color-scheme: light)', color: '#f6f1e9' },
  ],
  colorScheme: 'dark light',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode; params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale;
  const tx = txFor(l);
  return (
    <html
      lang={l}
      dir={localeInfo[l].dir}
      suppressHydrationWarning
      data-theme="dark"
      className={fontVars}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <JsonLd data={siteGraph(l)} />
      </head>
      <body>
        <I18nProvider locale={l} dict={uiDictFor(l)}>
          <a className="skip" href="#main">
            {tx('Skip to content', 'İçeriğe geç')}
          </a>
          <Header locale={l} />
          <main id="main">{children}</main>
          <ContactWidget locale={l} />
          <MobileBar locale={l} />
          <Footer locale={l} />
          <Motion locale={l} />
        </I18nProvider>
      </body>
    </html>
  );
}
