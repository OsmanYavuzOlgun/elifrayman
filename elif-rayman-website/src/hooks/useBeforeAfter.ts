'use client';

import { useEffect, useRef } from 'react';
import type { BeforeAfterProps } from '@/types/beforeAfter';

const clamp = (value: number) => Math.min(100, Math.max(0, value));

export function useBeforeAfter(auto: BeforeAfterProps['auto'], onInteract?: () => void) {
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
      if (auto === 'once' && elapsed >= PERIOD) {
        set(50);
        return;
      }
      // Start at the centre, ease to the left first ("before" reveals "after"), then right.
      const k = Math.sin((elapsed / PERIOD) * Math.PI * 2);
      const ramp = Math.min(1, elapsed / 900);
      set(50 - k * AMP * ramp);
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting && e.intersectionRatio > 0.35;
        cancelAnimationFrame(raf);
        t0 = 0;
        if (visible && !touched.current) raf = requestAnimationFrame(tick);
      },
      { threshold: [0, 0.35, 0.6] },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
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
    const move = (e: PointerEvent) => {
      if (dragging) fromEvent(e);
    };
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
    const next =
      e.key === 'ArrowLeft' || e.key === 'ArrowDown'
        ? cur - step
        : e.key === 'ArrowRight' || e.key === 'ArrowUp'
          ? cur + step
          : e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? 100
              : null;
    if (next === null) return;
    e.preventDefault();
    grab();
    set(next);
  };

  return { root, knob, onKey };
}
