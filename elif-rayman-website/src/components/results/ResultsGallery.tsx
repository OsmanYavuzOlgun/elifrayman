'use client';

import { useState } from 'react';
import type { Locale } from '@/i18n/config';
import { useInLocale } from '@/i18n/client';
import { resultCategories, results, resultsCopy } from '@/lib/results';
import type { ResultCategory } from '@/lib/results';
import { ResultCard } from '@/components/results/ResultCard';

export function ResultsGallery({ locale }: { locale: Locale }) {
  const inL = useInLocale();
  const t = inL(resultsCopy);
  const [cat, setCat] = useState<ResultCategory | 'all'>('all');
  const cats = (Object.keys(resultCategories) as ResultCategory[]).filter((k) =>
    results.some((r) => r.cat === k),
  );
  const list = cat === 'all' ? results : results.filter((r) => r.cat === cat);
  return (
    <>
      <div className="rfilter" role="group" aria-label={t.eyebrow} data-reveal>
        {(['all', ...cats] as const).map((k) => {
          const n = k === 'all' ? results.length : results.filter((r) => r.cat === k).length;
          return (
            <button
              key={k}
              type="button"
              className="chip"
              aria-pressed={cat === k}
              onClick={() => setCat(k)}
            >
              {k === 'all' ? t.all : inL(resultCategories[k])} <sup>{n}</sup>
            </button>
          );
        })}
      </div>
      <div className="rgrid">
        {list.map((c) => (
          <ResultCard key={c.id} c={c} locale={locale} />
        ))}
      </div>
    </>
  );
}
