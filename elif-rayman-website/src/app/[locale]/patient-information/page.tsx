import type { Metadata } from 'next';
import { metaFor } from '@/lib/pageMeta';
import { PageHero } from '@/components/shared/PageHero';
import { EducationSection } from '@/components/home/EducationSection';
import { CTASection } from '@/components/home/CTASection';
import { type Locale } from '@/lib/content';
import { txFor } from '@/i18n/server';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return metaFor(locale, '/patient-information');
}

export default async function PatientInformationPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const tx = txFor(locale);
  return (
    <>
      <PageHero
        eyebrow={tx('Patient information', 'Hasta bilgilendirme')}
        title={tx(
          'Foundational information for better questions.',
          'Daha bilinçli sorular için temel bilgiler.',
        )}
        lead={tx(
          'This information is educational and does not replace a clinical examination. Discuss suitability, risks and alternatives with your dentist.',
          'Bu sayfadaki içerik eğitim amaçlıdır ve klinik muayenenin yerini tutmaz. Tedavi uygunluğu, riskleri ve alternatifleri diş hekiminizle değerlendirin.',
        )}
      />
      <EducationSection locale={locale} />
      <CTASection locale={locale} />
    </>
  );
}
