import { txFor } from '@/i18n/server';
import type { Locale } from '@/i18n/config';
import { imageConfig } from '@/config/images.config';

export function blogPosts(locale: Locale) {
  const tx = txFor(locale);
  return [
    {
      title: tx('Planning dental care in Türkiye', 'Türkiye’de diş tedavisi planlarken'),
      body: tx(
        'A calm starting point for international patients and their first questions.',
        'Uluslararası hastalar için ilk sorulara sakin bir başlangıç.',
      ),
      image: imageConfig.tourism,
    },
    {
      title: tx(
        'Preparing for your first dental consultation',
        'İlk diş hekimi görüşmesine hazırlanmak',
      ),
      body: tx(
        'A small guide to asking better questions and understanding your options.',
        'Daha iyi sorular sormak ve seçeneklerinizi anlamak için küçük bir rehber.',
      ),
      image: imageConfig.consultation,
    },
    {
      title: tx('Everyday oral health habits', 'Günlük ağız bakımı alışkanlıkları'),
      body: tx(
        'Practical, educational information about everyday oral health.',
        'Ağız sağlığı hakkında eğitim amaçlı, pratik bilgiler.',
      ),
      image: imageConfig.dailyOralHygiene,
    },
  ];
}
