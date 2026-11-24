import type { MetadataRoute } from 'next';
export default function sitemap(): MetadataRoute.Sitemap { const paths=['','about','treatments','dental-tourism','patient-journey','clinic','faq','contact','patient-information','privacy-policy','cookie-policy']; return ['en','tr'].flatMap(locale=>paths.map(path=>({url:`https://elifrayman.com/${locale}${path?`/${path}`:''}`,lastModified:new Date()}))); }
