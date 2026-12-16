import type { Metadata } from 'next';
import { metaFor } from '@/lib/pageMeta';
import { PageHero } from '@/components/shared/PageHero';
import { JourneySection } from '@/components/home/JourneySection';
import { SupportSection } from '@/components/home/SupportSection';
import { CTASection } from '@/components/home/CTASection';
import { type Locale, getCopy } from '@/lib/content';
import { txFor } from '@/i18n/server';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return metaFor(locale, '/patient-journey');
}

export default async function JourneyPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const c = getCopy(locale);
  const tx = txFor(locale);
  return (
    <>
      <PageHero
        eyebrow={c.journey.eyebrow}
        title={tx(
          'Understand the international patient process.',
          'Uluslararası hasta sürecini anlayın.',
        )}
        lead={c.journey.text}
      />
      <JourneySection locale={locale} />
      <SupportSection locale={locale} />
      <CTASection locale={locale} />
    </>
  );
}
