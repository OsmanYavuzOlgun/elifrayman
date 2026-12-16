'use client';

import { createContext, useContext, useMemo } from 'react';
import { pick, localize, type Dict, type Locale } from './config';
import { copy } from '@/lib/copy';
import type { SiteCopy } from '@/types/copy';

const Ctx = createContext<{ locale: Locale; dict: Dict }>({ locale: 'en', dict: {} });

/** Only the short UI dictionary of the current language is sent to the browser. */
export function I18nProvider({
  locale,
  dict,
  children,
}: {
  locale: Locale;
  dict: Dict;
  children: React.ReactNode;
}) {
  const v = useMemo(() => ({ locale, dict }), [locale, dict]);
  return <Ctx.Provider value={v}>{children}</Ctx.Provider>;
}

export function useTx() {
  const { locale, dict } = useContext(Ctx);
  return (en: string, tr?: string) => pick(locale, dict, en, tr);
}

export function useInLocale() {
  const { locale, dict } = useContext(Ctx);
  return <R extends { en: unknown; tr: unknown }>(rec: R): R['en'] =>
    locale === 'tr' ? (rec.tr as R['en']) : locale === 'en' ? rec.en : localize(rec.en, dict);
}

/** Site copy for client components (strings missing from the UI dictionary stay in English). */
export function useCopy(): SiteCopy {
  const { locale, dict } = useContext(Ctx);
  return useMemo(
    () => (locale === 'tr' ? copy.tr : locale === 'en' ? copy.en : localize(copy.en, dict)),
    [locale, dict],
  );
}
export function useLocale() {
  return useContext(Ctx).locale;
}
