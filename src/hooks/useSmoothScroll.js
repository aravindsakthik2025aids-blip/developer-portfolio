import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger, isGsapReady, prefersReducedMotion } from '../animations/gsapConfig';

/**
 * Integrates Lenis smooth scrolling cleanly with GSAP ScrollTrigger.
 * Disabled automatically when prefers-reduced-motion is enabled.
 */
export function useSmoothScroll(enabled = true) {
  const lenisRef = useRef(null);

  useEffect(() => {
    if (!enabled || prefersReducedMotion()) return undefined;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenisRef.current = lenis;
    window.__lenis = lenis;

    if (isGsapReady()) {
      lenis.on('scroll', ScrollTrigger.update);

      const tick = (time) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      return () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
        lenisRef.current = null;
        delete window.__lenis;
      };
    }

    let rafId = null;
    const raf = (time) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
      delete window.__lenis;
    };
  }, [enabled]);

  return lenisRef;
}

export function scrollToTarget(targetId) {
  const el = document.getElementById(targetId);
  if (!el) return;

  if (window.__lenis && !prefersReducedMotion()) {
    window.__lenis.scrollTo(el, { offset: 0, duration: 1.1 });
  } else {
    el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  }
}
