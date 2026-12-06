'use client';
import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useTx } from '@/i18n/client';
import type { Locale } from '@/i18n/config';

type Theme = 'dark' | 'light';
const EVT = 'theme:change';

/** Shared theme state: follows the OS until the visitor picks one (stored in localStorage). */
function useTheme() {
  // Visuals come from html[data-theme] in CSS; this state only drives aria + clicks.
  const [theme, setThemeState] = useState<Theme | null>(null);
  useEffect(() => {
    setThemeState((document.documentElement.dataset.theme as Theme) || 'dark');
    const mq = matchMedia('(prefers-color-scheme: light)');
    const onOs = () => {
      if (localStorage.getItem('theme')) return;
      const next: Theme = mq.matches ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      window.dispatchEvent(new Event(EVT));
    };
    const sync = () => setThemeState(document.documentElement.dataset.theme as Theme);
    mq.addEventListener('change', onOs);
    window.addEventListener(EVT, sync);
    return () => { mq.removeEventListener('change', onOs); window.removeEventListener(EVT, sync); };
  }, []);
  const setTheme = (next: Theme) => {
    document.documentElement.dataset.theme = next;
    localStorage.setItem('theme', next);
    window.dispatchEvent(new Event(EVT));
  };
  return [theme, setTheme] as const;
}

/** Round icon button (desktop header). */
export function ThemeToggle({ locale }: { locale: Locale }) {
  const [theme, setTheme] = useTheme();
  const tr = locale === 'tr'; const tx = useTx();
  const label = theme === 'light' ? (tx('Switch to dark theme', 'Koyu temaya geç')) : (tx('Switch to light theme', 'Açık temaya geç'));
  return (
    <button className="hd__theme" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} aria-label={label} title={label}>
      <Moon size={16} className="ico-light" /><Sun size={16} className="ico-dark" />
    </button>
  );
}

/** Minimal segmented sun/moon switch (mobile bar). */
export function ThemeSwitch({ locale }: { locale: Locale }) {
  const [theme, setTheme] = useTheme();
  const tr = locale === 'tr'; const tx = useTx();
  return (
    // One switch: tapping anywhere flips the theme; the knob slides to the active side.
    <button className="tswitch" role="switch" aria-checked={theme === 'dark'} aria-label={tx('Dark theme', 'Koyu tema')}
      onClick={() => setTheme(document.documentElement.dataset.theme === 'light' ? 'dark' : 'light')}>
      <span className="tswitch__knob" aria-hidden="true" />
      <Sun size={12} data-v="light" aria-hidden="true" />
      <Moon size={12} data-v="dark" aria-hidden="true" />
    </button>
  );
}
