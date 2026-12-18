import { useRef, useState } from 'react';
import { ArrowUpRight, ExternalLink, Github, Layers, ShieldCheck, TrendingUp, Calendar } from 'lucide-react';
import { isFinePointer, prefersReducedMotion } from '../animations/gsapConfig';

const PROJECT_PREVIEW_ICONS = {
  campusconnect: Calendar,
  fincate: TrendingUp,
  'latch-ai-security-gateway': ShieldCheck,
};

export default function ProjectCard({ project, isActive, onSelect }) {
  const cardRef = useRef(null);
  const [imgError, setImgError] = useState(false);

  const handleMouseMove = (e) => {
    if (!isFinePointer() || prefersReducedMotion() || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rotateY = x * 5;
    const rotateX = -y * 5;
    cardRef.current.style.transform = `perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(0)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform =
      'perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0)';
  };

  const PreviewIcon = PROJECT_PREVIEW_ICONS[project.id] || Layers;

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`project-card group relative flex h-full w-[86vw] shrink-0 snap-center flex-col justify-between overflow-hidden rounded-card border bg-surface p-4 transition-all duration-300 sm:w-[70vw] sm:p-5 md:w-[470px] lg:w-[480px] xl:w-[540px] ${
        isActive
          ? 'border-accent/60 shadow-glow-strong'
          : 'border-white/10 opacity-90 hover:border-accent/40 hover:opacity-100'
      }`}
      style={{ willChange: 'transform' }}
    >
      {/* Top visual preview container */}
      <div>
        <div className="relative mb-5 aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/10 bg-void">
          {!imgError ? (
            <img
              src={project.image}
              alt={project.imageAlt}
              loading="lazy"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
          ) : (
            <div className="flex h-full w-full flex-col justify-between bg-grid-subtle p-5 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
              {/* Minimal wireframe header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-accent/60" />
                </div>
                <span className="rounded-md border border-white/10 bg-surface px-2.5 py-1 font-mono text-[11px] text-ink-muted">
                  {project.techStack.slice(0, 2).map((t) => t.name).join(' · ')}
                </span>
              </div>

              {/* Center architectural emblem */}
              <div className="my-auto flex flex-col items-center text-center">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-accent/35 bg-accent/10 text-accent">
                  <PreviewIcon className="h-6 w-6" aria-hidden="true" />
                </div>
                <p className="font-display text-lg font-semibold text-ink">{project.name}</p>
                <p className="mt-1 max-w-[260px] font-mono text-[11px] text-ink-muted">
                  {project.category}
                </p>
              </div>

              {/* Bottom decorative bars */}
              <div className="grid grid-cols-3 gap-2 opacity-60" aria-hidden="true">
                <div className="h-2 rounded bg-white/10" />
                <div className="h-2 rounded bg-accent/25" />
                <div className="h-2 rounded bg-white/10" />
              </div>
            </div>
          )}

          {/* Index & status overlay badges */}
          <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-2">
            <span className="rounded-lg border border-white/15 bg-void/85 px-2.5 py-1 font-mono text-xs font-semibold text-accent backdrop-blur-md">
              {project.indexLabel}
            </span>
          </div>

          {project.status && (
            <div className="pointer-events-none absolute right-3 top-3">
              <span
                className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] backdrop-blur-md ${
                  project.status === 'Completed'
                    ? 'border-accent/40 bg-void/85 text-accent'
                    : 'border-amber-400/35 bg-void/85 text-amber-200'
                }`}
              >
                {project.status}
              </span>
            </div>
          )}
        </div>

        {/* Project header & description */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-accent">
              {project.category}
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold text-ink">{project.name}</h3>
          </div>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
          {project.tagline}
        </p>

        {/* Technology tags */}
        <div className="mt-4 flex flex-wrap gap-2" aria-label={`${project.name} technologies`}>
          {project.techStack.map((tech) => (
            <span
              key={tech.name}
              className={`rounded-lg border px-2.5 py-1 font-mono text-xs ${
                tech.confirmed
                  ? 'border-accent/30 bg-accent/10 text-accent'
                  : 'border-white/10 bg-void/70 text-ink-muted'
              }`}
            >
              {tech.name}
            </span>
          ))}
        </div>
      </div>

      {/* Footer actions */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
        <div className="flex items-center gap-2">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-void px-3 py-2 font-mono text-xs text-ink transition-colors hover:border-accent/50 hover:text-accent"
              aria-label={`View ${project.name} on GitHub`}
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
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-void px-3 py-2 font-mono text-xs text-ink transition-colors hover:border-accent/50 hover:text-accent"
              aria-label={`Open live demo for ${project.name}`}
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Live Demo</span>
            </a>
          )}

          {!project.githubUrl && !project.liveUrl && (
            <span className="font-mono text-[11px] text-ink-subtle">
              Links available after verification
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onSelect(project)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-accent/40 bg-accent/10 px-4 py-2 font-display text-xs font-semibold text-accent transition-all hover:bg-accent hover:text-void sm:text-sm"
        >
          <span>View Details</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
