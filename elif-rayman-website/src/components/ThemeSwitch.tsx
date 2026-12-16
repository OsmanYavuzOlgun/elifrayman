'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import { useTx } from '@/i18n/client';
import type { Locale } from '@/i18n/config';
import type { ComponentType } from 'react';

export const ThemeSwitch: ComponentType<{ locale: Locale }> = () => {
  const [theme, setTheme] = useTheme();
  const tx = useTx();
  return (
    // One switch: tapping anywhere flips the theme; the knob slides to the active side.
    <button
      className="tswitch"
      role="switch"
      aria-checked={theme === 'dark'}
      aria-label={tx('Dark theme', 'Koyu tema')}
      onClick={() =>
        setTheme(document.documentElement.dataset.theme === 'light' ? 'dark' : 'light')
      }
    >
      <span className="tswitch__knob" aria-hidden="true" />
      <Sun size={12} data-v="light" aria-hidden="true" />
      <Moon size={12} data-v="dark" aria-hidden="true" />
    </button>
  );
};
