import { copy } from './copy';
import { inLocale } from '@/i18n/server';
import { isLocale } from '@/i18n/config';
import type { SiteCopy } from '@/types/copy';

export { locales, type Locale } from '@/i18n/config';
export { copy };

const cache = new Map<string, SiteCopy>();
/** Site copy in any language (server only; client components use useCopy()). */
export function getCopy(locale: string): SiteCopy {
  const l = isLocale(locale) ? locale : 'en';
  let c = cache.get(l);
  if (!c) {
    c = inLocale(copy, l);
    cache.set(l, c);
  }
  return c;
}
