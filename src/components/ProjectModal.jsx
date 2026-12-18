import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Github, X } from 'lucide-react';
import { modalBackdropVariant, modalPanelVariant } from '../animations/transitions';

export default function ProjectModal({ project, onClose }) {
  const closeBtnRef = useRef(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project]);

  useEffect(() => {
    if (!project) return undefined;

    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus();
      }
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          variants={modalBackdropVariant}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            key="project-modal-panel"
            variants={modalPanelVariant}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-card border border-white/15 bg-surface p-6 shadow-card sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs font-semibold text-accent">
                    {project.indexLabel} // {project.category}
                  </span>
                  {project.status && (
                    <span
                      className={`rounded-md border px-2 py-0.5 font-mono text-[11px] ${
                        project.status === 'Completed'
                          ? 'border-accent/35 bg-accent/10 text-accent'
                          : 'border-amber-400/35 bg-amber-400/10 text-amber-200'
                      }`}
                    >
                      {project.status}
                    </span>
                  )}
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl"
                >
                  {project.name}
                </h3>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-void text-ink-muted transition-colors hover:border-accent/50 hover:text-accent"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Preview image */}
            {!imgError && (
              <div className="mt-6 overflow-hidden rounded-xl border border-white/10 bg-void">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  onError={() => setImgError(true)}
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>
            )}

            {/* Problem & Solution */}
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-void/70 p-4">
                <h4 className="font-mono text-xs uppercase tracking-wider text-accent">Problem</h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{project.problem}</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-void/70 p-4">
                <h4 className="font-mono text-xs uppercase tracking-wider text-accent">
                  Solution &amp; Architecture
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{project.solution}</p>
              </div>
            </div>

            {/* Key Features */}
            <div className="mt-6">
              <h4 className="font-mono text-xs uppercase tracking-wider text-ink-subtle">
                Implemented Features
              </h4>
              <ul className="mt-3 space-y-2.5">
                {project.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-ink-muted">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technology Stack */}
            <div className="mt-6">
              <h4 className="font-mono text-xs uppercase tracking-wider text-ink-subtle">
                Technology Stack
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech.name}
                    className={`rounded-lg border px-3 py-1 font-mono text-xs ${
                      tech.confirmed
                        ? 'border-accent/35 bg-accent/10 text-accent'
                        : 'border-white/15 bg-void text-ink-muted'
                    }`}
                  >
                    {tech.name}
                  </span>
                ))}
              </div>
              {project.stackNote && (
                <p className="mt-2.5 font-mono text-xs text-amber-200/80">{project.stackNote}</p>
              )}
            </div>

            {/* Links */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <div className="flex flex-wrap items-center gap-3">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 font-display text-sm font-semibold text-void transition-colors hover:bg-accent-dim"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub Repository</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-xl border border-dashed border-white/15 bg-void px-4 py-2.5 font-mono text-xs text-ink-subtle">
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub URL pending verification</span>
                  </span>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-void px-4 py-2.5 font-display text-sm font-semibold text-ink transition-colors hover:border-accent/50 hover:text-accent"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-white/15 px-4 py-2.5 font-mono text-xs text-ink-muted transition-colors hover:border-white/30 hover:text-ink"
              >
                Close [Esc]
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
