'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { setupPageMotion } from '@/lib/motion';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';

/** Coordinate locale persistence, route scroll reset and the existing motion layer. */
export function Motion({ locale }: { locale: string }) {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.lang = locale;
    document.cookie = `lang=${locale}; path=/; max-age=31536000; samesite=lax`;
  }, [locale]);

  useSmoothScroll();

  useEffect(() => {
    const lenis = window.__lenis;
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(setupPageMotion, [pathname]);

  return null;
}
