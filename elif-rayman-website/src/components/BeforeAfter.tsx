'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import type { Locale } from '@/i18n/config';
import { useInLocale } from '@/i18n/client';
import { resultsCopy } from '@/lib/results';

type Props = {
  before: string;
  after: string;
  altBefore: string;
  altAfter: string;
  locale: Locale;
  /** 'loop': keeps gliding while visible. 'once': one gentle sweep on first view. */
  auto?: 'loop' | 'once' | false;
  sizes?: string;
  priority?: boolean;
  className?: string;
  /** Called the first time the visitor drags, taps or uses the keyboard. */
  onInteract?: () => void;
};

const clamp = (v: number) => Math.min(100, Math.max(0, v));

/**
 * Two aligned photos stacked on top of each other; the "before" layer is clipped at --pos.
 * The divider glides on its own until the visitor grabs it, then follows the pointer (or arrow keys).
 * Position updates go straight to a CSS variable, so dragging never re-renders React.
 */
export function BeforeAfter({ before, after, altBefore, altAfter, locale, auto = 'loop', sizes = '(max-width: 900px) 100vw, 60vw', priority, className, onInteract }: Props) {
  const t = useInLocale()(resultsCopy);
  const root = useRef<HTMLDivElement>(null);
  const knob = useRef<HTMLDivElement>(null);
  const touched = useRef(false);
  const notify = useRef(onInteract);
  notify.current = onInteract;

  const set = (p: number) => {
    const v = clamp(p);
    const el = root.current;
    if (!el) return;
    el.style.setProperty('--pos', `${v}%`);
    el.dataset.edge = v < 14 ? 'left' : v > 86 ? 'right' : '';
    knob.current?.setAttribute('aria-valuenow', String(Math.round(v)));
  };

  const grab = () => {
    if (touched.current) return;
    touched.current = true;
    root.current?.setAttribute('data-touched', '');
    notify.current?.();
  };

  // Autoplay: a slow sine glide while on screen; stops for good once the visitor takes over.
  useEffect(() => {
    const el = root.current;
    if (!el || !auto || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    let visible = false;
    let t0 = 0;
    let elapsed = 0;
    const PERIOD = 6200;
    const AMP = 34;
    const tick = (now: number) => {
      if (touched.current || !visible) return;
      if (!t0) t0 = now - elapsed;
      elapsed = now - t0;
      if (auto === 'once' && elapsed >= PERIOD) { set(50); return; }
      // Start at the centre, ease to the left first ("before" reveals "after"), then right.
      const k = Math.sin((elapsed / PERIOD) * Math.PI * 2);
      const ramp = Math.min(1, elapsed / 900);
      set(50 - k * AMP * ramp);
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting && e.intersectionRatio > 0.35;
      cancelAnimationFrame(raf);
      t0 = 0;
      if (visible && !touched.current) raf = requestAnimationFrame(tick);
    }, { threshold: [0, 0.35, 0.6] });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [auto]);

  // Pointer: press anywhere to jump, then drag. touch-action: pan-y keeps vertical page scroll.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let dragging = false;
    const fromEvent = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      set(((e.clientX - r.left) / r.width) * 100);
    };
    const down = (e: PointerEvent) => {
      if (e.button !== 0) return;
      dragging = true;
      grab();
      el.setPointerCapture(e.pointerId);
      el.dataset.dragging = '';
      fromEvent(e);
    };
    const move = (e: PointerEvent) => { if (dragging) fromEvent(e); };
    const up = (e: PointerEvent) => {
      dragging = false;
      delete el.dataset.dragging;
      if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
    };
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    return () => {
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
    };
  }, []);

  const onKey = (e: React.KeyboardEvent) => {
    const cur = Number(knob.current?.getAttribute('aria-valuenow') ?? 50);
    const step = e.shiftKey ? 10 : 4;
    const next = e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? cur - step : e.key === 'ArrowRight' || e.key === 'ArrowUp' ? cur + step : e.key === 'Home' ? 0 : e.key === 'End' ? 100 : null;
    if (next === null) return;
    e.preventDefault();
    grab();
    set(next);
  };

  return (
    <div ref={root} className={`ba ${className ?? ''}`} style={{ ['--pos' as string]: '50%' }}>
      <div className="ba__layer ba__layer--after">
        <Image src={after} alt={altAfter} fill sizes={sizes} priority={priority} draggable={false} />
      </div>
      <div className="ba__layer ba__layer--before">
        <Image src={before} alt={altBefore} fill sizes={sizes} priority={priority} draggable={false} />
      </div>
      <span className="ba__tag ba__tag--before" aria-hidden="true">{t.before}</span>
      <span className="ba__tag ba__tag--after" aria-hidden="true">{t.after}</span>
      <div className="ba__line" aria-hidden="true" />
      <div
        ref={knob}
        className="ba__knob"
        role="slider"
        tabIndex={0}
        aria-label={t.handle}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={50}
        aria-valuetext={`${t.before} / ${t.after}`}
        onKeyDown={onKey}
      >
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M9.5 6.5 4 12l5.5 5.5M14.5 6.5 20 12l-5.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </div>
      <span className="ba__hint" aria-hidden="true">{t.drag}</span>
    </div>
  );
}
