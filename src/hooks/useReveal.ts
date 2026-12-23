import { useEffect, useRef, useState } from 'react';

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return true;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Lightweight IntersectionObserver reveal hook for GPU-only scroll choreography.
 * Immediately visible when IntersectionObserver is unavailable or reduced motion is enabled.
 */
export function useReveal<T extends HTMLElement = HTMLElement>(delayMs = 0) {
  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return true;
    }
    return prefersReducedMotion();
  });

  useEffect(() => {
    if (isVisible) return;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isVisible]);

  return {
    ref,
    revealClass: `reveal-up ${isVisible ? 'is-visible' : ''}`,
    revealStyle: delayMs > 0 && !isVisible ? { transitionDelay: `${Math.min(delayMs, 180)}ms` } : undefined,
  };
}
