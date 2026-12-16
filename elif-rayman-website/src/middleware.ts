import { NextResponse, type NextRequest } from 'next/server';
import { locales as LOCALES, isLocale, type Locale } from '@/i18n/config';

/**
 * Language routing for any path without a locale prefix ("/", "/about", "/whatever"):
 *   1. a language the visitor picked before (cookie `lang`)
 *   2. otherwise the first supported language in Accept-Language (by q-weight), else English
 * → redirect to /{locale}{path}. Unknown pages then hit the bilingual 404 inside the locale.
 * Explicit /{locale}/... URLs are never touched, so shared links and search results stay put.
 */
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const first = pathname.split('/')[1];
  if ((LOCALES as readonly string[]).includes(first)) return NextResponse.next();

  const saved = req.cookies.get('lang')?.value;
  let locale: Locale = 'en';
  if (saved && isLocale(saved)) locale = saved;
  else {
    const accept = req.headers.get('accept-language') ?? '';
    const ranked = accept
      .split(',')
      .map((part, i) => {
        const [tag, ...params] = part.trim().toLowerCase().split(';');
        const q = Number(params.find((p) => p.trim().startsWith('q='))?.split('=')[1] ?? 1);
        return { base: tag.split('-')[0], q: Number.isFinite(q) ? q : 0, i };
      })
      .filter((x) => x.base && x.q > 0)
      .sort((a, b) => b.q - a.q || a.i - b.i);
    const hit = ranked.find((x) => isLocale(x.base));
    if (hit) locale = hit.base as Locale;
  }
  const url = req.nextUrl.clone();
  url.pathname = `/${locale}${pathname === '/' ? '' : pathname}`;
  const res = NextResponse.redirect(url, 307);
  res.headers.set('Vary', 'Accept-Language, Cookie');
  return res;
}

export const config = {
  // Skip Next internals, metadata routes and any file with an extension.
  matcher: [
    '/((?!_next|api|robots\\.txt|sitemap\\.xml|manifest\\.webmanifest|icon|apple-icon|opengraph-image|twitter-image|.*\\..*).*)',
  ],
};
