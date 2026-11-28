import { NextResponse, type NextRequest } from 'next/server';

const LOCALES = ['en', 'tr'] as const;

/**
 * Language routing for any path without a locale prefix ("/", "/about", "/whatever"):
 *   1. a language the visitor picked before (cookie `lang`)
 *   2. otherwise the browser's Accept-Language (Turkish → tr, anything else → en)
 * → redirect to /{locale}{path}. Unknown pages then hit the bilingual 404 inside the locale.
 * Explicit /en/... or /tr/... URLs are never touched, so shared links and search results stay put.
 */
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const first = pathname.split('/')[1];
  if ((LOCALES as readonly string[]).includes(first)) return NextResponse.next();

  const saved = req.cookies.get('lang')?.value;
  let locale: 'en' | 'tr' = 'en';
  if (saved === 'tr' || saved === 'en') locale = saved;
  else {
    const accept = req.headers.get('accept-language') ?? '';
    const top = accept.split(',').map((p) => p.trim().split(';')[0].toLowerCase()).find(Boolean) ?? '';
    if (top.startsWith('tr')) locale = 'tr';
  }
  const url = req.nextUrl.clone();
  url.pathname = `/${locale}${pathname === '/' ? '' : pathname}`;
  const res = NextResponse.redirect(url, 307);
  res.headers.set('Vary', 'Accept-Language, Cookie');
  return res;
}

export const config = {
  // Skip Next internals, metadata routes and any file with an extension.
  matcher: ['/((?!_next|api|robots\\.txt|sitemap\\.xml|manifest\\.webmanifest|icon|apple-icon|opengraph-image|twitter-image|.*\\..*).*)'],
};
