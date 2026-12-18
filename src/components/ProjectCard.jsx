import { useRef, useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  ExternalLink,
  Github,
  Layers,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { isFinePointer, prefersReducedMotion } from '../animations/gsapConfig';

const PROJECT_ICONS = {
  campusconnect: Calendar,
  fincate: TrendingUp,
  'latch-ai-security-gateway': ShieldCheck,
};

export default function ProjectCard({ project, isActive, onSelect }) {
  const cardRef = useRef(null);
  const parallaxImgRef = useRef(null);
  const [imgError, setImgError] = useState(false);

  const handleMouseMove = (e) => {
    if (!isFinePointer() || prefersReducedMotion() || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    cardRef.current.style.transform = `perspective(1200px) rotateX(${-y * 4.5}deg) rotateY(${
      x * 4.5
    }deg) translateZ(0)`;

    if (parallaxImgRef.current) {
      parallaxImgRef.current.style.transform = `translate3d(${-x * 14}px, ${-y * 10}px, 0) scale(1.04)`;
    }
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform =
        'perspective(1200px) rotateX(0deg) rotateY(0deg) translateZ(0)';
    }
    if (parallaxImgRef.current) {
      parallaxImgRef.current.style.transform = 'translate3d(0, 0, 0) scale(1)';
    }
  };

  const PreviewIcon = PROJECT_ICONS[project.id] || Layers;

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`project-card group relative grid w-[88vw] shrink-0 snap-center overflow-hidden rounded-card border bg-surface transition-all duration-300 sm:w-[84vw] lg:h-[58vh] lg:min-h-[430px] lg:max-h-[540px] lg:w-[78vw] lg:max-w-[1080px] lg:grid-cols-12 ${
        isActive
          ? 'border-accent/65 shadow-glow-strong'
          : 'border-border-neon opacity-85 hover:border-accent/45 hover:opacity-100'
      }`}
      style={{ willChange: 'transform', transition: 'transform 0.22s ease-out, border-color 0.3s, box-shadow 0.3s, opacity 0.3s' }}
    >
      {/* Animated neon top highlight */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] bg-gradient-to-r from-accent via-accent-bright to-transparent transition-opacity duration-300 ${
          isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-80'
        }`}
      />

      {/* Left/Top Visual Preview Panel */}
      <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b border-white/10 bg-void lg:col-span-6 lg:aspect-auto lg:h-full lg:border-b-0 lg:border-r">
        <div
          ref={parallaxImgRef}
          className="h-full w-full transition-transform duration-500 ease-out"
          style={{ willChange: 'transform' }}
        >
          {!imgError ? (
            <img
              src={project.image}
              alt={project.imageAlt}
              loading="lazy"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col justify-between bg-cyber-grid p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                </div>
                <span className="rounded-md border border-border-neon bg-surface/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-accent">
                  {project.techStack.slice(0, 2).map((t) => t.name).join(' · ')}
                </span>
              </div>

              <div className="my-auto flex flex-col items-center text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-accent/40 bg-accent/10 text-accent shadow-glow">
                  <PreviewIcon className="h-8 w-8" aria-hidden="true" />
                </div>
                <p className="font-display text-2xl font-bold uppercase tracking-tight text-chrome">
                  {project.name}
                </p>
                <p className="mt-1.5 max-w-xs font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  {project.category}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2.5 opacity-65" aria-hidden="true">
                <div className="h-1.5 rounded-full bg-white/10" />
                <div className="h-1.5 rounded-full bg-accent/40" />
                <div className="h-1.5 rounded-full bg-white/10" />
              </div>
            </div>
          )}
        </div>

        {/* Oversized project index overlay */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-4 rounded-xl border border-border-neon bg-void/85 px-3 py-1 font-mono text-sm font-bold text-accent backdrop-blur-md"
        >
          {project.indexLabel}
        </span>

        {project.status && (
          <span
            className={`pointer-events-none absolute right-4 top-4 rounded-xl border px-3 py-1 font-mono text-[11px] uppercase tracking-wider backdrop-blur-md ${
              project.status === 'Completed'
                ? 'border-accent/40 bg-void/85 text-accent'
                : 'border-amber-400/35 bg-void/85 text-amber-200'
            }`}
          >
            {project.status}
          </span>
        )}
      </div>

      {/* Right/Bottom Editorial Content */}
      <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-6 lg:p-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            PROJECT {project.indexLabel} // {project.category}
          </p>

          <h3 className="mt-2 font-display text-2xl font-bold uppercase tracking-tight text-ink transition-colors duration-300 group-hover:text-accent sm:text-3xl lg:text-4xl">
            {project.name}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
            {project.tagline}
          </p>

          {/* Tech stack tags */}
          <div className="mt-5 flex flex-wrap gap-2" aria-label={`${project.name} technologies`}>
            {project.techStack.map((tech) => (
              <span
                key={tech.name}
                className="rounded-lg border border-border-neon bg-void/85 px-2.5 py-1 font-mono text-xs text-ink"
              >
                {tech.name}
              </span>
            ))}
          </div>
        </div>

        {/* Action row */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
          <div className="flex flex-wrap items-center gap-2.5">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-void px-3.5 py-2 font-mono text-xs text-ink transition-colors hover:border-accent hover:text-accent"
                aria-label={`View ${project.name} repository on GitHub`}
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-void px-3.5 py-2 font-mono text-xs text-ink transition-colors hover:border-accent hover:text-accent"
                aria-label={`Open live demo for ${project.name}`}
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Live</span>
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 font-display text-xs font-bold uppercase tracking-wider text-void shadow-glow transition-all hover:bg-accent-bright sm:text-sm"
          >
            <span>VIEW PROJECT</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
