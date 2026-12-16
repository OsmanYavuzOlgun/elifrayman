import { inLocale } from '@/i18n/server';
import type { Metadata } from 'next';
import type { Locale } from '@/lib/content';
import { pageMetadata } from '@/lib/seo';

/** Unique title (≤ ~60 chars incl. "| Dt. Elif Rayman") and description (~150–160 chars) per page. */
export const META = {
  '': {
    en: {
      t: 'Dt. Elif Rayman | Dentist in İstanbul · Dental Tourism in Türkiye',
      d: 'Dentist Elif Rayman in Suadiye, İstanbul: smile design, dental implants, veneers and preventive care, with clear guidance for international patients visiting Türkiye.',
      abs: true,
    },
    tr: {
      t: 'Dt. Elif Rayman | İstanbul Diş Hekimi · Sağlık Turizmi',
      d: 'Diş Hekimi Elif Rayman, İstanbul Suadiye: gülüş tasarımı, diş implantı, lamina veneer ve koruyucu bakım hakkında bilgi; uluslararası hastalar için sağlık turizmi rehberi.',
      abs: true,
    },
  },
  '/about': {
    en: {
      t: 'About Elif Rayman, Dentist in İstanbul',
      d: 'Meet Dt. Elif Rayman: a dentist in İstanbul who trained at Kırıkkale University (2017–2022) and believes good care starts with listening and clear explanations.',
    },
    tr: {
      t: 'Hakkımda — Diş Hekimi Elif Rayman',
      d: 'Dt. Elif Rayman ile tanışın: Kırıkkale Üniversitesi Diş Hekimliği Fakültesi mezunu (2017–2022), İstanbul’da görev yapan, dinleyerek başlayan bir bakım anlayışı.',
    },
  },
  '/treatments': {
    en: {
      t: 'Dental Treatments in İstanbul',
      d: 'Clear information on smile design, dental implants, veneers and preventive care in İstanbul. Suitability is always decided after an appropriate clinical assessment.',
    },
    tr: {
      t: 'İstanbul’da Diş Tedavileri',
      d: 'Gülüş tasarımı, diş implantı, lamina veneer ve koruyucu bakım hakkında açık bilgiler. Tedavi uygunluğu her zaman klinik değerlendirme sonrasında belirlenir.',
    },
  },
  '/results': {
    en: {
      t: 'Before & After — Real Patient Results',
      d: 'Before and after photos from Dt. Elif Rayman’s own patients in İstanbul: smile design, aesthetic fillings, scaling and gap closure. Drag to compare each case.',
    },
    tr: {
      t: 'Önce & Sonra — Gerçek Hasta Sonuçları',
      d: 'Dt. Elif Rayman’ın İstanbul’daki kendi hastalarından önce ve sonra fotoğrafları: gülüş tasarımı, estetik dolgu, diş taşı temizliği ve diastema kapatma.',
    },
  },
  '/dental-tourism': {
    en: {
      t: 'Dental Tourism in İstanbul, Türkiye',
      d: 'Planning dental care in İstanbul from abroad? Understand each step, from the first enquiry and assessment to travel planning and follow-up communication.',
    },
    tr: {
      t: 'İstanbul’da Diş Sağlığı Turizmi',
      d: 'Yurt dışından İstanbul’da diş tedavisi mi planlıyorsunuz? İlk iletişimden muayeneye, seyahat planından takip görüşmelerine kadar tüm adımları öğrenin.',
    },
  },
  '/patient-journey': {
    en: {
      t: 'The International Patient Journey',
      d: 'How the patient journey works with Dt. Elif Rayman in İstanbul: enquiry, information exchange, clinical assessment and treatment visits, explained step by step.',
    },
    tr: {
      t: 'Uluslararası Hasta Yolculuğu',
      d: 'Dt. Elif Rayman ile İstanbul’da hasta yolculuğu nasıl işler: ilk iletişim, bilgi paylaşımı, klinik değerlendirme ve tedavi ziyaretleri adım adım anlatılıyor.',
    },
  },
  '/clinic': {
    en: {
      t: 'Vividenta Dental Clinic, Suadiye İstanbul',
      d: 'Vividenta Dental Clinic on Bağdat Caddesi in Suadiye, Kadıköy: the clinical environment where Dt. Elif Rayman sees patients. Address, contact and map.',
    },
    tr: {
      t: 'Vividenta Dental Kliniği, Suadiye İstanbul',
      d: 'Kadıköy Suadiye, Bağdat Caddesi’ndeki Vividenta Dental Kliniği: Dt. Elif Rayman’ın hastalarını kabul ettiği klinik ortam. Adres, iletişim bilgileri ve harita.',
    },
  },
  '/contact': {
    en: {
      t: 'Contact & Enquiries',
      d: 'Send a detailed enquiry to Dt. Elif Rayman in a few steps — it opens WhatsApp with your message ready. Or call, email, or find the clinic in Suadiye, İstanbul.',
    },
    tr: {
      t: 'İletişim ve Bilgi Talebi',
      d: 'Dt. Elif Rayman’a birkaç adımda detaylı bilgi talebi gönderin; mesajınız WhatsApp’ta hazır açılır. Telefon, e-posta ve Suadiye’deki klinik konumu da burada.',
    },
  },
  '/faq': {
    en: {
      t: 'Frequently Asked Questions',
      d: 'Answers about discussing treatment before travelling, where the clinic is, how to reach Dt. Elif Rayman and what to expect as an international patient in İstanbul.',
    },
    tr: {
      t: 'Sıkça Sorulan Sorular',
      d: 'Seyahat öncesi tedavi görüşmesi, kliniğin konumu, Dt. Elif Rayman’a nasıl ulaşılacağı ve İstanbul’da uluslararası hasta süreci hakkında sık sorulan sorular.',
    },
  },
  '/patient-information': {
    en: {
      t: 'Patient Information & Oral Health',
      d: 'Practical oral-health information to help you prepare better questions for your dental consultation. Educational only — it does not replace an examination.',
    },
    tr: {
      t: 'Hasta Bilgilendirme ve Ağız Sağlığı',
      d: 'Diş hekimi görüşmenize daha iyi sorularla hazırlanmanız için pratik ağız sağlığı bilgileri. Yalnızca eğitim amaçlıdır; muayenenin yerini tutmaz.',
    },
  },
  '/blog': {
    en: {
      t: 'Blog — Patient Education',
      d: 'Short, calm reads on planning dental care in Türkiye, preparing for your first consultation and everyday oral-health habits, from Dt. Elif Rayman.',
    },
    tr: {
      t: 'Blog — Hasta Eğitimi',
      d: 'Türkiye’de diş tedavisi planlamak, ilk muayeneye hazırlanmak ve günlük ağız bakımı alışkanlıkları üzerine Dt. Elif Rayman’dan kısa ve sakin yazılar.',
    },
  },
} as const;

export type MetaPath = keyof typeof META;

export function metaFor(locale: Locale, path: MetaPath): Metadata {
  const m = inLocale(META[path], locale);
  return pageMetadata({
    locale,
    path,
    title: m.t,
    description: m.d,
    absoluteTitle: 'abs' in m && m.abs,
  });
}
