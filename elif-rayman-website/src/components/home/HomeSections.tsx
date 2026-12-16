import type { Locale } from '@/i18n/config';
import { Hero } from '@/components/home/Hero';
import { InfoStrip } from '@/components/home/InfoStrip';
import { AboutSection } from '@/components/home/AboutSection';
import { TreatmentsSection } from '@/components/home/TreatmentsSection';
import { ResultsSection } from '@/components/home/ResultsSection';
import { ApproachSection } from '@/components/home/ApproachSection';
import { TourismSection } from '@/components/home/TourismSection';
import { JourneySection } from '@/components/home/JourneySection';
import { ClinicSection } from '@/components/home/ClinicSection';
import { SupportSection } from '@/components/home/SupportSection';
import { EducationSection } from '@/components/home/EducationSection';
import { FAQSection } from '@/components/home/FAQSection';
import { CTASection } from '@/components/home/CTASection';
import { PatientsSection } from '@/components/home/PatientsSection';

export function HomeSections({ locale }: { locale: Locale }) {
  return (
    <>
      <Hero locale={locale} />
      <ResultsSection locale={locale} />
      <AboutSection locale={locale} />
      <PatientsSection locale={locale} />
      <InfoStrip locale={locale} />
      <TreatmentsSection locale={locale} />
      <ApproachSection locale={locale} />
      <TourismSection locale={locale} />
      <JourneySection locale={locale} />
      <ClinicSection locale={locale} />
      <SupportSection locale={locale} />
      <EducationSection locale={locale} />
      <FAQSection locale={locale} />
      <CTASection locale={locale} />
    </>
  );
}
