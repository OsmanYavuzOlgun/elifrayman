export type TreatmentContent = {
  title: string;
  metaTitle: string;
  metaDescription: string;
  lead: string;
  overview: string[];
  suitableFor: string[];
  steps: { title: string; body: string }[];
  facts: { label: string; value: string }[];
  aftercare: string[];
  considerations: string[];
  faqs: { q: string; a: string }[];
};
