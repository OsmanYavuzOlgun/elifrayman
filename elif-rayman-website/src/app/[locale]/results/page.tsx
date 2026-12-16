import type { Metadata } from 'next';
import Image from 'next/image';
import { PageHero } from '@/components/shared/PageHero';
import { Title } from '@/components/shared/Title';
import { CTASection } from '@/components/home/CTASection';
import { ResultsGallery } from '@/components/results/ResultsGallery';
import { JsonLd } from '@/components/JsonLd';
import { metaFor } from '@/lib/pageMeta';
import { breadcrumbs } from '@/lib/seo';
import { resultsCopy } from '@/lib/results';
import { inLocale } from '@/i18n/server';
import type { Locale } from '@/lib/content';
import { craftImages } from '@/config/images.config';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return metaFor(locale, '/results');
}

export default async function ResultsPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = inLocale(resultsCopy, locale);
  return (
    <>
      <JsonLd data={breadcrumbs(locale, [{ name: t.eyebrow, path: '/results' }])} />
      <PageHero eyebrow={t.eyebrow} title={t.pageTitle} lead={t.pageLead} />
      <section className="sec sec--tight">
        <div className="wrap">
          <ResultsGallery locale={locale} />
          <p className="notice rnote" data-reveal>
            {t.note}
          </p>
        </div>
      </section>
      <section className="sec sec--alt">
        <div className="wrap">
          <div className="head">
            <div>
              <div className="kicker" data-reveal>
                <span>{t.eyebrow}</span>
              </div>
              <Title text={t.craftTitle} className="h-xl" />
            </div>
            <p className="lead head__side" data-reveal>
              {t.craftText}
            </p>
          </div>
          <div className="craft">
            {craftImages.map((im, i) => (
              <figure key={im.src} className="craft__item" data-reveal data-delay={i * 0.08}>
                <Image
                  src={im.src}
                  alt={t.craft[im.captionIndex]}
                  fill
                  sizes={
                    i === 0 ? '(max-width: 900px) 100vw, 50vw' : '(max-width: 900px) 50vw, 25vw'
                  }
                />
                <figcaption>{t.craft[im.captionIndex]}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <CTASection locale={locale} />
    </>
  );
}
