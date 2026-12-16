import { createSocialImage } from '@/lib/socialImage';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Dt. Elif Rayman — İstanbul';

export default async function OG({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return createSocialImage(locale);
}
