import type { Metadata } from 'next';
import { metaFor } from '@/lib/pageMeta';
export async function generateMetadata({ params }: { params: Promise<{ locale: 'en' | 'tr' }> }): Promise<Metadata> { const { locale } = await params; return metaFor(locale, '/patient-information'); }
import { PageHero, EducationSection, CTASection } from '@/components/SiteSections';
import { type Locale } from '@/lib/content';

export default async function PatientInformationPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params; const tr = locale === 'tr';
  return (
    <>
      <PageHero eyebrow={tr ? 'Hasta bilgilendirme' : 'Patient information'} title={tr ? 'Daha bilinçli sorular için temel bilgiler.' : 'Foundational information for better questions.'} lead={tr ? 'Bu sayfadaki içerik eğitim amaçlıdır ve klinik muayenenin yerini tutmaz. Tedavi uygunluğu, riskleri ve alternatifleri diş hekiminizle değerlendirin.' : 'This information is educational and does not replace a clinical examination. Discuss suitability, risks and alternatives with your dentist.'} />
      <EducationSection locale={locale} />
      <CTASection locale={locale} />
    </>
  );
}
