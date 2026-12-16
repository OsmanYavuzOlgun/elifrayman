import type { TreatmentSlug } from '@/lib/treatmentIds';

export type ResultCategory = 'smile' | 'restorative' | 'hygiene' | 'gap';

export type ResultCase = {
  id: string;
  cat: ResultCategory;
  /** Treatment page(s) this case illustrates. */
  treatments: TreatmentSlug[];
  /** Topic key pre-selected in the enquiry form. */
  topic: TreatmentSlug | 'other';
  /** Photo dates printed on the original images, when present. */
  dates?: { before?: string; after?: string };
  view: { tr: string; en: string };
};
