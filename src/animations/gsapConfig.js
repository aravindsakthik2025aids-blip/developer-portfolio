import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let gsapInitialized = false;

try {
  gsap.registerPlugin(ScrollTrigger);
  gsapInitialized = true;
} catch (error) {
  console.warn('GSAP ScrollTrigger initialization failed, falling back to static layout:', error);
  gsapInitialized = false;
}

export const MOTION_EASE = 'power3.out';
export const MOTION_DURATION = 0.75;

export function isGsapReady() {
  return gsapInitialized;
}

export function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function isFinePointer() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(pointer: fine)').matches;
}

export { gsap, ScrollTrigger };
