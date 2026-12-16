import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ogFonts } from '@/lib/ogFonts';
import { SocialImage } from '@/components/metadata/SocialImage';

const socialCopy = {
  en: {
    kicker: 'DENTIST · İSTANBUL',
    line: 'Your smile.',
    line2: 'Your journey.',
    foot: 'Dentistry & dental tourism in Türkiye',
  },
  tr: {
    kicker: 'DİŞ HEKİMİ · İSTANBUL',
    line: 'Gülüşünüz.',
    line2: 'Yolculuğunuz.',
    foot: 'Diş hekimliği ve sağlık turizmi',
  },
};

export async function createSocialImage(locale: string) {
  const t = socialCopy[locale === 'tr' ? 'tr' : 'en'];
  const portrait = await readFile(join(process.cwd(), 'src/assets/og-portrait.png'));
  const src = `data:image/png;base64,${portrait.toString('base64')}`;
  return new ImageResponse(<SocialImage copy={t} src={src} />, {
    width: 1200,
    height: 630,
    fonts: await ogFonts(),
  });
}
