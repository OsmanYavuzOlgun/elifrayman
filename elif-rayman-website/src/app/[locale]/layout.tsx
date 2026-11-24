import { notFound } from 'next/navigation';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ContactWidget } from '@/components/ContactWidget';
import { locales, type Locale } from '@/lib/content';

export function generateStaticParams() { return locales.map(locale=>({ locale })); }
export default async function LocaleLayout({ children, params }: Readonly<{ children: React.ReactNode; params: Promise<{ locale: string }> }>) { const { locale }=await params; if(!locales.includes(locale as Locale)) notFound(); return <><a className="skip" href="#main">Skip to content</a><Header locale={locale as Locale}/><main id="main">{children}</main><ContactWidget locale={locale as Locale}/><Footer locale={locale as Locale}/></>; }
