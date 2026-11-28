import type { Metadata } from 'next';
import { metaFor } from '@/lib/pageMeta';
export async function generateMetadata({ params }: { params: Promise<{ locale: 'en' | 'tr' }> }): Promise<Metadata> { const { locale } = await params; return metaFor(locale, '/blog'); }
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PageHero } from '@/components/SiteSections';
import { imageConfig } from '@/config/site';
import { type Locale } from '@/lib/content';

export default async function BlogPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params; const tr = locale === 'tr';
  const posts = [
    { title: tr ? 'Türkiye’de diş tedavisi planlarken' : 'Planning dental care in Türkiye', body: tr ? 'Uluslararası hastalar için ilk sorulara sakin bir başlangıç.' : 'A calm starting point for international patients and their first questions.', image: imageConfig.tourism },
    { title: tr ? 'İlk diş hekimi görüşmesine hazırlanmak' : 'Preparing for your first dental consultation', body: tr ? 'Daha iyi sorular sormak ve seçeneklerinizi anlamak için küçük bir rehber.' : 'A small guide to asking better questions and understanding your options.', image: imageConfig.consultation },
    { title: tr ? 'Günlük ağız bakımı alışkanlıkları' : 'Everyday oral health habits', body: tr ? 'Ağız sağlığı hakkında eğitim amaçlı, pratik bilgiler.' : 'Practical, educational information about everyday oral health.', image: imageConfig.dailyOralHygiene },
  ];
  return (
    <>
      <PageHero eyebrow={`Blog / ${tr ? 'Hasta eğitimi' : 'Patient education'}`} title={tr ? 'Gülüşünüzü daha iyi anlamak için.' : 'A clearer way to understand your smile.'} lead={tr ? 'Tüm içerikler klinik değerlendirme yerine geçmeyen eğitim amaçlı bilgiler olarak hazırlanır.' : 'Educational content to help you prepare better questions. It does not replace clinical assessment.'} />
      <section className="sec sec--tight">
        <div className="wrap posts">
          {posts.map((p, i) => (
            <article className="post" key={p.title} data-reveal data-delay={i * 0.1}>
              <div className="post__img"><Image src={p.image} alt={p.title} fill sizes="(max-width: 900px) 90vw, 30vw" /></div>
              <span className="kicker"><b>{String(i + 1).padStart(2, '0')}</b><span>{tr ? 'Hasta eğitimi' : 'Patient education'}</span></span>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
              <Link className="ulink" href={`/${locale}/contact`}>{tr ? 'Bilgi talep edin' : 'Request information'} <ArrowUpRight size={16} /></Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
