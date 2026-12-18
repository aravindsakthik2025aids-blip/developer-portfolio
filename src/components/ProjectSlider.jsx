import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  gsap,
  ScrollTrigger,
  MOTION_EASE,
  isGsapReady,
  prefersReducedMotion,
} from '../animations/gsapConfig';
import { featuredProjects } from '../data/projects';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';

export default function ProjectSlider() {
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const scrollTriggerRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isDesktopPinned, setIsDesktopPinned] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  // Desktop GSAP ScrollTrigger horizontal showcase + native overflow fallback on mobile/reduced-motion
  useEffect(() => {
    if (!isGsapReady() || !sectionRef.current || !trackRef.current || !viewportRef.current) {
      return undefined;
    }

    const total = featuredProjects.length;
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      setIsDesktopPinned(true);

      const getScrollDistance = () => {
        if (!trackRef.current || !viewportRef.current) return 0;
        return Math.max(0, trackRef.current.scrollWidth - viewportRef.current.clientWidth);
      };

      // Heading restrained clip/mask reveal
      gsap.fromTo(
        '.projects-heading-reveal',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: MOTION_EASE,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        },
      );

      // Sequence entrance of cards as slider approaches
      gsap.fromTo(
        '.project-card',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.12,
          ease: MOTION_EASE,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            once: true,
          },
        },
      );

      // Horizontal scroll-driven translation with clear start and end
      const tween = gsap.to(trackRef.current, {
        x: () => -getScrollDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          start: 'top top',
          end: () => `+=${Math.max(900, getScrollDistance() * 1.15)}`,
          onUpdate: (self) => {
            const p = self.progress;
            setProgress(p);
            const idx = Math.min(total - 1, Math.max(0, Math.round(p * (total - 1))));
            setActiveIndex(idx);
          },
        },
      });

      scrollTriggerRef.current = tween.scrollTrigger;

      return () => {
        scrollTriggerRef.current = null;
        setIsDesktopPinned(false);
        gsap.set(trackRef.current, { clearProps: 'transform' });
      };
    });

    mm.add('(max-width: 1023px), (prefers-reduced-motion: reduce)', () => {
      setIsDesktopPinned(false);
      scrollTriggerRef.current = null;
      if (trackRef.current) {
        gsap.set(trackRef.current, { clearProps: 'transform' });
      }
    });

    return () => {
      mm.revert();
    };
  }, []);

  // Track native horizontal overflow scroll on tablet, mobile, or reduced motion
  const handleNativeScroll = useCallback(() => {
    if (isDesktopPinned || !viewportRef.current) return;
    const el = viewportRef.current;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setProgress(0);
      setActiveIndex(0);
      return;
    }
    const p = Math.min(1, Math.max(0, el.scrollLeft / maxScroll));
    setProgress(p);
    const total = featuredProjects.length;
    setActiveIndex(Math.min(total - 1, Math.max(0, Math.round(p * (total - 1)))));
  }, [isDesktopPinned]);

  // Navigate to specific slide via Prev/Next or dots
  const goToSlide = useCallback(
    (targetIndex) => {
      const total = featuredProjects.length;
      const clamped = Math.min(total - 1, Math.max(0, targetIndex));
      const ratio = total > 1 ? clamped / (total - 1) : 0;

      if (isDesktopPinned && scrollTriggerRef.current) {
        const st = scrollTriggerRef.current;
        const targetScrollY = st.start + (st.end - st.start) * ratio;
        window.scrollTo({
          top: targetScrollY,
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        });
      } else if (viewportRef.current) {
        const el = viewportRef.current;
        const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
        el.scrollTo({
          left: maxScroll * ratio,
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        });
      }
      setActiveIndex(clamped);
    },
    [isDesktopPinned],
  );

  // Desktop mouse drag interaction that preserves text selection and interactive clicks
  useEffect(() => {
    if (!isDesktopPinned || !viewportRef.current) return undefined;

    const el = viewportRef.current;
    let isDragging = false;
    let startX = 0;
    let hasMoved = false;

    const onMouseDown = (e) => {
      if (e.button !== 0) return;
      // Do not intercept interactive elements or text nodes so text selection stays natural
      const interactiveOrText = e.target.closest('a, button, p, h3, span, code');
      if (interactiveOrText) return;

      isDragging = true;
      hasMoved = false;
      startX = e.clientX;
      el.classList.add('cursor-grabbing');
    };

    const onMouseMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      if (!hasMoved && Math.abs(dx) < 6) return;
      hasMoved = true;
      startX = e.clientX;
      window.scrollBy({ top: -dx * 1.25, behavior: 'auto' });
    };

    const stopDrag = () => {
      if (!isDragging) return;
      isDragging = false;
      el.classList.remove('cursor-grabbing');
    };

    el.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', stopDrag);

    return () => {
      el.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', stopDrag);
      el.classList.remove('cursor-grabbing');
    };
  }, [isDesktopPinned]);

  // Refresh ScrollTrigger on font load or late image dimension resolution
  useEffect(() => {
    const onResize = () => {
      if (isGsapReady()) ScrollTrigger.refresh();
    };
    window.addEventListener('load', onResize);
    return () => window.removeEventListener('load', onResize);
  }, []);

  const totalSlides = featuredProjects.length;
  const progressPercent = Math.round(progress * 100);

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-heading"
      className="relative flex min-h-screen flex-col justify-center overflow-x-clip border-y border-white/5 bg-void/90 pb-10 pt-24 lg:pb-12 lg:pt-24"
    >
      {/* Top header & navigation controls */}
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="projects-heading-reveal mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-accent">
          <span>04 / Featured Projects</span>
          <span className="h-px w-12 bg-accent/40" aria-hidden="true" />
        </div>

        <div className="projects-heading-reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2
              id="projects-heading"
              className="font-display text-3xl font-bold text-ink sm:text-4xl lg:text-5xl"
            >
              Selected Engineering Work
            </h2>
            <p className="mt-3 max-w-xl text-sm text-ink-muted sm:text-base">
              {isDesktopPinned
                ? 'Scroll down, drag the showcase frame, or use the controls to explore each project.'
                : 'Swipe horizontally or use the controls below to inspect each project.'}
            </p>
          </div>

          {/* Prev / Next + Slide counter */}
          <div className="flex items-center gap-3">
            <span
              className="mr-2 font-mono text-sm text-ink-muted"
              aria-live="polite"
              aria-atomic="true"
            >
              <strong className="text-accent">{String(activeIndex + 1).padStart(2, '0')}</strong> /{' '}
              {String(totalSlides).padStart(2, '0')}
            </span>

            <button
              type="button"
              onClick={() => goToSlide(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous project"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-surface text-ink transition-all hover:border-accent/50 hover:text-accent disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => goToSlide(activeIndex + 1)}
              disabled={activeIndex === totalSlides - 1}
              aria-label="Next project"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-surface text-ink transition-all hover:border-accent/50 hover:text-accent disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal slider track */}
      <div
        ref={viewportRef}
        onScroll={handleNativeScroll}
        className={`mt-7 w-full ${
          isDesktopPinned
            ? 'overflow-visible'
            : 'no-scrollbar overflow-x-auto snap-x snap-mandatory'
        }`}
      >
        <div
          ref={trackRef}
          className="flex w-max items-stretch gap-6 px-4 sm:gap-8 sm:px-6 lg:px-[max(2rem,calc((100vw-72rem)/2))] lg:pr-[24vw]"
        >
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              isActive={index === activeIndex}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Progress indicator & slide dots */}
      <div className="mx-auto mt-8 flex w-full max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <div
          className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/10"
          role="progressbar"
          aria-label="Project slider progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progressPercent}
        >
          <div
            className="h-full rounded-full bg-accent transition-[width] duration-150 ease-out"
            style={{ width: `${Math.max(8, progressPercent)}%` }}
          />
        </div>

        <div className="flex items-center gap-2" role="tablist" aria-label="Jump to project">
          {featuredProjects.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`Show ${project.name}`}
              onClick={() => goToSlide(idx)}
              className={`h-2.5 rounded-full transition-all ${
                idx === activeIndex ? 'w-8 bg-accent' : 'w-2.5 bg-white/20 hover:bg-white/40'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
