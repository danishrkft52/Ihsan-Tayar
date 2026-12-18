import { useEffect, useRef, useState } from 'react';

interface ParallaxOptions {
  speed?: number;
  maxOffset?: number;
}

/**
 * Lightweight GPU-composited parallax hook using passive scroll + requestAnimationFrame.
 * Automatically disables motion when user prefers reduced motion.
 */
export function useParallax<T extends HTMLElement = HTMLDivElement>({
  speed = 0.14,
  maxOffset = 48,
}: ParallaxOptions = {}) {
  const ref = useRef<T | null>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportMid = window.innerHeight * 0.5;
      const elMid = rect.top + rect.height * 0.5;
      const raw = (viewportMid - elMid) * speed;
      const clamped = Math.max(-maxOffset, Math.min(maxOffset, raw));
      setOffset(clamped);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [speed, maxOffset]);

  return {
    ref,
    style: {
      transform: `translate3d(0, ${offset.toFixed(2)}px, 0)`,
      willChange: 'transform' as const,
    },
  };
}
