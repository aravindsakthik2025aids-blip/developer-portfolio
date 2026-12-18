import { useEffect, useRef, useState } from 'react';
import { isFinePointer, prefersReducedMotion } from '../animations/gsapConfig';

const STAR_COLORS = ['#B6FF4A', '#8CFF00', '#F5F7F4', '#D4DCD6'];
const MAX_STARS = 48;

function drawSparkleStar(ctx, x, y, outerRadius, rotation, color, alpha) {
  const innerRadius = outerRadius * 0.28;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = 10;

  ctx.beginPath();
  for (let i = 0; i < 8; i += 1) {
    const r = i % 2 === 0 ? outerRadius : innerRadius;
    const angle = (i * Math.PI) / 4;
    const px = Math.cos(angle) * r;
    const py = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/**
 * Custom cyber cursor with sparkling star particle trail and ambient pointer glow
 * rendered on fine-pointer desktop devices when reduced motion is off.
 */
export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const glowRef = useRef(null);
  const canvasRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!isFinePointer() || prefersReducedMotion()) {
      setEnabled(false);
      return undefined;
    }

    setEnabled(true);

    const canvas = canvasRef.current;
    const ctx = canvas ? canvas.getContext('2d') : null;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resizeCanvas = () => {
      if (!canvas || !ctx) return;
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeCanvas();

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let lastSpawnX = mouseX;
    let lastSpawnY = mouseY;
    let ringX = mouseX;
    let ringY = mouseY;
    let glowX = mouseX;
    let glowY = mouseY;
    let visible = false;
    let isInteractive = false;
    let rafId = null;
    const stars = [];

    const spawnStars = (x, y, count = 2) => {
      for (let i = 0; i < count; i += 1) {
        if (stars.length >= MAX_STARS) stars.shift();
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 1.4 + 0.35;
        stars.push({
          x: x + (Math.random() - 0.5) * 10,
          y: y + (Math.random() - 0.5) * 10,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.25,
          size: Math.random() * 5.5 + 3.5,
          rotation: Math.random() * Math.PI,
          spin: (Math.random() - 0.5) * 0.14,
          life: 1,
          decay: Math.random() * 0.022 + 0.024,
          twinklePhase: Math.random() * Math.PI * 2,
          color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
        });
      }
    };

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      const target = e.target;
      isInteractive = Boolean(target?.closest?.('a, button, input, textarea, [role="tab"]'));

      if (!visible) {
        visible = true;
        if (dotRef.current) dotRef.current.style.opacity = '1';
        if (ringRef.current) ringRef.current.style.opacity = '1';
        if (glowRef.current) glowRef.current.style.opacity = '1';
      }

      const dist = Math.hypot(mouseX - lastSpawnX, mouseY - lastSpawnY);
      if (dist >= 7) {
        spawnStars(mouseX, mouseY, isInteractive ? 2 : 1);
        lastSpawnX = mouseX;
        lastSpawnY = mouseY;
      }
    };

    const onMouseDown = (e) => {
      spawnStars(e.clientX, e.clientY, 6);
    };

    const onMouseLeave = () => {
      visible = false;
      if (dotRef.current) dotRef.current.style.opacity = '0';
      if (ringRef.current) ringRef.current.style.opacity = '0';
      if (glowRef.current) glowRef.current.style.opacity = '0';
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      glowX += (mouseX - glowX) * 0.1;
      glowY += (mouseY - glowY) * 0.1;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX - 3}px, ${mouseY - 3}px, 0) scale(${
          isInteractive ? 1.5 : 1
        })`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX - 18}px, ${ringY - 18}px, 0) scale(${
          isInteractive ? 1.45 : 1
        })`;
        ringRef.current.style.borderColor = isInteractive
          ? 'rgba(182, 255, 74, 0.85)'
          : 'rgba(182, 255, 74, 0.42)';
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${glowX - 210}px, ${glowY - 210}px, 0)`;
      }

      if (ctx && canvas) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        for (let i = stars.length - 1; i >= 0; i -= 1) {
          const s = stars[i];
          s.x += s.vx;
          s.y += s.vy;
          s.vy += 0.015;
          s.rotation += s.spin;
          s.twinklePhase += 0.28;
          s.life -= s.decay;

          if (s.life <= 0) {
            stars.splice(i, 1);
            continue;
          }

          const twinkleScale = 0.72 + Math.sin(s.twinklePhase) * 0.28;
          const radius = s.size * s.life * twinkleScale;
          drawSparkleStar(ctx, s.x, s.y, radius, s.rotation, s.color, s.life * 0.95);
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('resize', resizeCanvas, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('mouseleave', onMouseLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40"
      />
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-20 h-[420px] w-[420px] rounded-full opacity-0 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(circle, rgba(182, 255, 74, 0.095) 0%, rgba(140, 255, 0, 0.025) 42%, transparent 70%)',
          willChange: 'transform',
        }}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-50 h-9 w-9 rounded-full border opacity-0 transition-[opacity,border-color] duration-200"
        style={{ willChange: 'transform' }}
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-50 h-1.5 w-1.5 rounded-full bg-accent opacity-0 transition-opacity duration-200"
        style={{ willChange: 'transform' }}
      />
    </>
  );
}
