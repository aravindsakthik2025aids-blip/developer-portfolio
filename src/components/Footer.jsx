import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { developerProfile } from '../data/profile';
import { scrollToTarget } from '../hooks/useSmoothScroll';
import MagneticButton from './MagneticButton';

export default function Footer() {
  const scrollToTop = () => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { duration: 1.1 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const { links } = developerProfile;

  return (
    <footer className="border-t border-border-neon bg-void px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              className="font-display text-2xl font-bold tracking-tight text-ink hover:text-accent"
            >
              ARAVIND<span className="text-accent">.</span>
            </a>
            <p className="mt-2 font-mono text-xs uppercase tracking-[0.22em] text-ink-muted">
              DESIGNED WITH CURIOSITY. BUILT WITH CODE.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-surface text-ink-muted transition-colors hover:border-accent hover:text-accent"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-surface text-ink-muted transition-colors hover:border-accent hover:text-accent"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${links.email}`}
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-surface text-ink-muted transition-colors hover:border-accent hover:text-accent"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>

            <MagneticButton
              as="button"
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="ml-2 rounded-xl border border-border-neon bg-surface px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </MagneticButton>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-ink-subtle sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} Aravind Sakthi .K. All rights reserved.</p>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5 font-mono">
            {['hero', 'about', 'projects', 'skills', 'contact'].map((sec) => (
              <a
                key={sec}
                href={`#${sec}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget(sec);
                }}
                className="uppercase tracking-wider text-ink-muted transition-colors hover:text-accent"
              >
                {sec === 'hero' ? 'Home' : sec}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
