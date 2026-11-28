'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

/**
 * Quiet motion layer: smooth scroll on desktop + gentle reveals.
 *  data-reveal   fade + small rise when entering the viewport
 *  data-lines    title words slide up from a mask
 */
export function Motion({ locale }: { locale: string }) {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.lang = locale;
    // Remember the language so the bare domain opens in it next time.
    document.cookie = `lang=${locale}; path=/; max-age=31536000; samesite=lax`;
  }, [locale]);

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return; // native scroll on touch
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    return () => { gsap.ticker.remove(tick); lenis.destroy(); delete (window as unknown as { __lenis?: Lenis }).__lenis; };
  }, []);

  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (lenis) lenis.scrollTo(0, { immediate: true }); else window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const wait = (el: HTMLElement) => (el.getBoundingClientRect().top < window.innerHeight ? 0.15 : 0) + Number(el.dataset.delay || 0);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.fromTo(el, { autoAlpha: 0, y: 32 }, { autoAlpha: 1, y: 0, duration: 1.1, ease: 'power3.out', delay: wait(el), scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
      });
      gsap.utils.toArray<HTMLElement>('[data-lines]').forEach((el) => {
        gsap.fromTo(el.querySelectorAll('.ln > span'), { yPercent: 105 }, { yPercent: 0, duration: 1.1, ease: 'power4.out', stagger: 0.05, delay: wait(el), scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
      });
    });

    // Welcome screen choreography
    let unparallax = () => {};
    const hero = document.querySelector<HTMLElement>('.hx');
    if (hero) {
      ctx.add(() => {
        const tl = gsap.timeline({ delay: 0.1 });
        tl.fromTo('.hx__halo', { scale: 0.55, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.8, ease: 'expo.out' }, 0)
          .fromTo('.hx__figure img', { yPercent: 14, opacity: 0, scale: 1.05 }, { yPercent: 0, opacity: 1, scale: 1, duration: 1.6, ease: 'expo.out' }, 0.05)
          .fromTo('.hx__name', { clipPath: 'inset(-20% 100% -20% 0%)', letterSpacing: '0.22em' }, { clipPath: 'inset(-20% -10% -20% 0%)', letterSpacing: '-0.035em', duration: 1.6, ease: 'expo.inOut', clearProps: 'clipPath' }, 0.15)
          .fromTo('.hx__name', { backgroundPosition: '100% 0%' }, { backgroundPosition: '0% 0%', duration: 1.8, ease: 'power2.inOut' }, 1.2)
          .fromTo('.hx__head .kicker', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }, 0.5);
      });
      // Gentle depth on desktop: portrait and name drift apart with the cursor
      if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
        const fx = gsap.quickTo('.hx__figure', 'x', { duration: 1.2, ease: 'power3' });
        const fy = gsap.quickTo('.hx__figure', 'y', { duration: 1.2, ease: 'power3' });
        const nx = gsap.quickTo('.hx__name', 'x', { duration: 1.4, ease: 'power3' });
        const move = (e: PointerEvent) => {
          const dx = e.clientX / window.innerWidth - 0.5, dy = e.clientY / window.innerHeight - 0.5;
          fx(dx * 18); fy(dy * 10); nx(dx * -26);
        };
        hero.addEventListener('pointermove', move);
        unparallax = () => hero.removeEventListener('pointermove', move);
      }
    }

    const t = setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => { ctx.revert(); clearTimeout(t); unparallax(); };
  }, [pathname]);

  return null;
}
