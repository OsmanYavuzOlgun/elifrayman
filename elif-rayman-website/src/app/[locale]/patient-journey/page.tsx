import type { Metadata } from 'next';
import { metaFor } from '@/lib/pageMeta';
export async function generateMetadata({ params }: { params: Promise<{ locale: 'en' | 'tr' }> }): Promise<Metadata> { const { locale } = await params; return metaFor(locale, '/patient-journey'); }
import { PageHero, JourneySection, SupportSection, CTASection } from '@/components/SiteSections';
import { type Locale, getCopy } from '@/lib/content';

export default async function JourneyPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params; const c = getCopy(locale);
  return (
    <>
      <PageHero eyebrow={c.journey.eyebrow} title={locale === 'tr' ? 'Uluslararası hasta sürecini anlayın.' : 'Understand the international patient process.'} lead={c.journey.text} />
      <JourneySection locale={locale} />
      <SupportSection locale={locale} />
      <CTASection locale={locale} />
    </>
  );
}
