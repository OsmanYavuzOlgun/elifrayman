import type { MetadataRoute } from 'next';
import { url } from '@/lib/seo';

const lastModified = new Date('2026-11-28');
const pages: { path: string; priority: number; freq: 'weekly' | 'monthly' | 'yearly' }[] = [
  { path: '', priority: 1, freq: 'weekly' },
  { path: '/about', priority: 0.8, freq: 'monthly' },
  { path: '/treatments', priority: 0.9, freq: 'monthly' },
  { path: '/treatments/smile-design', priority: 0.8, freq: 'monthly' },
  { path: '/treatments/dental-implants', priority: 0.8, freq: 'monthly' },
  { path: '/treatments/veneers', priority: 0.8, freq: 'monthly' },
  { path: '/treatments/preventive-care', priority: 0.8, freq: 'monthly' },
  { path: '/results', priority: 0.8, freq: 'monthly' },
  { path: '/dental-tourism', priority: 0.8, freq: 'monthly' },
  { path: '/patient-journey', priority: 0.6, freq: 'monthly' },
  { path: '/clinic', priority: 0.7, freq: 'monthly' },
  { path: '/contact', priority: 0.8, freq: 'monthly' },
  { path: '/faq', priority: 0.6, freq: 'monthly' },
  { path: '/patient-information', priority: 0.5, freq: 'monthly' },
  { path: '/blog', priority: 0.5, freq: 'monthly' },
  { path: '/privacy-policy', priority: 0.2, freq: 'yearly' },
  { path: '/cookie-policy', priority: 0.2, freq: 'yearly' },
];

/** Every page in both languages, each entry carrying its hreflang pair. */
export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap(({ path, priority, freq }) => (['tr', 'en'] as const).map((locale) => ({
    url: url(locale, path),
    lastModified,
    changeFrequency: freq,
    priority,
    alternates: { languages: { en: url('en', path), tr: url('tr', path), 'x-default': url('en', path) } },
  })));
}
