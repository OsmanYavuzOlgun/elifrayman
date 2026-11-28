'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Building2, Menu, MessageCircle, Phone, X, type LucideProps } from 'lucide-react';
import { type Locale, getCopy } from '@/lib/content';
import { WA_OPEN } from './ContactWidget';
import { ThemeSwitch } from './ThemeToggle';

/** Line tooth icon drawn to match lucide's 24px / round-cap style. */
function Tooth({ size = 24, strokeWidth = 2 }: LucideProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7.5 3C5 3 3.5 5 3.5 7.6c0 2.2.9 3.6 1.6 5.2.7 1.6.9 3.6 1.3 5.6.4 2 1 3.1 1.9 3.1 1.3 0 1.5-1.9 1.9-3.9.3-1.4.9-2.6 1.8-2.6s1.5 1.2 1.8 2.6c.4 2 .6 3.9 1.9 3.9.9 0 1.5-1.1 1.9-3.1.4-2 .6-4 1.3-5.6.7-1.6 1.6-3 1.6-5.2C20.5 5 19 3 16.5 3c-1.9 0-2.9 1.1-4.5 1.1S9.4 3 7.5 3Z" />
    </svg>
  );
}

export const MENU_TOGGLE = 'menu:toggle';
export const MENU_STATE = 'menu:state';

/**
 * Floating app-style dock for phones/tablets (the top header is hidden there).
 * Row 1: menu, shortcuts, WhatsApp on the far right. Row 2: language · name · theme.
 */
export function MobileBar({ locale }: { locale: Locale }) {
  const c = getCopy(locale);
  const tr = locale === 'tr';
  const path = usePathname() || '';
  const base = `/${locale}`;
  const other = tr ? 'en' : 'tr';
  const switchHref = path.startsWith(base) ? `/${other}${path.slice(3)}` : `/${other}`;
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const on = (e: Event) => setMenuOpen((e as CustomEvent<boolean>).detail);
    window.addEventListener(MENU_STATE, on);
    return () => window.removeEventListener(MENU_STATE, on);
  }, []);

  const links = [
    { href: `${base}/treatments`, label: c.nav.treatments, icon: Tooth },
    { href: `${base}/clinic`, label: c.nav.clinic, icon: Building2 },
    { href: `${base}/contact`, label: c.nav.contact, icon: Phone },
  ];

  return (
    <nav className="dock" aria-label={tr ? 'Hızlı menü' : 'Quick menu'}>
      <div className="dock__row">
        <button className="dock__item" data-active={menuOpen} onClick={() => window.dispatchEvent(new Event(MENU_TOGGLE))} aria-expanded={menuOpen} aria-controls="menu">
          {menuOpen ? <X size={20} strokeWidth={1.6} /> : <Menu size={20} strokeWidth={1.6} />}
          <span>{menuOpen ? (tr ? 'Kapat' : 'Close') : (tr ? 'Menü' : 'Menu')}</span>
        </button>
        {links.map((it) => {
          const active = !menuOpen && path.startsWith(it.href);
          return (
            <Link key={it.href} href={it.href} className="dock__item" data-active={active} aria-current={active ? 'page' : undefined}>
              <it.icon size={20} strokeWidth={1.6} />
              <span>{it.label}</span>
            </Link>
          );
        })}
        <button className="dock__wa" onClick={() => window.dispatchEvent(new Event(WA_OPEN))}>
          <MessageCircle size={20} strokeWidth={1.8} />
          <span>WhatsApp</span>
        </button>
      </div>
      <div className="dock__foot">
        <Link className="dock__lang" href={switchHref} hrefLang={other} aria-label={tr ? 'Switch to English' : 'Türkçeye geç'}>{other.toUpperCase()}</Link>
        <Link className="dock__brand" href={base} lang="tr">Elif Rayman</Link>
        <ThemeSwitch locale={locale} />
      </div>
    </nav>
  );
}
