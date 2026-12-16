import type { Metadata } from 'next';
import { metaFor } from '@/lib/pageMeta';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PageHero } from '@/components/shared/PageHero';
import { Title } from '@/components/shared/Title';
import { CTASection } from '@/components/home/CTASection';
import { getCopy, type Locale } from '@/lib/content';
import { properNames } from '@/lib/properNames';
import { txFor, inLocale } from '@/i18n/server';
import { biography } from '@/lib/biography';
import { aboutTimeline } from '@/lib/about';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return metaFor(locale, '/about');
}

export default async function AboutPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const c = getCopy(locale);
  const tx = txFor(locale);
  const bio = inLocale(biography, locale);
  const timeline = aboutTimeline(locale);
  return (
    <>
      <PageHero
        eyebrow={c.about.eyebrow}
        title={tx(
          'A calm, personal approach to dentistry.',
          'Diş hekimliğinde sakin, kişisel bir yaklaşım.',
        )}
      />
      <section className="sec">
        <div className="wrap two two--media">
          <div className="photo">
            <Image
              src="/images/doctor/rayman-bio-new.jpeg"
              alt={bio.portraitAlt}
              width={854}
              height={1280}
              sizes="(max-width: 900px) 90vw, 40vw"
              priority
            />
          </div>
          <div className="stack">
            <div className="kicker" data-reveal>
              <span>{properNames(tx('Elif Rayman / Dentist', 'Elif Rayman / Diş Hekimi'))}</span>
            </div>
            <Title text={bio.title} className="h-xl" />
            {bio.paragraphs.map((paragraph) => (
              <p key={paragraph} data-reveal>
                {paragraph}
              </p>
            ))}
            <Link className="ulink" href={`/${locale}/contact`}>
              {c.actions.request} <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>
      <section className="sec sec--line">
        <div className="wrap">
          <div className="kicker" data-reveal>
            <span>{tx('Education & clinical journey', 'Eğitim ve klinik yolculuk')}</span>
          </div>
          <Title text={tx('Where it all began.', 'Her şeyin başladığı yer.')} className="h-xxl" />
          <div className="cards3">
            {timeline.map((t, i) => (
              <div className="card" key={t.h} data-reveal data-delay={i * 0.1}>
                <strong className="num">{t.k}</strong>
                <h3>{t.h}</h3>
                <p>{t.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTASection locale={locale} />
    </>
  );
}
