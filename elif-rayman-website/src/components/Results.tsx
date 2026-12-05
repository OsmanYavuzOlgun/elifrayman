'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Locale } from '@/i18n/config';
import { useInLocale } from '@/i18n/client';
import { BeforeAfter } from '@/components/BeforeAfter';
import { featuredIds, resultAlt, resultCategories, results, resultsCopy, resultSrc, type ResultCase, type ResultCategory } from '@/lib/results';

const byId = (id: string) => results.find((c) => c.id === id)!;

function Meta({ c, locale, compact }: { c: ResultCase; locale: Locale; compact?: boolean }) {
  const inL = useInLocale(); const t = inL(resultsCopy);
  const d = c.dates;
  return (
    <div className={`rmeta ${compact ? 'rmeta--compact' : ''}`}>
      <span className="rmeta__n"><small>{t.case}</small>{c.id.replace(/[ab]$/, '')}</span>
      <div className="rmeta__txt">
        <strong>{inL(resultCategories[c.cat])}</strong>
        <span>
          {inL(c.view)}
          {d && (d.before || d.after) && <> · <time>{d.before ? `${d.before} → ${d.after}` : d.after}</time></>}
        </span>
      </div>
    </div>
  );
}

/** Home-page showcase: one large comparison, cases rotate on a timer until the visitor takes over. */
export function ResultsShowcase({ locale }: { locale: Locale }) {
  const inL = useInLocale(); const t = inL(resultsCopy);
  const cases = featuredIds.map(byId);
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

  const pick = (k: number) => { setPlaying(false); setI(k); };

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
          {(() => { const n = resultSrc(cases[(i + 1) % cases.length].id); return <><Image src={n.before} alt="" fill sizes="(max-width: 900px) 100vw, 64vw" loading="eager" /><Image src={n.after} alt="" fill sizes="(max-width: 900px) 100vw, 64vw" loading="eager" /></>; })()}
        </div>
        <div className="rs__bar">
          <Meta c={c} locale={locale} />
          <Link className="ulink" href={`/${locale}/contact?topic=${c.topic}`}>{t.ask} <ArrowUpRight size={15} /></Link>
        </div>
      </div>
      <ol className="rs__list" aria-label={t.eyebrow}>
        {cases.map((cc, k) => (
          <li key={cc.id}>
            <button type="button" className="rs__thumb" data-active={k === i} aria-pressed={k === i} onClick={() => pick(k)}>
              <span className="rs__img"><Image src={resultSrc(cc.id).after} alt="" fill sizes="120px" /></span>
              <span className="rs__label">
                <small>{t.case} {cc.id.replace(/[ab]$/, '')}</small>
                <b>{inL(resultCategories[cc.cat])}</b>
              </span>
              {k === i && <span className="rs__progress" aria-hidden="true" onAnimationEnd={() => setI((x) => (x + 1) % cases.length)} />}
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Results page: filterable grid; each comparison glides once when it scrolls into view. */
export function ResultsGallery({ locale }: { locale: Locale }) {
  const inL = useInLocale(); const t = inL(resultsCopy);
  const [cat, setCat] = useState<ResultCategory | 'all'>('all');
  const cats = (Object.keys(resultCategories) as ResultCategory[]).filter((k) => results.some((r) => r.cat === k));
  const list = cat === 'all' ? results : results.filter((r) => r.cat === cat);
  return (
    <>
      <div className="rfilter" role="group" aria-label={t.eyebrow} data-reveal>
        {(['all', ...cats] as const).map((k) => {
          const n = k === 'all' ? results.length : results.filter((r) => r.cat === k).length;
          return (
            <button key={k} type="button" className="chip" aria-pressed={cat === k} onClick={() => setCat(k)}>
              {k === 'all' ? t.all : inL(resultCategories[k])} <sup>{n}</sup>
            </button>
          );
        })}
      </div>
      <div className="rgrid">
        {list.map((c) => <ResultCard key={c.id} c={c} locale={locale} />)}
      </div>
    </>
  );
}

export function ResultCard({ c, locale }: { c: ResultCase; locale: Locale }) {
  const inL = useInLocale(); const t = inL(resultsCopy);
  const src = resultSrc(c.id);
  const alt = resultAlt(c, inL(resultCategories[c.cat]), t);
  return (
    <figure className="rcard">
      <BeforeAfter before={src.before} after={src.after} altBefore={alt.before} altAfter={alt.after} locale={locale} auto="once" sizes="(max-width: 900px) 100vw, 46vw" />
      <figcaption>
        <Meta c={c} locale={locale} compact />
        <Link className="rcard__ask" href={`/${locale}/contact?topic=${c.topic}`} aria-label={`${t.ask}: ${inL(resultCategories[c.cat])}`}><ArrowUpRight size={18} /></Link>
      </figcaption>
    </figure>
  );
}
