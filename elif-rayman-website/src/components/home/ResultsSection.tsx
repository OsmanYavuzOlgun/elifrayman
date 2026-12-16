import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Locale } from '@/i18n/config';
import { ResultsShowcase } from '@/components/results/ResultsShowcase';
import { resultsCopy } from '@/lib/results';
import { inLocale } from '@/i18n/server';
import { Title } from '@/components/shared/Title';
import { Kicker } from '@/components/shared/Kicker';

export function ResultsSection({ locale }: { locale: Locale }) {
  const t = inLocale(resultsCopy, locale);
  return (
    <section className="sec sec--results">
      <div className="wrap">
        <div className="head">
          <div>
            <Kicker>{t.eyebrow}</Kicker>
            <Title text={t.homeTitle} className="h-xl" />
          </div>
          <div className="head__side" data-reveal>
            <p className="lead">{t.homeText}</p>
            <Link className="ulink" href={`/${locale}/results`}>
              {t.seeAll} <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
        <ResultsShowcase locale={locale} />
      </div>
    </section>
  );
}
