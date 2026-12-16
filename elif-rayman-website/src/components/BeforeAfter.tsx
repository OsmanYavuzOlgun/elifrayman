'use client';

import Image from 'next/image';
import { useInLocale } from '@/i18n/client';
import { resultsCopy } from '@/lib/results';
import { useBeforeAfter } from '@/hooks/useBeforeAfter';
import type { BeforeAfterProps } from '@/types/beforeAfter';

export function BeforeAfter({
  before,
  after,
  altBefore,
  altAfter,
  auto = 'loop',
  sizes = '(max-width: 900px) 100vw, 60vw',
  priority,
  className,
  onInteract,
}: BeforeAfterProps) {
  const t = useInLocale()(resultsCopy);
  const { root, knob, onKey } = useBeforeAfter(auto, onInteract);

  return (
    <div ref={root} className={`ba ${className ?? ''}`} style={{ ['--pos' as string]: '50%' }}>
      <div className="ba__layer ba__layer--after">
        <Image
          src={after}
          alt={altAfter}
          fill
          sizes={sizes}
          priority={priority}
          draggable={false}
        />
      </div>
      <div className="ba__layer ba__layer--before">
        <Image
          src={before}
          alt={altBefore}
          fill
          sizes={sizes}
          priority={priority}
          draggable={false}
        />
      </div>
      <span className="ba__tag ba__tag--before" aria-hidden="true">
        {t.before}
      </span>
      <span className="ba__tag ba__tag--after" aria-hidden="true">
        {t.after}
      </span>
      <div className="ba__line" aria-hidden="true" />
      <div
        ref={knob}
        className="ba__knob"
        role="slider"
        tabIndex={0}
        aria-label={t.handle}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={50}
        aria-valuetext={`${t.before} / ${t.after}`}
        onKeyDown={onKey}
      >
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path
            d="M9.5 6.5 4 12l5.5 5.5M14.5 6.5 20 12l-5.5 5.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <span className="ba__hint" aria-hidden="true">
        {t.drag}
      </span>
    </div>
  );
}
