'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { type Locale, getCopy } from '@/lib/content';
import { ThemeToggle } from './ThemeToggle';
import { MENU_STATE, MENU_TOGGLE } from './MobileBar';
import { WA_OPEN } from './ContactWidget';
import { contactConfig, whatsappUrl } from '@/config/site';

type LenisLike = { stop: () => void; start: () => void };

export function Header({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname() || `/${locale}`;
  const c = getCopy(locale);
  const tr = locale === 'tr';
  const other = locale === 'en' ? 'tr' : 'en';
  const switchHref = pathname.startsWith(`/${locale}`) ? `/${other}${pathname.slice(3)}` : `/${other}`;
  const links: [string, string][] = [['', c.nav.home], ['/about', c.nav.about], ['/treatments', c.nav.treatments], ['/results', tr ? 'Önce & Sonra' : 'Before & After'], ['/dental-tourism', c.nav.tourism], ['/clinic', c.nav.clinic], ['/patient-journey', c.nav.journey], ['/contact', c.nav.contact]];

  useEffect(() => { setOpen(false); }, [pathname]);
  // The mobile dock opens/closes this menu; opening WhatsApp closes it.
  useEffect(() => {
    const toggle = () => setOpen((o) => !o);
    const close = () => setOpen(false);
    window.addEventListener(MENU_TOGGLE, toggle);
    window.addEventListener(WA_OPEN, close);
    return () => { window.removeEventListener(MENU_TOGGLE, toggle); window.removeEventListener(WA_OPEN, close); };
  }, []);
  useEffect(() => { window.dispatchEvent(new CustomEvent(MENU_STATE, { detail: open })); }, [open]);
  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
    if (open) { lenis?.stop(); document.documentElement.classList.add('menu-open'); }
    else { lenis?.start(); document.documentElement.classList.remove('menu-open'); }
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  return (
    <>
      <header className="hd" data-scrolled={scrolled}>
        <Link className="hd__logo" href={`/${locale}`} aria-label={tr ? 'Elif Rayman — ana sayfa' : 'Elif Rayman — home'}>
          <span className="hd__name"><strong lang="tr">Elif Rayman</strong><small>{locale === 'tr' ? 'Diş Hekimliği & Sağlık Turizmi' : 'Dentistry & Dental Tourism'}</small></span>
        </Link>
        <div className="hd__tools">
          <Link className="hd__cta" href={`/${locale}/contact`}><span>{c.actions.request}</span></Link>
          <Link className="hd__locale" href={switchHref} hrefLang={other}>{other.toUpperCase()}</Link>
          <ThemeToggle locale={locale} />
          <button className="hd__burger" data-open={open} onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label={open ? (tr ? 'Menüyü kapat' : 'Close menu') : (tr ? 'Menüyü aç' : 'Open menu')}>
            <span className="hd__burger-label">{open ? (tr ? 'Kapat' : 'Close') : (tr ? 'Menü' : 'Menu')}</span>
            <span className="hd__burger-lines"><i /><i /></span>
          </button>
        </div>
      </header>

      <div id="menu" className="menu" data-open={open} aria-hidden={!open} inert={!open}>
        <div className="menu__bg" />
        <div className="menu__grid">
          <nav className="menu__links" aria-label={tr ? 'Ana menü' : 'Primary navigation'}>
            {links.map(([href, label], i) => (
              <Link key={href} href={`/${locale}${href}`} style={{ ['--i' as string]: i }}>
                <em>{String(i + 1).padStart(2, '0')}</em><span>{label}</span>
              </Link>
            ))}
          </nav>
          <div className="menu__side">
            <div className="menu__info">
              <a href={`tel:${contactConfig.phone}`}>{contactConfig.phoneDisplay}</a>
              <a href={`mailto:${contactConfig.email}`}>{contactConfig.email}</a>
              <a href={whatsappUrl(locale)} target="_blank" rel="noreferrer">WhatsApp ↗</a>
              <a href={contactConfig.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
