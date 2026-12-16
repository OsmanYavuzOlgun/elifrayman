export type PatientPhoto = {
  id: string;
  src: string;
  alt: { en: string; tr: string };
  placeholder: boolean;
  approvedForPublication: boolean;
};
