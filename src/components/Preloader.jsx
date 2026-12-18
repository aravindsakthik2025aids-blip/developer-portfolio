import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Sparkles, Zap } from 'lucide-react';
import { ScrollTrigger, isGsapReady, prefersReducedMotion } from '../animations/gsapConfig';
import MagneticButton from './MagneticButton';

export default function Preloader({ onComplete }) {
  const [clashingOut, setClashingOut] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [convergence, setConvergence] = useState(0);
  const [readyToEnter, setReadyToEnter] = useState(() => prefersReducedMotion());

  const canvasRef = useRef(null);
  const startBtnRef = useRef(null);
  const blastModeRef = useRef(false);

  // Lock page scroll while landing gate is open
  useEffect(() => {
    if (dismissed) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [dismissed]);

  // Dual-world convergence meter (0 -> 100%)
  useEffect(() => {
    if (prefersReducedMotion()) {
      setConvergence(100);
      setReadyToEnter(true);
      return undefined;
    }

    const start = performance.now();
    const duration = 1350;
    let rafId = null;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setConvergence(pct);

      if (elapsed < duration) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setReadyToEnter(true);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Two Worlds Clashing Canvas Simulation:
  // Left Chrome-Silver World vs Right Electric Neon-Green World colliding at center rift
  useEffect(() => {
    if (dismissed || prefersReducedMotion()) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let w = window.innerWidth;
    let h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const isDesktop = w >= 768;
    const streamCount = isDesktop ? 56 : 28;

    const makeStreamParticle = (side) => ({
      side, // 'left' (chrome) | 'right' (neon)
      x: side === 'left' ? Math.random() * (w * 0.45) : w - Math.random() * (w * 0.45),
      y: h * 0.5 + (Math.random() - 0.5) * h * 0.72,
      speed: Math.random() * 2.4 + 1.4,
      size: Math.random() * 2.2 + 1.0,
      alpha: Math.random() * 0.6 + 0.35,
    });

    const streams = [
      ...Array.from({ length: streamCount }, () => makeStreamParticle('left')),
      ...Array.from({ length: streamCount }, () => makeStreamParticle('right')),
    ];

    const sparks = [];
    const ripples = [{ r: 10, maxR: Math.max(w, h) * 0.45, alpha: 0.7 }];
    let frame = 0;

    const spawnCollisionSparks = (count, speedBoost = 1) => {
      const cx = w / 2;
      const cy = h / 2;
      for (let i = 0; i < count; i += 1) {
        if (sparks.length > 120) sparks.shift();
        // Mostly erupt upward/downward/diagonally from the vertical clash seam
        const baseAngle =
          Math.random() > 0.5
            ? Math.PI / 2 + (Math.random() - 0.5) * 1.6
            : -Math.PI / 2 + (Math.random() - 0.5) * 1.6;
        const speed = (Math.random() * 4.2 + 1.5) * speedBoost;
        sparks.push({
          x: cx + (Math.random() - 0.5) * 14,
          y: cy + (Math.random() - 0.5) * 110,
          vx: Math.cos(baseAngle) * speed + (Math.random() - 0.5) * 2.2,
          vy: Math.sin(baseAngle) * speed,
          life: 1,
          decay: Math.random() * 0.025 + 0.018,
          size: Math.random() * 2.4 + 1.1,
          isNeon: Math.random() > 0.38,
        });
      }
    };

    let rafId = null;
    const render = () => {
      frame += 1;
      const cx = w / 2;
      const cy = h / 2;
      const blasting = blastModeRef.current;

      ctx.clearRect(0, 0, w, h);

      // Draw two opposing planetary energy arcs converging at the center
      const orbRadius = Math.min(w, h) * (isDesktop ? 0.36 : 0.42);
      const clashJitter = Math.sin(frame * 0.14) * 4;
      const leftCenterX = cx - orbRadius * 0.68 + clashJitter;
      const rightCenterX = cx + orbRadius * 0.68 - clashJitter;

      // Left Chrome-Silver World Glow
      const leftGrad = ctx.createRadialGradient(
        leftCenterX,
        cy,
        orbRadius * 0.1,
        leftCenterX,
        cy,
        orbRadius * 1.25,
      );
      leftGrad.addColorStop(0, 'rgba(245, 247, 244, 0.18)');
      leftGrad.addColorStop(0.55, 'rgba(212, 220, 214, 0.07)');
      leftGrad.addColorStop(1, 'rgba(5, 7, 6, 0)');
      ctx.fillStyle = leftGrad;
      ctx.beginPath();
      ctx.arc(leftCenterX, cy, orbRadius * 1.25, 0, Math.PI * 2);
      ctx.fill();

      // Right Electric Neon-Lime World Glow
      const rightGrad = ctx.createRadialGradient(
        rightCenterX,
        cy,
        orbRadius * 0.1,
        rightCenterX,
        cy,
        orbRadius * 1.25,
      );
      rightGrad.addColorStop(0, 'rgba(140, 255, 0, 0.24)');
      rightGrad.addColorStop(0.55, 'rgba(182, 255, 74, 0.09)');
      rightGrad.addColorStop(1, 'rgba(5, 7, 6, 0)');
      ctx.fillStyle = rightGrad;
      ctx.beginPath();
      ctx.arc(rightCenterX, cy, orbRadius * 1.25, 0, Math.PI * 2);
      ctx.fill();

      // Opposing wireframe hemispheres
      ctx.save();
      ctx.strokeStyle = 'rgba(245, 247, 244, 0.14)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(leftCenterX, cy, orbRadius, -Math.PI * 0.48, Math.PI * 0.48);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(182, 255, 74, 0.28)';
      ctx.beginPath();
      ctx.arc(rightCenterX, cy, orbRadius, Math.PI * 0.52, Math.PI * 1.48);
      ctx.stroke();
      ctx.restore();

      // Center vertical crackling energy rift
      ctx.save();
      ctx.beginPath();
      const seamHeight = h * 0.62;
      const startY = cy - seamHeight / 2;
      const segments = 16;
      ctx.moveTo(cx, startY);
      for (let i = 1; i < segments; i += 1) {
        const py = startY + (seamHeight / segments) * i;
        const offset = (Math.random() - 0.5) * (blasting ? 26 : 10);
        ctx.lineTo(cx + offset, py);
      }
      ctx.lineTo(cx, startY + seamHeight);
      ctx.strokeStyle = 'rgba(182, 255, 74, 0.45)';
      ctx.shadowColor = '#8CFF00';
      ctx.shadowBlur = 16;
      ctx.lineWidth = blasting ? 3 : 1.6;
      ctx.stroke();
      ctx.restore();

      // Stream particles rushing from both sides toward the center seam
      for (let i = 0; i < streams.length; i += 1) {
        const p = streams[i];
        const mult = blasting ? 3.5 : 1;
        if (p.side === 'left') {
          p.x += p.speed * mult;
          if (p.x >= cx - 4) {
            Object.assign(p, makeStreamParticle('left'));
            p.x = -10;
          }
        } else {
          p.x -= p.speed * mult;
          if (p.x <= cx + 4) {
            Object.assign(p, makeStreamParticle('right'));
            p.x = w + 10;
          }
        }

        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.side === 'left' ? p.x - 10 : p.x + 10, p.y);
        ctx.strokeStyle =
          p.side === 'left'
            ? `rgba(245, 247, 244, ${p.alpha})`
            : `rgba(182, 255, 74, ${p.alpha})`;
        ctx.lineWidth = p.size;
        ctx.stroke();
      }

      // Emit collision sparks continuously at the seam
      if (frame % 3 === 0) {
        spawnCollisionSparks(blasting ? 10 : 3, blasting ? 2.2 : 1);
      }
      if (frame % 75 === 0 || (blasting && frame % 8 === 0)) {
        ripples.push({ r: 12, maxR: Math.max(w, h) * 0.52, alpha: blasting ? 0.9 : 0.48 });
      }

      // Shockwave ripples radiating from center collision
      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const rp = ripples[i];
        rp.r += blasting ? 14 : 4.2;
        rp.alpha *= 0.972;
        if (rp.alpha < 0.02 || rp.r > rp.maxR) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(cx, cy, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(182, 255, 74, ${rp.alpha})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      // Sparks flying out from clash
      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const sp = sparks[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.life -= sp.decay;
        if (sp.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size * sp.life, 0, Math.PI * 2);
        ctx.fillStyle = sp.isNeon
          ? `rgba(182, 255, 74, ${sp.life})`
          : `rgba(245, 247, 244, ${sp.life})`;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(render);
    };

    window.addEventListener('resize', resize, { passive: true });
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [dismissed]);

  useEffect(() => {
    if (readyToEnter && !clashingOut && !dismissed) {
      startBtnRef.current?.focus();
    }
  }, [readyToEnter, clashingOut, dismissed]);

  const handleEnter = () => {
    if (clashingOut || dismissed) return;
    window.scrollTo(0, 0);

    if (prefersReducedMotion()) {
      setDismissed(true);
      onComplete?.();
      return;
    }

    setClashingOut(true);
    blastModeRef.current = true;
    onComplete?.();

    window.setTimeout(() => {
      setDismissed(true);
      if (isGsapReady()) {
        ScrollTrigger.refresh();
      }
    }, 580);
  };

  return (
    <AnimatePresence>
      {!dismissed && (
        <motion.div
          key="two-worlds-clash-gate"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }}
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio launch screen"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-void px-4 py-8"
        >
          {/* Cyber Grid + Two-World Collision Canvas */}
          <div aria-hidden="true" className="bg-cyber-grid pointer-events-none absolute inset-0 opacity-45" />
          <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0" />

          {/* Left & Right World Split Panels that slide apart on Enter */}
          <motion.div
            aria-hidden="true"
            animate={clashingOut ? { x: '-100%' } : { x: '0%' }}
            transition={{ duration: 0.58, delay: 0.12, ease: [0.77, 0, 0.175, 1] }}
            className="pointer-events-none absolute inset-y-0 left-0 z-20 w-1/2 border-r border-white/10 bg-gradient-to-r from-void/70 to-transparent"
          />
          <motion.div
            aria-hidden="true"
            animate={clashingOut ? { x: '100%' } : { x: '0%' }}
            transition={{ duration: 0.58, delay: 0.12, ease: [0.77, 0, 0.175, 1] }}
            className="pointer-events-none absolute inset-y-0 right-0 z-20 w-1/2 border-l border-accent/20 bg-gradient-to-l from-void/70 to-transparent"
          />

          {/* Top & Bottom HUD Frame Labels */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 top-5 z-30 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.24em] sm:inset-x-10"
          >
            <span className="text-chrome">WORLD 01 // CODE &amp; SYSTEMS</span>
            <span className="text-accent">WORLD 02 // AI &amp; SECURITY</span>
          </div>

          {/* Center Clash Interface */}
          <motion.div
            animate={
              clashingOut
                ? { scale: 1.14, opacity: 0, filter: 'blur(6px)' }
                : { scale: 1, opacity: 1, filter: 'blur(0px)' }
            }
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-30 flex w-full max-w-2xl flex-col items-center text-center"
          >
            {/* Convergence Badge */}
            <motion.div
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-border-neon bg-void/85 px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-accent shadow-glow backdrop-blur-md"
            >
              <Zap className="h-3.5 w-3.5 text-accent-bright" aria-hidden="true" />
              <span>TWO WORLDS CONVERGING</span>
            </motion.div>

            {/* Split-World Kinetic Name Crash */}
            <h1 className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-display text-4xl font-bold uppercase tracking-tight sm:text-6xl lg:text-7xl">
              <motion.span
                initial={{ x: -70, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="text-ink drop-shadow-[0_0_24px_rgba(245,247,244,0.3)]"
              >
                ARAVIND
              </motion.span>
              <motion.span
                initial={{ x: 70, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="text-accent drop-shadow-[0_0_28px_rgba(140,255,0,0.45)]"
              >
                SAKTHI .K
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="mt-4 max-w-lg text-sm font-medium tracking-wide text-chrome sm:text-base"
            >
              Where <span className="text-ink font-semibold">Full-Stack Engineering</span> collides
              with <span className="text-accent font-semibold">AI &amp; Cyber Security</span>.
            </motion.p>

            {/* NEW: Dual-World Opposing Collision Meter (replaces old boot box) */}
            <div className="mt-8 w-full max-w-lg rounded-2xl border border-white/10 bg-void/75 p-4 backdrop-blur-xl sm:p-5">
              <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
                <span className="text-ink">ENGINEERING CORE</span>
                <span className="font-bold text-accent">
                  CLASH // {String(convergence).padStart(3, '0')}%
                </span>
                <span className="text-accent">AI &amp; CYBER</span>
              </div>

              {/* Dual opposing bars crashing into center */}
              <div className="relative flex h-2.5 w-full items-center overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full bg-gradient-to-r from-white/40 to-ink transition-[width] duration-75"
                  style={{ width: `${convergence / 2}%` }}
                />
                <div className="flex-1" />
                <div
                  className="h-full bg-gradient-to-l from-accent-bright to-accent transition-[width] duration-75"
                  style={{ width: `${convergence / 2}%` }}
                />

                {/* Center spark dot when bars meet */}
                {convergence >= 96 && (
                  <span
                    aria-hidden="true"
                    className="absolute left-1/2 top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-bright shadow-[0_0_14px_#8CFF00]"
                  />
                )}
              </div>

              <div className="mt-3 flex items-center justify-between font-mono text-[10px] text-ink-muted">
                <span>JAVA · SPRING BOOT · REACT</span>
                <span>PYTHON · FASTAPI · LATCH AI</span>
              </div>
            </div>

            {/* Interactive Entry Button */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.3 }}
              className="mt-8 flex flex-col items-center gap-3"
            >
              <div className="relative">
                {readyToEnter && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-1.5 animate-pulse rounded-2xl bg-accent/40 blur-md"
                  />
                )}
                <MagneticButton
                  as="button"
                  ref={startBtnRef}
                  type="button"
                  onClick={handleEnter}
                  className={`relative rounded-xl px-9 py-4 font-display text-sm font-bold uppercase tracking-[0.2em] transition-all sm:text-base ${
                    readyToEnter
                      ? 'bg-accent text-void shadow-glow-strong hover:bg-accent-bright'
                      : 'border border-border-neon bg-surface text-accent hover:border-accent'
                  }`}
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>{readyToEnter ? 'ENTER UNIVERSE' : 'SKIP & ENTER'}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>
              </div>

              <p className="font-mono text-[11px] uppercase tracking-widest text-ink-subtle">
                Click or press Enter to ignite the experience
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
