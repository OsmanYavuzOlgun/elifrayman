import { Fragment, type ReactNode } from 'react';

/**
 * Turkish proper names must keep their dotted capital İ when CSS uppercases them,
 * even on English pages ("ELİF", "TÜRKİYE"). Uppercasing follows the element's `lang`,
 * so these words are wrapped in lang="tr".
 */
const NAMES = /(Elif|Türkiye|Suadiye|Mahallesi|Caddesi|Kırıkkale|Kadıköy)/;

export function properNames(text: ReactNode): ReactNode {
  if (typeof text !== 'string') return text;
  const parts = text.split(NAMES);
  if (parts.length === 1) return text;
  return parts.map((p, i) =>
    i % 2 ? (
      <span lang="tr" key={i}>
        {p}
      </span>
    ) : (
      <Fragment key={i}>{p}</Fragment>
    ),
  );
}
