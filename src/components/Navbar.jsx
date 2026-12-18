import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Github, Linkedin, Menu, X } from 'lucide-react';
import { developerProfile } from '../data/profile';
import { scrollToTarget } from '../hooks/useSmoothScroll';
import MagneticButton from './MagneticButton';

const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [activeId, setActiveId] = useState('hero');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (sections.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.01 },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && mobileOpen) setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    scrollToTarget(id);
  };

  const { links } = developerProfile;

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-4 py-2.5 transition-all duration-300 sm:px-6 ${
          scrolled
            ? 'border-border-neon bg-void/80 shadow-card backdrop-blur-xl'
            : 'border-white/10 bg-surface/55 backdrop-blur-md'
        }`}
      >
        {/* Left: Personal Logo */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, 'hero')}
          className="font-display text-lg font-bold tracking-tight text-ink transition-colors hover:text-accent sm:text-xl"
        >
          ARAVIND<span className="text-accent">.</span>
        </a>

        {/* Center: Primary Links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <MagneticButton
                  as="a"
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  strength={0.18}
                  className={`relative rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-accent'
                      : 'text-ink-muted hover:bg-white/5 hover:text-ink'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-accent shadow-[0_0_8px_#8CFF00]"
                    />
                  )}
                </MagneticButton>
              </li>
            );
          })}
        </ul>

        {/* Right: Social icons + Availability indicator */}
        <div className="hidden items-center gap-2.5 md:flex">
          <MagneticButton
            as="a"
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Aravind Sakthi on GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-void/70 text-ink-muted transition-colors hover:border-accent/50 hover:text-accent"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </MagneticButton>

          <MagneticButton
            as="a"
            href={links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Aravind Sakthi on LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-void/70 text-ink-muted transition-colors hover:border-accent/50 hover:text-accent"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </MagneticButton>

          <div
            className="ml-1 inline-flex items-center gap-2 rounded-xl border border-border-neon bg-accent/10 px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-accent"
            title="Open to Software Engineering Internships"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-bright opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span>Available</span>
          </div>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border-neon bg-surface text-ink transition-colors hover:text-accent md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="mx-auto mt-2 max-w-6xl rounded-2xl border border-border-neon bg-surface/95 p-4 shadow-card backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => handleNavClick(e, item.id)}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-accent/15 text-accent'
                          : 'text-ink-muted hover:bg-white/5 hover:text-ink'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
              <div className="flex items-center gap-2">
                <a
                  href={links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-void text-ink-muted hover:text-accent"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-void text-ink-muted hover:text-accent"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
                ● Available
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
