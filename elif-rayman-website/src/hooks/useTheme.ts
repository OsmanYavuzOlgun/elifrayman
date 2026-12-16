'use client';

import { useEffect, useState } from 'react';

type Theme = 'dark' | 'light';
const EVT = 'theme:change';

/** Shared theme state: follows the OS until the visitor picks one (stored in localStorage). */
export function useTheme() {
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
    return () => {
      mq.removeEventListener('change', onOs);
      window.removeEventListener(EVT, sync);
    };
  }, []);
  const setTheme = (next: Theme) => {
    document.documentElement.dataset.theme = next;
    localStorage.setItem('theme', next);
    window.dispatchEvent(new Event(EVT));
  };
  return [theme, setTheme] as const;
}
