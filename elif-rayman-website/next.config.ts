import type { NextConfig } from 'next';
import path from 'node:path';

/** Legacy Turkish slugs from the previous site → current routes (permanent, keeps SEO equity). */
const legacyTr: Record<string, string> = {
  'dis-sagligi-turizmi': 'dental-tourism',
  hakkimda: 'about',
  'hasta-yolculugu': 'patient-journey',
  iletisim: 'contact',
  klinik: 'clinic',
  'sikca-sorulan-sorular': 'faq',
  tedaviler: 'treatments',
};

const nextConfig: NextConfig = {
  poweredByHeader: false,
  outputFileTracingRoot: path.join(__dirname),
  // Fonts + portrait read from disk by the share-image / icon routes.
  outputFileTracingIncludes: { '/**': ['./src/assets/**/*'] },
  images: { formats: ['image/avif', 'image/webp'] },
  async redirects() {
    return Object.entries(legacyTr).map(([from, to]) => ({ source: `/tr/${from}`, destination: `/tr/${to}`, permanent: true }));
  },
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ],
    }];
  },
};

export default nextConfig;
