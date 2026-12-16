import type { Metadata } from 'next';
import { metaFor } from '@/lib/pageMeta';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PageHero } from '@/components/shared/PageHero';
import { type Locale } from '@/lib/content';
import { txFor } from '@/i18n/server';
import { blogPosts } from '@/lib/blog';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return metaFor(locale, '/blog');
}

export default async function BlogPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const tx = txFor(locale);
  const posts = blogPosts(locale);
  return (
    <>
      <PageHero
        eyebrow={`Blog / ${tx('Patient education', 'Hasta eğitimi')}`}
        title={tx('A clearer way to understand your smile.', 'Gülüşünüzü daha iyi anlamak için.')}
        lead={tx(
          'Educational content to help you prepare better questions. It does not replace clinical assessment.',
          'Tüm içerikler klinik değerlendirme yerine geçmeyen eğitim amaçlı bilgiler olarak hazırlanır.',
        )}
      />
      <section className="sec sec--tight">
        <div className="wrap posts">
          {posts.map((p, i) => (
            <article className="post" key={p.title} data-reveal data-delay={i * 0.1}>
              <div className="post__img">
                <Image src={p.image} alt={p.title} fill sizes="(max-width: 900px) 90vw, 30vw" />
              </div>
              <span className="kicker">
                <b>{String(i + 1).padStart(2, '0')}</b>
                <span>{tx('Patient education', 'Hasta eğitimi')}</span>
              </span>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
              <Link className="ulink" href={`/${locale}/contact`}>
                {tx('Request information', 'Bilgi talep edin')} <ArrowUpRight size={16} />
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
