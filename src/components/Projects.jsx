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

export default function Projects() {
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const scrollTriggerRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isDesktopPinned, setIsDesktopPinned] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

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
            start: 'top 72%',
            once: true,
          },
        },
      );

      const tween = gsap.to(trackRef.current, {
        x: () => -getScrollDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 0.75,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          start: 'top top',
          end: () => `+=${Math.max(1200, getScrollDistance() * 1.1)}`,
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

    return () => mm.revert();
  }, []);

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

  const goToSlide = useCallback(
    (targetIndex) => {
      const total = featuredProjects.length;
      const clamped = Math.min(total - 1, Math.max(0, targetIndex));
      const ratio = total > 1 ? clamped / (total - 1) : 0;

      if (isDesktopPinned && scrollTriggerRef.current) {
        const st = scrollTriggerRef.current;
        const targetScrollY = st.start + (st.end - st.start) * ratio;
        if (window.__lenis && !prefersReducedMotion()) {
          window.__lenis.scrollTo(targetScrollY, { duration: 0.9 });
        } else {
          window.scrollTo({
            top: targetScrollY,
            behavior: prefersReducedMotion() ? 'auto' : 'smooth',
          });
        }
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

  // Desktop mouse drag interaction preserving text selection and interactive clicks
  useEffect(() => {
    if (!isDesktopPinned || !viewportRef.current) return undefined;

    const el = viewportRef.current;
    let isDragging = false;
    let startX = 0;
    let hasMoved = false;

    const onMouseDown = (e) => {
      if (e.button !== 0) return;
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
      if (window.__lenis) {
        window.__lenis.scrollTo(window.scrollY - dx * 1.3, { immediate: true });
      } else {
        window.scrollBy({ top: -dx * 1.3, behavior: 'auto' });
      }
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

  useEffect(() => {
    const onLoad = () => {
      if (isGsapReady()) ScrollTrigger.refresh();
    };
    window.addEventListener('load', onLoad);
    return () => window.removeEventListener('load', onLoad);
  }, []);

  const totalSlides = featuredProjects.length;
  const progressPercent = Math.round(progress * 100);

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-heading"
      className="relative flex min-h-screen flex-col justify-center overflow-x-clip border-y border-white/5 bg-surface/50 pb-10 pt-24 lg:pb-12"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="projects-heading-reveal mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.24em] text-accent">
          <span>03 / SELECTED WORK</span>
          <span className="h-px w-14 bg-accent/40" aria-hidden="true" />
        </div>

        <div className="projects-heading-reveal flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2
              id="projects-heading"
              className="font-display text-4xl font-bold uppercase leading-none text-ink sm:text-5xl"
            >
              FEATURED <span className="text-accent">PROJECTS</span>
            </h2>
            <p className="mt-2.5 max-w-xl text-sm text-ink-muted sm:text-base">
              {isDesktopPinned
                ? 'Scroll vertically, drag the showcase, or use arrows to inspect each build.'
                : 'Swipe horizontally or use the controls below to browse each build.'}
            </p>
          </div>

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
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-border-neon bg-void text-ink transition-all hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => goToSlide(activeIndex + 1)}
              disabled={activeIndex === totalSlides - 1}
              aria-label="Next project"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-border-neon bg-void text-ink transition-all hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Full-viewport horizontal track */}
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
          className="flex w-max items-stretch gap-6 px-4 sm:gap-8 sm:px-6 lg:px-[max(2rem,calc((100vw-72rem)/2))] lg:pr-[22vw]"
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

      {/* Progress bar & tab indicators */}
      <div className="mx-auto mt-7 flex w-full max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <div
          className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/10"
          role="progressbar"
          aria-label="Project showcase scroll progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progressPercent}
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-accent to-accent-bright transition-[width] duration-150 ease-out"
            style={{ width: `${Math.max(8, progressPercent)}%` }}
          />
        </div>

        <div className="flex items-center gap-2" role="tablist" aria-label="Select project">
          {featuredProjects.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`View ${project.name}`}
              onClick={() => goToSlide(idx)}
              className={`h-2.5 rounded-full transition-all ${
                idx === activeIndex ? 'w-8 bg-accent' : 'w-2.5 bg-white/20 hover:bg-white/40'
              }`}
            />
          ))}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
