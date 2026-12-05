import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { Bodoni_Moda, Manrope, JetBrains_Mono, Playfair_Display, Noto_Naskh_Arabic, Vazirmatn } from 'next/font/google';
import '../globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ContactWidget } from '@/components/ContactWidget';
import { Motion } from '@/components/Motion';
import { MobileBar } from '@/components/MobileBar';
import { JsonLd } from '@/components/JsonLd';
import { locales, isLocale, localeInfo, type Locale } from '@/i18n/config';
import { inLocale, txFor, uiDictFor } from '@/i18n/server';
import { I18nProvider } from '@/i18n/client';
import { siteGraph, siteName, siteUrl } from '@/lib/seo';

const display = Bodoni_Moda({ subsets: ['latin', 'latin-ext'], style: ['normal', 'italic'], variable: '--font-display', display: 'swap' });
const sans = Manrope({ subsets: ['latin', 'latin-ext'], variable: '--font-sans', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin', 'latin-ext'], variable: '--font-mono', display: 'swap', weight: ['400', '500'] });
/* Script-specific companions; not preloaded, the browser only fetches them when those glyphs appear. */
const displayCyr = Playfair_Display({ subsets: ['cyrillic'], style: ['normal', 'italic'], variable: '--font-display-cyr', display: 'swap', preload: false });
const sansCyr = Manrope({ subsets: ['cyrillic'], variable: '--font-sans-cyr', display: 'swap', preload: false });
const monoCyr = JetBrains_Mono({ subsets: ['cyrillic'], variable: '--font-mono-cyr', display: 'swap', weight: ['400', '500'], preload: false });
const displayAr = Noto_Naskh_Arabic({ subsets: ['arabic'], variable: '--font-display-ar', display: 'swap', weight: ['400', '500', '600'], preload: false });
const sansAr = Vazirmatn({ subsets: ['arabic'], variable: '--font-sans-ar', display: 'swap', preload: false });
const fontVars = [display, sans, mono, displayCyr, sansCyr, monoCyr, displayAr, sansAr].map((f) => f.variable).join(' ');

const home = {
  en: {
    title: 'Dt. Elif Rayman | Dentist in İstanbul · Dental Tourism in Türkiye',
    description: 'Dentist Elif Rayman in Suadiye, İstanbul: smile design, dental implants, veneers and preventive care, with clear guidance for international patients visiting Türkiye.',
  },
  tr: {
    title: 'Dt. Elif Rayman | İstanbul Diş Hekimi · Sağlık Turizmi',
    description: 'Diş Hekimi Elif Rayman, İstanbul Suadiye: gülüş tasarımı, diş implantı, lamina veneer ve koruyucu bakım hakkında bilgi; uluslararası hastalar için sağlık turizmi rehberi.',
  },
} as const;

export function generateStaticParams() { return locales.map((locale) => ({ locale })); }

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const l = (isLocale(locale) ? locale : 'en') as Locale;
  return {
    metadataBase: new URL(siteUrl),
    title: { default: inLocale(home, l).title, template: `%s | ${siteName}` },
    description: inLocale(home, l).description,
    applicationName: siteName,
    authors: [{ name: 'Dt. Elif Rayman', url: `${siteUrl}/${l}/about` }],
    creator: 'Dt. Elif Rayman',
    category: 'health',
    formatDetection: { telephone: true, email: true, address: true },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  };
}

export const viewport: Viewport = {
  themeColor: [{ media: '(prefers-color-scheme: dark)', color: '#080706' }, { media: '(prefers-color-scheme: light)', color: '#f6f1e9' }],
  colorScheme: 'dark light',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

/** Runs before first paint so the saved / system theme never flashes. */
const themeScript = `try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}document.documentElement.dataset.theme=t}catch(e){}`;

export default async function LocaleLayout({ children, params }: Readonly<{ children: React.ReactNode; params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  const l = locale as Locale;
  const tx = txFor(l);
  return (
    <html lang={l} dir={localeInfo[l].dir} suppressHydrationWarning data-theme="dark" className={fontVars}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <JsonLd data={siteGraph(l)} />
      </head>
      <body>
        <I18nProvider locale={l} dict={uiDictFor(l)}>
        <a className="skip" href="#main">{tx('Skip to content', 'İçeriğe geç')}</a>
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
