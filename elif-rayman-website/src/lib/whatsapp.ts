import { contactConfig } from '@/config/contact';
import type { Locale } from '@/i18n/config';

export function defaultWhatsAppMessage(locale: Locale) {
  return locale === 'tr'
    ? "Merhaba, diş tedavileri ve Türkiye'deki diş sağlığı turizmi hakkında bilgi almak istiyorum."
    : 'Hello, I would like to receive information about dental treatments and dental tourism in Türkiye.';
}

export function whatsappUrl(locale: Locale, message = defaultWhatsAppMessage(locale)) {
  return `https://wa.me/${contactConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function topicWhatsAppMessage(locale: Locale, topic?: { en: string; tr: string }) {
  if (!topic?.en) return defaultWhatsAppMessage(locale);
  return locale === 'tr'
    ? `Merhaba, ${topic.tr.toLocaleLowerCase('tr')} hakkında bilgi almak istiyorum.`
    : `Hello, I would like to receive information about ${topic.en.toLowerCase()}.`;
}
