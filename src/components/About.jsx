import { useEffect, useRef } from 'react';
import { Award, BookOpen, Compass, Cpu, GraduationCap, MapPin } from 'lucide-react';
import { gsap, MOTION_EASE, isGsapReady, prefersReducedMotion } from '../animations/gsapConfig';
import { timelineEntries } from '../data/experience';
import { developerProfile } from '../data/profile';

const PILLARS = [
  {
    icon: Cpu,
    title: 'Software Development & Architecture',
    detail:
      'Interested in building end-to-end systems—connecting clean user interfaces with structured REST APIs and relational databases.',
  },
  {
    icon: Compass,
    title: 'Problem-Solving Approach',
    detail:
      'Breaking complex ideas into modular, testable components—from event registration flows to deterministic AI tool-call policies.',
  },
  {
    icon: BookOpen,
    title: 'Continuous Learning Journey',
    detail:
      'Advancing through hands-on builds, 24-hour hackathons, UI/UX & Git workshops, and daily experimentation with modern stacks.',
  },
];

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (!isGsapReady() || prefersReducedMotion() || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-reveal',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.09,
          ease: MOTION_EASE,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative border-t border-white/5 bg-surface/40 px-4 py-24 sm:px-6 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Label */}
        <div className="about-reveal mb-5 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.24em] text-accent">
          <span>01 / BEHIND THE CODE</span>
          <span className="h-px w-14 bg-accent/40" aria-hidden="true" />
        </div>

        {/* Oversized Editorial Headline */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <h2
              id="about-heading"
              className="about-reveal font-display text-4xl font-bold uppercase leading-[0.98] tracking-tight text-ink sm:text-5xl lg:text-6xl"
            >
              CURIOUS MIND.
              <span className="mt-1 block text-accent">CREATIVE BUILDER.</span>
            </h2>

            <div className="mt-8 space-y-5 text-base leading-relaxed text-ink-muted sm:text-lg">
              <p className="about-reveal">
                I&apos;m <strong className="font-semibold text-ink">Aravind Sakthi .K</strong>, a
                second-year Artificial Intelligence &amp; Data Science (AI&amp;DS) student at{' '}
                <strong className="font-semibold text-ink">Rajalakshmi Engineering College</strong>{' '}
                in Chennai. I enjoy turning ideas into practical digital products that solve real
                problems with clarity and reliability.
              </p>
              <p className="about-reveal">
                My focus spans full-stack web engineering, relational database design, and
                security-conscious AI workflows—iterating rapidly across projects like{' '}
                <span className="text-ink">CampusConnect</span>,{' '}
                <span className="text-ink">Fincate</span>, and{' '}
                <span className="text-ink">Latch AI Security Gateway</span>.
              </p>
            </div>

            {/* 3 Core Engineering Pillars */}
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="about-reveal rounded-2xl border border-border-neon bg-void/80 p-4 transition-colors hover:border-accent/45"
                  >
                    <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl border border-border-neon bg-accent/10 text-accent">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-sm font-bold text-ink">{pillar.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">{pillar.detail}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Verified Snapshot & Milestones */}
          <aside className="about-reveal space-y-6 lg:col-span-5">
            <div className="rounded-card border border-border-neon bg-void/90 p-6 shadow-card">
              <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3.5">
                <span className="font-mono text-xs uppercase tracking-widest text-accent">
                  IDENTITY // TELEMETRY
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-muted">
                  <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  {developerProfile.location}
                </span>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-neon bg-surface text-accent">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                    Education
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-ink">
                    B.Tech. Artificial Intelligence &amp; Data Science (AI&amp;DS) · 2nd Year
                  </p>
                  <p className="text-xs text-ink-muted">Rajalakshmi Engineering College, Chennai</p>
                </div>
              </div>
            </div>

            {/* Verified Timeline of Certificates & Events */}
            <div className="rounded-card border border-white/10 bg-void/90 p-6 shadow-card">
              <div className="mb-5 flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-widest text-ink">
                  Verified Timeline
                </span>
                <Award className="h-4 w-4 text-accent" aria-hidden="true" />
              </div>

              <ol className="relative space-y-4 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-px before:bg-white/10">
                {timelineEntries.map((entry) => (
                  <li key={entry.id} className="relative pl-6">
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-accent bg-void"
                    />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-display text-sm font-semibold text-ink">{entry.title}</h4>
                      <span className="font-mono text-[10px] text-accent">{entry.period}</span>
                    </div>
                    <p className="mt-0.5 font-mono text-[11px] text-ink-muted">
                      {entry.organization}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
