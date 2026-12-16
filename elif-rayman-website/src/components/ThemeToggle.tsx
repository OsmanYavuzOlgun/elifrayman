'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import { useTx } from '@/i18n/client';
import type { Locale } from '@/i18n/config';
import type { ComponentType } from 'react';

export const ThemeToggle: ComponentType<{ locale: Locale }> = () => {
  const [theme, setTheme] = useTheme();
  const tx = useTx();
  const label =
    theme === 'light'
      ? tx('Switch to dark theme', 'Koyu temaya geç')
      : tx('Switch to light theme', 'Açık temaya geç');
  return (
    <button
      className="hd__theme"
      onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      aria-label={label}
      title={label}
    >
      <Moon size={16} className="ico-light" />
      <Sun size={16} className="ico-dark" />
    </button>
  );
};
