import { useEffect, useRef, useState } from 'react';
import { isFinePointer, prefersReducedMotion } from '../animations/gsapConfig';

/**
 * Decorative pointer-follow glow effect rendered strictly on fine-pointer
 * desktop devices when reduced motion is not enabled.
 */
export default function Cursor() {
  const glowRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!isFinePointer() || prefersReducedMotion()) {
      setEnabled(false);
      return undefined;
    }

    setEnabled(true);
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let currentX = mouseX;
    let currentY = mouseY;
    let visible = false;
    let rafId = null;

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible && glowRef.current) {
        visible = true;
        glowRef.current.style.opacity = '1';
      }
    };

    const handleMouseLeave = () => {
      visible = false;
      if (glowRef.current) {
        glowRef.current.style.opacity = '0';
      }
    };

    const tick = () => {
      currentX += (mouseX - currentX) * 0.16;
      currentY += (mouseY - currentY) * 0.16;

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${currentX - 180}px, ${currentY - 180}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-30 h-[360px] w-[360px] rounded-full opacity-0 transition-opacity duration-300"
      style={{
        background:
          'radial-gradient(circle, rgba(182, 255, 74, 0.085) 0%, rgba(182, 255, 74, 0.025) 40%, transparent 70%)',
        willChange: 'transform',
      }}
    />
  );
}
