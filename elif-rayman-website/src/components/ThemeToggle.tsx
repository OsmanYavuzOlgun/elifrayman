'use client';
import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';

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
export function ThemeToggle({ locale }: { locale: 'en' | 'tr' }) {
  const [theme, setTheme] = useTheme();
  const tr = locale === 'tr';
  const label = theme === 'light' ? (tr ? 'Koyu temaya geç' : 'Switch to dark theme') : (tr ? 'Açık temaya geç' : 'Switch to light theme');
  return (
    <button className="hd__theme" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} aria-label={label} title={label}>
      <Moon size={16} className="ico-light" /><Sun size={16} className="ico-dark" />
    </button>
  );
}

/** Minimal segmented sun/moon switch (mobile bar). */
export function ThemeSwitch({ locale }: { locale: 'en' | 'tr' }) {
  const [theme, setTheme] = useTheme();
  const tr = locale === 'tr';
  return (
    // One switch: tapping anywhere flips the theme; the knob slides to the active side.
    <button className="tswitch" role="switch" aria-checked={theme === 'dark'} aria-label={tr ? 'Koyu tema' : 'Dark theme'}
      onClick={() => setTheme(document.documentElement.dataset.theme === 'light' ? 'dark' : 'light')}>
      <span className="tswitch__knob" aria-hidden="true" />
      <Sun size={12} data-v="light" aria-hidden="true" />
      <Moon size={12} data-v="dark" aria-hidden="true" />
    </button>
  );
}
