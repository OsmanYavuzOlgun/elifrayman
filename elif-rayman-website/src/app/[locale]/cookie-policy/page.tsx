import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';
import { legalFor } from '@/lib/legal';
import { pageMetadata } from '@/lib/seo';
import type { Locale } from '@/lib/content';

type P = { params: Promise<{ locale: Locale }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale } = await params;
  const d = legalFor(locale).cookies;
  return pageMetadata({
    locale,
    path: '/cookie-policy',
    title: d.title,
    description: d.metaDescription,
  });
}
export default async function CookiePage({ params }: P) {
  const { locale } = await params;
  return <LegalPage doc={legalFor(locale).cookies} locale={locale} />;
}
