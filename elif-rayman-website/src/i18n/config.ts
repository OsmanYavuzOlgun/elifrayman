/**
 * Site languages. English and Turkish are written by hand; every other language is a phrase
 * dictionary (i18n/phrases/<code>.ui.json + <code>.content.json) keyed by the English source text.
 */
export const locales = [
  'en',
  'tr',
  'de',
  'fr',
  'es',
  'it',
  'nl',
  'pl',
  'ro',
  'ru',
  'uk',
  'ar',
  'fa',
] as const;
export type Locale = (typeof locales)[number];
export type DictLocale = Exclude<Locale, 'en' | 'tr'>;

export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);

export const localeInfo: Record<
  Locale,
  { name: string; english: string; dir: 'ltr' | 'rtl'; og: string }
> = {
  en: { name: 'English', english: 'English', dir: 'ltr', og: 'en_GB' },
  tr: { name: 'Türkçe', english: 'Turkish', dir: 'ltr', og: 'tr_TR' },
  de: { name: 'Deutsch', english: 'German', dir: 'ltr', og: 'de_DE' },
  fr: { name: 'Français', english: 'French', dir: 'ltr', og: 'fr_FR' },
  es: { name: 'Español', english: 'Spanish', dir: 'ltr', og: 'es_ES' },
  it: { name: 'Italiano', english: 'Italian', dir: 'ltr', og: 'it_IT' },
  nl: { name: 'Nederlands', english: 'Dutch', dir: 'ltr', og: 'nl_NL' },
  pl: { name: 'Polski', english: 'Polish', dir: 'ltr', og: 'pl_PL' },
  ro: { name: 'Română', english: 'Romanian', dir: 'ltr', og: 'ro_RO' },
  ru: { name: 'Русский', english: 'Russian', dir: 'ltr', og: 'ru_RU' },
  uk: { name: 'Українська', english: 'Ukrainian', dir: 'ltr', og: 'uk_UA' },
  ar: { name: 'العربية', english: 'Arabic', dir: 'rtl', og: 'ar_AR' },
  fa: { name: 'فارسی', english: 'Persian', dir: 'rtl', og: 'fa_IR' },
};

export type Dict = Record<string, string>;

/** Pick the right text: hand-written TR / EN, otherwise the dictionary entry for the English source. */
export function pick(locale: Locale, dict: Dict | undefined, en: string, tr?: string): string {
  if (locale === 'tr' && tr !== undefined) return tr;
  if (locale === 'en' || locale === 'tr') return en;
  return dict?.[en] ?? en;
}

/** Deep-translate every string in an English object through a dictionary (functions / JSX kept). */
export function localize<T>(value: T, dict: Dict): T {
  if (typeof value === 'string') return (dict[value] ?? value) as T;
  if (Array.isArray(value)) return value.map((v) => localize(v, dict)) as T;
  if (value && typeof value === 'object' && Object.getPrototypeOf(value) === Object.prototype) {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) out[k] = localize(v, dict);
    return out as T;
  }
  return value;
}
