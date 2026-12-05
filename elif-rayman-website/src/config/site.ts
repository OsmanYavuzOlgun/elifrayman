import type { Locale } from '@/i18n/config';
export const contactConfig = {
  displayName: 'Elif Rayman',
  phone: '+905541866066',
  phoneDisplay: '+90 554 186 60 66',
  whatsappNumber: '905541866066',
  email: 'elifrayman@gmail.com',
  city: 'İstanbul',
  country: 'Türkiye',
  linkedin: 'https://www.linkedin.com/in/elif-rayman/',
  professionalProfile: 'https://www.doktortakvimi.com/profil/elif-rayman',
};

export const clinicConfig = {
  name: 'Vividenta Dental Clinic',
  foundedYear: 2018,
  district: 'Kadıköy',
  neighborhood: 'Suadiye',
  address: 'Suadiye Mahallesi, Bağdat Caddesi 404, Mehmet Dural Apt. No:5, 34740 Kadıköy/İstanbul',
  phone: '+902164161111',
  phoneDisplay: '+90 216 416 11 11',
  email: 'info@vividenta.com.tr',
  website: 'https://vividenta.com.tr/',
  linkedin: 'https://www.linkedin.com/company/vividenta/',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Vividenta+Dental+Clinic+Suadiye+Bagdat+Caddesi+404+Kadikoy+Istanbul',
  authorizationReported: true,
  authorizationVerified: false,
};

export { imageConfig } from './images.config';

export function whatsappUrl(locale: Locale, message?: string) {
  const defaultMessage = locale === 'tr'
    ? "Merhaba, diş tedavileri ve Türkiye'deki diş sağlığı turizmi hakkında bilgi almak istiyorum."
    : 'Hello, I would like to receive information about dental treatments and dental tourism in Türkiye.';
  return `https://wa.me/${contactConfig.whatsappNumber}?text=${encodeURIComponent(message ?? defaultMessage)}`;
}
