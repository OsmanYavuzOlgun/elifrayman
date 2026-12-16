import {
  Bodoni_Moda,
  Manrope,
  JetBrains_Mono,
  Playfair_Display,
  Noto_Naskh_Arabic,
  Vazirmatn,
} from 'next/font/google';

const display = Bodoni_Moda({
  subsets: ['latin', 'latin-ext'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});
const sans = Manrope({ subsets: ['latin', 'latin-ext'], variable: '--font-sans', display: 'swap' });
const mono = JetBrains_Mono({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-mono',
  display: 'swap',
  weight: ['400', '500'],
});
/* Script-specific companions; not preloaded, the browser only fetches them when those glyphs appear. */
const displayCyr = Playfair_Display({
  subsets: ['cyrillic'],
  style: ['normal', 'italic'],
  variable: '--font-display-cyr',
  display: 'swap',
  preload: false,
});
const sansCyr = Manrope({
  subsets: ['cyrillic'],
  variable: '--font-sans-cyr',
  display: 'swap',
  preload: false,
});
const monoCyr = JetBrains_Mono({
  subsets: ['cyrillic'],
  variable: '--font-mono-cyr',
  display: 'swap',
  weight: ['400', '500'],
  preload: false,
});
const displayAr = Noto_Naskh_Arabic({
  subsets: ['arabic'],
  variable: '--font-display-ar',
  display: 'swap',
  weight: ['400', '500', '600'],
  preload: false,
});
const sansAr = Vazirmatn({
  subsets: ['arabic'],
  variable: '--font-sans-ar',
  display: 'swap',
  preload: false,
});
export const fontVars = [display, sans, mono, displayCyr, sansCyr, monoCyr, displayAr, sansAr]
  .map((f) => f.variable)
  .join(' ');
