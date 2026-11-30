'use client';

import { createElement, useEffect, useRef, useState } from 'react';

/* ---------------------------------------------------------------------------
 * Shared IntersectionObserver so dozens of reveal elements don't each create
 * their own observer.
 * ------------------------------------------------------------------------- */
type Callback = (entry: IntersectionObserverEntry) => void;
const callbacks = new WeakMap<Element, Callback>();
let sharedObserver: IntersectionObserver | null = null;

function getObserver() {
  if (sharedObserver || typeof window === 'undefined' || !('IntersectionObserver' in window)) return sharedObserver;
  sharedObserver = new IntersectionObserver(
    (entries) => entries.forEach((entry) => callbacks.get(entry.target)?.(entry)),
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );
  return sharedObserver;
}

export function useInView<T extends Element>(once = true) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = getObserver();
    if (!observer) {
      setInView(true);
      return;
    }
    callbacks.set(el, (entry) => {
      if (entry.isIntersecting) {
        setInView(true);
        if (once) {
          observer.unobserve(el);
          callbacks.delete(el);
        }
      } else if (!once) {
        setInView(false);
      }
    });
    observer.observe(el);
    return () => {
      observer.unobserve(el);
      callbacks.delete(el);
    };
  }, [once]);

  return { ref, inView };
}

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/* ---------------------------------------------------------------------------
 * <Reveal> – fades/slides content in as it enters the viewport.
 * variant "image" uses a soft clip-path wipe for photographs.
 * ------------------------------------------------------------------------- */
type RevealProps = {
  as?: keyof JSX.IntrinsicElements;
  delay?: number;
  variant?: 'up' | 'image' | 'fade';
  className?: string;
  children: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, 'className' | 'children'>;

export function Reveal({ as = 'div', delay = 0, variant = 'up', className = '', children, style, ...rest }: RevealProps) {
  const { ref, inView } = useInView<HTMLElement>();
  const base = variant === 'image' ? 'reveal-img' : variant === 'fade' ? 'reveal-fade' : 'reveal';
  return createElement(
    as,
    {
      ref,
      className: `${base} ${inView ? 'is-visible' : ''} ${className}`.trim(),
      style: { ...style, ['--reveal-delay' as string]: `${delay}ms` },
      ...rest,
    },
    children,
  );
}

/* ---------------------------------------------------------------------------
 * useParallax – gentle translateY tied to scroll position (desktop only).
 * The element is scaled slightly so the movement never reveals its edges.
 * ------------------------------------------------------------------------- */
export function useParallax<T extends HTMLElement>(distance = 36) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || window.matchMedia('(max-width: 767px)').matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.parentElement?.getBoundingClientRect() ?? el.getBoundingClientRect();
      const viewport = window.innerHeight;
      if (rect.bottom < -100 || rect.top > viewport + 100) return;
      const progress = (rect.top + rect.height / 2 - viewport / 2) / viewport;
      const offset = Math.max(-1, Math.min(1, progress)) * distance;
      el.style.transform = `translate3d(0, ${(-offset).toFixed(1)}px, 0) scale(1.12)`;
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [distance]);

  return ref;
}
