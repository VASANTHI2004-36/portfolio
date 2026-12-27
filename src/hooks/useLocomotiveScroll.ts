import { useEffect, useRef, useCallback } from 'react';
import LocomotiveScroll from 'locomotive-scroll';

interface UseLocomotiveScrollOptions {
  onScroll?: (progress: number, scrollY: number, velocity: number) => void;
}

export function useLocomotiveScroll({ onScroll }: UseLocomotiveScrollOptions = {}) {
  const locoRef = useRef<LocomotiveScroll | null>(null);
  const onScrollRef = useRef(onScroll);
  onScrollRef.current = onScroll;

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let instance: LocomotiveScroll | null = null;

    if (!prefersReducedMotion) {
      instance = new LocomotiveScroll({
        lenisOptions: {
          lerp: 0.085,
          duration: 1.15,
          smoothWheel: true,
          wheelMultiplier: 0.95,
          touchMultiplier: 1.5,
        },
        scrollCallback: ({ scroll, limit, velocity }) => {
          const progress = limit > 0 ? Math.min(1, Math.max(0, scroll / limit)) : 0;
          onScrollRef.current?.(progress, scroll, velocity);
        },
      });
      locoRef.current = instance;
    } else {
      const handleNativeScroll = () => {
        const scroll = window.scrollY;
        const limit = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        onScrollRef.current?.(Math.min(1, Math.max(0, scroll / limit)), scroll, 0);
      };
      window.addEventListener('scroll', handleNativeScroll, { passive: true });
      handleNativeScroll();
      return () => window.removeEventListener('scroll', handleNativeScroll);
    }

    // IntersectionObserver for crisp section reveal animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    const targets = document.querySelectorAll('.reveal-item');
    targets.forEach((el) => observer.observe(el));

    // Also notify initial scroll position
    const initialLimit = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    onScrollRef.current?.(Math.min(1, Math.max(0, window.scrollY / initialLimit)), window.scrollY, 0);

    return () => {
      observer.disconnect();
      instance?.destroy();
      locoRef.current = null;
    };
  }, []);

  const scrollTo = useCallback((target: string | HTMLElement | number) => {
    const instance = locoRef.current;
    if (instance) {
      instance.scrollTo(target, { offset: -72, duration: 1.1 });
      return;
    }
    if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'smooth' });
    } else if (typeof target === 'string') {
      const el = document.querySelector(target);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return { scrollTo, locoRef };
}
