import type { Locale } from '@/lib/content';
import type { TreatmentSlug } from '@/lib/treatments';

/**
 * Before/after cases. Each pair was aligned (same framing, scale and angle) and cropped to 3:2
 * from Dt. Elif Rayman's own clinical photographs, so the two layers sit exactly on top of each other.
 */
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

export const resultCategories: Record<ResultCategory, { tr: string; en: string }> = {
  smile: { tr: 'Gülüş tasarımı', en: 'Smile design' },
  restorative: { tr: 'Estetik dolgu', en: 'Aesthetic fillings' },
  hygiene: { tr: 'Diş taşı temizliği', en: 'Scaling & cleaning' },
  gap: { tr: 'Diastema kapatma', en: 'Gap closure' },
};

const FACE = { tr: 'Tam yüz', en: 'Full face' };
const SMILE = { tr: 'Gülüş', en: 'Smile' };
const SIDE = { tr: 'Yan profil', en: 'Profile' };
const INTRA = { tr: 'Ağız içi', en: 'Intraoral' };

export const results: ResultCase[] = [
  { id: '15', cat: 'smile', treatments: ['smile-design'], topic: 'smile-design', view: FACE },
  { id: '12', cat: 'smile', treatments: ['smile-design'], topic: 'smile-design', view: FACE, dates: { after: '13.07.2026' } },
  { id: '08', cat: 'smile', treatments: ['smile-design', 'veneers'], topic: 'smile-design', view: SMILE },
  { id: '16', cat: 'smile', treatments: ['smile-design'], topic: 'smile-design', view: FACE },
  { id: '07', cat: 'smile', treatments: ['smile-design'], topic: 'smile-design', view: SMILE, dates: { before: '18.06.2026', after: '02.07.2026' } },
  { id: '01', cat: 'smile', treatments: ['veneers', 'smile-design'], topic: 'veneers', view: SMILE },
  { id: '05b', cat: 'smile', treatments: ['veneers'], topic: 'veneers', view: SIDE, dates: { before: '18.06.2026', after: '09.07.2026' } },
  { id: '05a', cat: 'smile', treatments: ['veneers'], topic: 'veneers', view: SIDE, dates: { before: '18.06.2026', after: '09.07.2026' } },
  { id: '13', cat: 'smile', treatments: ['smile-design'], topic: 'smile-design', view: SMILE },
  { id: '06', cat: 'smile', treatments: ['smile-design'], topic: 'smile-design', view: SMILE, dates: { before: '30.04.2026', after: '20.05.2026' } },
  { id: '11', cat: 'smile', treatments: ['veneers'], topic: 'veneers', view: SMILE },
  { id: '14', cat: 'gap', treatments: ['veneers'], topic: 'veneers', view: SMILE },
  { id: '10', cat: 'hygiene', treatments: ['preventive-care'], topic: 'preventive-care', view: INTRA },
  { id: '03', cat: 'hygiene', treatments: ['preventive-care'], topic: 'preventive-care', view: INTRA },
  { id: '04', cat: 'restorative', treatments: ['preventive-care'], topic: 'preventive-care', view: INTRA },
  { id: '09', cat: 'restorative', treatments: ['preventive-care'], topic: 'preventive-care', view: INTRA },
];

/** Cases rotated in the home-page showcase, in order. */
export const featuredIds = ['15', '12', '08', '07', '14', '10'];

export const resultSrc = (id: string) => ({ before: `/images/results/case-${id}-before.webp`, after: `/images/results/case-${id}-after.webp` });

export function resultAlt(c: ResultCase, locale: Locale) {
  const cat = resultCategories[c.cat][locale];
  return locale === 'tr'
    ? { before: `${cat}, tedavi öncesi (vaka ${c.id})`, after: `${cat}, tedavi sonrası (vaka ${c.id})` }
    : { before: `${cat}, before treatment (case ${c.id})`, after: `${cat}, after treatment (case ${c.id})` };
}

export const casesFor = (slug: TreatmentSlug, max = 3) => results.filter((c) => c.treatments.includes(slug)).slice(0, max);

export const resultsCopy = {
  tr: {
    eyebrow: 'Önce & Sonra',
    before: 'Önce',
    after: 'Sonra',
    drag: 'Karşılaştırmak için sürükleyin',
    handle: 'Önce ve sonra karşılaştırma kaydırıcısı',
    case: 'Vaka',
    all: 'Tümü',
    seeAll: 'Tüm vakalar',
    ask: 'Bu tedaviyi sorun',
    homeTitle: 'Gülüşler, önce ve sonra.',
    homeText: 'Dt. Elif Rayman’ın kendi hastalarından gerçek sonuçlar. Çizgiyi sürükleyin; değişimi kendiniz görün.',
    pageTitle: 'Gerçek hastalar, gerçek gülüşler.',
    pageLead: 'Her vaka, aynı açı ve kadrajla hizalanmış iki fotoğraftan oluşur. Çizgiyi parmağınızla ya da farenizle kaydırarak tedavi öncesini ve sonrasını karşılaştırabilirsiniz.',
    treatmentTitle: 'Bu tedaviden örnekler.',
    craftTitle: 'Detaylarda.',
    craftText: 'Bir gülüşün arkasında, ağız dışında da süren titiz bir hazırlık vardır.',
    craft: ['Model üzerinde hazırlanan restorasyonlar', 'Prova öncesi seramik restorasyonlar', 'İmplant üstü sabit protez'],
    note: 'Görseller Dt. Elif Rayman’ın hastalarına aittir ve yalnızca bilgilendirme amaçlıdır. Her tedavi klinik muayene sonrasında kişiye özel planlanır; sonuçlar ağız yapısına, genel sağlık durumuna ve bakım alışkanlıklarına göre farklılık gösterir.',
    count: (n: number) => `${n} vaka`,
  },
  en: {
    eyebrow: 'Before & After',
    before: 'Before',
    after: 'After',
    drag: 'Drag to compare',
    handle: 'Before and after comparison slider',
    case: 'Case',
    all: 'All',
    seeAll: 'All cases',
    ask: 'Ask about this treatment',
    homeTitle: 'Smiles, before and after.',
    homeText: 'Real results from Dt. Elif Rayman’s own patients. Drag the line and see the change for yourself.',
    pageTitle: 'Real patients, real smiles.',
    pageLead: 'Each case pairs two photographs aligned to the same angle and framing. Slide the line with your finger or mouse to compare before and after treatment.',
    treatmentTitle: 'Examples of this treatment.',
    craftTitle: 'In the details.',
    craftText: 'Behind every smile there is careful preparation that continues outside the mouth too.',
    craft: ['Restorations prepared on a model', 'Ceramic restorations before try-in', 'Implant-supported fixed prosthesis'],
    note: 'Images belong to Dt. Elif Rayman’s patients and are shown for information only. Every treatment is planned individually after a clinical examination; results vary with oral anatomy, general health and care habits.',
    count: (n: number) => `${n} cases`,
  },
} as const;
