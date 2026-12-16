'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Locale } from '@/i18n/config';
import { useInLocale } from '@/i18n/client';
import { BeforeAfter } from '@/components/BeforeAfter';
import { resultAlt, resultCategories, resultsCopy, resultSrc } from '@/lib/results';
import type { ResultCase } from '@/lib/results';
import { ResultMeta } from '@/components/results/ResultMeta';

export function ResultCard({ c, locale }: { c: ResultCase; locale: Locale }) {
  const inL = useInLocale();
  const t = inL(resultsCopy);
  const src = resultSrc(c.id);
  const alt = resultAlt(c, inL(resultCategories[c.cat]), t);
  return (
    <figure className="rcard">
      <BeforeAfter
        before={src.before}
        after={src.after}
        altBefore={alt.before}
        altAfter={alt.after}
        locale={locale}
        auto="once"
        sizes="(max-width: 900px) 100vw, 46vw"
      />
      <figcaption>
        <ResultMeta c={c} locale={locale} compact />
        <Link
          className="rcard__ask"
          href={`/${locale}/contact?topic=${c.topic}`}
          aria-label={`${t.ask}: ${inL(resultCategories[c.cat])}`}
        >
          <ArrowUpRight size={18} />
        </Link>
      </figcaption>
    </figure>
  );
}
