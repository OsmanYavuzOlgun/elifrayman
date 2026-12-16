'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import type { Locale } from '@/i18n/config';
import { useCopy, useTx } from '@/i18n/client';
import { LangPicker } from './LangPicker';
import { ThemeToggle } from './ThemeToggle';
import { MENU_STATE, MENU_TOGGLE, WA_OPEN } from '@/lib/events';
import { contactConfig, whatsappUrl } from '@/config/site';

export function Header({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname() || `/${locale}`;
  const c = useCopy();
  const tx = useTx();
  const links: [string, string][] = [
    ['', c.nav.home],
    ['/about', c.nav.about],
    ['/treatments', c.nav.treatments],
    ['/results', tx('Before & After', 'Önce & Sonra')],
    ['/dental-tourism', c.nav.tourism],
    ['/clinic', c.nav.clinic],
    ['/patient-journey', c.nav.journey],
    ['/contact', c.nav.contact],
  ];

  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  // The mobile dock opens/closes this menu; opening WhatsApp closes it.
  useEffect(() => {
    const toggle = () => setOpen((o) => !o);
    const close = () => setOpen(false);
    window.addEventListener(MENU_TOGGLE, toggle);
    window.addEventListener(WA_OPEN, close);
    return () => {
      window.removeEventListener(MENU_TOGGLE, toggle);
      window.removeEventListener(WA_OPEN, close);
    };
  }, []);
  useEffect(() => {
    window.dispatchEvent(new CustomEvent(MENU_STATE, { detail: open }));
  }, [open]);
  useEffect(() => {
    const lenis = window.__lenis;
    if (open) {
      lenis?.stop();
      document.documentElement.classList.add('menu-open');
    } else {
      lenis?.start();
      document.documentElement.classList.remove('menu-open');
    }
    const esc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  return (
    <>
      <header className="hd" data-scrolled={scrolled}>
        <Link
          className="hd__logo"
          href={`/${locale}`}
          aria-label={tx('Elif Rayman — home', 'Elif Rayman — ana sayfa')}
        >
          <span className="hd__name">
            <strong lang="tr">Elif Rayman</strong>
            <small>{tx('Dentistry & Dental Tourism', 'Diş Hekimliği & Sağlık Turizmi')}</small>
          </span>
        </Link>
        <div className="hd__tools">
          <Link className="hd__cta" href={`/${locale}/contact`}>
            <span>{c.actions.request}</span>
          </Link>
          <LangPicker locale={locale} variant="header" />
          <ThemeToggle locale={locale} />
          <button
            className="hd__burger"
            data-open={open}
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? tx('Close menu', 'Menüyü kapat') : tx('Open menu', 'Menüyü aç')}
          >
            <span className="hd__burger-label">
              {open ? tx('Close', 'Kapat') : tx('Menu', 'Menü')}
            </span>
            <span className="hd__burger-lines">
              <i />
              <i />
            </span>
          </button>
        </div>
      </header>

      <div id="menu" className="menu" data-open={open} aria-hidden={!open} inert={!open}>
        <div className="menu__bg" />
        <div className="menu__grid">
          <nav className="menu__links" aria-label={tx('Primary navigation', 'Ana menü')}>
            {links.map(([href, label], i) => (
              <Link key={href} href={`/${locale}${href}`} style={{ ['--i' as string]: i }}>
                <em>{String(i + 1).padStart(2, '0')}</em>
                <span>{label}</span>
              </Link>
            ))}
          </nav>
          <div className="menu__side">
            <div className="menu__info">
              <a href={`tel:${contactConfig.phone}`}>{contactConfig.phoneDisplay}</a>
              <a href={`mailto:${contactConfig.email}`}>{contactConfig.email}</a>
              <a href={whatsappUrl(locale)} target="_blank" rel="noreferrer">
                WhatsApp ↗
              </a>
              <a href={contactConfig.linkedin} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
