import { useEffect, useRef } from 'react';
import { BookOpen, Compass, GraduationCap, MapPin } from 'lucide-react';
import { gsap, MOTION_EASE, isGsapReady, prefersReducedMotion } from '../animations/gsapConfig';
import { developerProfile } from '../data/profile';

const FACT_ICONS = {
  Education: GraduationCap,
  'Technical Interests': Compass,
  'Current Learning Goals': BookOpen,
  Location: MapPin,
};

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (!isGsapReady() || prefersReducedMotion() || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-reveal',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: MOTION_EASE,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const { about } = developerProfile;

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative px-4 py-24 sm:px-6 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="about-reveal mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-accent">
          <span>02 / About</span>
          <span className="h-px w-12 bg-accent/40" aria-hidden="true" />
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Narrative biography */}
          <div className="lg:col-span-7">
            <h2
              id="about-heading"
              className="about-reveal font-display text-3xl font-bold leading-tight text-ink sm:text-4xl"
            >
              {about.headline}
            </h2>

            <div className="mt-8 space-y-5 text-base leading-relaxed text-ink-muted sm:text-lg">
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="about-reveal">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Right column: Compact information panel */}
          <aside
            aria-label="Developer background summary"
            className="about-reveal lg:col-span-5"
          >
            <div className="rounded-card border border-white/10 bg-surface p-6 shadow-card sm:p-8">
              <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                  Profile Snapshot
                </span>
                <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] text-accent">
                  Verified Info Only
                </span>
              </div>

              <dl className="space-y-5">
                {about.facts.map((fact) => {
                  const Icon = FACT_ICONS[fact.label] || Compass;
                  return (
                    <div key={fact.label} className="flex items-start gap-3.5">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-void text-accent">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div>
                        <dt className="font-mono text-xs uppercase tracking-wider text-ink-subtle">
                          {fact.label}
                        </dt>
                        <dd className="mt-1 text-sm leading-relaxed text-ink">{fact.value}</dd>
                      </div>
                    </div>
                  );
                })}
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
