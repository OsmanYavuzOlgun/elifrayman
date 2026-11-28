import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Dt. Elif Rayman — Dentist in İstanbul',
    short_name: 'Elif Rayman',
    description: 'Dentistry and dental tourism in İstanbul, Türkiye.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#080706',
    theme_color: '#080706',
    icons: [
      { src: '/icon', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/apple-icon', sizes: '180x180', type: 'image/png' },
    ],
  };
}
