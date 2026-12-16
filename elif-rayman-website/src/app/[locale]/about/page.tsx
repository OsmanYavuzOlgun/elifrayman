import type { Metadata } from 'next';
import { metaFor } from '@/lib/pageMeta';
export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> { const { locale } = await params; return metaFor(locale, '/about'); }
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PageHero, Title, CTASection } from '@/components/SiteSections';
import { getCopy, type Locale } from '@/lib/content';
import { properNames } from '@/lib/properNames';
import { txFor, inLocale } from '@/i18n/server';
import { biography } from '@/lib/biography';

export default async function AboutPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params; const c = getCopy(locale); const tr = locale === 'tr'; const tx = txFor(locale);
  const bio = inLocale(biography, locale);
  const timeline = [
    { k: '2017–2022', h: tx('Kırıkkale University', 'Kırıkkale Üniversitesi'), p: tx('Faculty of Dentistry — clinical education and patient care experience.', 'Diş Hekimliği Fakültesi — klinik eğitim ve hasta bakımı deneyimi.') },
    { k: tx('Approach', 'Yaklaşım'), h: tx('Clear communication', 'Açık iletişim'), p: tx('Making patient questions, treatment options and next steps easier to understand.', 'Hasta sorularını, tedavi seçeneklerini ve sonraki adımları anlaşılır kılmaya odaklanır.') },
    { k: tx('Clinical setting', 'Klinik ortam'), h: 'Vividenta Dental, Suadiye', p: tx('Sees patients at Vividenta Dental Clinic on Bağdat Caddesi in Kadıköy, İstanbul.', 'Hastalarını İstanbul Kadıköy’de, Bağdat Caddesi üzerindeki Vividenta Dental Kliniği’nde kabul eder.') },
  ];
  return (
    <>
      <PageHero eyebrow={c.about.eyebrow} title={tx('A calm, personal approach to dentistry.', 'Diş hekimliğinde sakin, kişisel bir yaklaşım.')} />
      <section className="sec">
        <div className="wrap two two--media">
          <div className="photo"><Image src="/images/doctor/rayman-bio-new.jpeg" alt={bio.portraitAlt} width={854} height={1280} sizes="(max-width: 900px) 90vw, 40vw" priority /></div>
          <div className="stack">
            <div className="kicker" data-reveal><span>{properNames(tx('Elif Rayman / Dentist', 'Elif Rayman / Diş Hekimi'))}</span></div>
            <Title text={bio.title} className="h-xl" />
            {bio.paragraphs.map((paragraph) => <p key={paragraph} data-reveal>{paragraph}</p>)}
            <Link className="ulink" href={`/${locale}/contact`}>{c.actions.request} <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>
      <section className="sec sec--line">
        <div className="wrap">
          <div className="kicker" data-reveal><span>{tx('Education & clinical journey', 'Eğitim ve klinik yolculuk')}</span></div>
          <Title text={tx('Where it all began.', 'Her şeyin başladığı yer.')} className="h-xxl" />
          <div className="cards3">
            {timeline.map((t, i) => <div className="card" key={t.h} data-reveal data-delay={i * 0.1}><strong className="num">{t.k}</strong><h3>{t.h}</h3><p>{t.p}</p></div>)}
          </div>
        </div>
      </section>
      <CTASection locale={locale} />
    </>
  );
}
