export type TreatmentSlug = 'smile-design' | 'dental-implants' | 'veneers' | 'preventive-care';

export const treatmentSlugs: TreatmentSlug[] = [
  'smile-design',
  'dental-implants',
  'veneers',
  'preventive-care',
];

export function isTreatmentSlug(value: string): value is TreatmentSlug {
  return treatmentSlugs.some((slug) => slug === value);
}
