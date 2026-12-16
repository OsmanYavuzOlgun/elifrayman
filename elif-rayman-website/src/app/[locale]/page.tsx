import type { Metadata } from 'next';
import { metaFor } from '@/lib/pageMeta';
import { HomeSections } from '@/components/home/HomeSections';
import { type Locale } from '@/lib/content';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return metaFor(locale, '');
}

export default async function HomePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return <HomeSections locale={locale} />;
}
