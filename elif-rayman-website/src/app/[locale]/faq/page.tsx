import type { Metadata } from 'next';
import { metaFor } from '@/lib/pageMeta';
import { PageHero } from '@/components/shared/PageHero';
import { FAQSection } from '@/components/home/FAQSection';
import { CTASection } from '@/components/home/CTASection';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbs, faqPage } from '@/lib/seo';
import { type Locale, getCopy } from '@/lib/content';
import { txFor } from '@/i18n/server';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return metaFor(locale, '/faq');
}

export default async function FAQPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const c = getCopy(locale);
  const tx = txFor(locale);
  return (
    <>
      <JsonLd data={faqPage(c.faq.items)} />
      <JsonLd data={breadcrumbs(locale, [{ name: c.faq.eyebrow, path: '/faq' }])} />
      <PageHero
        eyebrow={c.faq.eyebrow}
        title={c.faq.title}
        lead={tx(
          'Frequently asked questions about the international patient process, clinical assessment and communication.',
          'Uluslararası hasta süreci, klinik değerlendirme ve iletişim hakkında sık sorulan sorular.',
        )}
      />
      <FAQSection locale={locale} />
      <CTASection locale={locale} />
    </>
  );
}
