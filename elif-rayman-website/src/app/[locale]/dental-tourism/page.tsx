import type { Metadata } from 'next';
import { metaFor } from '@/lib/pageMeta';
import { PageHero } from '@/components/shared/PageHero';
import { TourismSection } from '@/components/home/TourismSection';
import { JourneySection } from '@/components/home/JourneySection';
import { ClinicSection } from '@/components/home/ClinicSection';
import { CTASection } from '@/components/home/CTASection';
import { type Locale, getCopy } from '@/lib/content';
import { txFor } from '@/i18n/server';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return metaFor(locale, '/dental-tourism');
}

export default async function DentalTourismPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const c = getCopy(locale);
  const tx = txFor(locale);
  return (
    <>
      <PageHero
        eyebrow={c.tourism.eyebrow}
        title={tx(
          'A considered beginning to dental care in Türkiye.',
          'Türkiye’de diş tedavisi için bilinçli bir başlangıç.',
        )}
        lead={c.tourism.text}
      />
      <TourismSection locale={locale} />
      <JourneySection locale={locale} />
      <ClinicSection locale={locale} />
      <CTASection locale={locale} />
    </>
  );
}
