'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { locales, localeInfo, type Locale } from '@/i18n/config';
import { useTx } from '@/i18n/client';

/** Language menu: a popover under the header button, a sheet above the mobile dock. */
export function LangPicker({ locale, variant }: { locale: Locale; variant: 'header' | 'dock' }) {
  const tx = useTx();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const path = usePathname() || `/${locale}`;
  const rest = path.split('/').slice(2).join('/');
  const hrefFor = (l: Locale) => `/${l}${rest ? `/${rest}` : ''}`;

  useEffect(() => {
    setOpen(false);
  }, [path]);
  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('pointerdown', away);
      document.removeEventListener('keydown', esc);
    };
  }, [open]);

  const label = tx('Choose language', 'Dil seçin');
  return (
    <div ref={root} className={`lang lang--${variant}`} data-open={open}>
      <button
        type="button"
        className={variant === 'header' ? 'hd__locale lang__btn' : 'dock__lang lang__btn'}
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={`${label}: ${localeInfo[locale].name}`}
        onClick={() => setOpen((o) => !o)}
      >
        {variant === 'header' && <Globe size={14} strokeWidth={1.6} aria-hidden="true" />}
        <span>{locale.toUpperCase()}</span>
        {variant === 'header' && (
          <ChevronDown size={13} strokeWidth={1.8} aria-hidden="true" className="lang__chev" />
        )}
      </button>
      <div className="lang__panel" role="menu" aria-label={label} hidden={!open}>
        <p className="lang__title">{label}</p>
        <ul>
          {locales.map((l) => (
            <li key={l} role="none">
              <Link
                role="menuitem"
                href={hrefFor(l)}
                hrefLang={l}
                className="lang__item"
                aria-current={l === locale ? 'true' : undefined}
                onClick={() => {
                  document.cookie = `lang=${l};path=/;max-age=31536000;samesite=lax`;
                  setOpen(false);
                }}
              >
                <span className="lang__name" lang={l} dir={localeInfo[l].dir}>
                  {localeInfo[l].name}
                </span>
                <span className="lang__code">
                  {l === locale ? <Check size={14} strokeWidth={2} /> : l.toUpperCase()}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
