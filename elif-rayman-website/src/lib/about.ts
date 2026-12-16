import { txFor } from '@/i18n/server';
import type { Locale } from '@/i18n/config';

export function aboutTimeline(locale: Locale) {
  const tx = txFor(locale);
  return [
    {
      k: '2017–2022',
      h: tx('Kırıkkale University', 'Kırıkkale Üniversitesi'),
      p: tx(
        'Faculty of Dentistry — clinical education and patient care experience.',
        'Diş Hekimliği Fakültesi — klinik eğitim ve hasta bakımı deneyimi.',
      ),
    },
    {
      k: tx('Approach', 'Yaklaşım'),
      h: tx('Clear communication', 'Açık iletişim'),
      p: tx(
        'Making patient questions, treatment options and next steps easier to understand.',
        'Hasta sorularını, tedavi seçeneklerini ve sonraki adımları anlaşılır kılmaya odaklanır.',
      ),
    },
    {
      k: tx('Clinical setting', 'Klinik ortam'),
      h: 'Vividenta Dental, Suadiye',
      p: tx(
        'Sees patients at Vividenta Dental Clinic on Bağdat Caddesi in Kadıköy, İstanbul.',
        'Hastalarını İstanbul Kadıköy’de, Bağdat Caddesi üzerindeki Vividenta Dental Kliniği’nde kabul eder.',
      ),
    },
  ];
}
