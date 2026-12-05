import { copy } from './copy';
import { inLocale } from '@/i18n/server';
import type { Locale } from '@/i18n/config';

export { locales, type Locale } from '@/i18n/config';
export { copy };

type Copy = (typeof copy)['en'];
const cache = new Map<string, Copy>();
/** Site copy in any language (server only; client components use useCopy()). */
export function getCopy(locale: string): Copy {
  const l = locale as Locale;
  let c = cache.get(l);
  if (!c) { c = inLocale(copy as unknown as { en: Copy; tr: Copy }, l); cache.set(l, c); }
  return c;
}
