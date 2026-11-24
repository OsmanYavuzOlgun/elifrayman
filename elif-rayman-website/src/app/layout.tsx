import type { Metadata, Viewport } from 'next';
import './globals.css';

const siteUrl = 'https://www.elifrayman.com';
const siteTitle = 'Elif Rayman | Dentist & Dental Tourism in \u0130stanbul, T\u00fcrkiye';
const siteDescription = 'Discover Elif Rayman\u2019s dental care approach, treatment information, international patient guidance, and clinic details in \u0130stanbul, T\u00fcrkiye.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl), title: siteTitle, description: siteDescription,
  alternates: { canonical: `${siteUrl}/en`, languages: { en: `${siteUrl}/en`, tr: `${siteUrl}/tr`, 'x-default': `${siteUrl}/en` } },
  openGraph: { type: 'website', siteName: 'Elif Rayman | Dentistry & Dental Tourism', locale: 'en_GB', title: siteTitle, description: siteDescription, url: `${siteUrl}/en`, images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Elif Rayman \u2014 Dentist & Dental Tourism in \u0130stanbul' }] },
  twitter: { card: 'summary_large_image', title: siteTitle, description: siteDescription, images: ['/twitter-image.png'] },
  icons: { icon: [{ url: '/favicon.ico' }, { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' }, { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' }], apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }] },
  manifest: '/site.webmanifest', robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: '#18254b', colorScheme: 'light dark' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html suppressHydrationWarning><body>{children}</body></html>;
}
