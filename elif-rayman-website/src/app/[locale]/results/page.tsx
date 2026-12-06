import type { Metadata } from 'next';
import Image from 'next/image';
import { PageHero, Title, CTASection } from '@/components/SiteSections';
import { ResultsGallery } from '@/components/Results';
import { JsonLd } from '@/components/JsonLd';
import { metaFor } from '@/lib/pageMeta';
import { breadcrumbs } from '@/lib/seo';
import { resultsCopy } from '@/lib/results';
import { inLocale } from '@/i18n/server';
import type { Locale } from '@/lib/content';

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> { const { locale } = await params; return metaFor(locale, '/results'); }

const craft = [
  { src: '/images/results/craft-3.webp', w: 1500, h: 1000 },
  { src: '/images/results/craft-1.webp', w: 737, h: 921 },
  { src: '/images/results/craft-2.webp', w: 702, h: 878 },
];

export default async function ResultsPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = inLocale(resultsCopy, locale);
  const craftAlt = [t.craft[2], t.craft[0], t.craft[1]];
  return (
    <>
      <JsonLd data={breadcrumbs(locale, [{ name: t.eyebrow, path: '/results' }])} />
      <PageHero eyebrow={t.eyebrow} title={t.pageTitle} lead={t.pageLead} />
      <section className="sec sec--tight">
        <div className="wrap">
          <ResultsGallery locale={locale} />
          <p className="notice rnote" data-reveal>{t.note}</p>
        </div>
      </section>
      <section className="sec sec--alt">
        <div className="wrap">
          <div className="head">
            <div>
              <div className="kicker" data-reveal><span>{t.eyebrow}</span></div>
              <Title text={t.craftTitle} className="h-xl" />
            </div>
            <p className="lead head__side" data-reveal>{t.craftText}</p>
          </div>
          <div className="craft">
            {craft.map((im, i) => (
              <figure key={im.src} className="craft__item" data-reveal data-delay={i * 0.08}>
                <Image src={im.src} alt={craftAlt[i]} fill sizes={i === 0 ? '(max-width: 900px) 100vw, 50vw' : '(max-width: 900px) 50vw, 25vw'} />
                <figcaption>{craftAlt[i]}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <CTASection locale={locale} />
    </>
  );
}
