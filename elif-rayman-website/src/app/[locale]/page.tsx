import type { Metadata } from 'next';
import { metaFor } from '@/lib/pageMeta';
export async function generateMetadata({ params }: { params: Promise<{ locale: 'en' | 'tr' }> }): Promise<Metadata> { const { locale } = await params; return metaFor(locale, ''); }
import { HomeSections } from '@/components/SiteSections'; import { type Locale } from '@/lib/content';
export default async function HomePage({ params }: { params: Promise<{ locale: Locale }> }) { const { locale }=await params; return <HomeSections locale={locale}/>; }
