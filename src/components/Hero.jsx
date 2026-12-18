import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowDown,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  UserCheck,
} from 'lucide-react';
import {
  gsap,
  MOTION_EASE,
  isFinePointer,
  isGsapReady,
  prefersReducedMotion,
} from '../animations/gsapConfig';
import { developerProfile } from '../data/profile';
import { scrollToTarget } from '../hooks/useSmoothScroll';
import { downloadResumeIfAvailable } from '../utils/resumeHelper';
import MagneticButton from './MagneticButton';

const Background3D = lazy(() => import('./Background3D'));

const ROLE_PHRASES = [
  'DEVELOPER / CREATOR / PROBLEM SOLVER',
  'FULL-STACK WEB & AI SECURITY BUILDER',
  'B.TECH AI&DS · RAJALAKSHMI ENG. COLLEGE',
];

function SplitChars({ text, className = '', interactive = false }) {
  return (
    <span className={`inline-block ${className}`} aria-label={text}>
      {text.split('').map((char, idx) => (
        <span
          key={`${char}-${idx}`}
          aria-hidden="true"
          className={`hero-char inline-block ${
            interactive
              ? 'transition-transform duration-200 hover:-translate-y-1.5 hover:text-accent'
              : ''
          }`}
          style={{ willChange: 'transform, opacity' }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </span>
  );
}

export default function Hero({ ready = true }) {
  const heroRef = useRef(null);
  const portraitTiltRef = useRef(null);
  const [photoMissing, setPhotoMissing] = useState(false);
  const [resumeStatus, setResumeStatus] = useState(null);
  const [roleIndex, setRoleIndex] = useState(0);

  // Rotating cyber role phrase
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLE_PHRASES.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, []);

  // Distinct, fast & crisp Hero entrance animations (zero hidden/sluggish elements)
  useEffect(() => {
    if (!ready || !isGsapReady() || prefersReducedMotion() || !heroRef.current) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: MOTION_EASE } });

      tl.fromTo(
        '.hero-intro',
        { x: -24, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.45 },
      )
        .fromTo(
          '.hero-char',
          { y: 40, opacity: 0, scale: 0.85 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.52,
            stagger: 0.022,
            ease: 'back.out(1.4)',
          },
          '-=0.2',
        )
        .fromTo(
          '.hero-wipe-bar',
          { scaleY: 0, transformOrigin: 'top center' },
          { scaleY: 1, duration: 0.45, ease: 'power3.out' },
          '-=0.35',
        )
        .fromTo(
          '.hero-line-reveal',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.48, stagger: 0.07 },
          '-=0.32',
        )
        .fromTo(
          '.hero-portrait-clip',
          { clipPath: 'circle(12% at 50% 50%)', opacity: 0.5 },
          {
            clipPath: 'circle(100% at 50% 50%)',
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
          },
          '-=0.65',
        )
        .fromTo(
          '.hero-hud-fade',
          { opacity: 0, scale: 0.95 },
          { opacity: 1, scale: 1, duration: 0.45, stagger: 0.06 },
          '-=0.45',
        );

      // Gentle vertical levitation on portrait frame
      gsap.to('.hero-portrait-float', {
        y: -8,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Subtle scroll parallax WITHOUT dimming Hero opacity
      gsap.to('.hero-scroll-layer', {
        y: -28,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, [ready]);

  // 3D holographic perspective tilt on portrait card (desktop fine pointer only)
  const handlePortraitMove = (e) => {
    if (!isFinePointer() || prefersReducedMotion() || !portraitTiltRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    portraitTiltRef.current.style.transform = `perspective(1000px) rotateX(${-y * 7}deg) rotateY(${
      x * 7
    }deg) translateZ(0)`;
  };

  const handlePortraitLeave = () => {
    if (!portraitTiltRef.current) return;
    portraitTiltRef.current.style.transform =
      'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)';
  };

  const handleResumeDownload = async () => {
    const result = await downloadResumeIfAvailable(developerProfile.resumePath);
    setResumeStatus(result);
  };

  const { links } = developerProfile;

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden px-4 pb-8 pt-28 sm:px-6 lg:px-8 lg:pt-32"
    >
      {/* 3D Torus Reactor + Wireframe + Particles */}
      <Suspense fallback={null}>
        <Background3D />
      </Suspense>

      {/* High-contrast readability scrim behind left editorial typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 -z-[5] w-full bg-gradient-to-r from-void/90 via-void/65 to-transparent lg:w-3/4"
      />

      <div
        className={`hero-scroll-layer mx-auto grid w-full max-w-6xl flex-1 items-center gap-12 lg:grid-cols-12 lg:gap-8 ${
          ready || prefersReducedMotion() ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {/* LEFT COLUMN */}
        <div className="flex flex-col items-start lg:col-span-7">
          <div className="hero-intro mb-4 inline-flex items-center gap-2.5 rounded-full border border-accent/40 bg-void/90 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-accent shadow-glow backdrop-blur-md">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-bright opacity-80" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span>HELLO, WORLD! I&apos;M</span>
          </div>

          {/* Crisp High-Contrast Staggered Name */}
          <h1 className="font-display text-5xl font-bold leading-[0.96] tracking-tight sm:text-6xl lg:text-7xl xl:text-[5.25rem]">
            <SplitChars
              text="ARAVIND"
              interactive
              className="block text-ink drop-shadow-[0_2px_20px_rgba(245,247,244,0.22)]"
            />
            <SplitChars
              text="SAKTHI .K"
              className="mt-1.5 block text-accent drop-shadow-[0_2px_24px_rgba(182,255,74,0.35)]"
            />
          </h1>

          {/* Animated Sliding Role Ticker */}
          <div className="hero-line-reveal mt-5 h-7 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={ROLE_PHRASES[roleIndex]}
                initial={{ y: 18, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -18, opacity: 0 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.16em] text-accent sm:text-sm"
              >
                <span className="text-ink-subtle">&gt;</span>
                <span>{ROLE_PHRASES[roleIndex]}</span>
                <span aria-hidden="true" className="inline-block h-4 w-2 animate-pulse bg-accent" />
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Main Statement Headline */}
          <div className="hero-line-reveal relative mt-5 rounded-r-xl bg-void/55 py-2 pl-4 pr-3 backdrop-blur-sm">
            <span
              aria-hidden="true"
              className="hero-wipe-bar absolute inset-y-0 left-0 w-[3px] rounded-full bg-gradient-to-b from-accent via-accent-bright to-accent/40 shadow-[0_0_16px_#8CFF00]"
            />
            <p className="font-display text-lg font-bold uppercase tracking-wide text-ink sm:text-2xl">
              I DON&apos;T JUST WRITE CODE.
              <span className="block text-accent">I CREATE WHAT&apos;S NEXT.</span>
            </p>
          </div>

          <p className="hero-line-reveal mt-5 max-w-xl text-base leading-relaxed text-chrome sm:text-lg">
            I transform ideas into interactive digital experiences through technology, creativity
            and continuous learning.
          </p>

          {/* Primary CTAs */}
          <div className="hero-line-reveal mt-8 flex flex-wrap items-center gap-4">
            <MagneticButton
              as="button"
              type="button"
              onClick={() => scrollToTarget('projects')}
              className="rounded-xl bg-accent px-6 py-3.5 font-display text-sm font-bold tracking-wider text-void shadow-glow-strong transition-all hover:bg-accent-bright sm:text-base"
            >
              <span>EXPLORE MY WORK</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>

            <MagneticButton
              as="button"
              type="button"
              onClick={() => scrollToTarget('contact')}
              className="rounded-xl border border-accent/45 bg-surface/90 px-6 py-3.5 font-display text-sm font-bold tracking-wider text-ink backdrop-blur-md transition-all hover:border-accent hover:text-accent sm:text-base"
            >
              <span>LET&apos;S CONNECT</span>
            </MagneticButton>
          </div>

          {/* Social Links & Resume */}
          <div className="hero-line-reveal mt-7 flex flex-wrap items-center gap-3">
            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-surface/90 px-3.5 py-2 font-mono text-xs text-ink transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <a
              href={links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-surface/90 px-3.5 py-2 font-mono text-xs text-ink transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent"
            >
              <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>

            <button
              type="button"
              onClick={handleResumeDownload}
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-surface/90 px-3.5 py-2 font-mono text-xs text-ink transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Resume.pdf</span>
            </button>
          </div>

          {resumeStatus && (
            <div
              role="status"
              aria-live="polite"
              className={`mt-4 flex items-start gap-2 rounded-xl border px-3.5 py-2.5 text-xs ${
                resumeStatus.ok
                  ? 'border-accent/40 bg-accent/10 text-accent'
                  : 'border-amber-400/35 bg-amber-400/10 text-amber-200'
              }`}
            >
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{resumeStatus.message}</span>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: Bright, High-Contrast 3D-Tilt Cyber Portrait Frame */}
        <div
          onMouseMove={handlePortraitMove}
          onMouseLeave={handlePortraitLeave}
          className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-[420px]"
        >
          <div
            ref={portraitTiltRef}
            className="relative transition-transform duration-200 ease-out"
            style={{ willChange: 'transform' }}
          >
            <div className="hero-portrait-float relative">
              {/* Dual counter-rotating orbital scanning rings */}
              <div
                aria-hidden="true"
                className="hero-hud-fade animate-orbit-slow pointer-events-none absolute -inset-7 -z-10 rounded-full border border-dashed border-accent/35"
              />
              <div
                aria-hidden="true"
                className="hero-hud-fade animate-orbit-reverse pointer-events-none absolute -inset-4 -z-10 rounded-full border border-dotted border-white/25"
              />
              <div
                aria-hidden="true"
                className="hero-hud-fade pointer-events-none absolute -inset-3 -z-10 rounded-[1.8rem] opacity-65 blur-2xl"
                style={{
                  background:
                    'radial-gradient(circle at 55% 35%, rgba(182, 255, 74, 0.35), rgba(5, 7, 6, 0) 70%)',
                }}
              />

              {/* Technical HUD Corner Brackets */}
              <span
                aria-hidden="true"
                className="hero-hud-fade pointer-events-none absolute -left-2.5 -top-2.5 z-20 h-6 w-6 border-l-2 border-t-2 border-accent"
              />
              <span
                aria-hidden="true"
                className="hero-hud-fade pointer-events-none absolute -right-2.5 -top-2.5 z-20 h-6 w-6 border-r-2 border-t-2 border-accent"
              />
              <span
                aria-hidden="true"
                className="hero-hud-fade pointer-events-none absolute -bottom-2.5 -left-2.5 z-20 h-6 w-6 border-b-2 border-l-2 border-accent"
              />
              <span
                aria-hidden="true"
                className="hero-hud-fade pointer-events-none absolute -bottom-2.5 -right-2.5 z-20 h-6 w-6 border-b-2 border-r-2 border-accent"
              />

              {/* Top HUD technical label */}
              <div className="hero-hud-fade mb-2.5 flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-ink">
                <span className="text-accent">SYS.ID // ARAVIND_01</span>
                <span>CHENNAI · IN</span>
              </div>

              {/* Iris-revealed portrait frame */}
              <div className="hero-portrait-clip group relative overflow-hidden rounded-[1.35rem] border border-accent/45 bg-surface p-2 shadow-glow transition-colors duration-300 hover:border-accent">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1rem] bg-void">
                  {!photoMissing ? (
                    <img
                      src={developerProfile.profilePhoto.src}
                      alt={developerProfile.profilePhoto.alt}
                      onError={() => setPhotoMissing(true)}
                      loading="eager"
                      className="h-full w-full object-cover object-top brightness-105 contrast-105 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-cyber-grid p-6 text-center">
                      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-accent/35 bg-accent/10 text-accent">
                        <UserCheck className="h-8 w-8" aria-hidden="true" />
                      </div>
                      <p className="font-mono text-xs uppercase tracking-widest text-accent">
                        Profile Portrait Slot
                      </p>
                      <p className="mt-2 text-xs text-ink-muted">
                        Place photo at <code>public/images/profile.jpg</code>
                      </p>
                    </div>
                  )}

                  {/* Cyber scanning laser beam */}
                  <div
                    aria-hidden="true"
                    className="animate-cyber-scan pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-accent/20 to-transparent"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-void/85 via-void/25 to-transparent"
                  />

                  {/* HUD overlay inside portrait */}
                  <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl border border-accent/30 bg-void/85 px-3 py-2 backdrop-blur-md">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink">
                      AI&amp;DS · 2ND YR
                    </span>
                    <span className="font-mono text-[10px] font-semibold text-accent">
                      VERIFIED // REC
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Cue */}
      <div className="mx-auto mt-10 flex w-full max-w-6xl items-center justify-between border-t border-white/15 pt-5">
        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
          ARAVIND — BEYOND THE CODE
        </span>

        <motion.button
          type="button"
          onClick={() => scrollToTarget('about')}
          whileHover={{ y: 2 }}
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-ink transition-colors hover:text-accent"
        >
          <span>Scroll</span>
          <ArrowDown className="h-3.5 w-3.5 text-accent motion-safe:animate-bounce" aria-hidden="true" />
        </motion.button>
      </div>
    </section>
  );
}
