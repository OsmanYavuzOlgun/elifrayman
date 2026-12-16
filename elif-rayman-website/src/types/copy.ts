import type { copy } from '@/lib/copy';

type Translated<T> = T extends string
  ? string
  : T extends readonly (infer Item)[]
    ? readonly Translated<Item>[]
    : T extends object
      ? { [Key in keyof T]: Translated<T[Key]> }
      : T;

export type SiteCopy = Translated<typeof copy.en>;
