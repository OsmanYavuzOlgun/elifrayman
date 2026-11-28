import type { Metadata } from 'next';
import { metaFor } from '@/lib/pageMeta';
export async function generateMetadata({ params }: { params: Promise<{ locale: 'en' | 'tr' }> }): Promise<Metadata> { const { locale } = await params; return metaFor(locale, '/about'); }
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PageHero, Title, CTASection } from '@/components/SiteSections';
import { getCopy, type Locale } from '@/lib/content';
import { properNames } from '@/lib/properNames';

export default async function AboutPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params; const c = getCopy(locale); const tr = locale === 'tr';
  const timeline = [
    { k: '2017–2022', h: tr ? 'Kırıkkale Üniversitesi' : 'Kırıkkale University', p: tr ? 'Diş Hekimliği Fakültesi — klinik eğitim ve hasta bakımı deneyimi.' : 'Faculty of Dentistry — clinical education and patient care experience.' },
    { k: tr ? 'Yaklaşım' : 'Approach', h: tr ? 'Açık iletişim' : 'Clear communication', p: tr ? 'Hasta sorularını, tedavi seçeneklerini ve sonraki adımları anlaşılır kılmaya odaklanır.' : 'Making patient questions, treatment options and next steps easier to understand.' },
    { k: tr ? 'Klinik ortam' : 'Clinical setting', h: 'Vividenta Dental, Suadiye', p: tr ? 'Hastalarını İstanbul Kadıköy’de, Bağdat Caddesi üzerindeki Vividenta Dental Kliniği’nde kabul eder.' : 'Sees patients at Vividenta Dental Clinic on Bağdat Caddesi in Kadıköy, İstanbul.' },
  ];
  return (
    <>
      <PageHero eyebrow={c.about.eyebrow} title={tr ? 'Diş hekimliğinde sakin, kişisel bir yaklaşım.' : 'A calm, personal approach to dentistry.'} />
      <section className="sec">
        <div className="wrap two two--media">
          <div className="photo photo--fill"><Image src="/images/doctor/elif-rayman-clinical-treatment-02.jpg" alt={tr ? 'Diş Hekimi Elif Rayman beyaz önlüğüyle' : 'Dentist Elif Rayman in a white coat'} fill sizes="(max-width: 900px) 90vw, 40vw" priority /></div>
          <div className="stack">
            <div className="kicker" data-reveal><span>{properNames(tr ? 'Elif Rayman / Diş Hekimi' : 'Elif Rayman / Dentist')}</span></div>
            <Title text={tr ? 'Kişisel biyografi' : 'Personal biography'} className="h-xl" />
            <p className="big-p" data-reveal>{c.about.text}</p>
            <p data-reveal>{c.about.philosophy}</p>
            <Link className="ulink" href={`/${locale}/contact`}>{c.actions.request} <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>
      <section className="sec sec--line">
        <div className="wrap">
          <div className="kicker" data-reveal><span>{tr ? 'Eğitim ve klinik yolculuk' : 'Education & clinical journey'}</span></div>
          <Title text={tr ? 'Her şeyin başladığı yer.' : 'Where it all began.'} className="h-xxl" />
          <div className="cards3">
            {timeline.map((t, i) => <div className="card" key={t.h} data-reveal data-delay={i * 0.1}><strong className="num">{t.k}</strong><h3>{t.h}</h3><p>{t.p}</p></div>)}
          </div>
        </div>
      </section>
      <CTASection locale={locale} />
    </>
  );
}
