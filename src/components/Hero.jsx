import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  UserCheck,
  AlertCircle,
} from 'lucide-react';
import { gsap, MOTION_EASE, isGsapReady, prefersReducedMotion } from '../animations/gsapConfig';
import { developerProfile } from '../data/profile';
import { downloadResumeIfAvailable } from '../utils/resumeHelper';
import MagneticButton from './MagneticButton';

export default function Hero() {
  const heroRef = useRef(null);
  const [photoMissing, setPhotoMissing] = useState(false);
  const [resumeStatus, setResumeStatus] = useState(null);

  useEffect(() => {
    if (!isGsapReady() || prefersReducedMotion() || !heroRef.current) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: MOTION_EASE } });

      tl.fromTo(
        '.hero-reveal',
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, stagger: 0.1 },
      ).fromTo(
        '.hero-photo-frame',
        { scale: 0.94, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.85 },
        '-=0.55',
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleResumeDownload = async () => {
    const result = await downloadResumeIfAvailable(developerProfile.resumePath);
    setResumeStatus(result);
  };

  const scrollToProjects = () => {
    const projectsEl = document.getElementById('projects');
    if (projectsEl) {
      projectsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const { links } = developerProfile;

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative flex min-h-screen flex-col justify-between px-4 pb-10 pt-28 sm:px-6 lg:px-8 lg:pt-32"
    >
      {/* Subtle radial atmospheric accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 -z-10 h-[480px] w-[720px] -translate-x-1/2 rounded-full opacity-35 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 50% 40%, rgba(182, 255, 74, 0.14), rgba(17, 22, 19, 0) 70%)',
        }}
      />

      <div className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left column: Introduction */}
        <div className="flex flex-col items-start lg:col-span-7">
          <div className="hero-reveal mb-5 inline-flex items-center gap-2.5 rounded-full border border-accent/25 bg-surface px-4 py-1.5 font-mono text-xs text-accent">
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse" aria-hidden="true" />
            <span>{developerProfile.availabilityBadge}</span>
          </div>

          <h1 className="hero-reveal font-display text-4xl font-bold leading-[1.06] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            {developerProfile.displayName}
          </h1>

          <p className="hero-reveal mt-4 font-mono text-sm font-medium text-accent sm:text-base">
            {developerProfile.role}
          </p>

          <p className="hero-reveal mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            {developerProfile.shortIntro}
          </p>

          {/* Primary Actions */}
          <div className="hero-reveal mt-8 flex flex-wrap items-center gap-4">
            <MagneticButton
              as="button"
              type="button"
              onClick={scrollToProjects}
              className="rounded-xl bg-accent px-6 py-3.5 font-display text-sm font-semibold text-void shadow-glow transition-all hover:bg-accent-dim focus-visible:ring-2 focus-visible:ring-accent sm:text-base"
            >
              <span>View My Work</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>

            <MagneticButton
              as="button"
              type="button"
              onClick={handleResumeDownload}
              className="rounded-xl border border-white/15 bg-surface px-6 py-3.5 font-display text-sm font-semibold text-ink transition-all hover:border-accent/50 hover:text-accent sm:text-base"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </MagneticButton>
          </div>

          {/* Honest resume feedback if file not supplied yet */}
          {resumeStatus && (
            <div
              role="status"
              aria-live="polite"
              className={`mt-4 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs sm:text-sm ${
                resumeStatus.ok
                  ? 'border-accent/35 bg-accent/10 text-accent'
                  : 'border-amber-400/35 bg-amber-400/10 text-amber-200'
              }`}
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{resumeStatus.message}</span>
            </div>
          )}
        </div>

        {/* Right column: Actual profile photograph */}
        <div className="hero-photo-frame relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-md">
          {/* Restrained neon-lime frame glow */}
          <div
            aria-hidden="true"
            className="absolute -inset-2 rounded-[1.75rem] opacity-40 blur-2xl"
            style={{
              background:
                'linear-gradient(135deg, rgba(182, 255, 74, 0.25), rgba(17, 22, 19, 0.1) 60%, rgba(182, 255, 74, 0.15))',
            }}
          />

          <div className="relative overflow-hidden rounded-[1.5rem] border border-white/15 bg-surface p-2 shadow-card">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.1rem] bg-void">
              {!photoMissing ? (
                <img
                  src={developerProfile.profilePhoto.src}
                  alt={developerProfile.profilePhoto.alt}
                  onError={() => setPhotoMissing(true)}
                  loading="eager"
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-grid-subtle p-6 text-center">
                  <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-2xl border border-accent/30 bg-accent/10 text-accent">
                    <UserCheck className="h-9 w-9" aria-hidden="true" />
                  </div>
                  <p className="font-mono text-xs uppercase tracking-widest text-accent">
                    Profile Photo Slot
                  </p>
                  <p className="mt-2 max-w-[240px] text-sm leading-relaxed text-ink-muted">
                    Add your actual portrait photograph at{' '}
                    <code className="rounded bg-white/5 px-1.5 py-0.5 text-xs text-ink">
                      public/images/profile.jpg
                    </code>
                    .
                  </p>
                </div>
              )}

              {/* Subtle bottom gradient for frame integration */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-void/75 via-void/20 to-transparent"
              />
            </div>

            <div className="flex items-center justify-between px-3 py-2.5 font-mono text-xs text-ink-muted">
              <span>{developerProfile.location}</span>
              <span className="text-accent">PORTFOLIO // v1.0</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom row: Social links & scroll cue */}
      <div className="mx-auto mt-12 flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
        <div className="flex flex-wrap items-center gap-3" aria-label="Developer social profiles">
          {links.github ? (
            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-surface px-3 py-1.5 font-mono text-xs text-ink-muted transition-colors hover:border-accent/40 hover:text-accent"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-lg border border-dashed border-white/15 bg-surface/50 px-3 py-1.5 font-mono text-xs text-ink-subtle">
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub: [Add URL]</span>
            </span>
          )}

          {links.linkedin ? (
            <a
              href={links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-surface px-3 py-1.5 font-mono text-xs text-ink-muted transition-colors hover:border-accent/40 hover:text-accent"
            >
              <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-lg border border-dashed border-white/15 bg-surface/50 px-3 py-1.5 font-mono text-xs text-ink-subtle">
              <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>LinkedIn: [Add URL]</span>
            </span>
          )}

          {links.email ? (
            <a
              href={`mailto:${links.email}`}
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-surface px-3 py-1.5 font-mono text-xs text-ink-muted transition-colors hover:border-accent/40 hover:text-accent"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{links.email}</span>
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-lg border border-dashed border-white/15 bg-surface/50 px-3 py-1.5 font-mono text-xs text-ink-subtle">
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Email: [Add Email]</span>
            </span>
          )}
        </div>

        <a
          href="#about"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ink-muted transition-colors hover:text-accent"
        >
          <span>Scroll to explore</span>
          <ArrowDown className="h-3.5 w-3.5 text-accent motion-safe:animate-bounce" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
