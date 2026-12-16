'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Locale } from '@/i18n/config';
import { useInLocale } from '@/i18n/client';
import { BeforeAfter } from '@/components/BeforeAfter';
import {
  featuredIds,
  resultAlt,
  resultCategories,
  resultsCopy,
  resultSrc,
  resultById,
} from '@/lib/results';
import { ResultMeta } from '@/components/results/ResultMeta';

export function ResultsShowcase({ locale }: { locale: Locale }) {
  const inL = useInLocale();
  const t = inL(resultsCopy);
  const cases = featuredIds.map(resultById);
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [inView, setInView] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const c = cases[i];
  const src = resultSrc(c.id);
  const alt = resultAlt(c, inL(resultCategories[c.cat]), t);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const pick = (k: number) => {
    setPlaying(false);
    setI(k);
  };

  return (
    <div ref={wrap} className="rs" data-playing={playing && inView}>
      <div className="rs__stage" data-reveal>
        <BeforeAfter
          key={c.id}
          className="ba--stage"
          before={src.before}
          after={src.after}
          altBefore={alt.before}
          altAfter={alt.after}
          locale={locale}
          auto="loop"
          sizes="(max-width: 900px) 100vw, 64vw"
          onInteract={() => setPlaying(false)}
        />
        {/* Next case, preloaded with the same srcset so the switch is instant. */}
        <div className="rs__preload" aria-hidden="true">
          {(() => {
            const n = resultSrc(cases[(i + 1) % cases.length].id);
            return (
              <>
                <Image
                  src={n.before}
                  alt=""
                  fill
                  sizes="(max-width: 900px) 100vw, 64vw"
                  loading="eager"
                />
                <Image
                  src={n.after}
                  alt=""
                  fill
                  sizes="(max-width: 900px) 100vw, 64vw"
                  loading="eager"
                />
              </>
            );
          })()}
        </div>
        <div className="rs__bar">
          <ResultMeta c={c} locale={locale} />
          <Link className="ulink" href={`/${locale}/contact?topic=${c.topic}`}>
            {t.ask} <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
      <ol className="rs__list" aria-label={t.eyebrow}>
        {cases.map((cc, k) => (
          <li key={cc.id}>
            <button
              type="button"
              className="rs__thumb"
              data-active={k === i}
              aria-pressed={k === i}
              onClick={() => pick(k)}
            >
              <span className="rs__img">
                <Image src={resultSrc(cc.id).after} alt="" fill sizes="120px" />
              </span>
              <span className="rs__label">
                <small>
                  {t.case} {cc.id.replace(/[ab]$/, '')}
                </small>
                <b>{inL(resultCategories[cc.cat])}</b>
              </span>
              {k === i && (
                <span
                  className="rs__progress"
                  aria-hidden="true"
                  onAnimationEnd={() => setI((x) => (x + 1) % cases.length)}
                />
              )}
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
