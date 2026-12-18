import { ArrowUp } from 'lucide-react';
import { developerProfile } from '../data/profile';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-void px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-mono text-xs font-semibold text-ink">
            <span className="text-accent">&lt;</span>
            {developerProfile.brandMark}
            <span className="text-accent">/&gt;</span>
          </p>
          <p className="mt-1.5 text-xs text-ink-subtle">
            &copy; {new Date().getFullYear()} {developerProfile.displayName}. Built with React,
            Tailwind CSS, GSAP, and Framer Motion.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-4 text-xs">
            <a href="#about" className="text-ink-muted transition-colors hover:text-accent">
              About
            </a>
            <a href="#skills" className="text-ink-muted transition-colors hover:text-accent">
              Skills
            </a>
            <a href="#projects" className="text-ink-muted transition-colors hover:text-accent">
              Projects
            </a>
            <a href="#experience" className="text-ink-muted transition-colors hover:text-accent">
              Experience
            </a>
            <a href="#contact" className="text-ink-muted transition-colors hover:text-accent">
              Contact
            </a>
          </nav>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-surface px-3 py-2 font-mono text-xs text-ink-muted transition-colors hover:border-accent/40 hover:text-accent"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
