export type PatientPhoto = {
  id: string;
  src: string;
  alt: { en: string; tr: string };
  placeholder: boolean;
  approvedForPublication: boolean;
};

export const patientPhotos: PatientPhoto[] = Array.from({ length: 20 }, (_, index) => ({
  id: `placeholder-${String(index + 1).padStart(2, '0')}`,
  src: '/images/branding/tooth-logo.png',
  alt: {
    en: `Development placeholder ${index + 1}: illustrated tooth, not a patient photograph`,
    tr: `Geliştirme yer tutucusu ${index + 1}: diş çizimi, hasta fotoğrafı değildir`,
  },
  placeholder: true,
  approvedForPublication: false,
}));

export const patientsCopy = {
  en: {
    title: 'Our Patients',
    preview: 'Development preview — placeholder images, not patient photographs.',
    placeholder: 'Placeholder',
    previous: 'Previous photographs',
    next: 'Next photographs',
    pause: 'Pause automatic sliding',
    resume: 'Resume automatic sliding',
    slide: 'Photograph {{index}} of {{slidesLength}}',
  },
  tr: {
    title: 'Hastalarımız',
    preview: 'Sample açıklama.',
    placeholder: 'Yer tutucu',
    previous: 'Önceki fotoğraflar',
    next: 'Sonraki fotoğraflar',
    pause: 'Otomatik kaydırmayı duraklat',
    resume: 'Otomatik kaydırmayı sürdür',
    slide: 'Fotoğraf {{index}} / {{slidesLength}}',
  },
};
