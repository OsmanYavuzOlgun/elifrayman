'use client';

import type { Locale } from '@/i18n/config';
import { useInLocale } from '@/i18n/client';
import { resultCategories, resultsCopy } from '@/lib/results';
import type { ResultCase } from '@/lib/results';

export function ResultMeta({ c, compact }: { c: ResultCase; locale: Locale; compact?: boolean }) {
  const inL = useInLocale();
  const t = inL(resultsCopy);
  const d = c.dates;
  return (
    <div className={`rmeta ${compact ? 'rmeta--compact' : ''}`}>
      <span className="rmeta__n">
        <small>{t.case}</small>
        {c.id.replace(/[ab]$/, '')}
      </span>
      <div className="rmeta__txt">
        <strong>{inL(resultCategories[c.cat])}</strong>
        <span>
          {inL(c.view)}
          {d && (d.before || d.after) && (
            <>
              {' · '}
              <time>{d.before ? `${d.before} → ${d.after}` : d.after}</time>
            </>
          )}
        </span>
      </div>
    </div>
  );
}
