import type { Metadata } from 'next';
import { metaFor } from '@/lib/pageMeta';
export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> { const { locale } = await params; return metaFor(locale, '/treatments'); }
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PageHero, CTASection } from '@/components/SiteSections';
import { getCopy, type Locale } from '@/lib/content';
import { txFor } from '@/i18n/server';

export default async function TreatmentsPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params; const c = getCopy(locale); const tr = locale === 'tr'; const tx = txFor(locale);
  const slugs = ['smile-design', 'dental-implants', 'veneers', 'preventive-care'];
  return (
    <>
      <PageHero eyebrow={c.treatments.eyebrow} title={tx('Clear information about dental treatments.', 'Diş tedavileri hakkında net bilgiler.')} lead={c.treatments.text} />
      <section className="sec sec--tight">
        <div className="wrap idx">
          {c.treatments.list.map((item, i) => (
            <Link className="idx__row" href={`/${locale}/treatments/${slugs[i]}`} key={slugs[i]} data-reveal data-delay={i * 0.06} data-cursor={c.actions.learn}>
              <em>{String(i + 1).padStart(2, '0')}</em><h3>{item.title}</h3><p>{item.body}</p><ArrowUpRight size={28} />
            </Link>
          ))}
        </div>
      </section>
      <CTASection locale={locale} />
    </>
  );
}
