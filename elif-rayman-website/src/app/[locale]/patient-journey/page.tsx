import type { Metadata } from 'next';
import { metaFor } from '@/lib/pageMeta';
export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> { const { locale } = await params; return metaFor(locale, '/patient-journey'); }
import { PageHero, JourneySection, SupportSection, CTASection } from '@/components/SiteSections';
import { type Locale, getCopy } from '@/lib/content';
import { txFor } from '@/i18n/server';

export default async function JourneyPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params; const c = getCopy(locale); const tx = txFor(locale);
  return (
    <>
      <PageHero eyebrow={c.journey.eyebrow} title={tx('Understand the international patient process.', 'Uluslararası hasta sürecini anlayın.')} lead={c.journey.text} />
      <JourneySection locale={locale} />
      <SupportSection locale={locale} />
      <CTASection locale={locale} />
    </>
  );
}
