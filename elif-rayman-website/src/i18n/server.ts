import { pick, localize, type Dict, type Locale } from './config';
import { ui, content } from './dictionaries';

const merged = new Map<Locale, Dict>();
export function dictFor(locale: Locale): Dict {
  if (locale === 'en' || locale === 'tr') return {};
  let d = merged.get(locale);
  if (!d) {
    d = { ...content[locale], ...ui[locale] };
    merged.set(locale, d);
  }
  return d;
}
export const uiDictFor = (locale: Locale): Dict =>
  locale === 'en' || locale === 'tr' ? {} : ui[locale];

/** tx('English', 'Türkçe') → text in the page language. */
export const txFor = (locale: Locale) => (en: string, tr?: string) =>
  pick(locale, dictFor(locale), en, tr);

/** Localized copy of an { en, tr } record for any language. */
export function inLocale<R extends { en: unknown; tr: unknown }>(rec: R, locale: Locale): R['en'] {
  if (locale === 'tr') return rec.tr as R['en'];
  if (locale === 'en') return rec.en;
  return localize(rec.en, dictFor(locale));
}
