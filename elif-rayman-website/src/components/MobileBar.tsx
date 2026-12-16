'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Building2, Menu, MessageCircle, Phone, X } from 'lucide-react';
import type { Locale } from '@/i18n/config';
import { useCopy, useTx } from '@/i18n/client';
import { LangPicker } from './LangPicker';
import { WA_OPEN, MENU_TOGGLE, MENU_STATE } from '@/lib/events';
import { ThemeSwitch } from './ThemeSwitch';
import { ToothIcon } from '@/components/shared/ToothIcon';

/**
 * Floating app-style dock for phones/tablets (the top header is hidden there).
 * Row 1: menu, shortcuts, WhatsApp on the far right. Row 2: language · name · theme.
 */
export function MobileBar({ locale }: { locale: Locale }) {
  const c = useCopy();
  const tx = useTx();
  const path = usePathname() || '';
  const base = `/${locale}`;
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const on = (e: Event) => setMenuOpen((e as CustomEvent<boolean>).detail);
    window.addEventListener(MENU_STATE, on);
    return () => window.removeEventListener(MENU_STATE, on);
  }, []);

  const links = [
    { href: `${base}/treatments`, label: c.nav.treatments, icon: ToothIcon },
    { href: `${base}/clinic`, label: c.nav.clinic, icon: Building2 },
    { href: `${base}/contact`, label: c.nav.contact, icon: Phone },
  ];

  return (
    <nav className="dock" aria-label={tx('Quick menu', 'Hızlı menü')}>
      <div className="dock__row">
        <button
          className="dock__item"
          data-active={menuOpen}
          onClick={() => window.dispatchEvent(new Event(MENU_TOGGLE))}
          aria-expanded={menuOpen}
          aria-controls="menu"
        >
          {menuOpen ? <X size={20} strokeWidth={1.6} /> : <Menu size={20} strokeWidth={1.6} />}
          <span>{menuOpen ? tx('Close', 'Kapat') : tx('Menu', 'Menü')}</span>
        </button>
        {links.map((it) => {
          const active = !menuOpen && path.startsWith(it.href);
          return (
            <Link
              key={it.href}
              href={it.href}
              className="dock__item"
              data-active={active}
              aria-current={active ? 'page' : undefined}
            >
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
        <LangPicker locale={locale} variant="dock" />
        <Link className="dock__brand" href={base} lang="tr">
          Elif Rayman
        </Link>
        <ThemeSwitch locale={locale} />
      </div>
    </nav>
  );
}
