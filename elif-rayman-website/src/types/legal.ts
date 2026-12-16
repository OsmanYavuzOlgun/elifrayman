export type LegalSection = { heading: string; body: string[]; list?: string[] };
export type LegalDoc = {
  title: string;
  metaDescription: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
};
