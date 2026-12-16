export const imageConfig = {
  hero: '/images/doctor/elif-rayman-pink-portrait.jpg',
  portrait: '/images/doctor/elif-rayman-white-coat-portrait.jpg',
  tourism: '/images/tourism/istanbul-bosphorus.webp',
  implants: '/images/treatments/dental-implants.webp',
  smileDesign: '/images/treatments/smile-design.webp',
  generalDentistry: '/images/treatments/general-dentistry.webp',
  clinicalTreatment: '/images/general/clinical-treatment.webp',
  consultation: '/images/general/dental-consultation.webp',
  treatmentPlanning: '/images/general/patient-treatment-planning.webp',
  technology: '/images/general/dental-technology.webp',
  oralHealthcare: '/images/general/oral-healthcare.webp',
  dailyOralHygiene: '/images/blog/daily-oral-hygiene.webp',
  clinic: '/images/clinic/vividenta-clinic-reception.webp',
} as const;

export const localizedImageAlt = {
  en: {
    hero: 'Dentist Elif Rayman in a pink clinical uniform',
    portrait: 'Dentist Elif Rayman in a white coat',
    education: 'Elif Rayman explaining oral hygiene with dental floss',
    model: 'Elif Rayman explaining dental anatomy with a model',
    treatmentOne: 'Illustrative clinical dental treatment',
    treatmentTwo: 'Illustrative dental consultation',
    clinic: 'Reception area of Vividenta Dental Clinic in Suadiye, İstanbul',
  },
  tr: {
    hero: 'Diş Hekimi Elif Rayman pembe klinik üniformasıyla',
    portrait: 'Diş Hekimi Elif Rayman beyaz önlüğüyle',
    education: 'Elif Rayman diş ipi ile ağız bakımını anlatıyor',
    model: 'Elif Rayman diş modeli ile ağız ve diş yapısını anlatıyor',
    treatmentOne: 'Temsili klinik diş tedavisi',
    treatmentTwo: 'Temsili dental konsültasyon',
    clinic: "Vividenta Dental Kliniği'nin İstanbul Suadiye'deki resepsiyon alanı",
  },
} as const;

/** Supplied portraits are served unoptimized, preserving their original files. */
export const doctorPortraits = {
  smile: { src: '/images/doctor/cutout/white-coat-portrait@2x-2.png', w: 1590, h: 2020 },
  coat: { src: '/images/doctor/clinical-treatment-02@2x.png', w: 1024, h: 1536 },
  model: { src: '/images/doctor/cutout/white-coat-portrait@2x.png', w: 1496, h: 2026 },
};

export const craftImages = [
  { src: '/images/results/craft-3.webp', w: 1500, h: 1000, captionIndex: 2 },
  { src: '/images/results/craft-1.webp', w: 737, h: 921, captionIndex: 0 },
  { src: '/images/results/craft-2.webp', w: 702, h: 878, captionIndex: 1 },
];
