import { HomeSections } from '@/components/SiteSections'; import { type Locale } from '@/lib/content';
export default async function HomePage({ params }: { params: Promise<{ locale: Locale }> }) { const { locale }=await params; return <HomeSections locale={locale}/>; }
